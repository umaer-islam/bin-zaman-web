# AGENTS.md — Bin Zaman Group Website

Production website for **Bin Zaman Group** (`https://binzamangroup.com/`), a Bangladeshi real estate company specializing in project-wise land shares and finished apartment sales.

- **Stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, SSR prerendering (`scripts/prerender.mjs`).
- **Developer Credit:** Umaer Islam | Full Stack Web Developer (`https://umaerislam.com/`, `umaerislam23@gmail.com`).

## Core Engineering Rule: Library-First UI & Motion

Always build UI components, elements, and animations from the installed libraries instead of hand-coding custom CSS/JS from scratch:

1. **Shadcn UI** (`components.json`, `src/components/ui/`) — Base accessible UI components (buttons, accordions, cards, dialogs, tabs, inputs, badges, etc.).
   - Install: `npx shadcn@latest add <component>`
2. **Animate UI** (`@animate-ui/react`, `AnimateUIProvider` in `src/App.tsx`) — Animated Motion-backed Radix primitives for shadcn components.
   - Animate installed shadcn components: `npx @animate-ui/cli@latest animate <component>` (or `all`)
3. **React Bits** (`@react-bits` registry in `components.json`) — Interactive visuals, shaders, backgrounds, and special UI effects (e.g., `src/components/ui/MoltenMetal.tsx`).
   - Install from registry: `npx shadcn@latest add @react-bits/<component>`
4. **Motion Brew** (`src/components/motion-brew/`) — Editorial text and metric animations:
   - `AnnotationText`, `BlurText`, `HighlightText`, `MetricSplit`
5. **Motion / Framer Motion / GSAP / Lenis** (`motion`, `framer-motion`, `gsap`, `@gsap/react`, `lenis`) — Layout transitions and scroll choreography (e.g., `src/components/motion/ScrollSettle.tsx`).

See [docs/COMPONENT-LIBRARY.md](docs/COMPONENT-LIBRARY.md) for the exact selection matrix.

## Fast Project Map (Avoid Full-Repo Scans)

- **App & Provider:** `src/App.tsx` (routes + `<AnimateUIProvider>`)
- **Central Copy & SEO Data:** `src/data/site-data.ts`, `src/data/pages-data.ts`
- **Page Views (9 prerendered routes):** `src/pages/`
- **Landing Sections:** `src/components/`
- **Library Primitives & Effects:** `src/components/ui/`, `src/components/motion-brew/`, `src/components/motion/`
- **Global Styles & Fonts:** `src/index.css` (Tailwind v4 + `HindSiliguri-SemiBold` for Bangla)
- **Static SEO / AEO / GEO Assets:** `public/` (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `ai.txt`, `humans.txt`, `rss.xml`)

See [docs/PROJECT-MAP.md](docs/PROJECT-MAP.md) for the full route and deployment map.

## Commands

```powershell
npm run dev       # Local Vite dev server
npm run lint      # ESLint check
npm run build     # tsc -b + client Vite build + SSR build + 9-route prerender
```

- **Package Installs:** Use `--legacy-peer-deps` if needed (for `react-helmet-async` on React 19).
- **cPanel Package:** Zip the contents of `dist/` into `binzamangroup-cpanel-dist.zip` after `npm run build`.
- **Verification:** Always run `npm run lint` and `npm run build` after edits before committing.
