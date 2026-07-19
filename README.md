# Swayam Shinde — Portfolio (AstroJS, SEO-ready)

Dark server-room-themed freelance portfolio built with [Astro](https://astro.build), ready to deploy free on Cloudflare Pages and rank on Google.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## Go live — free, shareable, works on mobile

### Option A: GitHub Pages (easiest — workflow included)

1. Create a new GitHub repo named exactly **`Swayam832.github.io`** (public).
2. Push this project to it:
   ```bash
   git init && git add . && git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/Swayam832/Swayam832.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Source → GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and deploys automatically.
   Your site goes live at **https://swayam832.github.io** — share the link with anyone, opens on any phone.

### Option B: Cloudflare Pages (as in the video)

```bash
npm run build      # outputs static site to ./dist
npm run deploy     # builds + deploys via wrangler (needs `npx wrangler login` once)
```

Or connect the repo in the Cloudflare Pages dashboard: build command `npm run build`, output directory `dist`.

## SEO features included

- Keyword-optimized title, meta description & keywords on every page
- Open Graph + Twitter card tags, theme-color, canonical URLs
- JSON-LD structured data: `Person`, `ProfessionalService`, and `FAQPage` schemas
- Long-form keyword-rich content section + FAQ section (rich-result eligible)
- Auto-generated sitemap via `@astrojs/sitemap` → `/sitemap-index.xml`
- `robots.txt`, 404 page, About / Contact / Privacy / Terms pages
- Fully static output — fast loads, top Core Web Vitals

## After deploying (to rank on Google)

1. Set your real domain in `astro.config.mjs` (`site`) and `public/robots.txt`.
2. Submit `https://yourdomain.com/sitemap-index.xml` to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).
3. If using Cloudflare Pages, set a redirect from `*.pages.dev` to your custom domain to avoid duplicate content.
4. Optionally add Google Analytics in `src/layouts/Layout.astro`.

## Before going live — replace placeholders

- **Domain**: `https://swayamshinde.dev` in `astro.config.mjs` and `public/robots.txt`.
- **Bachelor's degree**: details in `src/components/Journey.astro` and `src/pages/about.astro`.

## Structure

```
src/
  layouts/Layout.astro        # theme, nav, footer, SEO meta, JSON-LD schemas, status ticker
  pages/
    index.astro               # main page (all sections)
    about.astro, contact.astro, privacy-policy.astro, terms.astro, 404.astro
  components/
    Hero.astro                # server-rack hero with status LEDs
    Services.astro            # services with custom server/cloud SVG icons
    Project.astro             # Cloud Cost Optimizer showcase + demo visuals
    TradeIcon.astro           # TradeIcon stock platform showcase
    Certifications.astro      # OCI certs
    Journey.astro             # experience & education timeline
    Skills.astro              # tech stack
    SeoContent.astro          # long-form keyword-rich content
    Faq.astro                 # FAQ with FAQPage JSON-LD
    Contact.astro             # contact CTA
public/
  robots.txt, favicon.svg
```
"# Swayam-Portfolio-Website" 
