# Project Map & Deployment Reference

## Prerendered Routes (9 Total)

Configured in `src/App.tsx` and prerendered by `scripts/prerender.mjs`:

1. `/` — `src/pages/HomePage.tsx`
2. `/projects/shuchona-model-town-land-share` — `src/pages/ProjectPage.tsx`
3. `/land-share-mohammadpur` — `src/pages/MohammadpurPage.tsx`
4. `/about` — `src/pages/AboutPage.tsx`
5. `/contact` — `src/pages/ContactPage.tsx`
6. `/guides/land-share-buying-guide-dhaka` — `src/pages/BuyingGuidePage.tsx`
7. `/guides/land-document-verification-checklist-bangladesh` — `src/pages/ChecklistGuidePage.tsx`
8. `/guides/land-share-vs-ready-flat-dhaka` — `src/pages/ComparisonGuidePage.tsx`
9. `/faq` — `src/pages/FaqPage.tsx`

## Directory Responsibilities

| Path | Purpose |
| :--- | :--- |
| `src/data/site-data.ts` | Global brand, contact, navigation, footer, and shared metadata |
| `src/data/pages-data.ts` | Page-specific copy, FAQs, guides, and structured content |
| `src/components/` | Page sections (`HeroSection`, `Navbar`, `Footer`, `SharesSection`, etc.) |
| `src/components/ui/` | Shadcn UI components, `MoltenMetal`, `motion-footer`, `PageShell`, widgets |
| `src/components/motion-brew/` | Text & metric animation primitives |
| `src/components/motion/` | Scroll choreography (`ScrollSettle`) |
| `public/` | Static assets, fonts, `.htaccess`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `ai.txt`, `humans.txt`, `rss.xml`, `privacy.html`, `terms.html`, `credits.html` |
| `scripts/prerender.mjs` | Generates static HTML for all 9 routes into `dist/` |

## Build & cPanel Deployment

1. Run verification and build:
   ```powershell
   npm run lint; if ($LASTEXITCODE -eq 0) { npm run build }
   ```
2. Package `dist/` contents (not the `dist` folder itself) into `binzamangroup-cpanel-dist.zip` for cPanel `public_html` extraction.
3. Note: `binzamangroup-placeholder-cpanel.zip` is kept as the archived placeholder deployment bundle.
