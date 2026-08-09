---
name: GoElf Logistics
colors:
  surface: '#f7faf5'
  surface-dim: '#d8dbd6'
  surface-bright: '#f7faf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4ef'
  surface-container: '#ecefe9'
  surface-container-high: '#e6e9e4'
  surface-container-highest: '#e0e3de'
  on-surface: '#191d1a'
  on-surface-variant: '#3f4943'
  inverse-surface: '#2d312e'
  inverse-on-surface: '#eff2ec'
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
  tertiary: '#5e4000'
  on-tertiary: '#ffffff'
  tertiary-container: '#7c5600'
  on-tertiary-container: '#ffcf80'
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
  tertiary-fixed: '#ffdeab'
  tertiary-fixed-dim: '#ffba31'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5f4100'
  background: '#f7faf5'
  on-background: '#191d1a'
  surface-variant: '#e0e3de'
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
  data-display:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '800'
    lineHeight: 28px
    letterSpacing: -0.02em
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
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
The design system for this specialized transport service is built on the pillars of **reliability, transparency, and local efficiency**. It leverages a **Corporate / Modern** aesthetic, specifically evolving the Material 3 specification to feel more grounded and utility-focused for the Indramayu region. 

The UI communicates a "tech-forward" local service through precise geometry, high-contrast utility areas, and a clean, spacious layout that prioritizes functional data (pricing, availability, and routing) over decorative elements. The emotional response should be one of confidence and ease, reassuring users that their logistical needs are handled by a professional, systematic operator.

## Colors
The palette is rooted in an **Emerald Green** that symbolizes both the agricultural heritage of Indramayu and the professional "green light" of logistics. 

- **Primary Interaction:** Use `#1B6A4A` for all main actions. In hover states, darken to `#155531`.
- **Secondary Logic:** Use the **Slate Blue** for secondary utilities like filtering, map overlays, or informational chips.
- **Surface Strategy:** In Light Mode, use the subtle Green-tinted Grey (`#F7F8F5`) for the main canvas to reduce eye strain, reserving pure white for cards and input containers.
- **Dark Mode:** Surfaces transition to a deep forest-charcoal (`#141C17`), ensuring the primary green remains accessible and vibrant.

## Typography
**Inter** is utilized for its exceptional legibility in data-heavy environments. 

- **Numerical Integrity:** For pricing, timestamps, and vehicle capacities, use the `data-display` style. This must utilize `tabular-nums` (tnum) to ensure numbers align vertically in lists and tables, facilitating quick price comparisons.
- **Hierarchy:** H1 is reserved for page titles (e.g., "Confirm Booking"), while H3 is the standard for card titles and section headers.
- **Readability:** Body text uses a standard 1.5x line height to ensure clarity during mobile use in varying lighting conditions outdoors.

## Layout & Spacing
This design system uses a **Fluid Grid** model with a hard 4px baseline rhythm.

- **Mobile (0-599px):** 4-column grid, 16px margins, 16px gutters.
- **Tablet (600-1023px):** 8-column grid, 24px margins, 16px gutters.
- **Desktop (1024px+):** 12-column grid, 32px margins (or max-width container of 1280px), 24px gutters.
- **Vertical Spacing:** Elements within a card should use `sm` (8px) spacing, while sections on a page should use `lg` (24px) or `xl` (48px) to create clear visual separation.

## Elevation & Depth
The system follows a tiered elevation model to represent physical "stacking" of logistical information.

- **Level 0 (Flat):** Used for background and non-interactive decorative elements. Use a 1px border (`#DBE0DC`) instead of a shadow.
- **Level 1 (Card Default):** A very soft, diffuse shadow (4px blur, 4% opacity) used for standard content cards.
- **Level 3 (Interactive/Hover):** Applied when a user hovers over a vehicle card or interaction point. Increases to 12px blur, 8% opacity.
- **Level 5 (Modals/Pickers):** Reserved for high-priority temporary UI like date pickers or booking confirmations, using a 24px blur with a slight tint of the primary color in the shadow.

## Shapes
Shapes follow a structured rounding scale to differentiate between utility and containers.

- **8px (Small):** Use for input fields, checkboxes, and small action buttons.
- **12px (Medium):** The standard for vehicle cards, informational banners, and list items.
- **20px (Large):** Reserved for top-level containers, bottom sheets, and large modal surfaces.
- **Pill (999px):** Exclusively for status tags (e.g., "Available", "In Transit") and primary floating action buttons.

## Components
Consistent component behavior ensures a "Reliable" brand feel.

- **Buttons:** Primary buttons use a solid `#1B6A4A` fill. Secondary buttons use an outline of the same color. On press, all buttons must scale to `0.97` to provide tactile haptic-like feedback.
- **Input Fields:** Use Material 3 "Outlined" style with a 12px corner radius. Labels should transition to the top border on focus.
- **Cards:** Vehicle cards must feature a "Lift" effect on hover (transition from Level 1 to Level 3 elevation).
- **Status Indicators:** Live tracking markers must include a **Pulse Dot** (1.2s ease-in-out) to indicate real-time data flow.
- **Data Loading:** Use a shimmer skeleton that mimics the final card layout. Avoid "Spinners" for content areas; reserve spinners only for processing payments.
- **Price Displays:** Whenever a price changes (e.g., adding insurance), use a **Count-up animation** to emphasize transparency in cost calculation.
- **Icons:** Use **Material Symbols Outline** at a standard 24px size with a 2px stroke weight to maintain a clean, technical look.