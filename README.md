# Srinivas K M · Portfolio

Personal portfolio of **Srinivas K M**, AI Engineer in Chennai. It's a fast static site in plain HTML, CSS and JavaScript, with no framework and no build step, ready for Vercel.

## What's inside

```
index.html                 Home: hero, about, bento, projects, experience, contact
projects/*.html            One case-study page per project (5)
404.html                   Custom not-found page
assets/css/style.css       All styles (colours and fonts are in :root at the top)
assets/js/main.js          Loader, scroll effects, cursor, clock, copy-email
assets/img/                Photos (WebP), social preview image (og-image.jpg)
Srinivas_K_M.pdf           Résumé linked from the site (date of birth and passport line removed)
favicon.svg, favicon-32.png, apple-touch-icon.png, site.webmanifest
sitemap.xml, robots.txt    For search engines
vercel.json                Clean URLs, caching and security headers
```

## Before you deploy: two find-and-replace steps

### 1. Add your email and phone

The contact details are placeholders. In VS Code press **Ctrl+Shift+H** (Cmd+Shift+H on Mac), then replace across all files:

| Find | Replace with |
|---|---|
| `hello@example.com` | your email address |
| `+91 00000 00000` | your phone, as you want it shown, e.g. `+91 70928 01644` |
| `tel:+910000000000` | your phone for the call link, no spaces, e.g. `tel:+917092801644` |

### 2. Set your real site address

After the first Vercel deploy you'll get an address like `https://your-project.vercel.app`. Replace `https://srinivas-km.vercel.app` with it across all files (it appears in `index.html`, `projects/*.html`, `404.html`, `sitemap.xml` and `robots.txt`). That keeps link previews on LinkedIn and WhatsApp and the sitemap correct. Commit and push, and Vercel redeploys automatically.

## Deploy on Vercel

1. Push this folder to `github.com/srini1812/Portfolio`.
2. On [vercel.com](https://vercel.com), click **Add New → Project** and import the `Portfolio` repo.
3. Settings: **Framework Preset: Other**. Leave Build Command empty, and Output Directory as the root (`.`).
4. Click **Deploy**.

Every push to `main` redeploys. Optional: add a custom domain in **Project → Settings → Domains**.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works, but the 404 page and clean URLs only work on Vercel.

## Editing

- **Text** is plain HTML in `index.html` and `projects/*.html`.
- **Colours**: change `--lime` (the accent) and other variables at the top of `assets/css/style.css`.
- **Photos**: replace files in `assets/img/` and keep the same names (WebP, about 1000–2000 px wide).
- **Résumé**: replace `Srinivas_K_M.pdf` with a new version using the same file name.
- **Motion** turns off automatically for visitors who have "reduce motion" set on their device.
