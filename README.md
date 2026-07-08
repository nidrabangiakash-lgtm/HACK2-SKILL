# MEDIMITRA - Digital Health Records

A mobile-first healthcare application for digitizing and managing medical records in rural healthcare settings. This is a **hackathon prototype** demonstrating innovative healthcare solutions without backend infrastructure.

## About MEDIMITRA

MEDIMITRA (Medical + Mitra meaning "friend") brings modern digital health record management to underserved rural communities. The app provides:

- **Healthcare Worker Portal**: For doctors and health workers to add and manage patient records
- **Patient Portal**: For individuals to view their medical history and receive medicine reminders
- **Multi-language Support**: English, Hindi, and Telugu for broader accessibility
- **Privacy-First Design**: All data stored locally on the device, never transmitted
- **Accessibility Features**: Voice mode, senior-friendly UI, and inclusive design

---

## Hackathon Compliance

### Important Disclosures

This is a **frontend-only hackathon prototype**. Understand the following limitations:

- **NO Backend Services**: All data persists in browser localStorage only
- **NO Cloud Services**: No Firebase, Supabase, AWS, or cloud integration
- **NO Third-Party APIs**: No external medical APIs, OCR services, or AI integrations
- **Simulated Authentication**: Frontend-only login (demo credentials provided)
- **Simulated AI Features**: Voice and text features use browser APIs only
- **NO Medical Decisions**: The app never diagnoses, recommends treatments, or provides medical advice
- **Educational Purpose**: This prototype is for hackathon demonstration only

### Data Storage

- **localStorage Only**: All patient records and user data stored in browser
- **No Transmission**: Data never leaves your device
- **No Cloud Backup**: If browser cache is cleared, data is lost
- **Single Device**: Cannot sync across devices or browsers

---

## Demo Credentials

### Doctor Login
- **Email**: akash@gmail.com
- **Password**: 123456789

### Patient Registration
- Create account with any name, 10-digit mobile number, and password
- Auto-login after registration

---

## Features

### 1. Authentication System
- Doctor login with hardcoded demo credentials
- Patient registration and login with localStorage persistence
- Session management with auto-logout capability

### 2. Healthcare Worker Dashboard
- Add patient medical records with full details
- Upload prescription images (preview only, not analyzed)
- Manage medicine prescriptions with dosage and frequency
- Search and view all patient records
- View detailed patient medical information

### 3. Patient Portal
- View complete medical history with timeline visualization
- Set medicine reminders with time-based scheduling
- Track medicine adherence with progress indicators
- View emergency contacts and blood bank information
- Access QR code for patient identification

### 4. Multi-Language Support
- English, Hindi, and Telugu
- One-tap language switching across the entire app
- All UI text and labels translated

### 5. Advanced Features

#### Smart Visit Timeline
- Visual timeline of all medical visits
- Icons for different record types (prescription, lab, medicines)
- Sortable by date with expandable details

#### Caregiver Mode
- Family members can view patient records
- View-only access to prevent accidental modifications
- Toggle between medicine reminders and medical history

#### Emergency SOS Screen
- Large red SOS button for emergencies
- Emergency contact numbers (Ambulance, Police, Hospital)
- Patient information and blood group display
- QR code for rapid identification
- First aid tips (CPR, choking, bleeding)

#### Consent History Log
- Consent confirmation before saving records
- Maintains audit trail of patient consents
- Privacy-first data collection approach

#### Privacy Badge
- Persistent footer badge: "Your data never leaves this device"
- Reinforces privacy-first commitment
- Offline mode indicator

### 6. Accessibility Features

#### Voice Mode
- Text-to-speech for all important content
- Configurable speech rate and volume
- Works with browser SpeechSynthesis API

#### Senior Friendly Mode
- Enlarged fonts and buttons
- Simplified navigation
- High contrast colors

#### Customizable UI
- Font size adjustment (small, medium, large)
- Button size customization
- Accessibility settings panel

### 7. PWA Support
- Installable on mobile devices
- Works offline with local data
- Manifest configuration for app shortcuts
- Mobile-optimized responsive design

---

## Technology Stack

- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS v4 with dark mode
- **State Management**: React Context API + localStorage
- **Components**: shadcn/ui components
- **Language**: TypeScript
- **Icons**: Lucide React

---

## Project Structure

