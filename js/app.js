/* ============================================================
   FranklinKao — app.js

   Contents
   ─────────────────────────────────────────────────────────────
   1.  NAV & FOOTER link configuration  ← EDIT HERE to add links
   2.  Path utility                     ← handles root & /blog/
   3.  Theme initialisation             ← called inline in <head>
   4.  Header builder                   ← shared across all pages
   5.  Footer builder                   ← shared across all pages
   6.  Component injection              ← called on DOMContentLoaded
   7.  Dark / light mode toggle
   8.  QR Code modal                    ← EDIT QR_CONFIGS below
   9.  Bootstrap                        ← wires everything together
   ============================================================ */

'use strict';


/* ── 1. NAVIGATION CONFIGURATION ──────────────────────────────
   Add or remove objects here to change the top navigation.
   href values are RELATIVE TO ROOT (no leading slash).
   ──────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home',    href: 'index.html' },
  { label: 'About',   href: 'about.html' },
  { label: 'Contact', href: 'contact.html' },
];

/* Social / quick links in the footer */
const FOOTER_LINKS = [
  { label: 'GitHub',   href: 'https://github.com/FranklinKao',  external: true  },
  { label: 'Twitter',  href: 'https://twitter.com/FranklinKao', external: true  },
  { label: 'RSS',      href: '/rss.xml',                        external: false },
];


/* ── 2. PATH UTILITY ───────────────────────────────────────────
   Blog posts live one directory deeper (/blog/post.html), so
   their relative links need a "../" prefix.

   To tell app.js the page depth, add this BEFORE app.js loads:
     <script>window.SITE_DEPTH = 1;</script>   ← for /blog/* pages
   Root pages (index, about, contact) need no declaration (default 0).
   ──────────────────────────────────────────────────────────── */
function getBase() {
  const depth = window.SITE_DEPTH || 0;
  return depth > 0 ? '../'.repeat(depth) : './';
}

function isActivePage(href) {
  const pathname = window.location.pathname;
  // Normalise: strip trailing slash, get filename
  const current = pathname.split('/').filter(Boolean).pop() || 'index.html';

  if (href === 'index.html') {
    // Active on "/" or "/index.html" or any "/blog/*" page (parent section)
    return (
      current === 'index.html' ||
      pathname === '/'           ||
      pathname.endsWith('/')
    );
  }
  return current === href;
}


/* ── 3. THEME INIT (also inlined in <head> to prevent FOUC) ───
   Call this early — it reads localStorage and system preference.
   ──────────────────────────────────────────────────────────── */
function applyStoredTheme() {
  const stored       = localStorage.getItem('theme');
  const prefersDark  = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const useDark      = stored === 'dark' || (!stored && prefersDark);
  document.documentElement.classList.toggle('dark', useDark);
}


/* ── 4. HEADER BUILDER ─────────────────────────────────────────
   Returns an HTML string. Injected into <div id="site-header">.
   ──────────────────────────────────────────────────────────── */
function buildHeader() {
  const base = getBase();

  const navItems = NAV_LINKS.map(({ label, href }) => {
    const active    = isActivePage(href);
    const activeStr = active
      ? ' aria-current="page"'
      : '';
    return /* html */`
          <li>
            <a href="${base}${href}"
               class="nav-link${active ? ' nav-link--active' : ''}"
               ${activeStr}>${label}</a>
          </li>`;
  }).join('');

  return /* html */`
    <header class="site-header" role="banner">
      <div class="site-container">
        <!-- Site wordmark -->
        <a href="${base}index.html" class="site-name" aria-label="FranklinKao — home">
          FranklinKao
        </a>

        <!-- Primary navigation + theme toggle -->
        <nav aria-label="Primary navigation">
          <ul class="nav-list">
            ${navItems}

            <!-- Dark / light mode toggle -->
            <li>
              <button id="theme-toggle"
                      aria-label="Toggle dark and light mode"
                      title="Toggle theme">
                <!-- Sun icon — shown when in dark mode -->
                <svg id="icon-sun"
                     xmlns="http://www.w3.org/2000/svg"
                     width="17" height="17" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor"
                     stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                     style="display:none" aria-hidden="true">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1"  x2="12" y2="3"/>
                  <line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22"  y1="4.22"  x2="5.64"  y2="5.64"/>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1"  y1="12" x2="3"  y2="12"/>
                  <line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22"  y1="19.78" x2="5.64"  y2="18.36"/>
                  <line x1="18.36" y1="5.64"  x2="19.78" y2="4.22"/>
                </svg>

                <!-- Moon icon — shown when in light mode -->
                <svg id="icon-moon"
                     xmlns="http://www.w3.org/2000/svg"
                     width="17" height="17" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor"
                     stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                     aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>`;
}


/* ── 5. FOOTER BUILDER ─────────────────────────────────────────
   Returns an HTML string. Injected into <div id="site-footer">.
   ──────────────────────────────────────────────────────────── */
