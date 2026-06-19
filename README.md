# RefurbHub — Static Website

A responsive, multi-page e-commerce site for **certified refurbished electronics**.
Built with plain **HTML5, CSS3, and vanilla JavaScript** — no build step required.

## Project structure

```
project/
├── index.html              # Home page (hero + product grid)
├── pages/
│   ├── about.html
│   ├── contact.html
│   ├── product.html        # ?id=p1 etc.
│   ├── cart.html
│   ├── checkout.html
│   └── account.html
├── css/
│   ├── style.css           # Theme, layout, header/footer/hero
│   ├── components.css      # Product cards, buttons, forms, tiles
│   └── responsive.css      # Breakpoints
├── js/
│   ├── utilities.js        # Product catalog, cart, formatters
│   ├── main.js             # Page bootstrapping & rendering
│   └── animations.js       # Scroll-reveal effects
├── assets/
│   ├── images/             # placeholder.svg (product photos load from Unsplash CDN)
│   ├── icons/              # logo.svg
│   ├── fonts/              # README — Inter is loaded from Google Fonts
│   └── videos/             # README — drop .mp4 files here
├── components/
│   ├── header.html         # Injected via fetch() into [data-include="header"]
│   ├── footer.html
│   ├── navbar.html
│   └── reusable-components.html
└── README.md
```

## Running locally

Open `index.html` directly **does not work** because `components/header.html`
and `components/footer.html` are loaded with `fetch()`, which browsers block on
the `file://` protocol. Serve the folder over HTTP instead:

```bash
# Option A — Python (preinstalled on most systems)
cd project
python3 -m http.server 8080

# Option B — Node.js
npx serve .

# Option C — PHP
php -S localhost:8080
```

Then open <http://localhost:8080/>.

## Deployment

This is a static site — drop the folder on any static host:

- **Netlify**: drag-and-drop the folder at <https://app.netlify.com/drop>
- **Vercel**: `vercel --prod` from the project root
- **GitHub Pages**: push to `gh-pages` branch and enable Pages in repo settings
- **Cloudflare Pages**: connect repo, framework preset = "None"
- **AWS S3 + CloudFront**: sync the folder with `aws s3 sync . s3://your-bucket --delete`

## Features

- Dark navy theme with purple → teal gradient hero
- 20 sample products across 10 categories
- Category pills filter (URL `?category=Mobiles`)
- Sort by price / discount / featured
- Product detail page (`product.html?id=p1`)
- Cart with quantity controls (persisted in `localStorage`)
- Checkout flow (demo)
- Mobile responsive with hamburger nav
- Scroll-reveal animations
- SEO meta tags + Open Graph on every page

## Customization

- **Brand name / colors**: edit CSS variables at the top of `css/style.css`
- **Products**: edit the `PRODUCTS` array in `js/utilities.js`
- **Logo**: replace `assets/icons/logo.svg` or the `.logo-mark` block in
  `components/header.html` and `components/footer.html`
- **Fonts**: swap the Google Fonts `<link>` in each HTML head, or self-host
  WOFF2 files in `assets/fonts/` and add an `@font-face` rule to `style.css`

## License

MIT — use freely for personal or commercial projects.
