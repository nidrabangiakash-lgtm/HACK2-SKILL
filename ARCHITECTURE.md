# MEDIMITRA 2.0 - Architecture & Structure

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│           MEDIMITRA Frontend Application            │
│              (100% Browser-Based)                   │
└─────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
    ┌───▼────┐    ┌────▼────┐    ┌────▼────┐
    │  User  │    │  Local  │    │  No     │
    │ Browser│    │ Storage │    │ Backend │
    └────────┘    └─────────┘    └─────────┘
        │               │
        └───────────────┼───────────────┘
                        │
        ┌───────────────▼───────────────┐
        │  All Processing & Rendering   │
        │  Happens in Browser           │
        └───────────────────────────────┘
```

## User Flow Architecture

```
┌─────────────────────────────────┐
│      Landing Page (Entry)       │
│  ❤️ MEDIMITRA - YOUR HEALTH,    │
│        OUR CARE                 │
└──────────────┬──────────────────┘
               │
    ┌──────────┼──────────┬────────────┐
    │          │          │            │
    ▼          ▼          ▼            ▼
┌─────────┐ ┌──────┐ ┌──────┐   ┌─────────────┐
│ Doctor  │ │Patient│ │Public│   │Staff Access │
│ Login   │ │Access │ │Blood │   │(Dropdown)   │
│   ⬇️     │ │  ⬇️   │ │Bank  │   │   ⬇️        │
│Dashboard│ │Dash  │ │(✅ NO │   │Blood Stock  │
│         │ │board │ │LOGIN)│   │Manager      │
└─────────┘ └──────┘ └──────┘   └─────────────┘
    │          │         │
    └──────────┼─────────┘
               │
        ┌──────▼──────┐
        │ localStorage│ (All data saved here)
        └─────────────┘
```

## Component Hierarchy

```
App (page.tsx) - Root Component
│
├─ AuthChoice Screen
│  ├─ Landing Header
│  ├─ Branding Section
│  ├─ Action Buttons
│  └─ Staff Dropdown
│
├─ DoctorLoginScreen
│  ├─ Form Input
│  └─ Validation
│
├─ PatientAuthScreen
│  ├─ Registration Form
│  └─ Validation
│
├─ HealthcareDashboard
│  ├─ DoctorHeader
│  ├─ WelcomeSection
│  ├─ StatsCards (Enhanced UI)
│  ├─ ActionButtons (Enhanced UI)
│  ├─ AddRecordForm
│  ├─ RecordsList
│  ├─ RecordDetails
│  └─ Emergency
│
├─ PatientDashboard
│  ├─ PatientHeader
│  ├─ StatsCards
│  ├─ ActionButtons
│  ├─ PatientHistory
│  ├─ MedicineReminders
│  └─ Emergency
│
├─ PublicBloodBank ⭐ NEW
│  ├─ Header
│  ├─ DemoNotice
│  ├─ EmergencyContact
│  ├─ BloodStockGrid
│  └─ InfoSection
│
├─ BloodStockManager ⭐ NEW
│  ├─ Header
│  ├─ SuccessMessage
│  ├─ BloodGroupCards
│  │  ├─ Add/Remove Buttons
│  │  └─ Direct Input
│  └─ SaveButton
│
└─ BrandingBadge (Footer)
   ├─ Heart Icon
   └─ "YOUR HEALTH, OUR CARE"
```

## Data Flow

```
┌────────────────────────────────┐
│        User Interaction        │
│    (Button click, form input)  │
└─────────────────┬──────────────┘
                  │
                  ▼
          ┌───────────────┐
          │ React Handler │
          │   Function    │
          └───────┬───────┘
                  │
    ┌─────────────┼─────────────┐
    │             │             │
    ▼             ▼             ▼
┌────────┐ ┌───────────┐ ┌────────────┐
│ Update │ │  Set UI   │ │ Save to    │
│ State  │ │  Component│ │ localStorage│
└────────┘ └───────────┘ └────────────┘
    │             │             │
    └─────────────┼─────────────┘
                  │
                  ▼
        ┌─────────────────┐
        │ Re-render UI    │
        │ Show updates    │
        └─────────────────┘
