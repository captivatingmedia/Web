# CLAUDE.md — AI Assistant Context

This file describes the codebase for AI coding assistants. Read it before making changes.

---

## Project Overview

A single-page photography portfolio for **Alexandra Voss** — a fictional fine-art photographer. It is a **static site** with no server-side code, no build pipeline (in CDN mode), and no JavaScript frameworks.

**Stack**: HTML5 · Tailwind CSS 3 (CDN Play) · Vanilla JavaScript (ES2020) · Formspree (form backend)

---

## File Map

| File | Purpose |
|------|---------|
| `index.html` | Page structure, CSP meta tag, all section markup, lightbox HTML |
| `styles.css` | Custom CSS: masonry grid, lightbox, form inputs, animations, light/dark overrides |
| `script.js` | All client-side logic: gallery render, masonry layout, lightbox, form, theme, lazy-load |
| `README.md` | Deployment instructions (Netlify, Formspree, Tailwind CLI build) |
| `CLAUDE.md` | This file |

---

## Architecture

### HTML (`index.html`)

The page is divided into these `<section>` elements:
- `#hero` — full-viewport background image with staggered headline animation
- `#gallery` — filter buttons + `#masonry-grid` (populated by JS)
- `#about` — two-column layout: portrait photo + text
- `#contact` — Formspree form with client validation

A `#lightbox` modal lives outside `<main>` and is shown/hidden by JS.

**Tailwind config** is defined as an inline `window.tailwind = { config: { ... } }` object that must appear *before* the CDN `<script src="https://cdn.tailwindcss.com">` tag.

**CSP** is set via `<meta http-equiv="Content-Security-Policy">`. It currently includes `'unsafe-inline'` for scripts because of the inline Tailwind config. If the Tailwind CDN is removed in favour of a compiled stylesheet, this directive should be tightened.

### JavaScript (`script.js`)

No classes — structured as a module of plain functions with a single `init()` entry point.

Key data:
- `PHOTOS` — hardcoded array of 12 photo objects. Each has: `id`, `category`, `title`, `location`, `thumb`, `src`, `srcset`, `sizes`, `w` (width unit), `h` (height unit).
- `state` — single plain object holding `currentFilter`, `lightboxIndex`, `lightboxPhotos`, `lbOpen`, and touch coordinates.

**Gallery flow**:
1. `renderGallery(photos)` — builds DOM via `DocumentFragment`, attaches click handlers, calls `initLazyLoading()` and `layoutMasonry()`.
2. `initLazyLoading()` — `IntersectionObserver` swaps `data-src` → `src` / `data-srcset` → `srcset` 200px before viewport entry.
3. `layoutMasonry()` — reads the first grid item's `offsetWidth` to get column width, then computes each item's `grid-row-end: span N` from its `w`/`h` aspect ratio.

**Masonry maths**:
```
desiredHeight = colWidth × (photo.h / photo.w)
span = ceil( (desiredHeight + ROW_GAP) / (ROW_UNIT + ROW_GAP) )
```
`ROW_UNIT = 5` (must match `--grid-row-unit` in `styles.css`).  
`ROW_GAP  = 4` (must match `--grid-gap` in `styles.css`).

> If you change the grid gap or row unit in CSS you **must** update both constants at the top of `script.js`.

**Lightbox**: opens on gallery item click; loads high-res image lazily; handles keyboard (`←→Esc Home End`) and touch swipe (`>50px` horizontal delta). Navigation wraps around.

**Contact form**: `fetch()` POST to Formspree. Client validates name (≥2 chars), email (regex), message (≥10 chars) before sending. Honeypot field `name="_gotcha"` (display:none) prevents simple bot submissions.

**Theme**: reads `localStorage.theme` on init; falls back to `prefers-color-scheme`. Toggles `dark`/`light` classes on `<html>`. The `theme-ready` class is added after first paint to prevent FOUC via a CSS rule that suppresses all transitions until it exists.

### CSS (`styles.css`)

Uses **CSS custom properties** (`--gold`, `--grid-row-unit`, etc.) as shared tokens.

