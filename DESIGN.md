---
name: Modern Engineering Portfolio
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#434655'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#545f73'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f8'
  on-secondary-container: '#586377'
  tertiary: '#005b7c'
  on-tertiary: '#ffffff'
  tertiary-container: '#00759f'
  on-tertiary-container: '#e1f2ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d8e3fb'
  secondary-fixed-dim: '#bcc7de'
  on-secondary-fixed: '#111c2d'
  on-secondary-fixed-variant: '#3c475a'
  tertiary-fixed: '#c4e7ff'
  tertiary-fixed-dim: '#7bd0ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004c69'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
  code:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-desktop: 48px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style
The design system is built for a professional software engineer's portfolio, emphasizing technical competence and high-trust aesthetics. Drawing heavy inspiration from modern SaaS benchmarks like Linear and Vercel, the style is **Minimalist-Professional**. It focuses on functional elegance, where the quality of the work is highlighted through generous whitespace, precise alignment, and a sophisticated interplay of subtle shadows and borders. 

The emotional response should be one of reliability and "SaaS-grade" quality—communicating that the engineer builds products with the same attention to detail as top-tier engineering teams.

## Colors
The palette is rooted in a "Clean Corporate" aesthetic. The **Primary Blue (#2563EB)** serves as the main action color for links, primary buttons, and active states. The **Secondary Slate (#1E293B)** provides depth for structural elements, while the **Accent Sky (#38BDF8)** is used sparingly for data visualization, badges, or subtle highlights. 

The background is a soft **Off-White (#F8FAFC)** to reduce eye strain compared to pure white, while interactive cards and containers use a pure white surface to pop against the background. Borders should maintain low contrast using a soft slate-grey to define structure without adding visual noise.

## Typography
This design system utilizes a trio of contemporary sans-serifs to establish a high-end tech vibe. **Hanken Grotesk** is used for headlines to provide a sharp, modern editorial feel with tight letter-spacing. **Inter** handles the body copy, ensuring maximum readability across all screen sizes. **Geist** is employed for labels, UI elements, and code snippets to inject a precise, developer-centric aesthetic.

The type hierarchy is "Top-Heavy," with large display sizes to make bold statements in the hero section, scaling down to highly legible, well-spaced body text for project descriptions and blog posts.

## Layout & Spacing
The layout follows a **12-column fluid grid** for desktop, transitioning to a **4-column grid** for mobile devices. 

- **Desktop (1200px+):** 12 columns with 24px gutters. Use 120px vertical gaps between major sections to emphasize the minimalist "Vercel-like" openness.
- **Tablet (768px - 1199px):** 8 columns. Margins shrink to 32px.
- **Mobile (< 767px):** 4 columns. Margins shrink to 20px. 

Horizontal alignment is critical; technical content and project grids should align strictly to the grid lines. Use "Stack" spacing (multiples of 8px) for internal component padding to maintain a rhythmic, systematic feel.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Ambient Shadows**. Instead of heavy shadows, this design system uses 1px borders in a soft neutral color (#E2E8F0) to define containers. 

When an element requires elevation (like a project card on hover), use a very diffused, low-opacity shadow: `0px 10px 30px rgba(15, 23, 42, 0.05)`. This creates a subtle "lift" effect without breaking the minimalist aesthetic. Background blurs (backdrop-filter) should be applied to navigation bars to create a glass-like transparency as the user scrolls, maintaining a sense of spatial context.

## Shapes
The design system uses a very intentional **Rounded (2)** shape language, specifically targeting "2xl" (1.5rem / 24px) for major containers and cards to give the UI a soft, approachable, yet premium feel.

- **Primary Containers/Cards:** 24px (1.5rem)
- **Buttons & Input Fields:** 8px (0.5rem)
- **Badges/Chips:** Full pill-shape for technical tags.

## Components

### Buttons
- **Primary:** Solid #2563EB with white text. 8px border radius. Subtle inner-glow on hover.
- **Secondary:** Ghost style. #F8FAFC background with a 1px #E2E8F0 border. Text in #1E293B.

### Cards (Project/Work)
Cards are the hero of the portfolio. White background, 24px corner radius, 1px light border. On hover, the border color shifts to the primary blue and the subtle ambient shadow appears. Padding should be generous (32px).

### Chips & Tags
Used for tech stacks (e.g., "React", "TypeScript"). Use the `label-md` typography. Background #F1F5F9, text #475569. No border, 100px radius.

### Input Fields
Minimalist line-based or lightly boxed fields. 8px radius. Use #2563EB for the focus ring (2px offset).

### Code Blocks
Inspired by developer tools. Dark background (#0F172A), Geist Mono font, 12px padding, 8px radius. Syntax highlighting should use the Primary and Accent colors.

### Navigation Bar
Sticky top, semi-transparent white background with a `backdrop-filter: blur(10px)`. Bottom border only (1px #E2E8F0).