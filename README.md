# SC Commercial Concepts — Official Website

Professional 5-page marketing website for **SC Commercial Concepts**, a commercial cleaning and janitorial services company serving Westland, Detroit, and Metro Michigan since 2010.

> **Tagline:** Reliable. Consistent. Accountable.
> **Brand line:** Clean Spaces. Strong Impressions.

---

## Pages

| # | Page | File | Purpose |
|---|------|------|---------|
| 1 | Home | `index.html` | Brand hero, why-choose-us, since 2010 trust section, pain-point quote, contracts CTA |
| 2 | Services | `services.html` | All 7 service offerings + how-we-work process |
| 3 | About | `about.html` | Company story, what makes us different, locations, values |
| 4 | Contact | `contact.html` | Contact form + direct info, hours, service area |
| 5 | Request a Quote | `quote.html` | Detailed quote form with industry, square footage, frequency, services, free walkthrough scheduling |

---

## Tech Stack

- **HTML5** — semantic, SEO-optimized
- **Tailwind CSS** — via CDN (custom theme: brand greens, blacks, Montserrat + Inter fonts)
- **Vanilla JavaScript** — mobile menu, form validation, scroll reveals
- **No build step required** — open `index.html` in any browser, or upload directly to any web host (cPanel, Hostinger, Netlify, Vercel, GitHub Pages, etc.)

### Why static HTML instead of React/SPA?
For a 5-page marketing site where SEO is critical, native HTML is **better for search engines** (no JS rendering required), **faster to load**, **easier to host**, and **simpler for the client to edit** in the future.

---

## Folder Structure

```
sc-commercial-concepts/
├── index.html              # Home
├── services.html           # Services
├── about.html              # About
├── contact.html            # Contact
├── quote.html              # Request a Quote
├── sitemap.xml             # SEO — sitemap
├── robots.txt              # SEO — crawler instructions
├── README.md               # This file
├── .gitignore
├── public/
│   └── images/
│       └── logo.png        # SC Commercial Concepts logo
├── src/
│   ├── css/
│   │   └── styles.css      # Custom styles (extends Tailwind)
│   └── js/
│       └── main.js         # Mobile menu, form handling, animations
└── components/             # Reserved for future reusable HTML partials
```

---

## SEO Features

- ✅ Unique `<title>` and `<meta description>` per page
- ✅ Targeted keywords (commercial cleaning Westland, janitorial Detroit, etc.)
- ✅ Canonical URLs
- ✅ Open Graph + Twitter Card meta tags
- ✅ Structured data (JSON-LD): `LocalBusiness` + `Service` schemas
- ✅ `sitemap.xml` and `robots.txt`
- ✅ Semantic HTML (header, nav, main, footer, article, section, aside)
- ✅ Image `alt` attributes on all meaningful images
- ✅ Mobile-friendly + responsive (Tailwind breakpoints)
- ✅ Lazy-loaded non-critical images

---

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| SC Green | `#8DAD2A` | Primary brand, CTAs, accents |
| SC Green Dark | `#7a961f` | Hover states |
| SC Black | `#1a1a1a` | Headings, dark sections |
| SC Dark | `#111111` | Footer / deepest dark |
| White | `#FFFFFF` | Backgrounds |

---

## Business Info

- **Company:** SC Commercial Concepts
- **Owner:** Kimberly Tremble
- **Phone:** 313-585-9717
- **Email:** kimt@sc-commercialconcepts.com
- **Locations:** Westland, MI (HQ) + Downtown Detroit
- **Service Area:** Westland, Detroit & Southeast Michigan
- **Hours:** Mon–Fri, 8:00 AM – 6:00 PM
- **Founded:** 2010

---

## How to Run / Preview Locally

The simplest way:

```bash
# Open the home page directly in your browser
open index.html
```

Or run a tiny local server (recommended for testing form submission and font loading):

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000

# OR Node.js (npx)
npx serve .
```

---

## Deployment

The site is **static** — deploy to any standard host:

- **Hostinger / cPanel / shared hosting:** Upload all files via FTP to `public_html/`
- **Netlify:** Drag-and-drop the project folder, or connect this repo
- **Vercel:** `vercel --prod`
- **GitHub Pages:** Push to repo → Settings → Pages → Deploy from main

Make sure to update the canonical URL in each HTML page if deploying under a different domain.

---

## Form Submissions

The contact and quote forms currently show a success message client-side. To wire up real email delivery, integrate one of:

- [Formspree](https://formspree.io/) — change `<form>` action to your Formspree endpoint
- [Netlify Forms](https://docs.netlify.com/forms/setup/) — add `data-netlify="true"` to the `<form>` tag
- [Web3Forms](https://web3forms.com/) — free email forwarding
- A custom backend (Node/Express, PHP, etc.)

---

## License

© 2026 SC Commercial Concepts. All Rights Reserved.
