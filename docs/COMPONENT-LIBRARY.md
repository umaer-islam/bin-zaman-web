# Component & Animation Library Guide

Quick lookup for choosing the right library in `M:\Bin Zaman Developers\website`. Keep tokens low by adding/reusing primitives instead of writing custom CSS/JS.

## Library Selection Matrix

| Need | Library | Where / Command |
| :--- | :--- | :--- |
| Buttons, Cards, Badges, Inputs, Forms | **Shadcn UI** | `npx shadcn@latest add button card badge input` |
| Accordions, Dialogs, Tabs, Dropdowns, Sheets, Tooltips | **Shadcn UI + Animate UI** | `npx shadcn@latest add <name>` then `npx @animate-ui/cli@latest animate <name>` |
| Animated headings, text blurs, highlights, counters | **Motion Brew** | `src/components/motion-brew/` (`BlurText`, `HighlightText`, `AnnotationText`, `MetricSplit`) |
| Interactive shaders, WebGL backgrounds, hero effects | **React Bits** | `npx shadcn@latest add @react-bits/<name>` (see `src/components/ui/MoltenMetal.tsx`) |
| Scroll reveals & section settle transitions | **Motion / GSAP** | `src/components/motion/ScrollSettle.tsx`, `motion/react`, `gsap`, `lenis` |
| Icons | **Lucide React** | `import { ... } from "lucide-react"` |
| Class merging & variants | **Utils / CVA** | `cn()` in `src/lib/utils.ts`, `class-variance-authority` |

## Configuration Files

- **Shadcn & Registries:** [components.json](../components.json) (`new-york` style, `@/components/ui`, `@react-bits`, `@animate-ui`)
- **Animate UI Provider:** `<AnimateUIProvider>` wraps the app in [src/App.tsx](../src/App.tsx)
- **Installed Packages:** [package.json](../package.json) (`@animate-ui/react`, `radix-ui`, `class-variance-authority`, `motion`, `framer-motion`, `gsap`, `lenis`, `lucide-react`)

## SSR / Prerender Safety

`npm run build` prerenders all 9 routes in Node via `scripts/prerender.mjs`.
- Guard any browser-only APIs (`window`, `document`, `WebGL`, `GSAP ScrollTrigger`) inside `useEffect` or `typeof window !== "undefined"`.
- Never import browser-only side effects at module top level without a `typeof window !== "undefined"` check.
