---
name: Etno Macedonia
description: A bilingual home for the Macedonian community in Australia — culture, faith, kitchen, kids and events, printed on warm paper.
colors:
  cream: "#fdf6ef"
  paper: "#fffaf5"
  sand: "#fbf1e1"
  line: "#ecdccc"
  white: "#ffffff"
  ink: "#2d1d18"
  muted: "#5c4842"
  night: "#3a1512"
  wine: "#8e1520"
  wine-deep: "#6f0f18"
  wine-ink: "#7a1119"
  gold: "#c99a3b"
  gold-soft: "#e7c886"
  gold-ink: "#8a6420"
  ok: "#2e7d4f"
  ok-bg: "#e6f3ea"
  no: "#a8323a"
  no-bg: "#fbeaea"
  k-gorjan: "#a5481a"
  k-mila: "#b23a63"
  k-gorazd: "#13756a"
  k-stefan: "#2b5c9c"
typography:
  display:
    fontFamily: "Playfair Display, Times New Roman, Georgia, serif"
    fontSize: "clamp(32px, 4.4vw, 48px)"
    fontWeight: 600
    lineHeight: 1.1
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(24px, 2.6vw, 32px)"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  kid:
    fontFamily: "Nunito, Trebuchet MS, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
components:
  button-primary:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.wine-deep}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.wine}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "24px"
  note:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
---

# Design System: Etno Macedonia

## Overview

**North star: the folk print on warm paper.** The site should feel like something printed at home and carried abroad: a parish calendar, a family recipe card, a programme from a folk evening. Cream paper, deep wine ink, gold used sparingly the way gold leaf is used on an icon — only where something matters.

