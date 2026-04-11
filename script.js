/* ================================================================
   Photography Portfolio — Main Script
   Vanilla JS only, no external dependencies.

   Sections:
     1.  Photo data
     2.  State
     3.  Utility helpers
     4.  Theme (dark / light mode)
     5.  Navbar
     6.  Gallery — render & lazy-load
     7.  Masonry layout
     8.  Category filtering
     9.  Lightbox
    10.  Contact form
    11.  Scroll-reveal
    12.  Init
================================================================ */

'use strict';

/* ================================================================
   1. Photo Data
   w / h: intended display aspect ratio (width / height)
================================================================ */
const PHOTOS = [
  {
    id: 1, category: 'landscape',
    title: 'Patagonian Dawn', location: 'Torres del Paine, Chile',
    thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 3, h: 2,
  },
  {
    id: 2, category: 'landscape',
    title: 'Valley of Silence', location: 'Yosemite, USA',
    thumb: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 3, h: 2,
  },
  {
    id: 3, category: 'landscape',
    title: 'The Cascade', location: 'Skógafoss, Iceland',
    thumb: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=85',
    srcset:
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&q=75 600w,' +
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80 900w,' +
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=85 1200w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 2, h: 3,
  },
  {
    id: 4, category: 'portrait',
    title: 'Into the Light', location: 'New York, USA',
    thumb: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85',
    srcset:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=75 600w,' +
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80 900w,' +
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85 1200w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 1, h: 1,
  },
  {
    id: 5, category: 'portrait',
    title: 'Golden Hour', location: 'Tuscany, Italy',
    thumb: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e3?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1524504388940-b1c1722653e3?auto=format&fit=crop&w=1200&q=85',
    srcset:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e3?auto=format&fit=crop&w=600&q=75 600w,' +
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e3?auto=format&fit=crop&w=900&q=80 900w,' +
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e3?auto=format&fit=crop&w=1200&q=85 1200w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 3, h: 4,
  },
  {
    id: 6, category: 'portrait',
    title: 'Urban Spirit', location: 'Tokyo, Japan',
    thumb: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85',
    srcset:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=75 600w,' +
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80 900w,' +
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85 1200w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 2, h: 3,
  },
  {
    id: 7, category: 'street',
    title: 'Midnight City', location: 'Hong Kong',
    thumb: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 16, h: 9,
  },
  {
    id: 8, category: 'street',
    title: 'The Commute', location: 'London, UK',
    thumb: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 3, h: 2,
  },
  {
    id: 9, category: 'wildlife',
    title: 'Arctic Gaze', location: 'Svalbard, Norway',
    thumb: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 4, h: 3,
  },
  {
    id: 10, category: 'wildlife',
    title: 'The Sovereign', location: 'Masai Mara, Kenya',
    thumb: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 3, h: 2,
  },
  {
    id: 11, category: 'abstract',
    title: 'Glass & Steel', location: 'Dubai, UAE',
    thumb: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=85',
    srcset:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=75 600w,' +
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80 900w,' +
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=85 1200w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 2, h: 3,
  },
  {
    id: 12, category: 'abstract',
    title: 'Flow State', location: 'Studio',
    thumb: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=600&q=72',
    src:   'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=85',
    srcset:
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=75 800w,' +
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80 1200w,' +
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=85 1600w',
    sizes: '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw',
    w: 3, h: 2,
  },
];

/* ================================================================
   2. State
================================================================ */
const state = {
  currentFilter: 'all',
  lightboxIndex: 0,
  lightboxPhotos: [],      // subset shown in current filter view
  lbOpen: false,
  touchStartX: 0,
  touchStartY: 0,
};

/* ================================================================
   3. Utility helpers
================================================================ */