```
/app
  - layout.tsx (Root layout with LanguageProvider & PrivacyBadge)
  - page.tsx (Main routing & authentication flow)
  - globals.css (Dark blue healthcare theme)

/components
  - DoctorLoginScreen.tsx (Healthcare worker login)
  - PatientAuthScreen.tsx (Patient registration & login)
  - HealthcareDashboard.tsx (Doctor main interface)
  - PatientDashboard.tsx (Patient main interface)
  - AddRecordForm.tsx (Medical record creation)
  - RecordsList.tsx (Patient records search)
  - PatientHistory.tsx (Medical timeline)
  - MedicineReminders.tsx (Medicine schedule)
  - EmergencySOS.tsx (Emergency screen)
  - VisitTimeline.tsx (Visit history visualization)
  - CaregiverMode.tsx (Family member access)
  - QRCodeDisplay.tsx (Patient QR codes)
  - ConsentModal.tsx (Privacy consent)
  - PrivacyBadge.tsx (Privacy indicator)
  - AccessibilityPanel.tsx (Accessibility settings)

/lib
  - language-context.tsx (Multi-language support)
  - translations.ts (100+ strings in 3 languages)
  - storage.ts (localStorage data management)
  - auth.ts (Frontend authentication)
  - consent.ts (Consent tracking)
  - accessibility.ts (Accessibility utilities)

/public
  - manifest.json (PWA configuration)
```

---

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd medimitra

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Using the App

1. **First Access**: Choose between Doctor or Patient
2. **Doctor**: Use demo credentials (akash@gmail.com / 123456789)
3. **Patient**: Register with name, 10-digit mobile, and password
4. **Add Records**: Doctors can add patient records from dashboard
5. **View Records**: Patients can see their medical history and reminders

---

## Important Limitations

### What This App DOES NOT Do

- Diagnose diseases or conditions
- Recommend specific medicines or treatments
- Provide medical advice
- Transmit data to any server or cloud
- Store data beyond browser session
- Integrate with real medical systems
- Perform actual OCR on images
- Access real emergency services

### What This App IS

- A demonstration of healthcare app UX/UI
- A proof-of-concept for rural health digitization
- An educational tool for healthcare technology
- A hackathon prototype showcasing accessibility

---

## Accessibility

This app prioritizes accessibility for all users:

- **Voice Assistance**: Text-to-speech support for reminders and navigation
- **Senior Mode**: Simplified UI with larger fonts and buttons
- **Multi-Language**: Support for 3 languages
- **WCAG Compliance**: Semantic HTML and ARIA labels
- **Dark Mode**: Reduced eye strain with dark theme
- **Touch-Friendly**: Large tap targets optimized for older users

---

## Privacy & Security

### Data Protection

- All data stays on your device
- No transmission to external servers
- No tracking or analytics
- No third-party services
- Browser localStorage only

### User Consent

- Explicit consent before saving records
- Consent history maintained
- Privacy badge constantly visible
- No hidden data collection

---

## Deployment

### As PWA (Recommended)

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel

# Install as app on mobile:
# 1. Open in Safari/Chrome on mobile
# 2. Tap Share > Add to Home Screen
# 3. App is now installed locally
```

### Local Use Only

This app is designed for local-only use. Do NOT use with real patient data or in production healthcare scenarios.

---

## Future Enhancements (Out of Scope)

- Real backend API integration
- Encrypted cloud sync
- Real OCR for prescription images
- Integration with medical systems
- Real emergency service calling
- Medical decision support
- Telemedicine capabilities
- Multi-device sync

---

## License & Attribution

This is a hackathon submission. Use for educational and demonstration purposes only.

---

## Disclaimer

**MEDIMITRA IS A HACKATHON PROTOTYPE. IT IS NOT APPROVED FOR REAL HEALTHCARE USE.**

- Do not use with real patient data
- Do not rely on this app for medical decisions
- Do not use in place of professional medical advice
- Data may be lost if browser cache is cleared
- Always consult qualified healthcare professionals

---

## Support

For questions or issues:
1. Check the application UI for help tooltips
2. Review this README for troubleshooting
3. Verify you're using a modern browser with localStorage support
4. For hackathon: Check submission documentation

---

## Contact & Credits

**Developed for**: Hackathon Submission
**Focus**: Rural Healthcare Digitization
**Commitment**: Privacy-first, accessible healthcare technology

---

**Remember**: This app demonstrates the potential of healthcare technology for rural communities. Real healthcare applications require proper security, compliance, backend infrastructure, and medical expertise. Always prioritize patient privacy and safety.

*Last Updated: January 2026*
