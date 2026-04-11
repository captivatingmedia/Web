# Alexandra Voss — Photography Portfolio

A high-end, single-page photography portfolio. Vanilla HTML, Tailwind CSS 3, and vanilla JavaScript — zero frameworks, zero runtime dependencies.

---

## Features

- **Masonry gallery** — CSS Grid with JS row-span calculation; smooth category filtering
- **Lightbox** — high-res lazy loading, keyboard navigation (`←` `→` `Esc`), touch swipe, thumbnail strip
- **Responsive images** — `srcset` + `sizes` on every `<img>` for optimal bandwidth at every viewport
- **Contact form** — Formspree backend, client-side validation, honeypot spam protection
- **Dark / light mode** — system-preference aware, persisted to `localStorage`
- **Scroll animations** — `IntersectionObserver`-driven reveal, reduced-motion aware
- **Content Security Policy** — via `<meta>` tag and Netlify headers
- **Performance** — hero image preload, lazy loading via `IntersectionObserver`, no render-blocking JS (`defer`)

---

## Quick Start (local preview)

No build step is required to preview the site. Open `index.html` directly in a browser **or** use any static file server:

```bash
# Python (built-in)
python3 -m http.server 8080

# Node (npx)
npx serve .

# VS Code: install "Live Server" extension and click "Go Live"
```

Then open `http://localhost:8080`.

---

## Formspree Setup

The contact form submits to Formspree. Replace the placeholder endpoint with your own:

1. Sign up at [formspree.io](https://formspree.io) (free tier: 50 submissions/month).
2. Create a new form and copy the form ID (looks like `xpzgkqab`).
3. In `index.html`, replace `YOUR_FORM_ID`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" ...>
```

Formspree provides:
- Server-side validation
- Spam filtering (reCAPTCHA optional)
- Email notifications
- Dashboard for submissions

The honeypot field (`name="_gotcha"`) is an additional layer that Formspree also honours.

---

## Production Build — Tailwind CSS

The CDN Play version of Tailwind used here dynamically generates CSS and is **not suitable for production** (larger payload, `unsafe-inline` CSP requirement, no SRI).

For production, compile a static stylesheet:

```bash
# Install Tailwind CLI
npm install -D tailwindcss

# Create tailwind.config.js
npx tailwindcss init

# Edit tailwind.config.js to match the inline config in index.html:
# darkMode: 'class', fontFamily extensions etc.

# Build (scans HTML/JS for class names used)
npx tailwindcss -i styles.css -o dist/styles.css --minify
```

Then in `index.html`:
1. Remove the inline `<script>tailwind = {...}</script>` block.
2. Remove `<script src="https://cdn.tailwindcss.com"></script>`.
3. Change `<link rel="stylesheet" href="styles.css">` to `<link rel="stylesheet" href="dist/styles.css" integrity="sha384-HASH" crossorigin="anonymous">` (generate hash with `openssl dgst -sha384 -binary dist/styles.css | openssl base64 -A`).
4. Tighten the CSP (remove `'unsafe-inline'` from `script-src`).

---

## Deploy to Netlify

### Option A — Drag & Drop (zero config)

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually**.
2. Drag the project folder onto the upload target.
3. Done — Netlify assigns a `.netlify.app` URL instantly.

### Option B — Git-connected (recommended for continuous deployment)

1. Push this repository to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**.
3. Connect your repository.
4. Build settings:
   - **Base directory**: *(leave blank)*
   - **Build command**: *(leave blank — no build needed for CDN version)*
   - **Publish directory**: `.`
5. Click **Deploy site**.

For the production Tailwind build, set:
- **Build command**: `npx tailwindcss -i styles.css -o dist/styles.css --minify`
- **Publish directory**: `.`

### Custom Domain

In Netlify: **Site settings → Domain management → Add custom domain**.  
Add the CNAME / A records your registrar requires. Netlify provisions a free TLS certificate automatically.

---

## Security Headers (Netlify)

For a production deployment, add a `netlify.toml` to serve strict headers:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"
    # Tighten after switching to compiled CSS (remove unsafe-inline):
    Content-Security-Policy = """
      default-src 'self';
      script-src 'self';
      style-src 'self' https://fonts.googleapis.com;
      img-src 'self' https://images.unsplash.com data: blob:;
      font-src 'self' https://fonts.gstatic.com;
      connect-src 'self' https://formspree.io;
      form-action https://formspree.io;
      frame-ancestors 'none';
      object-src 'none';
      base-uri 'self';
    """
```

---

## Replacing Images

All images are sourced from Unsplash. To use your own:

1. Host images on a CDN (Cloudinary, Bunny, etc.) or in a `/images/` directory.
2. Update the `PHOTOS` array in `script.js` — replace `thumb`, `src`, `srcset` URLs and adjust `w`/`h` aspect ratio values.
3. Update the hero `<img>` srcset in `index.html`.
4. Update the CSP `img-src` directive if using a different domain.

---

## Lighthouse Score

Target: **100 Performance / 100 Accessibility / 100 Best Practices / 100 SEO**

Key optimisations applied:
- Hero image `fetchpriority="high"` + `<link rel="preload">` → eliminates LCP delay
- All below-fold images lazy-loaded via `IntersectionObserver` with `rootMargin: 200px`
- `defer` on `script.js` → zero render-blocking JS
- `width` + `height` attributes on all `<img>` → zero layout shift (CLS = 0)
- `font-display: swap` via Google Fonts `display=swap` → no invisible-text flash
- `overflow-y: scroll` on `<html>` → reserves scrollbar width, prevents CLS on load

Run a Lighthouse audit in Chrome DevTools → Lighthouse tab.

---

## File Structure

```
/
├── index.html      Main HTML — structure, CSP, preloads, lightbox
├── styles.css      Custom CSS — masonry grid, lightbox, form, animations
├── script.js       Vanilla JS — gallery, lightbox, form, theme, lazy-load
├── README.md       This file
└── CLAUDE.md       AI assistant context document
```