/** Debounce: delay fn execution until after `wait` ms of inactivity */
function debounce(fn, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/** Sanitize a string for safe use as text content (no innerHTML) */
function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* ================================================================
   4. Theme — dark / light mode
================================================================ */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const iconSun  = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  const html = document.documentElement;

  // Read saved preference; default to dark
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark !== false;

  function applyTheme(dark) {
    html.classList.toggle('dark', dark);
    html.classList.toggle('light', !dark);
    iconSun.classList.toggle('hidden', !dark);
    iconMoon.classList.toggle('hidden', dark);
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  applyTheme(isDark);
  // Allow transitions after first paint to avoid FOUC
  requestAnimationFrame(() => html.classList.add('theme-ready'));

  toggle.addEventListener('click', () => {
    const nowDark = !html.classList.contains('dark');
    applyTheme(nowDark);
    localStorage.setItem('theme', nowDark ? 'dark' : 'light');
  });
}

/* ================================================================
   5. Navbar — frosted-glass effect on scroll
================================================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const menuBtn   = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');

  // Scroll handler: add .scrolled class once user scrolls past hero
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Hamburger toggle
  let menuOpen = false;
  function toggleMenu(open) {
    menuOpen = open;
    mobileMenu.className = open ? 'mobile-menu-open md:hidden bg-stone-950/95 backdrop-blur-md border-t border-stone-800/50' : 'mobile-menu-closed md:hidden';
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  }

  menuBtn.addEventListener('click', () => toggleMenu(!menuOpen));

  // Close on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (menuOpen && !navbar.contains(e.target)) toggleMenu(false);
  });
}

/* ================================================================
   6. Gallery — render & lazy-load
================================================================ */

/** Intersection Observer for lazy-loading <img data-src="..."> */
let lazyObserver = null;

function initLazyLoading() {
  if (lazyObserver) lazyObserver.disconnect();

  lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      // Swap data attributes to real src/srcset to trigger download
      if (img.dataset.src) {
        img.src    = img.dataset.src;
        img.srcset = img.dataset.srcset || '';
        img.sizes  = img.dataset.sizes  || '';
        delete img.dataset.src;
      }
      img.addEventListener('load',  () => img.classList.add('loaded'), { once: true });
      img.addEventListener('error', () => img.classList.add('loaded'), { once: true }); // avoid stuck spinner
      lazyObserver.unobserve(img);
    });
  }, {
    rootMargin: '200px 0px', // start loading 200px before entering viewport
    threshold: 0,
  });

  document.querySelectorAll('.gallery-img[data-src]').forEach(img => lazyObserver.observe(img));
}

/**
 * Render gallery items into #masonry-grid.
 * Uses DocumentFragment for a single DOM write — avoids repeated reflows.
 * @param {Array} photos - subset of PHOTOS to display
 */
function renderGallery(photos) {
  const grid = document.getElementById('masonry-grid');
  if (!grid) return;

  // Update lightbox photo list to match current filter
  state.lightboxPhotos = photos;

  const fragment = document.createDocumentFragment();

  photos.forEach((photo, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('role', 'listitem');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `${photo.title} — ${photo.location}`);
    item.dataset.id       = photo.id;
    item.dataset.category = photo.category;
    // Stagger entrance animation
    item.style.animationDelay = `${Math.min(index * 50, 400)}ms`;

    const content = document.createElement('div');
    content.className = 'gallery-content';

    // Lazy-loaded image — data-src swapped by IntersectionObserver
    const img = document.createElement('img');
    img.className    = 'gallery-img';
    img.alt          = `${photo.title} — ${photo.location}`;
    img.width        = 600;
    img.height       = Math.round(600 * (photo.h / photo.w));
    img.decoding     = 'async';
    img.dataset.src    = photo.thumb;
    img.dataset.srcset = photo.srcset;
    img.dataset.sizes  = photo.sizes;

    // Overlay (title + location revealed on hover)
    const overlay = document.createElement('div');
    overlay.className   = 'gallery-overlay';
    overlay.innerHTML   = `<p class="ov-title">${esc(photo.title)}</p><p class="ov-location">${esc(photo.location)}</p>`;

    content.append(img, overlay);
    item.appendChild(content);
    fragment.appendChild(item);

    // Open lightbox on click or keyboard Enter/Space
    function openHandler() { openLightbox(index); }
    item.addEventListener('click', openHandler);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openHandler(); }
    });
  });

  // Single DOM write
  grid.innerHTML = '';
  grid.appendChild(fragment);

  // Initialise lazy loading and layout after browser paints
  requestAnimationFrame(() => {
    initLazyLoading();
    layoutMasonry();
  });
}

/* ================================================================
   7. Masonry layout
   Calculates grid-row-end span for each item based on its
   aspect ratio and the rendered column width.

   The CSS grid uses grid-auto-rows: 5px with gap: 4px.
   row span formula:  ceil( (desiredHeight + gap) / (rowUnit + gap) )
   allocated height:  span * rowUnit + (span - 1) * gap
================================================================ */
const ROW_UNIT = 5; // px — must match --grid-row-unit in styles.css
const ROW_GAP  = 4; // px — must match --grid-gap in styles.css

function layoutMasonry() {
  const grid = document.getElementById('masonry-grid');
  if (!grid) return;

  const items = grid.querySelectorAll('.gallery-item');
  if (!items.length) return;

  // Measure actual column width from first item's bounding rect
  const colWidth = items[0].offsetWidth;
  if (!colWidth) return;

  items.forEach(item => {
    const id    = parseInt(item.dataset.id, 10);
    const photo = PHOTOS.find(p => p.id === id);
    if (!photo) return;

    const desiredH = Math.round(colWidth * (photo.h / photo.w));
    const span     = Math.ceil((desiredH + ROW_GAP) / (ROW_UNIT + ROW_GAP));

    item.style.gridRowEnd = `span ${span}`;
    // Also set content height so object-fit cover fills correctly
    item.querySelector('.gallery-content').style.height = desiredH + 'px';
  });
}

