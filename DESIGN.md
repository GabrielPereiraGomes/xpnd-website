---
name: XPND Website
description: Bilingual executive AI implementation advisory, custom team training, and free open AI Academy for 3–30 person companies (Global & Brazil).
world: xpnd-mineral-editorial
colors:
  bright-snow: "#F9F8F6"
  warm-surface: "#F3EFEA"
  pure-white: "#FFFFFF"
  pale-oak: "#D4C0AC"
  warm-sand: "#E5D4C0"
  deep-taupe: "#8B746B"
  espresso-taupe: "#5E4B43"
  carbon-ink: "#1A1817"
  alabaster-grey: "#DFDDDA"
  mineral-grey: "#5C5A58"
  moss-mineral: "#3F6A58"
  moss-light: "#7CC9A8"
  mineral-amber: "#B57B3A"
  mineral-terracotta: "#A8443A"
typography:
  display:
    fontFamily: "\"Plus Jakarta Sans\", Inter, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.35rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  editorialAccent:
    fontFamily: "\"Playfair Display\", Georgia, serif"
    fontStyle: "italic"
    fontWeight: 500
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  mono:
    fontFamily: "\"Geist Mono\", monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.02em"
rounded:
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.bright-snow}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.espresso-taupe}"
    textColor: "{colors.bright-snow}"
  button-secondary:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
---

## Overview

XPND uses a warm editorial mineral design system (**Brand Book Mineral v2.0**) pairing Apple-like spatial calm and typographic clarity with Swiss mineral surfaces. Every pattern rejects "AI slop" (no neon gradients, no cyber/rocket/sparkles cliches, no nested SaaS cards inside cards).

## Colors

- **Bright Snow (`#F9F8F6`)**: Default page canvas (~70% area).
- **Warm Surface (`#F3EFEA`)**: Subtle section alternation (~15% area).
- **Carbon Ink (`#1A1817`)**: Primary ink (14.16:1 over Bright Snow), primary buttons, and dark workspace/code frames.
- **Deep Espresso Taupe (`#5E4B43`)**: Accessible accent text and links on light backgrounds (7.82:1 contrast — WCAG AAA).
- **Deep Taupe (`#8B746B`)**: Strictly reserved for structural hairlines, subtle icons, or large >=24px display text; never used for small body/eyebrow copy on light backgrounds.
- **Mineral Grey (`#5C5A58`)**: Muted secondary body text (6.65:1 over Bright Snow). Inside Carbon Ink containers, use `#C4BEB7` / `#F9F8F6` (high AA/AAA legibility).
- **Moss Mineral (`#3F6A58` light / `#7CC9A8` dark)**: Semantic active/verified states.

## Typography

- `Plus Jakarta Sans` (600, 700, 800) exclusively for headings, controls, and brand marks (`text-wrap: balance`).
- `Playfair Display Italic` (500 italic) used sparingly for key editorial emphasis phrases.
- `Inter` (400, 500, 600) applied on `body` and all paragraph copy (`text-wrap: pretty`, 15px–16px floor, `max-w-[65ch]`).
- `Geist Mono` (400, 500, 600) strictly for numeric metrics, telemetry tags, durations, and interactive course exercises (`tabular-nums`, >=12px UI floor).

## Layout

- Balanced single-direction flow: Hero -> System Architecture -> Method & Adoption -> Privacy (GDPR & LGPD) -> Engagement Formats -> Free AI Academy -> Specialist & Scenarios -> FAQ -> Diagnostic CTA -> Footer.
- Responsive spacing from 320px to 2560px with zero horizontal overflow (`overflow-x: clip`, `touch-action: pan-y`).
- Sequential heading levels (`h1 -> h2 -> h3`, zero skipped levels).

## Elevation & Depth

- Use tonal shifts (`#F9F8F6` <-> `#F3EFEA`) and 1px hairline dividers (`rgba(26, 24, 23, 0.08)` or `rgba(255, 255, 255, 0.10)`) instead of stacking bordered cards inside bordered cards (`nested-cards` banned).
- Soft ambient shadow tokens on standalone cards (`0 12px 32px -4px rgba(26, 24, 23, 0.06)`).

## Shapes

- Concentric border radii (`outerRadius = innerRadius + padding`).
- Pill geometry (`9999px`) reserved for navigation capsules, primary CTAs, and language selector.

## Components

- **Header**: Floating capsule with official flat Carbon Ink mark (`xpnd_flat_carbon.svg` for `<120px` scale per Brand Book v2.0), section links + Academy link, crisp inline-SVG `EN` / `PT (Brazil)` language switcher, and primary CTA.
- **Hero Stage**: Bilingual lockup ending statically on `XPND.Company`, executive value proposition, dual CTA, and flattened live workspace showcase with explicit Play/Pause control.
- **Spotkit SVGs**: Deterministic 0.5px-stroke editorial diagrams on warm paper palette (`#F7F5F2`, `#B9B1A4`, `#5E4B43`, `#3F6A58`).
- **XPND Academy**: Catalog of free courses + lesson workspace featuring video player, Summary/Transcript toggle, Key Takeaways, and hands-on practical exercises below.

## Do's and Don'ts

- **Do**: Animate only compositor properties (`transform`, `opacity`), keep UI transitions `<250ms` with `cubic-bezier(0.23, 1, 0.32, 1)`, include `:active { transform: scale(0.97) }` globally for touch and pointer, and honor `prefers-reduced-motion`.
- **Don't**: Expose pricing tables publicly, use `transition: all`, preload multi-megabyte animated hero files for thumbnail icons, use `<Sparkles />` icons, or nest bordered cards inside cards.
