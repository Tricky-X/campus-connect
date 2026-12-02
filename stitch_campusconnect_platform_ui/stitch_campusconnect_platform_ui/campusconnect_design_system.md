---
name: "CampusConnect Design System"
description: "Clean, high-clarity light-mode UI system for CampusConnect, a campus event discovery and registration platform."
---

## Overview

CampusConnect is a modern, clean web application built for university students to discover campus workshops, hackathons, and club gatherings, inspect event details, and register in seconds. The interface balances crisp academic utility with vibrant student-community energy: generous whitespace on a cool slate canvas (`#F8FAFC`), deep navy typography (`#111827`) for effortless scanning, and electric violet (`#6D5EF8`) reserved for primary actions and active navigation states.

The design style is **Modern Minimalist**: flat tonal elevation, subtle 1px hairline borders, disciplined 8px grid spacing, and clear typographic hierarchy without visual clutter or decorative gradients.

## Colors

The palette anchors on the exact CampusConnect brand and semantic tokens, paired with accessible container tints and slate neutrals for light-mode clarity.

- **Primary (`#6D5EF8`):** Electric Violet used for primary calls-to-action, active filter chips, and active navigation indicators.
- **Background & Surfaces (`#F8FAFC` / `#FFFFFF`):** Light Slate canvas (`#F8FAFC`) behind crisp white (`#FFFFFF`) event cards and containers.
- **Text Hierarchy (`#111827` / `#475569`):** Dark Navy (`#111827`) for headings, event titles, and primary copy; Slate (`#475569`) for metadata, dates, locations, and secondary descriptions.
- **Semantic Status (`#10B981` / `#F97360`):** Emerald Green (`#10B981`) strictly for confirmed registrations and active availability; Coral (`#F97360`) strictly for full-capacity alerts and warnings.

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-hover: "#5543DF"
  primary-container: "#F3EEFF"
  on-primary-container: "#3C22C7"
  surface: "#F8FAFC"
  on-surface: "#111827"
  on-surface-variant: "#475569"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  success: "#10B981"
  on-success: "#054232"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  coral: "#F97360"
  on-coral: "#651717"
  coral-container: "#FFF1EE"
  on-coral-container: "#9A2B1D"
  disabled-bg: "#E2E8F0"
  disabled-text: "#64748B"
```

## Typography

CampusConnect pairs **Wix Madefor Display** for crisp, approachable headings with **Instrument Sans** for clean, highly legible UI labels, event metadata, and body copy. **Spline Sans Mono** is reserved for tabular capacity counts, timestamps, and seat badges.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **Fixed-Max-Width Grid** (`1200px` max container width, centered) on desktop and a single-column **Fluid Grid** on mobile (`16px` horizontal padding). Every spacing value adheres strictly to the **8px grid** (`8px`, `16px`, `24px`, `32px`, `48px`), with `4px` permitted only for tight icon-to-label micro-gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **tonal surface contrast and crisp 1px hairline borders** (`outline-variant: #E2E8F0`) rather than heavy drop shadows. White cards (`#FFFFFF`) sit cleanly on the `#F8FAFC` page canvas with subtle 1px borders and ultra-soft ambient hover elevation (`0 4px 12px rgba(17, 24, 39, 0.05)`).

## Shapes

Corner radii are disciplined and purposeful: **12px (`rounded-md`)** for event cards, detail panels, and confirmation containers; **8px (`rounded`)** for buttons, inputs, and interactive controls; and **full pill (`rounded-full`)** for category filter chips, status badges, and the student email pill.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover transitions on cards, buttons, and filter chips use a `150ms ease-out` color and border shift. No layout-shifting animations or decorative loops are used.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, encouraging, and student-friendly—never corporate or overly casual.
- **Capitalisation:** Sentence case for page headings and descriptions ("Find your next campus experience."); Title Case for event titles, navigation links, and primary button labels ("Explore Events", "Register Now", "View Details →").
- **Terminology:** Always use "Events", "Registrations", and "Seats left" consistently across every screen.
- **Dates & numbers:** Use concise month abbreviations (`Apr 12, 2025` or `12 Nov`) and `tabular-nums` for seat counts and times.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