/* ================================================================
   8. Category filtering
================================================================ */
function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter === state.currentFilter) return;

      // Update active button state + aria-pressed
      buttons.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      state.currentFilter = filter;
      const filtered = filter === 'all' ? PHOTOS : PHOTOS.filter(p => p.category === filter);
      renderGallery(filtered);
    });
  });
}

/* ================================================================
   9. Lightbox
================================================================ */

// Cached element references (set once in initLightbox)
let lbEl, lbImg, lbTitle, lbLocation, lbCounter, lbLoader, lbThumbsEl, lbClose, lbPrev, lbNext, lbBackdrop;

function initLightbox() {
  lbEl       = document.getElementById('lightbox');
  lbImg      = document.getElementById('lb-img');
  lbTitle    = document.getElementById('lb-title');
  lbLocation = document.getElementById('lb-location');
  lbCounter  = document.getElementById('lb-counter');
  lbLoader   = document.getElementById('lb-loader');
  lbThumbsEl = document.getElementById('lb-thumbs');
  lbClose    = document.getElementById('lb-close');
  lbPrev     = document.getElementById('lb-prev');
  lbNext     = document.getElementById('lb-next');
  lbBackdrop = document.getElementById('lb-backdrop');

  // Controls
  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => navigateLightbox(-1));
  lbNext.addEventListener('click', () => navigateLightbox(+1));

  // Keyboard navigation
  document.addEventListener('keydown', handleLightboxKey);

  // Touch / swipe
  lbEl.addEventListener('touchstart', handleTouchStart, { passive: true });
  lbEl.addEventListener('touchend',   handleTouchEnd,   { passive: true });
}

/** Open lightbox at `index` within current lightboxPhotos */
function openLightbox(index) {
  if (!state.lightboxPhotos.length) return;

  state.lbOpen = true;
  state.lightboxIndex = index;

  lbEl.style.display = 'flex';
  // Allow display:flex to paint before opacity transition
  requestAnimationFrame(() => {
    lbEl.classList.add('lb-visible');
    lbEl.removeAttribute('aria-hidden');
  });

  document.body.style.overflow = 'hidden';
  buildThumbnails();
  loadLightboxImage(index);

  // Trap focus inside lightbox
  lbClose.focus();
}

function closeLightbox() {
  if (!state.lbOpen) return;
  state.lbOpen = false;

  lbEl.classList.remove('lb-visible');
  lbEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  // Fully hide after fade-out
  lbEl.addEventListener('transitionend', () => {
    if (!state.lbOpen) lbEl.style.display = 'none';
  }, { once: true });
}

/** Load the full-resolution image at `index` */
function loadLightboxImage(index) {
  const photo = state.lightboxPhotos[index];
  if (!photo) return;

  // Reset to loading state
  lbImg.classList.remove('lb-loaded');
  lbImg.src    = '';
  lbImg.srcset = '';
  lbLoader.style.display = 'flex';

  // Update metadata
  lbTitle.textContent    = photo.title;
  lbLocation.textContent = photo.location;
  lbCounter.textContent  = `${index + 1} / ${state.lightboxPhotos.length}`;
  lbImg.alt              = `${photo.title} — ${photo.location}`;

  // Update active thumbnail
  lbThumbsEl.querySelectorAll('.lb-thumb').forEach((t, i) => {
    t.classList.toggle('lb-thumb-active', i === index);
    if (i === index) t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });

  // Load high-res image
  const hiRes = new Image();
  hiRes.onload = () => {
    lbImg.src    = photo.src;
    lbImg.srcset = photo.srcset;
    lbImg.sizes  = '100vw';
    lbLoader.style.display = 'none';
    lbImg.classList.add('lb-loaded');
  };
  hiRes.onerror = () => {
    // Fallback to thumbnail on error
    lbImg.src = photo.thumb;
    lbLoader.style.display = 'none';
    lbImg.classList.add('lb-loaded');
  };
  hiRes.src    = photo.src;
  hiRes.srcset = photo.srcset;
}

function navigateLightbox(dir) {
  const len  = state.lightboxPhotos.length;
  const next = (state.lightboxIndex + dir + len) % len;
  state.lightboxIndex = next;
  loadLightboxImage(next);
}

function buildThumbnails() {
  const fragment = document.createDocumentFragment();
  state.lightboxPhotos.forEach((photo, i) => {
    const img = document.createElement('img');
    img.src       = photo.thumb;
    img.alt       = photo.title;
    img.className = `lb-thumb${i === state.lightboxIndex ? ' lb-thumb-active' : ''}`;
    img.setAttribute('role', 'listitem');
    img.setAttribute('tabindex', '0');
    img.addEventListener('click', () => {
      state.lightboxIndex = i;
      loadLightboxImage(i);
    });
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); img.click(); }
    });
    fragment.appendChild(img);
  });
  lbThumbsEl.innerHTML = '';
  lbThumbsEl.appendChild(fragment);
}