function buildFooter() {
  const year = new Date().getFullYear();

  const links = FOOTER_LINKS.map(({ label, href, external }) => {
    const attrs = external
      ? ' target="_blank" rel="noopener noreferrer"'
      : '';
    return `<li><a href="${href}"${attrs}>${label}</a></li>`;
  }).join('\n            ');

  return /* html */`
    <footer class="site-footer" role="contentinfo">
      <div class="site-container">
        <span>© ${year} Franklin Kao</span>
        <ul class="footer-links">
          ${links}
        </ul>
      </div>
    </footer>`;
}


/* ── 6. COMPONENT INJECTION ────────────────────────────────────
   Runs on DOMContentLoaded. Writes header + footer HTML,
   then wires up the toggle button listener.
   ──────────────────────────────────────────────────────────── */
function injectComponents() {
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');

  if (headerSlot) headerSlot.innerHTML = buildHeader();
  if (footerSlot) footerSlot.innerHTML = buildFooter();

  // Wire theme toggle (button is now in the DOM)
  const toggle = document.getElementById('theme-toggle');
  if (toggle) toggle.addEventListener('click', toggleTheme);

  syncThemeIcons();
}


/* ── 7. DARK / LIGHT MODE TOGGLE ──────────────────────────────
   Flips the .dark class on <html> and saves choice to localStorage.
   ──────────────────────────────────────────────────────────── */
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  syncThemeIcons();
}

function syncThemeIcons() {
  const isDark = document.documentElement.classList.contains('dark');
  const sun    = document.getElementById('icon-sun');
  const moon   = document.getElementById('icon-moon');
  if (sun)  sun.style.display  = isDark ? 'inline' : 'none';
  if (moon) moon.style.display = isDark ? 'none'   : 'inline';
}


/* ── 8. QR CODE MODAL ──────────────────────────────────────────
   HOW TO ADD REAL QR IMAGES:
   1. Save the image to: img/wechat-qr.png  (or whatsapp-qr.png)
   2. Set imgSrc to the file path in QR_CONFIGS below.
   3. The modal will automatically switch from placeholder to image.

   HOW TO ADD A NEW CHANNEL (e.g. Telegram):
   1. Add a new key in QR_CONFIGS.
   2. Add a button in contact.html: onclick="openModal('telegram')"
   ──────────────────────────────────────────────────────────── */
const QR_CONFIGS = {
  wechat: {
    title:       'Add me on WeChat',
    imgSrc:      '',                  // ← Replace: 'img/wechat-qr.png'
    imgAlt:      'WeChat QR Code — scan to connect with FranklinKao',
    instruction: 'Open WeChat → Scan QR Code',
  },
  whatsapp: {
    title:       'WhatsApp',
    imgSrc:      '',                  // ← Replace: 'img/whatsapp-qr.png'
    imgAlt:      'WhatsApp QR Code — scan to connect with FranklinKao',
    instruction: 'Scan with your WhatsApp camera',
  },
};

/**
 * Opens the QR modal for the given channel type.
 * @param {string} type - Key from QR_CONFIGS ('wechat' | 'whatsapp' | …)
 */
function openModal(type) {
  const cfg   = QR_CONFIGS[type];
  const modal = document.getElementById('qr-modal');
  if (!cfg || !modal) return;

  // Populate title and hint
  const titleEl  = document.getElementById('modal-title');
  const hintEl   = document.getElementById('modal-hint');
  if (titleEl) titleEl.textContent = cfg.title;
  if (hintEl)  hintEl.textContent  = cfg.instruction;

  // Show real image OR placeholder
  const imgEl      = document.getElementById('modal-qr-img');
  const placeholder = document.getElementById('modal-qr-placeholder');

  if (cfg.imgSrc) {
    if (imgEl) {
      imgEl.src              = cfg.imgSrc;
      imgEl.alt              = cfg.imgAlt;
      imgEl.style.display    = 'block';
    }
    if (placeholder) placeholder.style.display = 'none';
  } else {
    if (imgEl)       imgEl.style.display       = 'none';
    if (placeholder) {
      placeholder.style.display = 'flex';
      placeholder.textContent   =
        `[ ${cfg.title} QR code ]\n\nAdd image to:\nimg/${type}-qr.png\n\nThen set imgSrc in\njs/app.js → QR_CONFIGS`;
    }
  }

  // Open
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  // Focus close button for keyboard / screen-reader users
  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

/** Closes the QR modal. */
function closeModal() {
  const modal = document.getElementById('qr-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}


/* ── 9. BOOTSTRAP ──────────────────────────────────────────────
   applyStoredTheme() is ALSO called inline in each page's <head>
   to prevent flash of wrong theme. Calling it again here is safe
   (idempotent) and ensures icons are synced after injection.
   ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectComponents();

  // Close modal when clicking the dark backdrop
  document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'qr-modal') closeModal();
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
