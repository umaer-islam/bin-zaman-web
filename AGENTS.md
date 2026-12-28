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

See [docs/PROJECT-MAP.md](docs/PROJECT-MAP.md) for the full route and deployment map, and [docs/CONTEXT-MEMORY.md](docs/CONTEXT-MEMORY.md) for persistent brand, project, SEO/GEO, and design context.

## Commands

```powershell
npm run dev       # Local Vite dev server
npm run lint      # ESLint check
npm run build     # tsc -b + client Vite build + SSR build + 9-route prerender
```

- **Package Installs:** `.npmrc` sets `legacy-peer-deps=true` (for `react-helmet-async` on React 19 and Vercel preview builds).
- **cPanel Package:** Zip the contents of `dist/` into `binzamangroup-cpanel-dist.zip` after `npm run build`.
- **Verification & Git:** Always run `npm run lint` and `npm run build` after edits, then `git commit` and `git push origin main` after every change.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