function handleLightboxKey(e) {
  if (!state.lbOpen) return;
  switch (e.key) {
    case 'Escape':     e.preventDefault(); closeLightbox(); break;
    case 'ArrowLeft':  e.preventDefault(); navigateLightbox(-1); break;
    case 'ArrowRight': e.preventDefault(); navigateLightbox(+1); break;
    case 'ArrowUp':    e.preventDefault(); navigateLightbox(-1); break;
    case 'ArrowDown':  e.preventDefault(); navigateLightbox(+1); break;
    case 'Home':       e.preventDefault(); state.lightboxIndex = 0; loadLightboxImage(0); break;
    case 'End': {
      e.preventDefault();
      const last = state.lightboxPhotos.length - 1;
      state.lightboxIndex = last;
      loadLightboxImage(last);
      break;
    }
  }
}

/** Swipe support — record touch start position */
function handleTouchStart(e) {
  state.touchStartX = e.changedTouches[0].screenX;
  state.touchStartY = e.changedTouches[0].screenY;
}

/** Swipe support — compare with end position */
function handleTouchEnd(e) {
  const dx = e.changedTouches[0].screenX - state.touchStartX;
  const dy = e.changedTouches[0].screenY - state.touchStartY;

  // Only trigger if horizontal swipe is dominant and sufficiently long
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    navigateLightbox(dx < 0 ? +1 : -1);
  }
}

/* ================================================================
   10. Contact form — client-side validation + Formspree submission
================================================================ */
function initContactForm() {
  const form       = document.getElementById('contact-form');
  const submitBtn  = document.getElementById('submit-btn');
  const successMsg = document.getElementById('form-success');
  const errorMsg   = document.getElementById('form-error-msg');

  if (!form) return;

  // Real-time validation: clear error when user starts correcting
  ['cf-name', 'cf-email', 'cf-message'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => clearFieldError(el));
    el.addEventListener('blur',  () => validateField(el));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Run full validation
    const nameEl    = document.getElementById('cf-name');
    const emailEl   = document.getElementById('cf-email');
    const messageEl = document.getElementById('cf-message');

    const nameValid    = validateField(nameEl);
    const emailValid   = validateField(emailEl);
    const messageValid = validateField(messageEl);

    if (!nameValid || !emailValid || !messageValid) return;

    // Disable UI during submission
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
    successMsg.classList.add('hidden');
    errorMsg.classList.add('hidden');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' },
      });

      if (response.ok) {
        form.reset();
        successMsg.classList.remove('hidden');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        // Formspree returns JSON errors for invalid submissions
        const data = await response.json().catch(() => ({}));
        if (data.errors) {
          data.errors.forEach(err => console.warn('Formspree:', err.message));
        }
        errorMsg.classList.remove('hidden');
      }
    } catch (_) {
      // Network failure
      errorMsg.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
    }
  });
}

/**
 * Validate a single form field.
 * @returns {boolean} true if valid
 */
function validateField(el) {
  const id    = el.id;
  const value = el.value.trim();
  let   error = '';

  if (id === 'cf-name') {
    if (!value)          error = 'Please enter your name.';
    else if (value.length < 2) error = 'Name must be at least 2 characters.';
  } else if (id === 'cf-email') {
    if (!value)          error = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Please enter a valid email address.';
  } else if (id === 'cf-message') {
    if (!value)          error = 'Please include a message.';
    else if (value.length < 10) error = 'Message must be at least 10 characters.';
  }

  const errEl = document.getElementById(id.replace('cf-', 'err-'));
  if (errEl) errEl.textContent = error;
  el.classList.toggle('is-invalid', !!error);
  return !error;
}

function clearFieldError(el) {
  const errEl = document.getElementById(el.id.replace('cf-', 'err-'));
  if (errEl) errEl.textContent = '';
  el.classList.remove('is-invalid');
}

/* ================================================================
   11. Scroll-reveal — fade elements in as they enter the viewport
================================================================ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ================================================================
   12. Init — wire everything up after DOM is ready
================================================================ */
function init() {
  // Footer year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Boot subsystems
  initTheme();
  initNavbar();
  initFilters();
  initLightbox();
  initContactForm();
  initScrollReveal();

  // Render the full gallery on first load
  renderGallery(PHOTOS);

  // Re-layout masonry on window resize (debounced)
  window.addEventListener('resize', debounce(layoutMasonry, 200), { passive: true });

  // Re-layout after all resources load (fonts etc. can affect layout)
  window.addEventListener('load', () => {
    layoutMasonry();
    // Trigger reveal for elements already in viewport
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) el.classList.add('is-visible');
    });
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