Important rules:
- `.masonry-grid` — `display: grid; grid-auto-rows: var(--grid-row-unit); gap: var(--grid-gap)`. Column count changes via media queries.
- `.gallery-img` — starts `opacity: 0`; gets `.loaded` class from JS after the `load` event → prevents pop-in.
- `.lb-image` — same pattern for lightbox images.
- `.reveal` — `opacity:0; transform:translateY(28px)` until `.is-visible` is added by `IntersectionObserver`.
- `html:not(.theme-ready) * { transition: none !important }` — suppresses all transitions before JS runs to avoid flash on initial paint.

---

## Key Conventions

### Adding / editing photos

Edit the `PHOTOS` array in `script.js`. Each entry must have all fields:
```js
{
  id: 13,                     // unique integer
  category: 'landscape',      // 'landscape' | 'portrait' | 'street' | 'wildlife' | 'abstract'
  title: 'Photo Title',
  location: 'Place, Country',
  thumb: 'URL?w=600&q=72',    // low-res thumbnail for gallery grid
  src:   'URL?w=1600&q=85',   // full-res for lightbox
  srcset: '...800w, ...1200w, ...1600w',
  sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
  w: 3, h: 2,                 // aspect ratio units (integers)
}
```

To add a new filter category, add a `<button class="filter-btn" data-filter="newcat">` in `index.html` — no JS changes needed.

### Modifying grid layout

The masonry grid is controlled by two CSS variables and two JS constants that must stay in sync:

| Location | Variable | Current value |
|----------|----------|---------------|
| `styles.css` | `--grid-row-unit` | `5px` |
| `styles.css` | `--grid-gap` | `4px` |
| `script.js` | `ROW_UNIT` | `5` |
| `script.js` | `ROW_GAP` | `4` |

### DOM safety

`script.js` uses `document.createElement` for gallery and lightbox thumbnails.  
The `esc()` helper is used wherever photo titles/locations are inserted via `innerHTML` to prevent XSS. Photo data is hardcoded (not user-supplied), but the pattern should be maintained.

### Accessibility

- All interactive elements have `aria-label` or descriptive text.
- Filter buttons use `aria-pressed`.
- The lightbox uses `role="dialog"` + `aria-modal="true"` + `aria-hidden` toggling.
- `#masonry-grid` has `aria-live="polite"` to announce filter changes to screen readers.
- `@media (prefers-reduced-motion: reduce)` disables all transitions and animations.
- Keyboard focus order is logical; `.skip-link` allows jumping to the gallery.

### Performance rules

- **Never** add a `<script>` without `defer` or `async` unless it absolutely must block rendering.
- **Never** add `loading="eager"` to below-fold images.
- **Never** set `fetchpriority="high"` on more than one image per page.
- **Always** include `width` and `height` attributes on `<img>` to prevent CLS.
- **Always** use `srcset` + `sizes` for responsive images.

### Security rules

- The CSP `img-src` allows `https://images.unsplash.com`. If you use a different image host, add it explicitly — do not widen to `*`.
- Do not add external script sources to `script-src` without verifying the content and ideally adding an SRI hash.
- The `form-action` CSP directive is locked to `https://formspree.io` — change it if you switch form backends.

---

## Development Workflow

```bash
# Serve locally (no build required)
python3 -m http.server 8080
# then open http://localhost:8080

# Lint JS (optional)
npx eslint script.js

# Production CSS (after setting up Tailwind CLI)
npx tailwindcss -i styles.css -o dist/styles.css --minify
```

There are no automated tests. Visual regression testing is manual.

---

## Deployment

Deploy the root directory to any static host. See `README.md` for full Netlify instructions.

Before going live:
1. Replace `YOUR_FORM_ID` in `index.html` with a real Formspree endpoint.
2. Replace all Unsplash images with licensed originals.
3. Build Tailwind CSS statically and tighten the CSP (remove `'unsafe-inline'`).
4. Add `netlify.toml` security headers (template in `README.md`).
