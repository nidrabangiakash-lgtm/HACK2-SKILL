# MEDIMITRA Backend API

**A local-only backend service for digitizing medical records in rural healthcare settings.**

> ⚠️ **No third-party APIs or cloud services are used.** This backend runs fully locally and is compliant with IdeaSprint – REC 2026 rules.

## 🎯 What This Does

A local backend service responsible for securely storing patient records, visit history, reminders, and emergency information, designed for use in resource-limited healthcare settings without relying on external services.

## ✅ Rule Compliance

| Requirement | Status |
|-------------|--------|
| No cloud databases | ✅ Uses SQLite (local) |
| No external APIs | ✅ All features local |
| No Cloudinary/Firebase | ✅ Local file storage |
| Runs offline | ✅ No internet required |
| AI is supportive only | ✅ No diagnosis/treatment |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Seed sample data (optional)
npm run seed
```

Server runs at: `http://localhost:5000`

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register/Login |
| GET | `/api/v1/auth/me` | Get profile |

### Medical Records (Healthcare workers)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/records` | Create record |
| GET | `/api/v1/records` | List all records |
| GET | `/api/v1/records/:id` | Get record |
| DELETE | `/api/v1/records/:id` | Delete record |

### Patient History
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/records/patient/history` | Get own records |

### Reminders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/reminders/today` | Today's medicines |

### Emergency (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/emergency/contacts` | Emergency numbers |
| GET | `/api/v1/emergency/bloodbank` | Blood bank info |

## 🗄️ Database

**SQLite** - Stored locally at `./data/medimitra.db`

Tables:
- `users` - Patient and healthcare workers
- `medical_records` - Visit records
- `medicines` - Prescribed medicines
- `reminders` - Medicine reminders
- `emergency_contacts` - Emergency numbers & blood banks
- `consents` - Patient consent records

## 📁 File Storage

Prescription images stored locally at `./uploads/`

## 🔐 Authentication

JWT-based, local only. Include token in header:
```
Authorization: Bearer <token>
```

## 📝 Sample Usage

```bash
# Register as healthcare worker
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Dr. Kumar","mobile":"9876543210","userType":"healthcare"}'

# Create medical record (with token)
curl -X POST http://localhost:5000/api/v1/records \
  -H "Authorization: Bearer <token>" \
  -F "patientMobile=9876543211" \
  -F "patientName=John Doe" \
  -F "visitDate=2026-01-24" \
  -F "chiefComplaint=Fever" \
  -F "medicines=[{\"name\":\"Paracetamol\",\"dosage\":\"500mg\",\"frequency\":\"Twice daily\",\"duration\":\"5 days\",\"timing\":[\"morning\",\"evening\"]}]"
```

## 🏗️ Project Structure

```
├── src/
│   ├── config/database.js    # SQLite config
│   ├── controllers/          # API handlers
│   ├── middleware/           # Auth, uploads
│   ├── routes/               # API routes
│   └── utils/                # JWT, QR code
├── data/                     # SQLite database
├── uploads/                  # Local file storage
├── seeders/                  # Sample data
└── server.js                 # Entry point
```

## ⚠️ Important Notes

1. **This is a prototype** for hackathon demonstration
2. **OCR is simulated** - real implementation would use Tesseract.js
3. **No medical diagnosis** - AI features are supportive only
4. **All data is local** - no cloud sync

---

**IdeaSprint – REC 2026 Compliant** ✅
