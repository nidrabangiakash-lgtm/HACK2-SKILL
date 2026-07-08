const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

// Ensure data directory exists
const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'medimitra.db');

let db = null;

// Initialize database
const initDB = async () => {
  if (db) return db;

  const SQL = await initSqlJs();

  // Load existing database or create new one
  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  // Initialize schema
  initSchema();

  // Save database periodically and on exit
  setInterval(saveDB, 30000); // Save every 30 seconds
  process.on('exit', saveDB);
  process.on('SIGINT', () => { saveDB(); process.exit(); });
  process.on('SIGTERM', () => { saveDB(); process.exit(); });

  console.log('SQLite database initialized (local mode)');
  return db;
};

// Save database to file
const saveDB = () => {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
};

// Initialize schema
const initSchema = () => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      mobile TEXT UNIQUE NOT NULL,
      password TEXT,
      user_type TEXT CHECK(user_type IN ('patient', 'healthcare')) NOT NULL,
      language TEXT DEFAULT 'en' CHECK(language IN ('en', 'hi', 'te')),
      patient_id TEXT UNIQUE,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Medical records table
  db.run(`
    CREATE TABLE IF NOT EXISTS medical_records (
      id TEXT PRIMARY KEY,
      record_id TEXT UNIQUE NOT NULL,
      patient_id TEXT NOT NULL,
      patient_name TEXT,
      patient_mobile TEXT NOT NULL,
      patient_age INTEGER,
      patient_gender TEXT CHECK(patient_gender IN ('Male', 'Female', 'Other')),
      visit_date TEXT NOT NULL,
      chief_complaint TEXT NOT NULL,
      doctor_notes TEXT,
      prescription_image_path TEXT,
      extracted_text TEXT,
      created_by TEXT NOT NULL,
      created_by_name TEXT,
      qr_code TEXT,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (patient_id) REFERENCES users(id),
      FOREIGN KEY (created_by) REFERENCES users(id)
    )
  `);

  // Medicines table
  db.run(`
    CREATE TABLE IF NOT EXISTS medicines (
      id TEXT PRIMARY KEY,
      record_id TEXT NOT NULL,
      name TEXT NOT NULL,
      dosage TEXT NOT NULL,
      frequency TEXT CHECK(frequency IN ('Once daily', 'Twice daily', 'Thrice daily', 'Four times daily')) NOT NULL,
      duration TEXT NOT NULL,
      timing TEXT,
      start_date TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (record_id) REFERENCES medical_records(id) ON DELETE CASCADE
    )
  `);

  // Reminders table
  db.run(`
    CREATE TABLE IF NOT EXISTS reminders (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      record_id TEXT NOT NULL,
      medicine_name TEXT NOT NULL,
      medicine_dosage TEXT NOT NULL,
      timing TEXT CHECK(timing IN ('morning', 'afternoon', 'evening', 'night')) NOT NULL,
      scheduled_for TEXT NOT NULL,
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'taken', 'missed')),
      taken_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (patient_id) REFERENCES users(id),
      FOREIGN KEY (record_id) REFERENCES medical_records(id)
    )
  `);

  // Emergency contacts table
  db.run(`
    CREATE TABLE IF NOT EXISTS emergency_contacts (
      id TEXT PRIMARY KEY,
      type TEXT CHECK(type IN ('ambulance', 'police', 'hospital', 'bloodbank')) NOT NULL,
      name TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      location TEXT,
      blood_group TEXT CHECK(blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
      availability TEXT CHECK(availability IN ('Available', 'Low', 'Not Available')),
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Consents table
  db.run(`
    CREATE TABLE IF NOT EXISTS consents (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      consent_type TEXT NOT NULL,
      granted INTEGER DEFAULT 0,
      granted_at TEXT,
      ip_address TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (patient_id) REFERENCES users(id)
    )
  `);
};

// Database helper methods
const dbHelpers = {
  // Get single row
  get: (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    if (stmt.step()) {
      const row = stmt.getAsObject();
      stmt.free();
      return row;
    }
    stmt.free();
    return null;
  },

  // Get all rows
  all: (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();
    return rows;
  },

  // Run SQL (insert, update, delete)
  run: (sql, params = []) => {
    db.run(sql, params);
    saveDB(); // Persist changes
    return { changes: db.getRowsModified() };
  },

  // Save database
  save: saveDB
};

module.exports = { initDB, dbHelpers, saveDB };
