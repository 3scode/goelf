---
name: GoElf Travel System
colors:
  surface: '#f7faf5'
  surface-dim: '#d8dbd6'
  surface-bright: '#f7faf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4ef'
  surface-container: '#ecefea'
  surface-container-high: '#e6e9e4'
  surface-container-highest: '#e0e3df'
  on-surface: '#181d1a'
  on-surface-variant: '#3f4943'
  inverse-surface: '#2d312e'
  inverse-on-surface: '#eef2ed'
  outline: '#6f7a72'
  outline-variant: '#bfc9c1'
  surface-tint: '#1c6b4b'
  primary: '#005135'
  on-primary: '#ffffff'
  primary-container: '#1b6a4a'
  on-primary-container: '#9be7bf'
  inverse-primary: '#8bd6af'
  secondary: '#3d627c'
  on-secondary: '#ffffff'
  secondary-container: '#b9dffd'
  on-secondary-container: '#3e637d'
  tertiary: '#733132'
  on-tertiary: '#ffffff'
  tertiary-container: '#904848'
  on-tertiary-container: '#ffcbc9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a6f3ca'
  primary-fixed-dim: '#8bd6af'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#a6cbe9'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#244a64'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#ffb3b1'
  on-tertiary-fixed: '#3c070b'
  on-tertiary-fixed-variant: '#743233'
  background: '#f7faf5'
  on-background: '#181d1a'
  surface-variant: '#e0e3df'
typography:
  h1:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  h3:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 24px
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  currency-display:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '800'
    lineHeight: 28px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  h1-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 24px
---

## Brand & Style

This design system is built upon the **Material Design 3 (M3)** framework, tailored specifically for the Indonesian group travel market. The brand personality is **reliable, efficient, and community-focused**, reflecting the nature of "Elf" minibus travel which is a staple of Indonesian regional transit.

The visual style follows a **Corporate Modern** aesthetic with a strong emphasis on utility and clarity. It utilizes the M3 "Adaptive Layout" principles to ensure a seamless experience from booking on a mobile device to managing passenger manifests on larger screens. The primary green is derived from the logo to instill brand recognition and trust, while the secondary slate blue provides a grounded, professional contrast.

**Design Principles:**
- **Navigation-First:** Large touch targets and clear wayfinding for users often on the move.
- **Local Context:** All copy and currency formatting must adhere to Indonesian standards (Bahasa Indonesia and Rupiah).
- **Live State Awareness:** Using motion and tonal shifts to indicate real-time transportation status.

## Colors

The palette is anchored by "Elf Green," a high-saturation professional green that signals movement and growth. 

### Usage Guidelines
- **Primary:** Reserved for the main call-to-action (CTA) like "Pesan Sekarang" (Book Now) and active navigation states.
- **Secondary:** Used for supporting UI elements, secondary buttons, and category chips.
- **Surface & Background:** The light mode uses a "Tinted Bone" background (#F7F8F5) to reduce glare while maintaining a clean, modern feel.
- **Functional Colors:** Error, Warning, and Success colors follow M3 standard semantic ranges but are adjusted for high legibility against the system's specific background tints.

## Typography

The design system uses **Inter** for all roles to ensure maximum readability across different screen resolutions. Inter's neutral but modern personality fits the utilitarian nature of transportation.

### Special Formatting
- **Currency (IDR):** Prices must use the `currency-display` role which forces **Tabular Figures** (`tnum`). This ensures that prices align perfectly in lists or tables. Example: `Rp 150.000`.
- **Language:** All typography should be tested for Indonesian word lengths, which are often longer than English equivalents (e.g., "Transportation" vs "Transportasi").
- **Hierarchy:** Use H1 for screen titles, H2 for section headers, and H3 for card titles.

## Layout & Spacing

The design system employs a **Fluid Grid** system based on an 8px root unit.

- **Mobile:** 4-column grid with 16px side margins.
- **Tablet:** 8-column grid with 24px side margins.
- **Desktop:** 12-column grid with a maximum content width of 1280px.

### Layout Philosophy
Transportation data—such as seat availability and departure times—should be organized in high-density cards. Use `spacing-md` (16px) for the standard gap between related elements and `spacing-lg` (24px) for distinct content blocks.

## Elevation & Depth

In accordance with Material Design 3, this system uses **Tonal Elevation** primarily, supplemented by drop shadows for interactive components.

- **Level 1 (Surface):** Default card state. Low-opacity subtle shadow to separate from background.
- **Level 3 (Hover/Focus):** Used when a user interacts with a trip card. The card should "lift" using a higher blur radius shadow.
- **Level 5 (Modals/Overlays):** Used for bottom sheets (common in mobile booking) and dialogs.

**Shadow Character:**
Shadows should be soft and slightly tinted with the secondary color (#395E78) at 8-12% opacity to maintain a cohesive color story rather than using pure black.

## Shapes

The shape language balances friendliness with structural integrity.

- **Small (8px):** Used for input fields, checkboxes, and small utility buttons.
- **Medium (12px):** The standard radius for trip cards, passenger detail containers, and images.
- **Large (20px):** Reserved for large surface containers like bottom sheets or prominent "Promosi" (Promotion) banners.
- **Full (999px):** Exclusively for "Pills"—chips, tags, and the primary Floating Action Button (FAB).

## Components

### Buttons
- **Primary Button:** Filled with #1B6A4A. White text. 999px radius. Press state scales to 0.97.
- **Secondary Button:** Outlined or Tonal using #395E78.

### Inputs & Selectors
- **Input Fields:** 8px radius. Use floating labels (M3 style). On error, the border shifts to #BA1A1A with a "Wajib diisi" (Required) caption.
- **Checkboxes/Radios:** Use the Primary Green for active states.

### Cards
- **Trip Card:** Features the vehicle type, departure time (H3), and price (Currency-Display). 12px radius. On hover/press, apply the "Card Lift" elevation.

### Icons
- **Material Symbols Outline:** 24px default size. Use "Directions Bus" for Elf units, "Schedule" for departure times, and "Person" for passenger count.

### Motion & Animation
- **Logo Pulse:** The GoElf logo on splash/loading screens should pulse gently every 3 seconds.
- **Live Status:** For "Sedang di Jalan" (On the way) status, use a 1.2s rhythmic pulse dot in Primary Green.
- **Interaction:** All clickable elements must respond with a subtle scale-down (0.97) to provide tactile feedback.

### Localization
- **Date Format:** DD MMM YYYY (e.g., 20 Okt 2023).
- **Time Format:** HH:MM WIB/WITA/WIT.
- **Currency:** Prefix with "Rp " and use a period as a thousands separator (e.g., Rp 2.500.000).