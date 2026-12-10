# Ekron — landing page

A single-page marketing site for Ekron, an AI-native ERP for FMCG distribution.

The page is one self-contained HTML document (`Ekron.dc.html`) rendered by a
small client-side runtime (`support.js`), which loads React from a CDN and
mounts the `<x-dc>` template. There is no build step for the page itself.

```
Ekron.dc.html   ← editable source of truth (the page)
support.js      ← runtime that renders it (loads React/Babel from unpkg)
data.js         ← scripted-walkthrough data + EN/RO copy for the
                  interactive modules (hero chat M0, tabs M1–M6)
roi.html        ← the ROI calculator, self-contained, published at /roi
assets/         ← images, videos, posters, OG image, favicon (shipped)
uploads/        ← raw source originals, NOT published (kept for reference)
```

All interactive demos are scripted: no network calls, no model calls. Every
conversation, order line and price they show lives in `data.js`. The RO
strings are served with `?lang=ro` (new sections and modules only).

## Deploying to GitHub Pages

Publishing is automated by `.github/workflows/deploy-pages.yml`. On every push
to `main` it assembles a clean site (copies `Ekron.dc.html` to `index.html`,
includes `support.js` and `assets/`, adds `.nojekyll`, and excludes the large
`uploads/` folder) and deploys it.

**One-time setup:** in the repository, go to **Settings → Pages → Build and
deployment → Source** and select **GitHub Actions**. Then push to `main` (or
run the workflow manually from the **Actions** tab). The site publishes to:

```
https://ekron.ai/
```

**Custom domain (`ekron.ai`).** The domain is configured in Pages settings and
reasserted on every deploy via the `CNAME` file the workflow writes. DNS is
managed at Porkbun and must point the apex at GitHub Pages:

- `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` `www` → `rarminr.github.io`

GitHub provisions the HTTPS certificate automatically once DNS resolves (can
take up to ~24h); then enable **Enforce HTTPS** in Settings → Pages.

## Local preview

The runtime needs an HTTP server (the `assets/` and `support.js` paths are
relative) and internet access (React loads from a CDN):

```sh
python3 -m http.server 8000
# then open http://localhost:8000/Ekron.dc.html
```

## Editing

Edit `Ekron.dc.html`. The visible markup lives inside `<x-dc>`; page metadata
(title, description, Open Graph tags, favicon) lives in the static `<head>` so
search engines and social scrapers can read it without running JavaScript.
