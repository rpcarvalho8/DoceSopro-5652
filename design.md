# Doce Sopro — Design Guide

## Brand
- **Name:** Doce Sopro
- **Tagline:** Celebrar nunca soube tão bem.
- **Location:** Porto, Portugal
- **Type:** Luxury event creation & design (weddings, baptisms, elegant parties)

## Color Palette
```css
--nude: #EEF2EE
--bege: #E0EAE3
--rose: #1d3326        /* primary dark green */
--rose-light: #c8d9ce  /* soft sage */
--rose-deep: #162a1e   /* deep forest */
--cream: #F7FAF8       /* background */
--white: #FFFFFF
--ink: #0f1f16
--muted: #6A7D71
--border: rgba(29,51,38,0.15)
```

## Typography
- **Serif (headings/display):** EB Garamond — elegant, editorial
- **Sans (body/UI):** Jost (weight 200–400) — minimal, refined
- **Headings:** large, light weight (300–400), italic accents
- **Body:** 14–15px, weight 300, line-height 1.8–1.9

## Layout
- Max width: 1200px centered
- Generous padding: 60px sides, 100–130px vertical sections
- Asymmetric grids, overlapping elements
- Section labels: 10px uppercase, letter-spacing 0.32em, with line prefix

## Motion
- Reveal on scroll: opacity 0 → 1, translateY 28px → 0
- Transition: 0.9s cubic-bezier(0.22, 1, 0.36, 1)
- Stagger delays: 0.1s, 0.22s, 0.36s
- Hero: stagger fadeUp + scroll indicator pulse

## Components Style
- Buttons: minimal, uppercase, letter-spaced, transparent border or solid
- Cards: flat, hover underline accent (2px bottom border scaleX)
- Images: slight desaturation (saturate 0.75–0.85), scale on hover
- Badges: circular, serif numerals
- Forms: minimal, bottom-border inputs, no boxes

## Voice & Tone
- Portuguese (PT-PT)
- Warm, poetic, premium
- "Cada detalhe conta uma história de amor"
