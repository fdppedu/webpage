# FranklinKao — Personal Website

Minimalist personal blog. No build step required.

## Quick start

```bash
# Serve locally (required — file:// won't resolve root-relative paths)
npx serve .           # Node
python -m http.server 8080   # Python
```

Then open http://localhost:8080

## File structure

```
├── index.html          Home (blog listing)
├── about.html          About page
├── contact.html        Contact + QR code buttons
├── blog/
│   └── hello-world.html  Sample post (copy to create new posts)
├── css/
│   └── style.css       All styling — edit colours/fonts here
├── js/
│   └── app.js          Dark mode, shared header/footer, QR modal
└── img/                Put QR images here (e.g. wechat-qr.png)
```

## Adding a blog post

1. Copy `blog/hello-world.html` → `blog/your-slug.html`
2. Update `<title>`, `<meta name="description">`, `datetime=""`, heading, body
3. Add an `<li>` to the post list in `index.html` (newest at top)

## Dark mode

Toggle is in the top-right of the header. Preference persists in `localStorage`.

## QR code setup

1. Add your QR image to `img/wechat-qr.png` (400×400 px recommended)
2. Open `js/app.js`, find `QR_CONFIGS`, set `imgSrc: 'img/wechat-qr.png'`
3. The Contact page modal will show the real image automatically

## Customising colours / fonts

Edit the CSS variables at the top of `css/style.css`:

```css
:root {          /* light mode */    }
.dark  {         /* dark mode  */    }
```

## Production deployment

Replace the Tailwind CDN `<script>` tag in each HTML file with a
pre-built CSS file to eliminate the CDN runtime overhead:

```bash
npx tailwindcss -i ./css/style.css -o ./css/output.css --minify
```

Then in each HTML file swap:
```html
<!-- remove this: -->
<script src="https://cdn.tailwindcss.com"></script>
<script>tailwind.config = { … }</script>

<!-- add this: -->
<link rel="stylesheet" href="css/output.css" />
```
