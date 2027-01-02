# center-industrial-supply.github.io

Static rebuild of [centerindustrial.com](https://centerindustrial.com) from the Wayback Machine archive (snapshot `20250404141503`, April 4, 2025).

Public URL (until DNS cutover): https://center-industrial-supply.github.io  
Cloudflare Pages production: https://cisc-6o4.pages.dev/

## Framework: Astro

This site uses [Astro](https://astro.build) as the static site generator. Content is organized as markdown files with YAML frontmatter (Jekyll-style), built into pages via Astro content collections and layouts.

### Development

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # output to dist/
npm run preview  # preview production build
npm run check    # Astro type check
npm run test:smoke  # smoke-test the dist/ build
npm run ci       # check + build + LFS pointer check + smoke test
```

## Checks

Every pull request targeting `main`, and every push to `main`, runs the GitHub Actions workflow in [`.github/workflows/ci.yml`](.github/workflows/ci.yml). The job is named `ci`.

On each run it:

1. Checks out the repo with Git LFS (`lfs: true`)
2. Sets up Node 22 with the npm cache
3. Installs dependencies with `npm ci`
4. Type-checks with `npx astro check`
5. Builds the static site with `npm run build`
6. Confirms image files are real binaries, not Git LFS pointers (`bash scripts/verify-not-lfs-pointers.sh`)
7. Smoke-tests `dist/` (`npm run test:smoke`): `/`, `/about-us/`, `/contact-us/`, `/support/`, `/products/`, and `404.html` must exist, and every internal `href`/`src` in Astro-built HTML must resolve to a file in `dist/`

External links (`https://`, `mailto:`, `tel:`) and in-page anchors are ignored. Legacy WordPress HTML copied from `public/` (for example `/cart/` and `/product-tag/`) is left out of the link scan; missing archive assets for those pages are listed in [BROKEN-ASSETS.md](BROKEN-ASSETS.md).

The Cloudflare Pages Git integration for project `cisc` is the PR deploy. GitHub Actions does not publish a second preview. After you open or update a PR, wait for the **Cloudflare Pages** check and the `cloudflare-workers-and-pages` bot comment, then use the **Branch Preview URL** (`https://<sanitized-branch>.cisc-6o4.pages.dev`).

### Run the checks locally

```bash
git lfs install && git lfs pull
npm ci
npm run ci
```

`npm run check`, `npm run build`, `bash scripts/verify-not-lfs-pointers.sh`, and `npm run test:smoke` can also be run on their own.

### Read a failure

Open the PR **Checks** tab and select the `ci` job. The failing step name tells you where to look:

| Failed step | What it means | What to do |
|-------------|---------------|------------|
| Type check | `astro check` reported a type or Astro diagnostic error | Run `npm run check` locally and fix the file and line in the log |
| Build site | `astro build` failed | Run `npm run build` and fix the import, content, or template error |
| Verify image files are not LFS pointers | A `.jpg`/`.png` is still an LFS pointer | Run `git lfs pull`, confirm `file public/images/...` reports image data, and commit the real binary |
| Smoke test | A required page is missing, or an internal link/image path does not exist in `dist/` | Run `npm run build && npm run test:smoke` and fix the path named in the error |

If the **Cloudflare Pages** check fails, read that check, the bot comment, and the `cisc` deployment log. The preview URL is only valid after that check succeeds.

### Project structure

```
src/
  content/
    products/              # 174 product pages (markdown + frontmatter)
    product-categories/    # 87 category pages (nested directories)
  components/              # Header, Footer, CategoryCards, etc.
  data/                    # Top-level category nav data
  layouts/
    BaseLayout.astro       # Site shell (header/footer)
    PageLayout.astro       # Standard interior pages
    ProductLayout.astro    # Single product pages
    CategoryLayout.astro   # Category listing pages
  lib/                     # Build-time utilities
  pages/                   # Route entry points (home, about, 404, dynamic routes)
public/
  assets/                  # CSS, JS
  images/                  # Product, category, and brand images (preferred for new assets)
    products/              # Product photography
  wp-content/              # Legacy WordPress assets from archive (do not add new files here)
scripts/
  migrate-to-content.py    # One-time HTML → markdown migration
  download-wayback.py      # Wayback recovery utilities
```

### Content model (Jekyll-style frontmatter)

**Product** (`src/content/products/buddy-arc-145.md`):

```yaml
---
title: "Buddy Arc 145"
slug: "buddy-arc-145"
layout: product
description: "..."
brand: "ESAB"
category: "standard-equipment/mma-welding-equipment/esab"
images:
  - "/images/products/buddy-arc-145/ESAB-Buddy-Arc-145.jpg"
# clearance: true   # optional; shows the product on /clearance/
---
```

**Category** (`src/content/product-categories/standard-equipment.md`):

```yaml
---
title: "Standard Equipment"
slug: "standard-equipment"
layout: category
description: "Manual Gas Apparatus, MMA, MIG/MAG..."
subcategories:
  - slug: "gas-welding-and-cutting-apparatus"
    title: "Gas Welding and Cutting Apparatus"
    image: "/images/categories/gas-welding-and-cutting-apparatus.png"
---
```

New images belong under `public/images/` (see [agents.md](agents.md)). Legacy `/wp-content/uploads/` paths from the WordPress archive may still appear in migrated content.

### Editing pages

- **Products & categories**: Edit markdown files in `src/content/`. URLs are preserved (`/product/{slug}/`, `/product-category/{nested-path}/`).
- **Site pages** (home, about, contact, support): Edit Astro files in `src/pages/` with frontmatter blocks.
- **Navigation data**: `src/data/categories.ts`, `src/data/brands.ts`

### Clearance items

To list a product on the Clearance page (`/clearance/`), add `clearance: true` to that product's markdown frontmatter in `src/content/products/`:

```yaml
clearance: true
```

Remove the field or set `clearance: false` to take it off the page. The Clearance page only shows categories that have at least one tagged product. Leave products untagged until staff name the SKUs.

To re-migrate from archived HTML (if re-downloaded from Wayback):

```bash
python3 scripts/migrate-to-content.py
```

## Recovery scripts

To re-download pages from the Wayback Machine:

```bash
pip install wayback-archive
export WAYBACK_URL="https://web.archive.org/web/20250404141503/https://centerindustrial.com/"
export OUTPUT_DIR="./public"
export SKIP_LIVE_FALLBACK=true
python3 scripts/download-wayback.py
python3 scripts/cleanup-wayback-refs.py ./public
python3 scripts/migrate-to-content.py
```

See [BROKEN-ASSETS.md](BROKEN-ASSETS.md) for missing URLs from the archive.

Agent conventions (image paths, content model, skills): [agents.md](agents.md).

## Deployment

Cloudflare Pages project **`cisc`** (Ryze Ventures account) is the production host for this site. GitHub Pages remains enabled as a fallback until the DNS cutover in CI-44.

Canonical URLs in `astro.config.mjs` stay on `https://center-industrial-supply.github.io` until that cutover. Do not change DNS or the `site` value as part of routine deploys.

### Cloudflare Pages production

| Setting | Value |
|---------|--------|
| Project | `cisc` |
| Production URL | https://cisc-6o4.pages.dev/ |
| Production branch | `main` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node | `NODE_VERSION=22` (site requires Node `>=22.12.0`) |
| Custom domains | none yet (`cisc` has no custom domain) |

Every push to `main` triggers a production build. Confirm the live deployment matches the current head of `main`:

1. Open the Cloudflare dashboard → **Workers & Pages** → **cisc** → **Deployments**.
2. Check that the current Production deployment is successful and that its commit SHA matches `git rev-parse origin/main`.
3. Spot-check https://cisc-6o4.pages.dev/ and a few inner pages.

Unknown paths and missing assets return HTTP 404 using `src/pages/404.astro` (built to `dist/404.html`). Legacy static pages such as `/cart/` and `/feed/` continue to be served from `public/`.

### Rollback

To restore a previous successful Cloudflare production deployment:

1. In the Cloudflare dashboard, go to **Workers & Pages** → **cisc** → **Deployments**.
2. Open **All deployments**, find the last known-good **Production** deployment, open its actions menu, and choose **Rollback to this deployment**.
3. Confirm the dialog. Preview deployments cannot be rollback targets.
4. Recheck https://cisc-6o4.pages.dev/ after the rollback.

Keep GitHub Pages available while investigating. Do not change DNS as part of a rollback.

### GitHub Pages fallback

GitHub Actions (`.github/workflows/deploy.yml`) still builds with `npm run build` and deploys the `dist/` folder to GitHub Pages on every push to `main`. The public URL remains https://center-industrial-supply.github.io until CI-44.

### Pull request previews

Cloudflare Pages creates a preview for every non-production branch (`preview_deployment_setting: all`). Prefer the **Branch Preview URL** from the Cloudflare bot comment (`https://<sanitized-branch>.cisc-6o4.pages.dev`) when sharing a PR. Agents should always include that PR env link (see [agents.md](agents.md)).

Preview responses include `x-robots-tag: noindex`. Creating or updating a preview does not change the production deployment at https://cisc-6o4.pages.dev/.

If a preview fails:

1. Open the PR and read the **Cloudflare Pages** check plus the `cloudflare-workers-and-pages` bot comment.
2. In Cloudflare, open **cisc** → **Deployments**, select the failed preview, and read the build log.
3. Confirm the build command is `npm run build`, the output directory is `dist`, `NODE_VERSION=22`, and Git LFS images were checked out as real binaries.
4. Retry the deployment from the Cloudflare dashboard after fixing the cause. Do not create a second Pages project.

Existing preview URLs stay reachable after a PR is closed or merged. Preview retention is unchanged; whether to clean those deployments up is still an open question.

### Verify a deployment

```bash
# Production host
curl -I https://cisc-6o4.pages.dev/
curl -I https://cisc-6o4.pages.dev/about-us/
curl -I https://cisc-6o4.pages.dev/this-page-should-not-exist/

# Branch preview from the Cloudflare bot comment
curl -I https://<sanitized-branch>.cisc-6o4.pages.dev/
```

Known pages should return HTTP 200. Unknown pages and missing assets should return HTTP 404 and the custom 404 page, not the homepage. Preview responses should include `x-robots-tag: noindex`.
