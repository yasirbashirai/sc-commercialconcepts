# SC Commercial Concepts — Deployment Guide

This `deploy/` folder is the **production-ready bundle** of the website. Everything inside it can be uploaded directly to your hosting provider — no build step required.

---

## 📦 What's Inside

```
deploy/
├── index.html              → Home page
├── services.html           → Services page
├── about.html              → About page
├── contact.html            → Contact page
├── quote.html              → Request a Quote page
├── 404.html                → Custom 404 error page
├── .htaccess               → Apache rules (gzip, caching, security, redirects)
├── robots.txt              → Search engine crawler rules
├── sitemap.xml             → SEO sitemap
├── manifest.webmanifest    → PWA / mobile install manifest
├── browserconfig.xml       → Windows tile config
├── humans.txt              → Human-readable team file
├── _redirects              → Netlify routing rules
├── _headers                → Netlify HTTP headers
├── vercel.json             → Vercel config
├── .well-known/
│   └── security.txt        → Security contact (RFC 9116)
├── public/
│   └── images/             → All site images (logo, hero, about, conference)
└── src/
    ├── css/styles.css
    └── js/main.js
```

---

## 🚀 Deployment — Pick Your Host

### Option 1: **Hostinger / cPanel / Shared Apache Hosting** ⭐ (recommended for this project)

1. **Log in** to your Hostinger control panel (hPanel) → **File Manager**.
2. Navigate to `public_html/` (or your domain's document root).
3. **Delete** any default placeholder files (`default.html`, `index.php`, etc.).
4. **Upload the entire contents of this `deploy/` folder** into `public_html/`.
   - Use FTP (FileZilla) or hPanel's drag-and-drop uploader.
   - Make sure hidden files (`.htaccess`, `.well-known/`) are uploaded too — in FileZilla: View → Show hidden files.
5. After uploading, visit `https://sc-commercialconcepts.com` to verify.
6. **Enable SSL**: Hostinger → Security → SSL → Install Free SSL.
7. **Once SSL is active**, edit `.htaccess` and **uncomment**:
   - The "Force HTTPS" block (section 3)
   - The `Strict-Transport-Security` line (section 8)

### Option 2: **Netlify** (free tier, easiest)

```bash
# Install Netlify CLI once:
npm install -g netlify-cli

# From the deploy/ folder:
cd deploy
netlify deploy --prod
```

Or drag-and-drop the entire `deploy/` folder onto https://app.netlify.com/drop

The included `_redirects` and `_headers` files configure routing and headers automatically.

### Option 3: **Vercel**

```bash
npm install -g vercel
cd deploy
vercel --prod
```

`vercel.json` handles all routing and headers.

### Option 4: **GitHub Pages**

1. Create a new GitHub repository.
2. Push the **contents of `deploy/`** (not the folder itself) to the `main` branch.
3. Repo → Settings → Pages → Source = `main` branch, root.
4. Wait 1–2 min, your site is live at `https://<username>.github.io/<repo>/`.

> Note: GitHub Pages does NOT respect `.htaccess`. Custom 404 only works if file is named `404.html` in the root (it is ✅).

---

## 🔌 Forms — Wiring to Real Email

The contact form (`contact.html`) and quote form (`quote.html`) currently show a success message client-side only. Pick **one** of these to actually receive submissions:

### A) Formspree (easiest, free tier)
1. Sign up at https://formspree.io/.
2. Create a form, copy your endpoint (e.g. `https://formspree.io/f/abc123`).
3. In `contact.html`, change `<form id="contact-form">` to:
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
4. Repeat for `quote.html` with a separate Formspree endpoint.
5. Remove the `e.preventDefault()` line in `src/js/main.js` (or let Formspree handle the submission).

### B) Netlify Forms (free if hosting on Netlify)
Add `data-netlify="true"` and `name="contact"` to each `<form>`:
```html
<form id="contact-form" name="contact" method="POST" data-netlify="true">
```

### C) Web3Forms (free, no account needed)
https://web3forms.com — change form action to your access-key endpoint.

### D) Custom backend
Point the form `action` to your own server endpoint (Node, PHP, etc.).

---

## 🔍 Post-Launch SEO Checklist

After deploying, do these to maximize search visibility:

- [ ] **Google Search Console** — https://search.google.com/search-console
  - Add your domain, verify ownership (DNS or HTML file)
  - Submit `https://sc-commercialconcepts.com/sitemap.xml`
- [ ] **Google Business Profile** — https://business.google.com
  - Claim/create profile for SC Commercial Concepts
  - Add photos, hours, service areas
- [ ] **Bing Webmaster Tools** — https://www.bing.com/webmasters
- [ ] **Test mobile-friendliness** — https://search.google.com/test/mobile-friendly
- [ ] **PageSpeed Insights** — https://pagespeed.web.dev — aim for 90+
- [ ] **Rich Results Test** — https://search.google.com/test/rich-results — verify the LocalBusiness schema is detected
- [ ] **Update business address** in:
  - JSON-LD schema (in `index.html`, line ~62)
  - Footer of all pages (Westland, MI / Detroit listings)
- [ ] **Add real social media URLs** to JSON-LD `sameAs` field
- [ ] **Open Graph image** — replace logo.png with a 1200×630 banner for nicer social shares
- [ ] **Add Google Analytics or Plausible** if you want traffic stats

---

## ⚡ Performance Optimization (Optional)

The site already loads fast. To squeeze more out:

1. **Compress hero/about/conference images**
   - Currently ~2 MB each. Use https://squoosh.app or `imagemagick` to resave as WebP at 80% quality (~200–400 KB).
   - Replace `.png` references in HTML with `.webp` versions.

2. **Self-host Tailwind CSS** (currently CDN)
   - Run `npx tailwindcss -i input.css -o output.css --minify` to produce a small static CSS file.
   - Removes the 30 KB CDN dependency.

3. **Self-host Google Fonts**
   - Download Anton, Oswald, Inter `.woff2` files.
   - Use `@font-face` in `styles.css`.
   - Removes external request to fonts.googleapis.com.

---

## 🛠️ Common Issues

**Logo not showing on production?**
→ Check FTP upload included `public/images/logo.png`. Hidden files might be skipped — enable "Show hidden files" in your FTP client.

**Site shows directory listing?**
→ `.htaccess` might not have uploaded. Re-upload it; verify `Options -Indexes` is in there.

**Forms don't send email?**
→ See "Forms — Wiring to Real Email" section above. Forms are client-side only out of the box.

**Mixed content warnings?**
→ All assets are relative paths. If you see this, check the page is served over HTTPS and all `<a>` and `<img src>` use `https://` for external resources.

**404 not styled correctly?**
→ Make sure `404.html` is in the document root, not a subfolder.

---

## 📞 Questions

For deployment questions or site updates, contact:
- **Owner:** Kimberly Tremble
- **Email:** kimt@sc-commercialconcepts.com
- **Phone:** 313-585-9717

---

© 2026 SC Commercial Concepts. All Rights Reserved.