```

## Storage Architecture

```
┌─────────────────────────────────────────┐
│           Browser localStorage          │
├─────────────────────────────────────────┤
│                                         │
│  currentUser: {                         │
│    id: string,                          │
│    name: string,                        │
│    userType: 'doctor' | 'patient'      │
│  }                                      │
│                                         │
│  medicalRecords: [{                     │
│    id, patientId, date,                │
│    vitals, diagnosis, medicines         │
│  }, ...]                                │
│                                         │
│  medicineReminders: [{                  │
│    id, medicine, frequency,             │
│    timing, dosage, startDate            │
│  }, ...]                                │
│                                         │
│  bloodStockData: [{           ⭐ NEW   │
│    group: 'A+' | 'B+' | 'O+' | 'AB+', │
│    units: number,                       │
│    status: 'available'|'low'|'critical' │
│  }, ...]                                │
│                                         │
│  accessibilitySettings: {               │
│    voiceMode: boolean,                  │
│    fontSize: 'normal'|'large',         │
│    seniorMode: boolean                  │
│  }                                      │
│                                         │
└─────────────────────────────────────────┘
```

## Authentication Flow

```
┌─────────────────┐
│  Landing Page   │
└────────┬────────┘
         │
    ┌────┴─────┐
    │           │
    ▼           ▼
┌────────┐  ┌──────────┐
│ Doctor │  │ Patient  │
│ Login  │  │ Register │
└───┬────┘  └────┬─────┘
    │            │
    ▼            ▼
┌───────────────────────────┐
│ Validate Input (Frontend) │
│ - Email format           │
│ - Password strength      │
│ - Mobile format          │
└───────┬───────────────────┘
        │ Valid
        ▼
┌──────────────────────────┐
│ Save to localStorage     │
│ Set session              │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Route to Dashboard       │
│ - Doctor → Healthcare    │
│ - Patient → Patient      │
└──────────────────────────┘
```

## State Management Pattern

```
┌─────────────────────────────────┐
│    Component Local State        │
│   (useState & useEffect)        │
├─────────────────────────────────┤
│                                 │
│  For each component:            │
│  - Current view/screen          │
│  - Form input values            │
│  - UI loading states            │
│  - Temporary data               │
│                                 │
└────────────┬────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │ Persist to Storage │
    │ (localStorage)     │
    └────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │ Session Management │
    │ (authUtils)        │
    └────────────────────┘
```

## Theme & Styling System

```
┌─────────────────────────────┐
│     globals.css             │
│  (CSS Custom Properties)    │
├─────────────────────────────┤
│                             │
│ --primary: #3B82F6          │
│ --secondary: #2563EB        │
│ --accent: #38BDF8           │
│ --background: #0A192F       │
│ --card: #1B2A4E             │
│ --foreground: #E5E7EB       │
│ --muted: #9CA3AF            │
│ ... (30+ variables)         │
│                             │
└────────────┬────────────────┘
             │
             ▼
    ┌────────────────────┐
    │  Tailwind Config   │
    │  @theme inline     │
    │                    │
    │  Maps variables    │
    │  to Tailwind       │
    │  classes           │
    └────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │   Component JSX    │
    │                    │
    │  bg-primary        │
    │  text-foreground   │
    │  shadow-md         │
    │  rounded-2xl       │
    └────────────────────┘
```

## Public Blood Bank Architecture

```
┌──────────────────────────────────────┐
│  Landing Page                        │
│  🩸 Blood Bank (Public Access)        │
└──────────────┬───────────────────────┘
               │ No login required!
               ▼
        ┌─────────────────┐
        │ PublicBloodBank │
        │   Component     │
        └────────┬────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
    ▼            ▼            ▼
┌────────┐ ┌──────────┐ ┌──────────┐
│ Header │ │Emergency │ │ Stock    │
│        │ │ Contact  │ │ Display  │
└────────┘ └──────────┘ └──────────┘
    │            │            │
    └────────────┼────────────┘
                 │
                 ▼
        ┌─────────────────┐
        │ localStorage    │
        │ bloodStockData  │
        └─────────────────┘
