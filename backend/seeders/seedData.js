require('dotenv').config();
const { v4: uuidv4 } = require('uuid');
const { initDB, dbHelpers } = require('../src/config/database');

const emergencyContacts = [
    { type: 'ambulance', name: 'Emergency Ambulance', phoneNumber: '108', location: 'All India' },
    { type: 'ambulance', name: 'Government Ambulance', phoneNumber: '102', location: 'All India' },
    { type: 'police', name: 'Police Emergency', phoneNumber: '100', location: 'All India' },
    { type: 'police', name: 'Women Helpline', phoneNumber: '1091', location: 'All India' },
    { type: 'police', name: 'Child Helpline', phoneNumber: '1098', location: 'All India' },
    { type: 'hospital', name: 'District Hospital', phoneNumber: '9876543210', location: 'Main Town' },
    { type: 'hospital', name: 'Primary Health Center', phoneNumber: '9876543211', location: 'Village Area' },
    { type: 'hospital', name: 'Community Health Center', phoneNumber: '9876543212', location: 'Block HQ' }
];

const bloodBanks = [
    { type: 'bloodbank', name: 'District Blood Bank', phoneNumber: '9876543220', location: 'District Hospital', bloodGroup: 'A+', availability: 'Available' },
    { type: 'bloodbank', name: 'District Blood Bank', phoneNumber: '9876543220', location: 'District Hospital', bloodGroup: 'B+', availability: 'Available' },
    { type: 'bloodbank', name: 'District Blood Bank', phoneNumber: '9876543220', location: 'District Hospital', bloodGroup: 'O+', availability: 'Available' },
    { type: 'bloodbank', name: 'District Blood Bank', phoneNumber: '9876543220', location: 'District Hospital', bloodGroup: 'AB+', availability: 'Low' },
    { type: 'bloodbank', name: 'Red Cross Blood Bank', phoneNumber: '9876543221', location: 'City Center', bloodGroup: 'A+', availability: 'Available' },
    { type: 'bloodbank', name: 'Red Cross Blood Bank', phoneNumber: '9876543221', location: 'City Center', bloodGroup: 'O+', availability: 'Available' }
];

const sampleUsers = [
    { name: 'Dr. Kumar', mobile: '9999999999', userType: 'healthcare', language: 'en' },
    { name: 'Nurse Priya', mobile: '9999999998', userType: 'healthcare', language: 'hi' }
];

const seedData = async () => {
    try {
        console.log('Initializing database...');
        await initDB();
        console.log('Starting database seeding...\n');

        // Clear existing data
        dbHelpers.run('DELETE FROM emergency_contacts');
        dbHelpers.run("DELETE FROM users WHERE user_type = 'healthcare'");
        console.log('Cleared existing seed data');

        const now = new Date().toISOString();

        // Insert emergency contacts
        for (const contact of emergencyContacts) {
            dbHelpers.run(`
        INSERT INTO emergency_contacts (id, type, name, phone_number, location, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [uuidv4(), contact.type, contact.name, contact.phoneNumber, contact.location, now]);
        }
        console.log(`✓ Inserted ${emergencyContacts.length} emergency contacts`);

        // Insert blood banks
        for (const bank of bloodBanks) {
            dbHelpers.run(`
        INSERT INTO emergency_contacts (id, type, name, phone_number, location, blood_group, availability, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [uuidv4(), bank.type, bank.name, bank.phoneNumber, bank.location, bank.bloodGroup, bank.availability, now]);
        }
        console.log(`✓ Inserted ${bloodBanks.length} blood bank entries`);

        // Insert sample users
        for (const user of sampleUsers) {
            dbHelpers.run(`
        INSERT INTO users (id, name, mobile, user_type, language, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [uuidv4(), user.name, user.mobile, user.userType, user.language, now, now]);
        }
        console.log(`✓ Inserted ${sampleUsers.length} sample healthcare users`);

        console.log('\n✅ Database seeding completed successfully!');
        console.log('\nSample login credentials:');
        console.log('  Healthcare: mobile = 9999999999 (Dr. Kumar)');
        console.log('  Healthcare: mobile = 9999999998 (Nurse Priya)');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error.message);
        process.exit(1);
    }
};

seedData();
