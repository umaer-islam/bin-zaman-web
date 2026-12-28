# Brain.md — Bin Zaman Group Master Context

> **Purpose:** Single entry-point memory for AI agents and developers working on `https://binzamangroup.com/`. Read this first to retain 100% of business, design, library, SEO/AEO/GEO, and deployment context at minimal token cost.

---

## 1. Identity & Business Model
- **Brand:** **Bin Zaman Group** (`https://binzamangroup.com`)
- **Model:** Bangladeshi real estate company operating **project-wise**:
  1. Sell undivided **land shares** first (`Saf Kabla` registration).
  2. Construct the residential apartment building and sell **finished flats**.
  3. Provide buyer guides, document verification checklists, and consultations.
- **Slogan (EN):** `Every Great future starts with land`
- **Slogan (BN):** `প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই`
- **Developer Credit:** `Umaer Islam | Full Stack Web Developer` — `https://umaerislam.com/` — `umaerislam23@gmail.com`

---

## 2. Active Flagship Project & Contact Facts (`src/data/site-data.ts`)
- **Project:** `Al Qamar Palace`
- **Location:** `Zam Zam City, Dhaka` (`Only 3km away from Bosila Bridge`)
- **Land & Plan:** `5.5 Katha` (`North / South Facing`) · Planned `10-Storey · 3 Flats/Floor` (`1,200 sq ft` / flat) · `25 ft & 30 ft Roads` · `Electricity Available`
- **Shares:** `30` total · `26` sold · **`4` remaining** · **`৳4,70,000`** per share (`Saf Kabla`)
- **Office:** `House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh`
- **Hours:** `Sat–Thu 10 AM–10 PM`
- **Phones:** `+880 1954-220792` (Primary / WhatsApp) · `+880 1840-465778` (Alt)
- **Email & Social:** `binzamangroup@gmail.com` · `https://www.facebook.com/binzamangroup`

---

## 3. Tech Stack & Library-First Rule
- **Core:** React `19.3.1`, TypeScript `~5.7.2`, Vite `6.4.6`, Tailwind CSS v4 (`@tailwindcss/vite`), React Router `v7`, SSR prerendering (`scripts/prerender.mjs` for 9 routes).
- **Strict Rule:** Always use components, elements, and animations from installed libraries — **never hand-roll custom UI/animations**:
  - **UI Primitives:** **Shadcn UI** (`components.json`, `src/components/ui/`) → `npx shadcn@latest add <name>`
  - **Animated Primitives:** **Animate UI** (`@animate-ui/react`, `<AnimateUIProvider>` in `src/App.tsx`) → `npx @animate-ui/cli@latest animate <name>`
  - **Interactive / Shader Effects:** **React Bits** (`@react-bits` in `components.json`, e.g., `MoltenMetal.tsx`) → `npx shadcn@latest add @react-bits/<name>`
  - **Text & Metric Motion:** **Motion Brew** (`src/components/motion-brew/`: `BlurText`, `HighlightText`, `AnnotationText`, `MetricSplit`)
  - **Scroll & Layout Motion:** `motion`, `framer-motion`, `gsap`, `@gsap/react`, `lenis` (`src/components/motion/ScrollSettle.tsx`)
- **Bangla Font:** `HindSiliguri-SemiBold` (`public/fonts/HindSiliguri-SemiBold.ttf`)
- **Footer:** White theme with `MoltenMetal` background and visible bottom brand wordmark.

---

## 4. Knowledge Graph & Low-Token Navigation
- **Query Graph First:** `graphify query "<question>"` (2,999 nodes, 5,064 edges; auto-rebuilt via `.git/hooks/post-commit`).
- **Map & Docs:**
  - Operating rules & commands: [AGENTS.md](AGENTS.md)
  - Full brand, schema & SEO memory: [docs/CONTEXT-MEMORY.md](docs/CONTEXT-MEMORY.md)
  - UI/motion selection matrix: [docs/COMPONENT-LIBRARY.md](docs/COMPONENT-LIBRARY.md)
  - 9 prerendered routes & deployment: [docs/PROJECT-MAP.md](docs/PROJECT-MAP.md)
  - Admin UI & dashboard rules: [docs/ADMIN-DESIGN-RULES.md](docs/ADMIN-DESIGN-RULES.md)
  - Graph summary: [graphify-out/GRAPH_REPORT.md](graphify-out/GRAPH_REPORT.md)

---

## 5. Build, SEO/Schema & Deployment Invariants
- **Package Installs:** `.npmrc` sets `legacy-peer-deps=true` (required for `react-helmet-async` on React 19, including Vercel preview builds).
- **Verification:** Always run `npm run lint` and `npm run build` before committing.
- **Git Workflow:** Always `git commit` and `git push origin main` after every change.
- **cPanel Package:** Zip the contents inside `dist/` (not the `dist/` folder itself) into `binzamangroup-cpanel-dist.zip`.
- **Schema Guardrails:** Never add `designer` to `WebPage` or `address` directly to `RealEstateListing` (flagged by `validator.schema.org`).
- **Placeholder Status:** Placeholder site development is retired; `binzamangroup-placeholder-cpanel.zip` is archived only. Focus is strictly on the main production site.
