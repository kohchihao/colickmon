# PokéCard Maker — Style Guide

A comprehensive reference for the visual design system, color tokens, typography, component patterns, and layout conventions used throughout the PokéCard Maker application.

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
   - [Application Theme Tokens](#application-theme-tokens)
   - [Card Type Colors](#card-type-colors)
   - [Frame Color Palettes](#frame-color-palettes)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Card Anatomy](#card-anatomy)
6. [Component Patterns](#component-patterns)
7. [Animation & Effects](#animation--effects)
8. [Accessibility](#accessibility)
9. [Export Specifications](#export-specifications)

---

## Design Philosophy

The PokéCard Maker follows these core principles:

- **Dark Game-UI Theme** — A deep navy backdrop with amber gold accents evokes the feel of a collector's interface or trading card album.
- **Playful but Polished** — Rounded corners, soft shadows, and a friendly type system keep the tone light without sacrificing visual quality.
- **Mobile-First** — All layouts start from a single-column structure and expand on larger screens.
- **Export-Ready** — The card component uses inline styles to ensure pixel-perfect PNG output via `html-to-image`.

---

## Color System

### Application Theme Tokens

All semantic colors are defined in `app/globals.css` using the OKLCH color space for perceptually uniform adjustments.

| Token                  | OKLCH Value             | Hex Equivalent | Usage                          |
| ---------------------- | ----------------------- | -------------- | ------------------------------ |
| `--background`         | `oklch(0.13 0.015 250)` | `#0f172a`      | Page background (deep navy)    |
| `--foreground`         | `oklch(0.96 0.005 250)` | `#f8fafc`      | Primary text color             |
| `--card`               | `oklch(0.18 0.015 250)` | `#1e293b`      | Card/panel backgrounds         |
| `--card-foreground`    | `oklch(0.96 0.005 250)` | `#f8fafc`      | Text on card surfaces          |
| `--primary`            | `oklch(0.75 0.155 80)`  | `#f59e0b`      | Amber gold — buttons, links    |
| `--primary-foreground` | `oklch(0.1 0 0)`        | `#0a0a0a`      | Text on primary elements       |
| `--secondary`          | `oklch(0.22 0.015 250)` | `#334155`      | Slightly lighter panel bg      |
| `--muted`              | `oklch(0.22 0.015 250)` | `#334155`      | Muted backgrounds              |
| `--muted-foreground`   | `oklch(0.62 0.01 250)`  | `#94a3b8`      | Subdued text (captions, hints) |
| `--border`             | `oklch(0.26 0.012 250)` | `#3f4e63`      | Borders and dividers           |
| `--ring`               | `oklch(0.75 0.155 80)`  | `#f59e0b`      | Focus ring color (amber)       |
| `--destructive`        | `oklch(0.577 0.245 27)` | `#dc2626`      | Error states                   |
| `--radius`             | `0.5rem` (8px)          | —              | Base border-radius             |

### Card Type Colors

Each Pokémon-style type has a distinct color palette defined in `lib/card-config.ts`:

| Type      | Primary Color | Text Color | Symbol | Weakness  | Resistance |
| --------- | ------------- | ---------- | ------ | --------- | ---------- |
| Fire      | `#ef4444`     | `#7f1d1d`  | 🔥      | Water     | Grass      |
| Water     | `#3b82f6`     | `#1e3a5f`  | 💧      | Lightning | Fire       |
| Grass     | `#22c55e`     | `#14532d`  | 🍃      | Fire      | Water      |
| Lightning | `#eab308`     | `#713f12`  | ⚡      | Fighting  | Metal      |
| Psychic   | `#a855f7`     | `#581c87`  | 🔮      | Darkness  | Normal     |
| Normal    | `#94a3b8`     | `#334155`  | ⭐      | Fighting  | —          |
| Fighting  | `#f97316`     | `#7c2d12`  | 👊      | Psychic   | Fighting   |
| Darkness  | `#6366f1`     | `#312e81`  | 🌑      | Psychic   | Normal     |

### Frame Color Palettes

Eight unique frame themes provide variety. Each frame includes:

- `outerBg` — The outer card border/glow color
- `cardBg` — Main card body background
- `headerBg` — Name/HP row background
- `innerBorderColor` — Interior border accent
- `textColor` — Primary text
- `subtitleColor` — Secondary/italic text
- `skillBg` — Skill row background
- `footerBg` — Weakness/resistance row background

#### Classic (Default)
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#2563eb` |
| Card Background   | `#dbeafe` |
| Header Background | `#bfdbfe` |
| Inner Border      | `#60a5fa` |
| Text Color        | `#1e3a5f` |
| Subtitle Color    | `#3b5a82` |

#### Gold Rare
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#b45309` |
| Card Background   | `#fef9c3` |
| Header Background | `#fde68a` |
| Inner Border      | `#fbbf24` |
| Text Color        | `#713f12` |
| Subtitle Color    | `#92400e` |

#### Dark Matter
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#4338ca` |
| Card Background   | `#0f0c29` |
| Header Background | `#1e1b4b` |
| Inner Border      | `#6366f1` |
| Text Color        | `#e0e7ff` |
| Subtitle Color    | `#a5b4fc` |
| `isDark: true`    |           |

#### Holo Prism
| Property          | Value                       |
| ----------------- | --------------------------- |
| Outer Background  | Rainbow gradient (animated) |
| Card Background   | `#fdf4ff`                   |
| Header Background | `#fce7f3`                   |
| Inner Border      | `#d946ef`                   |
| Text Color        | `#1e1b4b`                   |
| Subtitle Color    | `#6b21a8`                   |
| `isHolo: true`    |                             |

#### Mossy
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#15803d` |
| Card Background   | `#dcfce7` |
| Header Background | `#bbf7d0` |
| Inner Border      | `#4ade80` |
| Text Color        | `#14532d` |
| Subtitle Color    | `#166534` |

#### Sakura
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#be185d` |
| Card Background   | `#fdf2f8` |
| Header Background | `#fce7f3` |
| Inner Border      | `#f9a8d4` |
| Text Color        | `#831843` |
| Subtitle Color    | `#be185d` |

#### Desert
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#c2410c` |
| Card Background   | `#fef3c7` |
| Header Background | `#fed7aa` |
| Inner Border      | `#fb923c` |
| Text Color        | `#7c2d12` |
| Subtitle Color    | `#92400e` |

#### Ocean
| Property          | Value     |
| ----------------- | --------- |
| Outer Background  | `#0f766e` |
| Card Background   | `#ccfbf1` |
| Header Background | `#99f6e4` |
| Inner Border      | `#2dd4bf` |
| Text Color        | `#134e4a` |
| Subtitle Color    | `#0f766e` |

---

## Typography

### Font Families

| Usage           | Font Family                  | Tailwind Class | Notes                          |
| --------------- | ---------------------------- | -------------- | ------------------------------ |
| Body / UI       | **Nunito**, Geist, system-ui | `font-sans`    | Friendly, rounded sans-serif   |
| Card Names / HP | **Bangers**, cursive         | (inline style) | Bold, comic-book style display |
| Monospace       | **Geist Mono**, Fallback     | `font-mono`    | Code snippets (if needed)      |

### Type Scale (Card Component)

All sizes are multiplied by the `scale` prop for export.

| Element        | Base Size | Scaled (1×) | Weight     | Letter Spacing |
| -------------- | --------- | ----------- | ---------- | -------------- |
| Name           | 20px      | 20px        | Bangers    | 0.05em         |
| HP             | 20px      | 20px        | Bangers    | 0.02em         |
| HP label       | 11px      | 11px        | Nunito 800 | —              |
| Type badge     | 10px      | 10px        | 800        | 0.04em         |
| Skill name     | 15px      | 15px        | Bangers    | 0.05em         |
| Damage         | 22px      | 22px        | Bangers    | 0.02em         |
| Skill subtitle | 9px       | 9px         | Normal     | —              |
| Flavour text   | 10px      | 10px        | Italic     | —              |
| Footer label   | 8px       | 8px         | 700        | 0.05em         |
| Footer value   | 10px      | 10px        | 700        | —              |

### Application UI Type Scale

| Element         | Class / Size                     |
| --------------- | -------------------------------- |
| Page title      | `text-sm md:text-base font-bold` |
| Subtitle        | `text-xs text-muted-foreground`  |
| Section heading | `text-sm font-semibold`          |
| Form label      | `text-sm font-medium`            |
| Input text      | `text-sm`                        |
| Button text     | `text-sm font-semibold`          |
| Footer text     | `text-xs text-muted-foreground`  |

---

## Spacing & Layout

### Spacing Scale

Use Tailwind's spacing utilities. Preferred values:

| Size | Tailwind | Pixels |
| ---- | -------- | ------ |
| xs   | `1`      | 4px    |
| sm   | `2`      | 8px    |
| md   | `4`      | 16px   |
| lg   | `6`      | 24px   |
| xl   | `8`      | 32px   |
| 2xl  | `12`     | 48px   |

### Layout Patterns

- **Desktop (lg+):** Two-column flex layout with sticky card preview on left (320px) and scrollable editor panel on right.
- **Mobile:** Single-column stack with card preview on top, editor below.
- **Container:** `max-w-6xl mx-auto px-4 md:px-8`
- **Card panel:** `rounded-xl border border-border bg-card p-5 md:p-7`
- **Gap between columns:** `gap-8 lg:gap-12`

### Border Radius

| Usage             | Value                | Tailwind     |
| ----------------- | -------------------- | ------------ |
| Small elements    | `calc(0.5rem - 4px)` | `rounded-sm` |
| Medium elements   | `calc(0.5rem - 2px)` | `rounded-md` |
| Default (buttons) | `0.5rem`             | `rounded-lg` |
| Large panels      | `calc(0.5rem + 4px)` | `rounded-xl` |
| Card outer        | 16px (inline)        | —            |
| Card inner        | 10px (inline)        | —            |

---

## Card Anatomy

The Pokémon-style card is structured as follows (top to bottom):

```
┌─────────────────────────────────────┐ ← Outer border (outerBg, 8px padding)
│ ┌─────────────────────────────────┐ │ ← Inner card (cardBg, 3px border)
│ │ [ NAME ]  [TYPE] [HP]           │ │ ← Header row (headerBg)
│ ├─────────────────────────────────┤ │
│ │                                 │ │
│ │         [ PORTRAIT ]            │ │ ← 4:3 aspect ratio image area
│ │                                 │ │
│ ├─────────────────────────────────┤ │
│ │    "Flavour text goes here"     │ │ ← Italicized description
│ ├─────────────────────────────────┤ │
│ │ ● Skill 1 Name           40     │ │ ← Skill row 1 (skillBg)
│ │   Skill description             │ │
│ ├─────────────────────────────────┤ │
│ │ ● Skill 2 Name           80+    │ │ ← Skill row 2 (skillBg)
│ │   Skill description             │ │
│ ├─────────────────────────────────┤ │
│ │ WEAKNESS | RESISTANCE | RETREAT │ │ ← Footer row (footerBg)
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Dimensions (at scale=1)

| Property        | Value                       |
| --------------- | --------------------------- |
| Card width      | 300px                       |
| Outer padding   | 8px                         |
| Inner border    | 3px                         |
| Inner radius    | 10px                        |
| Outer radius    | 16px                        |
| Portrait height | 75% of inner width (~213px) |

---

## Component Patterns

### Buttons

**Primary Button (Export)**
```tsx
<button className="
  flex items-center justify-center gap-2 
  rounded-lg px-4 py-2 
  text-sm font-semibold
  bg-primary text-primary-foreground 
  hover:brightness-110 active:scale-95
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
">
```

**State Variants:**
- `idle` — Amber background, "Export PNG" text
- `exporting` — Amber background, spinner icon, "Exporting..." text
- `done` — Green background (`bg-green-600`), check icon, "Saved!" text
- `error` — Destructive background, alert icon, "Try again" text

### Form Inputs

Use shadcn/ui `Input` component with these patterns:
- Label: `text-sm font-medium text-foreground`
- Input: `bg-secondary border-border text-foreground`
- Helper text: `text-xs text-muted-foreground`

### Frame Picker

A 4x2 grid of mini card thumbnails:
- `grid grid-cols-4 gap-2`
- Each thumbnail: `rounded-lg p-1.5 border-2`
- Selected state: `border-primary ring-2 ring-primary/30`
- Unselected state: `border-transparent hover:border-border`

### Type Indicator Badge

```tsx
<div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm">
  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: typeColor }} />
  <span className="font-semibold text-foreground">{type}</span>
  <span className="text-muted-foreground">·</span>
  <span className="text-muted-foreground">Weak to {weakness}</span>
</div>
```

---

## Animation & Effects

### Holo Prism Shimmer

The Holo Prism frame uses an animated rainbow gradient border:

```css
@keyframes holo-shift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.holo-outer {
  background: linear-gradient(135deg, #ff0080, #ff8c00, #ffed00, #00c851, #007bff, #9c27b0);
  background-size: 400% 400%;
  animation: holo-shift 4s ease infinite;
}
```

### Micro-interactions

| Element         | Effect                                 |
| --------------- | -------------------------------------- |
| Primary button  | `hover:brightness-110 active:scale-95` |
| Export button   | Spinner animation during export        |
| Frame thumbnail | `transition-colors` on hover           |

### Shadows

Card component uses a layered shadow for depth:
```css
box-shadow: 
  0 8px 32px rgba(0,0,0,0.4),   /* Ambient shadow */
  0 2px 8px rgba(0,0,0,0.2);    /* Contact shadow */
```

---

## Accessibility

### Color Contrast

- All text colors meet WCAG AA contrast ratios against their backgrounds.
- Muted text (`--muted-foreground`) on dark backgrounds maintains 4.5:1 ratio.
- Primary amber buttons use dark text (`--primary-foreground`) for legibility.

### Focus States

All interactive elements have visible focus rings:
```css
focus-visible:outline-none 
focus-visible:ring-2 
focus-visible:ring-ring 
focus-visible:ring-offset-2 
focus-visible:ring-offset-background
```

### ARIA Attributes

- Decorative elements use `aria-hidden="true"`
- Export button includes `aria-label="Export card as PNG"`
- Images include `alt` text for screen readers

### Motion Preferences

Consider adding `prefers-reduced-motion` support:
```css
@media (prefers-reduced-motion: reduce) {
  .holo-outer {
    animation: none;
  }
}
```

---

## Export Specifications

### PNG Output

| Property     | Value                         |
| ------------ | ----------------------------- |
| Scale factor | 3× (for high-DPI displays)    |
| Output width | 900px (300 × 3)               |
| Format       | PNG with transparency support |
| Filename     | `{name-slug}-card.png`        |

### Export Process

1. The `useExportPng` hook dynamically imports `html-to-image`.
2. Renders the card at 3× scale using `toPng()`.
3. Creates a download link and triggers the browser download.
4. Status transitions: `idle` → `exporting` → `done` (or `error`).

### Inline Styles

The card component uses inline styles rather than Tailwind classes to ensure:
- Exact pixel measurements for consistent export output
- No dependency on external CSS during PNG generation
- Scalable rendering via the `scale` prop

---

## Quick Reference

### Color Palette Summary

| Name            | Hex       | Usage                    |
| --------------- | --------- | ------------------------ |
| Navy Background | `#0f172a` | Page background          |
| Panel Dark      | `#1e293b` | Card/modal backgrounds   |
| Amber Gold      | `#f59e0b` | Primary actions, accents |
| Near White      | `#f8fafc` | Primary text             |
| Muted Gray      | `#94a3b8` | Secondary text           |
| Border          | `#3f4e63` | Dividers, borders        |