```

## Blood Stock Manager Architecture

```
┌──────────────────────────────────────┐
│  Landing Page                        │
│  Staff Access (Dropdown) ⭐ NEW      │
└──────────────┬───────────────────────┘
               │ For staff only
               ▼
        ┌─────────────────┐
        │ BloodStockManager│
        │    Component    │
        └────────┬────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
    ▼            ▼            ▼
┌────────┐ ┌──────────┐ ┌──────────┐
│ Grid   │ │  +/- or  │ │  Save    │
│ Cards  │ │  Direct  │ │  Button  │
│(8 types)│Input     │ │          │
└────────┘ └──────────┘ └──────────┘
    │            │            │
    └────────────┼────────────┘
                 │
                 ▼
        ┌─────────────────┐
        │ localStorage    │
        │ bloodStockData  │
        └─────────────────┘
                 │
                 ▼
        ┌──────────────────┐
        │ Public Blood Bank│
        │ Sees Updated     │
        │ Availability     │
        └──────────────────┘
```

## UI/UX Enhancement Pipeline

```
Component
    │
    ├─ Style: Tailwind classes
    │  └─ Color tokens (primary, accent, etc.)
    │
    ├─ Layout: Flexbox/Grid
    │  └─ Spacing: gap-4, p-5, mb-8
    │
    ├─ Typography: Font weights & sizes
    │  └─ Hierarchy: Bold heading, regular body
    │
    ├─ Visual Effects
    │  ├─ Shadows: shadow-md → shadow-lg
    │  ├─ Rounded: rounded-2xl (24px)
    │  ├─ Gradients: from-primary to-secondary
    │  └─ Borders: border-border (subtle)
    │
    └─ Interactions
       ├─ Hover: scale-105, shadow-lg
       ├─ Transition: 200ms smooth
       └─ Feedback: Visual state changes
```

## Mobile Responsiveness

```
320px - 640px (Mobile)
    └─ Full width containers (px-4)
    └─ Stacked layout (flex-col)
    └─ Large buttons (py-4)
    └─ Single column grids

640px - 768px (Tablet)
    └─ Max-w-md (448px)
    └─ 2-column grids
    └─ Better spacing

768px+ (Desktop)
    └─ Max-w-2xl (672px)
    └─ Centered on screen
    └─ Multi-column layouts
    └─ Enhanced spacing
```

## Accessibility Architecture

```
Component
    │
    ├─ ARIA Labels
    │  └─ All icons described
    │
    ├─ Semantic HTML
    │  └─ <button>, <header>, <main>
    │
    ├─ Color Contrast
    │  └─ 4.5:1 minimum ratio
    │
    ├─ Touch Targets
    │  └─ 44px minimum (56px average)
    │
    ├─ Keyboard Navigation
    │  └─ All elements tab-accessible
    │
    └─ Focus Management
       └─ Clear focus indicators
```

## Performance Optimization

```
Load Time:
├─ Minimal dependencies
├─ Optimized re-renders
├─ CSS transforms (GPU accelerated)
└─ No heavy libraries

Runtime Performance:
├─ Efficient state updates
├─ Memoized components (where needed)
├─ CSS animations (not JS)
└─ Lazy loading (when applicable)

Storage Efficiency:
├─ localStorage: ~5-10 KB
├─ Efficient data structures
└─ No redundant data
```

## Error Handling & Validation

```
User Input
    │
    ├─ Frontend Validation
    │  ├─ Email format
    │  ├─ Phone format
    │  ├─ Required fields
    │  └─ Min/Max lengths
    │
    └─ User Feedback
       ├─ Error messages
       ├─ Loading states
       └─ Success confirmation
```

---

## Summary

**MEDIMITRA 2.0 Architecture is:**

- ✅ **100% Frontend** - All logic in browser
- ✅ **No Backend** - No server required
- ✅ **Storage Only** - localStorage for persistence
- ✅ **Modular** - Reusable components
- ✅ **Accessible** - WCAG AA compliant
- ✅ **Responsive** - Mobile to desktop
- ✅ **Performant** - Fast and smooth
- ✅ **Scalable** - Easy to extend

---

**Version**: 2.0
**Architecture Type**: Client-Side SPA (Single Page App)
**State Management**: React hooks + localStorage
**Styling**: Tailwind CSS + CSS Variables
**Deployment**: Static hosting only (no server needed)
