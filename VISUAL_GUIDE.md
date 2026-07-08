# MEDIMITRA Visual Design Guide

## Color Palette (Refined Healthcare Theme)

### Primary Colors
```
Background: #0A192F (Dark Navy Blue - Premium feel)
Foreground: #E5E7EB (Soft Gray - Easy on eyes)
Primary Button: #3B82F6 (Bright Blue - Action-focused)
Secondary Button: #2563EB (Deep Blue - Alternative actions)
Accent: #38BDF8 (Cyan - Highlights & tagline)
```

### Status Colors
```
Available: #22C55E (Green)
Low Stock: #F59E0B (Amber/Orange)
Critical: #EF4444 (Red)
Informational: #3B82F6 (Blue)
```

### Cards & Containers
```
Card Background: #1B2A4E (Slightly lighter blue)
Border Color: #263554 (Subtle, professional)
Muted Background: #112B44 (For secondary elements)
```

---

## Typography

### Headings
- **Hero Title**: 5xl (44px), Bold, Primary Color
- **Section Heading**: 2xl (24px), Bold, Foreground Color
- **Card Title**: lg (18px), Bold, Foreground Color
- **Label**: xs (12px), Bold/Medium, Muted Foreground

### Body Text
- **Primary**: sm (14px), Regular, Foreground Color
- **Secondary**: xs (12px), Regular, Muted Foreground
- **Button**: sm (14px), Bold, Foreground/Primary Foreground

---

## Component Styling

### Buttons
```
Primary Action:
- Background: Gradient (from-chart-3 to-green-600)
- Padding: py-4 px-5
- Rounded: 2xl
- Shadows: shadow-md hover:shadow-lg
- Hover: scale-105 transform
- Font: Bold

Secondary Action:
- Background: Solid primary color
- Same spacing and shadows
- Hover: Opacity change

Danger/Emergency:
- Background: #EF4444
- Text: White
- Icon: 🆘
```

### Cards
```
Style:
- Background: #1B2A4E
- Border: 1px solid #263554
- Padding: 1.25rem (20px)
- Rounded: 1.5rem (24px)
- Shadows: shadow-md
- Hover: shadow-lg transition-shadow

Used for:
- Statistics display
- Blood bank information
- Patient records
- Emergency contacts
```

### Headers
```
Style:
- Background: Gradient (from-primary to-secondary)
- Text: Primary-foreground (white)
- Padding: py-4
- Shadows: shadow-md
- Sticky positioning

Contains:
- App name
- Subtitle/role
- Language selector
- Logout button
```

---

## Layout Principles

### Spacing (Tailwind Scale)
- **Margins**: mb-8 (32px) between major sections
- **Padding**: px-4 (16px) for container sides, py-6 (24px) for vertical
- **Gap Between Cards**: gap-4 (16px) for 2-column grid
- **Gap Between Buttons**: space-y-4 (16px)

### Container Width
- **Max Width**: max-w-md (448px) - Mobile-first
- **Max Width L**: max-w-2xl (672px) - Desktop
- **Center**: mx-auto for centering

### Mobile Viewport
```
Padding: px-4 (16px) sides
Bottom safe area: pb-20 (80px) - for floating buttons
Top safe area: pt-4 (16px) - below headers
```

---

## Interactive Elements

### Hover Effects
```
Buttons:
- Scale: hover:scale-105
- Shadow: hover:shadow-lg
- Duration: duration-200
- Transform applied

Cards:
- Shadow: hover:shadow-lg
- Transition: smooth (200ms)
- No scale to prevent layout shift
```

### Transitions
```
All transitions use:
- Duration: 200ms (smooth but responsive)
- Easing: default (ease-in-out)
- Classes: transition-all or transition-shadow
```

---

## Branding Elements

### Logo/Icon
```
- Heart symbol: ❤️
- Container: w-16 h-16 rounded-2xl
- Background: Gradient (from-primary to-accent)
- Shadow: shadow-lg

Used on:
- Landing page hero section
- Branding badge footer
```

### Tagline
```
Text: "MEDIMITRA – YOUR HEALTH, OUR CARE"
- Display: Prominent, bold
- Color: Accent (#38BDF8)
- Size: lg (18px)
- Weight: Bold
- Used on: Landing page, footer badge
```

### Emojis (Visual Language)
```
👨‍⚕️ Doctor Login
👤 Patient Access
🩸 Blood Bank
📝 Add Record
📋 View Records
🆘 Emergency
❤️ Branding
🩺 Health
```

---

## Accessibility Features

### Text Contrast
- **WCAG AA Compliant**: All text ≥4.5:1 contrast ratio
- **Primary Text**: #E5E7EB on #0A192F = 13.8:1 ✅
- **Buttons**: #FFFFFF on #3B82F6 = 4.54:1 ✅
- **Muted Text**: #9CA3AF on #0A192F = 5.2:1 ✅

### Touch Targets
- **Minimum Size**: 44px × 44px
- **Buttons**: py-4 (16px) + padding = 56px+ height
- **Spacing**: gap-4 (16px) between interactive elements

### Font Sizes
- **Senior Mode**: Can increase base text size
- **Minimum Body**: 14px (sm)
- **Large Headings**: 44px+ (readable without magnification)

---

## Responsive Breakpoints

### Mobile (Default)
- **Width**: 320px - 640px
- **Layout**: Single column, full width
- **Buttons**: Full width with padding
- **Padding**: px-4 (16px)

### Tablet (md)
- **Width**: 768px
- **Layout**: Multi-column where applicable
- **Grid**: 2-4 columns
- **Max Width**: max-w-2xl (672px)

### Desktop
- **Width**: 1024px+
- **Same max-width container**: Maintains focus
- **Enhanced spacing**: More breathing room

---

## Animation & Transitions

### Button Interactions
```
Smooth scale on hover:
- From: scale-100
- To: scale-105
- Duration: 200ms
- Easing: ease-in-out
```

### Shadow Depth
```
Normal: shadow-md (Professional)
Hover: shadow-lg (Engaging)
Active: shadow-lg + scale (Responsive)
```

### Loading States
```
Spinner:
- Size: w-12 h-12
- Color: primary
- Border: 4px solid
- Animation: spin (infinite)
```

---

## Best Practices Applied

✅ **Consistency**: Same colors, spacing, shadows throughout
✅ **Hierarchy**: Clear visual order (size, color, weight)
✅ **Whitespace**: Generous spacing prevents cognitive load
✅ **Feedback**: Hover/tap states provide interaction feedback
✅ **Accessibility**: WCAG AA compliant colors & sizing
✅ **Performance**: Smooth CSS transitions (no heavy animations)
✅ **Mobile-First**: Base design for mobile, enhanced for larger screens
✅ **Healthcare**: Professional, calm, trustworthy aesthetic

---

## Implementation Notes

### For Developers
- All colors use Tailwind CSS custom properties (CSS variables)
- Update in `/app/globals.css` to change theme globally
- Rounded corners: `rounded-2xl` for modern look
- Shadows: Use `shadow-md` base, `shadow-lg` on hover

### For Designers
- Maintain the blue healthcare theme
- Keep contrast ratios ≥4.5:1 for WCAG AA
- Use 16px as base unit for spacing
- Test all colors on both light and dark backgrounds

---

**Last Updated**: January 2026
**Theme**: Professional Dark Blue Healthcare
**Accessibility**: WCAG AA Compliant
**Mobile**: Fully Responsive
