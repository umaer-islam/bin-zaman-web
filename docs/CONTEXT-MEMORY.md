# Persistent Context & Project Memory

Single source of truth so no session ever loses business, design, SEO/AEO/GEO, or technical context.
For codebase navigation and architecture, query the knowledge graph first: `graphify query "<question>"` or `graphify-out/GRAPH_REPORT.md`.

## 1. Brand, Business & Project Facts (`src/data/site-data.ts`)

- **Company:** Bin Zaman Group (`https://binzamangroup.com`) — Bangladeshi real estate company operating project-wise: selling undivided land shares first, then building residential apartments and selling finished flats, alongside buyer guides and consultations.
- **Slogan (EN):** `Every Great future starts with land`
- **Slogan (BN):** `প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই`
- **Current Project:** `Al Qamar Palace`
  - **Location:** `Zam Zam City, Dhaka` (`Only 3km away from Bosila Bridge`)
  - **Plot Area & Facing:** `5.5 Katha`, `North / South Facing`
  - **Building Plan:** `10-Storey · 3 Flats/Floor`, `1,200 sq ft` per unit
  - **Road Access & Utilities:** `25 ft & 30 ft Roads`, `Electricity Available`
  - **Share Allocation:** `30` total undivided shares (`26` sold, `4` remaining) at `৳4,70,000` (`470000` BDT) per share (`Saf Kabla` transfer)
- **Office & Contact:**
  - **Address:** `House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh`
  - **Office Hours:** `Sat–Thu 10 AM–10 PM`
  - **Primary Phone / WhatsApp:** `+880 1954-220792` (`https://wa.me/8801954220792`)
  - **Alternate Phone:** `+880 1840-465778`
  - **Email:** `binzamangroup@gmail.com`
  - **Facebook:** `https://www.facebook.com/binzamangroup`
- **Developer Credit:** `Umaer Islam | Full Stack Web Developer` — `https://umaerislam.com/` — `umaerislam23@gmail.com` (featured in `package.json`, footer, `/credits.html`, and JSON-LD schema).

## 2. Design & Typography Decisions

- **Bangla Typography:** `HindSiliguri-SemiBold` (`public/fonts/HindSiliguri-SemiBold.ttf`) for Bangla text.
- **Footer & Visual Effects:** White footer theme using `MoltenMetal` (React Bits) background and visible bottom brand wordmark.
- **UI & Animation Standard:** Library-first only (`Shadcn UI`, `Animate UI`, `React Bits`, `Motion Brew`, `Motion`, `Framer Motion`, `GSAP`, `Lenis`). See [COMPONENT-LIBRARY.md](COMPONENT-LIBRARY.md) and `.agent/rules/ui-libraries.md`.

## 3. SEO, AEO & GEO Guardrails

- **Prerendering:** All 9 routes in `src/App.tsx` are prerendered to static HTML via `scripts/prerender.mjs` on every `npm run build`.
- **Schema.org:** Do not use `designer` on `WebPage` or `address` directly on `RealEstateListing` (flagged previously by validator.schema.org). Keep `creator`, `maintainer`, `Organization`, `LocalBusiness`, `FAQPage`, `BreadcrumbList`, and `SpeakableSpecification` valid.
- **Installed AI/SEO Skills (`.agent/skills/`):** `seo`, `geo-optimizer`, `aeo-master`, `aeo-audit`, `aeo-benchmark`, `ai-traffic-detector`, `llms-txt-checker`, `token-counter`.
- **Static Discovery Files (`public/`):** `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `ai.txt`, `humans.txt`, `rss.xml`, `privacy.html`, `terms.html`, `credits.html`.

## 4. Deployment & Packaging Rules

- **Install flag:** Use `--legacy-peer-deps` when installing packages (needed for `react-helmet-async` alongside React 19).
- **cPanel Bundle:** After `npm run lint` and `npm run build`, zip the contents of `dist/` (not the `dist/` folder itself) into `binzamangroup-cpanel-dist.zip`.
- **Graphify Context:** `.git/hooks/post-commit` and `post-checkout` automatically run `graphify update .` (free, AST-based, no LLM cost). Run `graphify query "<topic>"` before scanning files manually.
