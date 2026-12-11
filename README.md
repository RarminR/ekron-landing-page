# Ekron landing page

The marketing site for Ekron, the AI layer for wholesale distributors: it connects to email, WhatsApp, phone,
documents and the ERP a distributor already runs, and puts AI employees on the jobs the team does by hand.

The page is static HTML built at deploy time, so every word is in the HTML the server sends. Script only animates.

```
index.template.html  the page, with {{ ui.section.key }} placeholders
data.js              every string, English and Romanian, keyed by section
site.css             the Ekron design system for the website (tokens, ek- components)
site.js              motion only: reveals, the ask demo, the diagram, tabs, log rows
build.mjs            renders the template into _site/ (no dependencies)
roi.html             the ROI calculator, self-contained, published at /roi
assets/              fonts (Space Grotesk), logos, favicon, OG image
uploads/             raw source originals, NOT published (kept for reference)
```

`node build.mjs` writes `_site/index.html` (English), `_site/ro/index.html` (Romanian, also reached by the old
`?lang=ro`), `_site/roi/index.html`, the assets, `.nojekyll` and the `CNAME`. The build fails on an unrendered
`{{ }}`, an em or en dash, a cedilla letter (Romanian uses ș and ț) or a retired phrase from the ERP era.

## Deploying to GitHub Pages

Publishing is automated by `.github/workflows/deploy-pages.yml`. On every push
to `main` it runs `node build.mjs` and deploys `_site/` (the large `uploads/`
folder is never published).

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

```sh
node build.mjs && cd _site && python3 -m http.server 8000
# then open http://localhost:8000/ and http://localhost:8000/ro/
```

## Editing

Copy lives in `data.js`, structure in `index.template.html`. The template language is small: `{{ ui.x.y }}` for a
string, `{{#each ui.list as item}}`, `{{#if item.kind == "rhythm"}}`, and helpers for icons (`{{ icon "mail" 16 }}`),
Ekron glyphs, the mark and the FAQ JSON-LD. Strings marked "placeholder" in `data.js` stand in for copy from the
approved design canvas and should be replaced before launch.