The best pages on the site already show the direction: the fasting calendar (#kalendar), the interview (#int-kitanoski), the recipe pages and the dictionary. New work copies *them*, not a generic "card grid".

Audience: Macedonian families in Australia. Grandparents reading Macedonian on a phone, busy parents, kids, and teenagers who read English. Everything is bilingual (MK / EN). The country is always **Macedonia / Македонија**.

Anti-references: SaaS landing pages, feature grids of icon + title + text, stock "heritage" templates, 3D gloss, gradients as decoration.

The tokens live in `web/src/styles/base.css` `:root`. **That is the only place a raw colour, font or size value may be written.** Everywhere else uses `var(--…)`.

## Colors

Two families and a status pair. Nothing else.

- **Paper** — `--cream` is the page. `--paper` is a raised surface (forms, panels). `--sand` is a tinted block (notes, quotes, the selected row). `--line` is every hairline. `--white` only for inputs and text on wine.
- **Ink** — `--ink` for body text, `--muted` for secondary text (still ≥7:1 on cream), `--night` for dark bands, photo overlays and as the base of every shadow.
- **Wine** — the brand. `--wine` for actions and links, `--wine-deep` for hover/pressed and dark bands, `--wine-ink` for headings.
- **Gold** — meaning only: today, verified, the rule under the masthead, the separator between dance names. `--gold-ink` when gold must be readable as text. Gold is never a decorative top or side border on a card.
- **Status** — `--ok`/`--ok-bg`, `--no`/`--no-bg`. Never invent another green or red.
- **Kids** — one colour per hero (`--k-gorjan`, `--k-mila`, `--k-gorazd`, `--k-stefan`), used only on kids' pages through `--kc`.

Transparency is written as `color-mix(in srgb, var(--token) N%, transparent)`, never as a new `rgba()` value.

## Typography

Four families, each with one job:

| Token | Family | Job |
|---|---|---|
| `--display` | Playfair Display | Headings, names (of dances, dishes, people), buttons |
| `--body` | Lora | Reading text |
| `--ui` | Golos Text | Labels, dates, numbers, forms, captions |
| `--kid` | Nunito | Kids' pages only |

Cinzel is retired; `--mark` now points at `--display`.

**Seven sizes. Use the token, never a pixel value:**

| Token | Size | Use |
|---|---|---|
| `--fs-1` | 14px | Captions, credits, small labels. **The floor: nothing on the site is smaller.** |
| `--fs-2` | 15px | Secondary text, UI controls |
| `--fs-3` | 17px | Body |
| `--fs-4` | 20px | Lead text, item names |
| `--fs-5` | 24px | Subheads |
| `--fs-6` | 24–32px fluid | Section headings (h2) |
| `--fs-7` | 32–48px fluid | Page titles (h1) |

The only exceptions are the hero display numbers on the home and calendar mastheads (54–64px), which stay hand-set.

Rules: reading measure 60–70ch (`max-width: 65ch`). Headings use `text-wrap: balance`. **No eyebrows**: no small uppercase letter-spaced label above a heading — the heading carries itself. Uppercase is allowed only for calendar weekday headers and dictionary part-of-speech tags, where it is data. Numbers in tables and calendars use `font-variant-numeric: tabular-nums`.

## Layout

- Container: `.wrap`, max 1240px, 16px side padding (plus safe areas).
- **Spacing scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64** (`--s-1` … `--s-8`). No 11, 13, 22, 26 or 38.
- Rhythm: tight inside a group (8–12), generous between groups (32–48), more space above a heading than below it.
- Breakpoints: 560 (phone), 760 (two-column collapses), 900 (nav), 1140 (wide). Don't add new ones.
- Two-column editorial rows (label column 5fr, content 7fr) are the default for "a region / a group and its items". They stack below 760px.

## Elevation & Depth

Mostly flat. Paper sits on paper, separated by `--line` hairlines and tone (`--cream` → `--paper` → `--sand`), not by shadow.

Three shadows, all warm and offset:

- `--sh-1` — resting raised elements (a photo card, the search box).
- `--sh-2` — hover and open menus.
- `--sh-3` — dialogs, the search palette, the lightbox.

Never a zero-offset glow, never a hard offset block shadow.

## Shapes

Four radii: `--r-sm` 6px (inputs, small tags, calendar cells), `--r` 12px (panels, photos, notes), `--r-lg` 20px (large photos, kids' surfaces), `--r-pill` (buttons, chips, language toggle). Circles (`50%`) for avatars only.

Borders are 1px `--line`. A coloured border thicker than 1px on one side of a box is not allowed.

## Components

**Lists before cards.** The default container for a set of items is a typeset list with hairline separators, not a grid of boxes:

- **Definition list** (`.defs`) — name in display type, description below, a hairline on top. Used for instruments and crafts.
- **Region row** (`.reg`) — the group's name, places and character on the left; on the right, items that have a description get a heading and a paragraph (`.dance`), and items that are only names run inline as a list separated by gold middots (`.names`). Used for dances; reuse it for parishes by state.
- **Photo card** — only when there is a real photo. Image first, title, one line. No icon tiles.
- **Feature block** — one per page at most: the item with the most to say, set large.
- **Note** (`--sand`, `--r`) — for "Talk about it", tips for parents, quotes. No side stripe.
- **Buttons** — pill, wine fill for the one primary action, paper with wine text for the rest. One primary per view.
- **Inputs** — visible label above the field, never placeholder-only.

**Empty content is hidden, not boxed.** If a section, card or item has no content yet, it doesn't render. Never ship "coming soon" boxes.

**Ornament** (`.divorn`) appears only on the prayer pages, where it belongs. Page headers don't get one.

**Motion**: ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), 150–350ms, from an already-visible state. No bounce/overshoot curves. Respect `prefers-reduced-motion`.

## Do's and Don'ts

**Do**
- Write every colour, size, radius, shadow and spacing value as a token.
- Let a group with unequal content look unequal: a paragraph where there's a story, a name where there's only a name.
- Show the real thing: a photo of the filigree, a sound clip of the kaval, the rhythm of 7/8.
- Keep both languages equally finished.
- Use the fasting calendar and the interview pages as the quality bar.

**Don't**
- Don't put every item in an identical box. Don't put a gold or coloured stripe on top or on the side of a box.
- Don't add an uppercase eyebrow above a heading.
- Don't write a raw hex, `rgba()` or pixel font size outside `base.css :root`.
- Don't add a fifth font, an eighth text size, or a new cream.
- Don't use emoji as icons, or gradients as decoration.
- Don't end every page with the same boilerplate; give a section its own ending.
- Don't write "North Macedonia".
