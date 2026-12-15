---
version: "alpha"
name: "KRUTIK CHAVDA · Selected work 2019-2027"
description: "KRUTIK CHAVDA is an independent brand studio in Copenhagen. Identity, type and motion for 24 clients, 2019-2027."
colors:
  primary: "#2563EB"
  secondary: "#ECE9E2"
  tertiary: "#7628F3"
  neutral: "#ECE9E2"
  background: "#151515"
  surface: "#ECE9E2"
  text-primary: "#ECE9E2"
  text-secondary: "#ECE9E2"
  border: "#ECE9E2"
  accent: "#2563EB"
typography:
  headline-lg:
    fontFamily: "Inter Tight"
    fontSize: "25px"
    fontWeight: 500
    lineHeight: "31.25px"
    letterSpacing: "-0.012em"
  body-md:
    fontFamily: "Inter Tight"
    fontSize: "14px"
    fontWeight: 400
spacing:
  base: "7px"
  sm: "7px"
  md: "20px"
  lg: "32px"
  gap: "10px"
---

## Overview

- **Composition cues:**
  - Layout: Grid
  - Content Width: Full Bleed
  - Framing: Framed
  - Grid: Strong

## Colors

The color system uses light mode with #2563EB as the main accent and #ECE9E2 as the neutral foundation.

- **Primary (#2563EB):** Main accent and emphasis color.
- **Secondary (#ECE9E2):** Supporting accent for secondary emphasis.
- **Tertiary (#7628F3):** Reserved accent for supporting contrast moments.
- **Neutral (#ECE9E2):** Neutral foundation for backgrounds, surfaces, and supporting chrome.

- **Usage:** Background: #151515; Surface: #ECE9E2; Text Primary: #ECE9E2; Text Secondary: #ECE9E2; Border: #ECE9E2; Accent: #2563EB

## Typography

Typography relies on Inter Tight across display, body, and utility text.

- **Headlines (`headline-lg`):** Inter Tight, 25px, weight 500, line-height 31.25px, letter-spacing -0.012em.
- **Body (`body-md`):** Inter Tight, 14px, weight 400.

## Layout

Layout follows a grid composition with reusable spacing tokens. Preserve the grid, full bleed structural frame before changing ornament or component styling. Use 7px as the base rhythm and let larger gaps step up from that cadence instead of introducing unrelated spacing values.

Treat the page as a grid / full bleed composition, and keep that framing stable when adding or remixing sections.

- **Layout type:** Grid
- **Content width:** Full Bleed
- **Base unit:** 7px
- **Scale:** 7px, 20px, 32px
- **Gaps:** 10px, 20px, 24px

## Elevation & Depth

Depth is communicated through outlined, border contrast, and reusable shadow or blur treatments. Keep those recipes consistent across hero panels, cards, and controls so the page reads as one material system.

Surfaces should read as outlined first, with borders, shadows, and blur only reinforcing that material choice.

- **Surface style:** Outlined
- **Borders:** 1px #ECE9E2

## Shapes

Shapes rely on a tight radius system anchored by 999px and scaled across cards, buttons, and supporting surfaces. Icon geometry should stay compatible with that soft-to-controlled silhouette.

Use the radius family intentionally: larger surfaces can open up, but controls and badges should stay within the same rounded DNA instead of inventing sharper or pill-only exceptions.

- **Corner radii:** 999px

## Do's and Don'ts

Use these constraints to keep future generations aligned with the current system instead of drifting into adjacent styles.

### Do
- Do use the primary palette as the main accent for emphasis and action states.
- Do keep spacing aligned to the detected 7px rhythm.
- Do reuse the Outlined surface treatment consistently across cards and controls.
- Do keep corner radii within the detected 999px family.

### Don't
- Don't introduce extra accent colors outside the core palette roles unless the page needs a new semantic state.
- Don't exceed the detected minimal motion intensity without a deliberate reason.

## Motion

Motion stays restrained and interface-led across text, layout, and scroll transitions. Timing clusters around 250ms and 300ms. Easing favors ease and 1).

**Motion Level:** minimal

**Durations:** 250ms, 300ms, 350ms

**Easings:** ease, 1), cubic-bezier(0.25, 1, 0.5, cubic-bezier(0.34
