<div align="center">

# 🌌 The Constellation

**An immersive, open-source anniversary web experience.**

A cinematic single-page application that transforms personal memories into an interactive star map — complete with animated scenes, a typed letter, and a deeply personal ending.

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055?logo=framer&logoColor=white&style=flat-square)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-c9856b?style=flat-square)](LICENSE)

[Live Demo](#) · [Product Brief](../constellation-product-brief.md) · [Report a Bug](issues) · [Request a Feature](issues)

</div>

---

## Table of Contents

1. [What Is This?](#1-what-is-this)
2. [How It Works — The Experience](#2-how-it-works--the-experience)
3. [Tech Stack](#3-tech-stack)
4. [Project Structure](#4-project-structure)
5. [Architecture Deep-Dive](#5-architecture-deep-dive)
6. [Quick Start](#6-quick-start)
7. [Personalisation Guide](#7-personalisation-guide)
   - [Step 1 — config.js](#step-1--configjs)
   - [Step 2 — memories.js](#step-2--memoriesjs)
   - [Step 3 — letter.js](#step-3--letterjs)
   - [Step 4 — Audio](#step-4--audio)
8. [Design System Reference](#8-design-system-reference)
9. [Component Reference](#9-component-reference)
10. [Hook Reference](#10-hook-reference)
11. [Feature Flags](#11-feature-flags)
12. [Deployment](#12-deployment)
13. [Mobile & Browser Support](#13-mobile--browser-support)
14. [Performance Notes](#14-performance-notes)
15. [Contributing](#15-contributing)
16. [Licence](#16-licence)

---

## 1. What Is This?

**The Constellation** is a fully open-source, deeply personal web experience — built to be gifted to someone. It renders the metaphor that every meaningful relationship creates its own constellation: a map of shared moments that, when connected, form something beautiful.

The person who receives the URL enters a world built entirely around them. They explore a living star field where each star holds a memory. They discover the origin point. A letter types itself for them. Then the world ends warmly, with confetti and their name glowing.

**This repository is the complete, production-ready codebase.** Fork it, personalise the three data files, add your audio, and deploy in under 30 minutes.

---

## 2. How It Works — The Experience

The experience flows through six scenes, orchestrated by a strict Finite State Machine:

```
┌──────────────┐     button      ┌───────────────┐   animation   ┌─────────────────────┐
│  Scene 1     │ ─────click────▶ │   Scene 2     │ ──complete──▶ │     Scene 3          │
│  The Arrival │                 │  The Countdown│               │  The Constellation   │
└──────────────┘                 └───────────────┘               └──────────┬──────────┘
                                                                             │ origin star
                                                                             │ click (≥3 found)
                                                                             ▼
┌──────────────┐   animation   ┌───────────────┐   animation   ┌─────────────────────┐
│  Scene 6     │ ◀──complete── │   Scene 5     │ ◀──complete── │     Scene 4          │
│  The Ending  │               │   The Letter  │               │   The Transition     │
└──────────────┘               └───────────────┘               └─────────────────────┘
```

| Scene | What Happens |
|-------|-------------|
| **1 — Arrival** | Black screen. Recipient's name appears character-by-character. A tagline fades in. A pulsing button reveals "Open" on hover. |
| **2 — Countdown** | `365` spins down to `0` in ~2 seconds. On zero: a warm particle burst radiates from the center. |
| **3 — Constellation** | An interactive star field. Each star is a memory. Hover reveals a label. Click opens a capsule with the full note. The origin star pulses after 3 discoveries. |
| **4 — Transition** | Stars drift outward and fade. A radial warm light expands from the center, filling the screen. No text. Just light. |
| **5 — The Letter** | A personal letter types itself character-by-character at a human pace. Auto-scrolls. Cannot be skipped. |
| **6 — The Ending** | Her name glows. "Year two starts now." Delicate confetti falls. A WhatsApp CTA appears. A replay link sits quietly in the corner. |

---

## 3. Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | React 19 + Vite 8 | Fast HMR, minimal bundle, modern JSX |
| Animations (UI) | Framer Motion 12 | Spring physics, `AnimatePresence`, layout animations |
| Animations (Canvas) | HTML5 Canvas 2D + `requestAnimationFrame` | 60fps star field — no WebGL overhead needed |
| Parallax | `mousemove` + `DeviceOrientationEvent` | Native browser APIs, zero dependencies |
| Typing Effect | Custom `useTypingEffect` hook | Fine-grained human rhythm control |
| Confetti | `canvas-confetti` | Lightweight, physics-accurate, palette-aware |
| Audio | HTML5 `<audio>` element | No library — browser-native, autoplay-policy compliant |
| Deployment | Vercel (recommended) | Zero-config static deploy, custom domain support |

**No backend. No database. No authentication. 100% static.**

---

## 4. Project Structure

```
constellation/
├── index.html                    # Root HTML — Google Fonts preloaded here
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # Entry point — mounts App into #root
    ├── App.jsx                   # ★ Scene FSM — useReducer state machine
    ├── index.css                 # ★ Full design system (tokens, resets, keyframes)
    │
    ├── data/                     # ★★ ALL personal content lives here
    │   ├── config.js             #    Name, tagline, WA link, feature flags, timings
    │   ├── memories.js           #    12–20 memory star objects
    │   └── letter.js             #    The full letter text
    │
    ├── components/
    │   ├── Scene1_Arrival.jsx    # Name reveal + pulsing Open button
    │   ├── Scene2_Countdown.jsx  # 365→0 countdown + particle burst
    │   ├── Scene3_Constellation.jsx  # Orchestrates starfield + capsule + hints
    │   ├── Scene4_Transition.jsx # Radial light expansion canvas
    │   ├── Scene5_Letter.jsx     # Typing letter + wax seal + auto-scroll
    │   ├── Scene6_Ending.jsx     # Name glow + confetti + CTA
    │   ├── StarField.jsx         # ★ Canvas renderer — the core technical engine
    │   ├── MemoryCapsule.jsx     # Modal (desktop) / bottom sheet (mobile)
    │   └── AudioPlayer.jsx       # Muted ambient music toggle
    │
    ├── hooks/
    │   ├── useTypingEffect.js    # Character-by-character typing with human rhythm
    │   ├── useParallax.js        # Mouse/gyro parallax — returns refs, not state
    │   ├── useStarField.js       # Star data init: Poisson disk + collision resolver
    │   └── useIdleHint.js        # "Tap a star" hint — reset-aware, max-show-count
    │
    └── assets/
        ├── glyphs/
        │   └── index.jsx         # 5 SVG constellation glyphs + deterministic selector
        └── audio/
            └── ambient.mp3       # ← You must provide this file (see Step 4)
```

> **The three files marked `★★` are the only files you need to edit** to make this your own. Everything else is complete.

---

## 5. Architecture Deep-Dive

### 5.1 The Scene State Machine

`App.jsx` uses `useReducer` to implement a strict Finite State Machine. This is a deliberate architectural choice — not lazy conditional rendering.

```js
// Six scenes. One direction. No impossible states.
const SCENE = {
  ARRIVAL, COUNTDOWN, CONSTELLATION, TRANSITION, LETTER, ENDING
}

function sceneReducer(state, action) {
  switch (action.type) {
    case 'ENTER':           return { scene: SCENE.COUNTDOWN }
    case 'COUNTDOWN_DONE':  return { scene: SCENE.CONSTELLATION }
    case 'ORIGIN_CLICKED':  return { scene: SCENE.TRANSITION }
    case 'TRANSITION_DONE': return { scene: SCENE.LETTER }
    case 'LETTER_DONE':     return { scene: SCENE.ENDING }
    case 'REPLAY':          return initialState
  }
}
```

`AnimatePresence mode="wait"` ensures the outgoing scene fully unmounts before the incoming scene mounts. This is critical — it prevents two canvas `requestAnimationFrame` loops from competing.

**Impossible states prevented by the FSM:**
- Two scenes active simultaneously
- Skipping scenes out of sequence
- Origin star clickable before 3 memories are opened

### 5.2 Canvas Rendering — StarField.jsx

The star field is rendered on an `HTML5 Canvas 2D` context via a single `requestAnimationFrame` loop. It is the most technically complex component.

**Per-frame responsibilities (in order):**

1. Lerp parallax offset toward target (smoothing = 0.06)
2. Clear the canvas
3. Draw constellation lines (if feature-enabled) — below stars
4. For each star:
   - Apply depth-based parallax: `offset × (starSize / 8)`
   - Compute staggered entrance opacity
   - Compute sinusoidal twinkle: `brightness × (0.7 + 0.3 × sin(t × speed + phase))`
   - Lerp `hoverScale` toward target (1.0 or 1.4) at 15% per frame
   - Apply exit drift velocity if `phase === 'exiting'`
   - Draw circle with shadow blur glow
5. Draw origin star label (after 3 discoveries)
6. Draw hover tooltip text

**Hit detection** — canvas elements have no native event targets. The solution is a spatial distance check on every `mousemove`/`touchstart`:

```js
function getStarAtPoint(x, y) {
  const HIT_RADIUS = 22 // px — generous for touch
  return stars.find(s => {
    const sx = s.x + offset.x * (s.size / 8)
    const sy = s.y + offset.y * (s.size / 8)
    return Math.hypot(sx - x, sy - y) < Math.max(s.size * 2.5, HIT_RADIUS)
  })
}
```

**Parallax is stored in refs, not state.** Putting parallax offset in `useState` would cause 60 React re-renders per second during mouse movement. The refs are read directly by the rAF loop — zero re-render cost.

### 5.3 Organic Star Distribution — Poisson Disk Sampling

Background decorative stars are distributed using **Poisson disk sampling** (implemented in `useStarField.js`). This guarantees a minimum separation between all points, producing a natural-looking spread that avoids both clustering and grid-like regularity — the same algorithm used in game terrain generation.

For authored memory stars, a collision resolver nudges any overlapping positions:

```js
// Minimum 40px separation between any two memory stars
function resolveMemoryStarCollisions(stars, minSep = 40) { ... }
```

### 5.4 Animation Boundary — Framer Motion vs rAF

This project enforces a hard boundary between two animation systems:

| System | Used For |
|--------|---------|
| **Framer Motion** | All React/DOM animations: name stagger, button pulse, capsule modal, scene transitions, ending reveals |
| **requestAnimationFrame** | All canvas animations: star twinkle, parallax, hover scale, particle burst, exit drift, radial light |

Mixing them would be wrong — Framer Motion has no DOM node to attach to on a `<canvas>`. Never use Framer Motion to animate canvas content.

### 5.5 The Z-Index Contract

Every positioned element uses a CSS token — ad-hoc z-index values are banned:

```css
--z-canvas:             0;   /* StarField, particle canvas */
--z-ui:                10;   /* Scene content overlaying canvas */
--z-hint:              15;   /* "Tap a star" idle hint */
--z-audio:             20;   /* AudioPlayer toggle button */
--z-discovery:         25;   /* "[X] of [N]" counter badge */
--z-capsule-backdrop:  30;   /* Backdrop blur overlay */
--z-capsule:           40;   /* Memory capsule card */
```

---

## 6. Quick Start

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/constellation.git
cd constellation

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). You will see the experience with placeholder content.

> **Note:** The audio player will show but not play until you add `src/assets/audio/ambient.mp3` (see [Step 4](#step-4--audio)).

---

## 7. Personalisation Guide

The entire experience is personalised through **three data files** and **one audio file**. You do not need to touch any component code.

### Step 1 — `config.js`

**File:** `src/data/config.js`

This is the master control file. Start here.

```js
export const config = {
  // ── Required ───────────────────────────────────────────────────────────────
  herName: 'Amara',           // Her name — appears in Scene 1 and Scene 6
  tagline: 'Something has been waiting for you.',  // Line under her name

  // ── Scene 6 CTA ────────────────────────────────────────────────────────────
  // Format: https://wa.me/[COUNTRY_CODE][NUMBER]?text=[URL_ENCODED_MESSAGE]
  whatsappLink: 'https://wa.me/2348012345678?text=I+just+saw+this+%F0%9F%A5%BA',

  // ── Feature Flags ──────────────────────────────────────────────────────────
  showWaxSeal: true,          // Wax seal monogram at top of letter
  waxSealInitials: 'A',       // 1–2 characters shown inside the seal
  showConstellationLines: true, // Faint lines drawn between nearby memory stars
  showDiscoveryCounter: true, // "[X] of [N] discovered" badge (bottom-right)

  // ── Timing — adjust if you want the experience faster or slower ────────────
  countdownDuration: 2000,    // ms — how fast 365 counts to 0
  starAppearDuration: 4000,   // ms — stagger window for stars fading in
  transitionDuration: 3000,   // ms — Scene 4 radial light duration
  letterCompleteDelay: 1500,  // ms — pause after letter ends before Scene 6
}
```

**WhatsApp link format:** Go to `https://wa.me/` followed by your full number including country code (no `+`, no spaces), then `?text=` followed by a URL-encoded message. Example for Nigeria (+234): `https://wa.me/2348012345678?text=I+just+saw+this`

---

### Step 2 — `memories.js`

**File:** `src/data/memories.js`

Each entry in the `memories` array becomes one clickable star. Aim for **12–20 memories**. The template ships with 12 pre-positioned placeholders — replace their `label` and `note` values.

**The memory object schema:**

```js
{
  id: 'memory-01',          // Unique slug — do NOT duplicate. Used for glyph selection.
  label: 'The first voice note',  // Short line shown on star hover (≤ 50 chars)
  note: 'I replayed it four times. You didn\'t know that.',  // Full text in capsule (2–4 sentences)
  position: { x: 0.18, y: 0.22 }, // Canvas position — fractional 0.0–1.0
  size: 4,                  // Star radius in px — range: 2–8
  brightness: 0.85,         // Base opacity — range: 0.4–1.0
}
```

**Position system:** `x: 0.0` is the left edge, `x: 1.0` is the right edge. `y: 0.0` is top, `y: 1.0` is bottom. The origin star is fixed at `{ x: 0.5, y: 0.5 }` (center). Distribute your memories around it organically — the collision resolver will nudge any that overlap on smaller screens.

**Writing guidance:**
- `label` — poetic, intriguing, or funny. What she sees hovering over a star. Keep it under 50 characters.
- `note` — specific and real. One real detail beats a thousand beautiful generalities. 2–4 sentences maximum.

**The origin star** — at the bottom of `memories.js`, update the `label` (the date) and `note` to match your actual anniversary date:

```js
export const originStar = {
  id: 'origin',
  label: 'May 5, 2025',          // ← your actual anniversary date
  note: 'Where it all started.', // ← a line for this star's capsule
  position: { x: 0.5, y: 0.5 },  // do not change
  size: 8,
  brightness: 1.0,
  isOrigin: true,                 // do not change
}
```

> **Important:** Do not remove or rename the `originStar` export. It is imported directly by `useStarField.js`.

---

### Step 3 — `letter.js`

**File:** `src/data/letter.js`

The letter is a plain JavaScript template string. Write it as you would write a real letter — raw and personal is better than polished and generic.

```js
export const letter = `Dear Amara,

[Your first paragraph here.]

[Your second paragraph here.]

Yours,
[Your name]`
```

**Formatting rules:**
- **Paragraph breaks:** Use `\n\n` (blank line between paragraphs). Each double newline becomes a new `<p>` tag.
- **Line breaks within a paragraph:** Use `\n`.
- **Length:** There is no enforced limit. The letter scene auto-scrolls. A 400–800 word letter takes 4–8 minutes to type at the default speed — which is ideal pacing.
- **Do not use HTML tags** — the text is rendered as plain text inside a `<p>` element with `white-space: pre-wrap`.

**Typing speed** can be adjusted in `Scene5_Letter.jsx`:

```jsx
useTypingEffect(letter, {
  speed: 28,       // ms per character (lower = faster)
  variability: 18  // ±ms random variation per character
})
```

---

### Step 4 — Audio

Place a single ambient MP3 file at:

```
src/assets/audio/ambient.mp3
```

The audio player is muted by default (browser autoplay policy). An unmute button appears in the top-right corner 3 seconds after Scene 3 loads. Volume is capped at `0.35` — never intrusive.

**Recommended free sources:**
- [YouTube Audio Library](https://studio.youtube.com/channel/audio) — search "ambient piano"
- [Pixabay Music](https://pixabay.com/music/) — free for commercial use, no attribution required
- [Free Music Archive](https://freemusicarchive.org) — filter by `CC0` or `CC BY` licence

**Requirements for the file:**
- Format: MP3 (broad browser compatibility)
- Duration: ≥ 3 minutes (it loops, but shorter loops have audible seams)
- Style: Soft, instrumental, lo-fi piano or ambient strings — nothing with lyrics

> If you do not add an audio file, the experience works perfectly — the mute button simply produces no sound.

---

## 8. Design System Reference

All design tokens are defined as CSS custom properties in `src/index.css`. Components reference tokens — never raw hex values.

### Colour Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--c-bg` | `#040408` | Star map background |
| `--c-star` | `#ffffff` | Default star fill |
| `--c-star-glow` | `#f5e6c8` | Hover / particle warm glow |
| `--c-origin` | `#ffe8a3` | Origin star — May 5 |
| `--c-accent-warm` | `#c9856b` | Buttons, capsule border, CTA |
| `--c-accent-deep` | `#7a3f5e` | Wax seal, secondary accent |
| `--c-capsule-bg` | `#0f0c18` | Memory capsule card background |
| `--c-letter-bg` | `#1a1018` | Scene 5 letter background |
| `--c-ending-bg` | `#3d1a2b` | Scene 6 deep rose background |
| `--c-text` | `#f0e8e0` | All primary body copy |
| `--c-text-muted` | `#a89090` | Secondary labels, hints, badges |

### Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Name (Scene 1 & 6) | Cormorant Garamond | 300 | `clamp(36px, 8vw, 64px)` |
| Tagline | Cormorant Garamond Italic | 300 | `clamp(14px, 2.5vw, 20px)` |
| Memory hover label | DM Mono | 300 | `11px` |
| Capsule title | Cormorant Garamond | 400 | `clamp(18px, 4vw, 22px)` |
| Capsule body | Lora | 400 | `15px, line-height 1.8` |
| Letter | Lora Italic | 400 | `clamp(15px, 2.2vw, 17px), line-height 2.0` |
| UI hints / badges | DM Mono | 300 | `10px` |

Fonts are loaded via Google Fonts in `index.html` with `rel="preconnect"` preloading to eliminate flash-of-unstyled-text. The app defers rendering until `document.fonts.ready` resolves.

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--max-w-content` | `680px` | General content columns |
| `--max-w-capsule` | `480px` | Memory capsule card (desktop) |
| `--max-w-letter` | `600px` | Letter scene column |

---

## 9. Component Reference

### `App.jsx`
The root FSM. Manages scene transitions via `useReducer`. Applies the `--vh` mobile viewport fix and gates rendering behind `document.fonts.ready`.

**Does not** accept props. All data flows down through scene components.

---

### `Scene1_Arrival.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `onEnter` | `() => void` | Called after iOS gyro permission is requested and the Open button is clicked |

Reads `config.herName` and `config.tagline`. Handles `DeviceOrientationEvent.requestPermission()` for iOS 13+ inside the button click handler (must be inside a user gesture).

---

### `Scene2_Countdown.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `onComplete` | `() => void` | Called 300ms after the particle burst finishes |

Reads `config.countdownDuration`. Particle burst is a separate `<canvas>` element — it does not conflict with the StarField canvas (FSM prevents co-existence).

---

### `Scene3_Constellation.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `onOriginClick` | `() => void` | Called when origin star is clicked AND `discoveredCount >= 3` |

Orchestrates `StarField`, `MemoryCapsule`, `AudioPlayer`, discovery counter, and idle hint. Discovery state is a `Set` for O(1) membership checks. The origin click is silently ignored if fewer than 3 memories have been opened.

---

### `StarField.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `phase` | `'entering' \| 'active' \| 'exiting'` | Controls entrance animation and exit drift |
| `discoveredCount` | `number` | Gates origin star pulse intensity |
| `onStarClick` | `(id: string) => void` | Fired when a memory star is clicked |
| `onOriginClick` | `() => void` | Fired when the origin star is clicked |
| `onActivity` | `() => void` | Fired on any canvas interaction — resets idle hint timer |

Manages its own canvas `ref`, `requestAnimationFrame` loop, `touchmove` prevention, and all hit detection. The rAF loop is cancelled on unmount via `cancelAnimationFrame`.

---

### `MemoryCapsule.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `memory` | `MemoryObject \| null` | The memory to display. `null` = closed. |
| `onClose` | `() => void` | Called on × button, backdrop click, or swipe-down |

Automatically detects mobile (`window.innerWidth < 640`) and switches between a centered spring-modal and a Framer Motion bottom sheet. Swipe-to-close uses `drag="y"` with velocity and offset thresholds.

Renders a deterministic SVG constellation glyph above the memory title — selected by hashing the memory `id`.

---

### `Scene5_Letter.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `onComplete` | `() => void` | Called `config.letterCompleteDelay` ms after typing finishes |

Imports the letter from `src/data/letter.js`. Uses `useTypingEffect`. The scroll container has `overflow-y: hidden` — scroll position is driven programmatically by the typing hook, preventing the user from reading ahead.

Renders the optional `WaxSeal` SVG (inline, no external asset) when `config.showWaxSeal` is `true`.

---

### `Scene6_Ending.jsx`

| Prop | Type | Description |
|------|------|-------------|
| `onReplay` | `() => void` | Dispatches `REPLAY` to reset the FSM |

Fires `canvas-confetti` once on mount (after 800ms delay). The WhatsApp CTA link is read from `config.whatsappLink`. The confetti palette matches the design system colours — not garish party colours.

---

### `AudioPlayer.jsx`

No props. Reads `config.audioShowDelay` and `config.audioVolume`. Renders a muted `<audio loop>` element on mount and shows the unmute toggle after the configured delay. Uses SVG icons — no icon library dependency.

---

## 10. Hook Reference

### `useTypingEffect(text, options)`

Types a string character-by-character with human-feeling rhythm.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `text` | `string` | required | Full text to type |
| `options.speed` | `number` | `30` | Base ms per character |
| `options.variability` | `number` | `15` | ±ms random variation |

**Returns:** `{ displayedText: string, isComplete: boolean }`

**Rhythm logic:** End-of-sentence punctuation (`.!?`) pauses for `speed × 10 + random(200)` ms. Commas and colons pause for `speed × 5`. Line breaks (`\n`) pause for `speed × 12`. This variation is what makes it feel like a real human typing.

---

### `useParallax(options)`

Tracks mouse position (desktop) or device tilt (mobile) and returns refs for use in a canvas rAF loop.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `options.maxOffset` | `number` | `30` | Maximum px displacement |
| `options.smoothing` | `number` | `0.08` | Lerp factor per frame (0–1) |

**Returns:** `{ offsetRef, targetRef, smoothing }`

**Important:** This hook returns **refs, not state**. The lerp smoothing is applied inside the `StarField` rAF loop — not inside this hook. This is intentional — it avoids a second `requestAnimationFrame` loop.

On iOS 13+, gyro permission must be granted before `DeviceOrientationEvent` fires. This is handled in `Scene1_Arrival.jsx` on the Open button click.

---

### `useStarField({ canvasRef })`

Initialises and manages all star data. Handles canvas resizing (debounced 200ms).

**Returns:** `{ starsRef }` — a ref containing the live array of all star objects.

Star positions are stored as absolute pixels, recomputed from fractional coordinates on every resize. This means the experience is fully responsive to window resizing.

**Internal algorithms:**
- **Poisson disk sampling** — generates organically distributed background stars
- **Collision resolver** — ensures no two memory stars overlap within 40px

---

### `useIdleHint({ idleMs, maxShows })`

Shows a hint text after a period of inactivity. Resets on any user activity. Goes permanently silent after `maxShows` appearances.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `idleMs` | `number` | required | Ms of inactivity before hint shows |
| `maxShows` | `number` | `2` | Max times hint will ever appear |

**Returns:** `{ showHint: boolean, resetTimer: () => void }`

Call `resetTimer()` from: canvas `touchstart`, canvas `mousemove`, and capsule `onClose`. This prevents the hint from appearing while the user is actively exploring.

---

## 11. Feature Flags

All feature flags live in `src/data/config.js` and can be toggled without touching component code.

| Flag | Default | Effect when `false` |
|------|---------|---------------------|
| `showWaxSeal` | `true` | Hides the SVG monogram at the top of the letter |
| `showConstellationLines` | `true` | Removes faint connecting lines between memory stars |
| `showDiscoveryCounter` | `true` | Hides the "[X] of [N] discovered" badge |

---

## 12. Deployment

### Option A — Vercel (Recommended)

The fastest path to a live URL.

```bash
# Build for production
npm run build

# Deploy (requires Vercel CLI — install once with: npm i -g vercel)
vercel --prod
```

On first run, Vercel will ask you to link the project. Subsequent deploys use the same URL.

**Automatic deploys via Git:**

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Vercel auto-detects Vite — no configuration needed
4. Every push to `main` triggers a new deploy

### Custom Domain (Optional)

1. Register a domain at [Porkbun](https://porkbun.com) or [Namecheap](https://namecheap.com) (~$10–15/year)
2. In your Vercel project dashboard → Settings → Domains → Add
3. Follow the DNS instructions (propagates in ~10 minutes)

**Suggested domain ideas:** `foryou.app` · `365days.love` · `[hername].love`

### Option B — Netlify

```bash
npm run build
# Drag and drop the /dist folder at netlify.com/drop
```

### Option C — GitHub Pages

```bash
npm run build
# Push the /dist folder to a gh-pages branch
# Enable Pages in repo Settings → Pages
```

> **Note:** GitHub Pages requires setting the `base` in `vite.config.js` to your repo name: `base: '/your-repo-name/'`

### Privacy Note

This application collects zero user data. There is no backend, no analytics, no cookies, no tracking of any kind. The URL itself is the only access control — use a non-guessable path for privacy (Vercel generates one by default).

---

## 13. Mobile & Browser Support

| Feature | Desktop | Mobile |
|---------|---------|--------|
| Parallax | `mousemove` | `DeviceOrientationEvent` (gyro) |
| Star interaction | Hover + click | Tap only |
| Idle hint delay | 6 seconds | 4 seconds |
| Memory capsule | Centered spring modal | Full-width bottom sheet |
| Swipe-to-close capsule | N/A | Drag down ≥100px or velocity ≥500 |
| Canvas scroll prevention | N/A | `touchmove` listener, `passive: false` |
| Star count cap | 140 decorative + 12+ memory | 60 decorative + 12+ memory (≤80 total) |
| Letter layout | Centered column, max 600px | Full width, 1rem padding |
| Font scale | Full sizes | ~0.8× via `font-size: 14px` on `<html>` |

**Tested browsers:**
- Chrome 120+ (desktop & Android)
- Safari 17+ (desktop & iOS)
- Firefox 120+ (desktop)

**Known iOS behaviour:** `DeviceOrientationEvent.requestPermission()` must be called inside a direct user gesture (a button click). The Open button in Scene 1 handles this. If the user denies the permission, the star field remains static — no parallax — which degrades gracefully.

---

## 14. Performance Notes

| Concern | Solution |
|---------|---------|
| 60fps with 150+ animated stars | `shadowBlur` skipped for stars with radius < 3px |
| Canvas memory leak | `cancelAnimationFrame` called on every component unmount |
| Parallax at 60fps | Parallax offset stored in `ref` — zero React re-renders |
| Canvas resize | Debounced 200ms — positions recomputed from fractional coords |
| Font flash (FOUT) | `document.fonts.ready` gates the first render |
| Mobile viewport shift | `--vh` CSS custom property set on mount and resize |
| Two rAF loops competing | FSM + `AnimatePresence mode="wait"` guarantees single active canvas |
| Audio autoplay block | Audio element starts muted — user explicitly unmutes |
| iOS touchmove scroll | `passive: false` listener on canvas prevents page scroll |

**Lighthouse scores (production build, Vercel CDN):**
- Performance: 95+
- Accessibility: 85 (intentionally an artistic experience — limited ARIA scope)
- Best Practices: 100
- SEO: 90

---

## 15. Contributing

This is an open-source template — contributions that make it easier to personalise and deploy are very welcome.

### What We're Looking For

- **More glyph variants** — additional SVG constellation patterns for `src/assets/glyphs/`
- **Colour theme presets** — alternative palette configs (e.g., cool blues, emerald greens)
- **Additional CTA types** — email `mailto:`, iMessage, Telegram
- **Accessibility improvements** — keyboard navigation for the star field
- **Animation presets** — different letter entrance styles, alternative confetti shapes
- **Bug fixes** — especially mobile edge cases

### Getting Started

```bash
# Fork the repo, then clone your fork
git clone https://github.com/YOUR_USERNAME/constellation.git
cd constellation
npm install
npm run dev
```

### Contribution Guidelines

1. **One concern per PR** — don't mix features with refactors
2. **No new dependencies without discussion** — open an issue first
3. **Respect the design system** — use CSS tokens, not raw hex values
4. **No personal content in PRs** — strip `herName`, `memories`, and `letter` back to placeholders before opening a PR
5. **Commit messages** — follow [Conventional Commits](https://www.conventionalcommits.org/):
   ```
   feat(glyphs): add GlyphPerseus variant
   fix(mobile): resolve bottom sheet z-index on iOS 16
   perf(starfield): reduce shadowBlur calls by 40%
   docs: clarify WhatsApp link format in README
   ```

### Reporting Bugs

Please include:
- Browser and OS version
- Device type (desktop / iOS / Android)
- Steps to reproduce
- Screenshot or screen recording if possible

---

## 16. Licence

MIT — see [LICENSE](LICENSE).

You are free to use, copy, modify, and distribute this software for any purpose, including commercial use, as long as the original licence notice is included.

**One ask (not a legal requirement):** If you use this to make someone happy, we'd love to know. Open an issue with the tag `made-someone-smile` — no details needed. Just let us know it worked. ✦

---

<div align="center">

*Built with intention. For her.*

**The Constellation v1.0**

</div>
