# UI & Animation Library-First Rule

When building or updating any UI element, section, interactive control, or animation in this repository:

1. **Do not hand-roll** custom modals, accordions, tabs, tooltips, dropdowns, buttons, cards, or ad-hoc CSS keyframe animations when a library primitive exists.
2. **Use Shadcn UI + Animate UI** for standard UI and interactive primitives (`npx shadcn@latest add <name>` then `npx @animate-ui/cli@latest animate <name>`).
3. **Use React Bits** (`@react-bits` in `components.json`) for interactive backgrounds, shaders, cursors, and showcase effects.
4. **Use Motion Brew** (`src/components/motion-brew/`) for animated headlines, highlights, annotations, and metrics.
5. **Use `motion/react` or `src/components/motion/ScrollSettle.tsx`** for scroll reveals and page choreography, keeping all components SSR-safe for `scripts/prerender.mjs`.
