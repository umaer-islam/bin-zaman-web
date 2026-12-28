# Admin Panel UI & Dashboard Design Rules

Standards for `admin/` (`admin.binzamangroup.com`), adapted for **Bin Zaman Group** real estate operations:

1. **Brand & Palette:** Deep Navy Slate (`#172b3e`, `#233c55`), crisp white card surfaces (`#ffffff`), subtle slate borders (`#e2e8f0`), and semantic status accents (emerald, amber, red). Avoid excessive gradients, visual clutter, or unnecessary animations.
2. **Consistent Primitives:** Use the same `Button`, `Card`, `Badge`, `Input`, `ConfirmDialog`, and `Skeleton` styles across every view. Consistent radius (`rounded-xl` cards, `rounded-lg` inputs/buttons) and shadows (`shadow-xs`).
3. **Equal-Dimension Grids:** Keep KPI cards, project/share cards, and chart containers equal in height and width (`h-full flex flex-col justify-between`).
4. **Responsive Full-Width Layout:** Persistent desktop sidebar (`md:w-64`), mobile top bar + slide-out navigation drawer, full-width fluid content area, and user profile section with role & 2FA status.
5. **Data & Feedback:**
   - Charts & graphs (`Recharts`) for collections, inventory, and lead attribution.
   - Search & filter bars on data tables (`Clients`, `Projects`, `Payments`).
   - Proper loading skeletons and clear empty states.
   - **Confirmation dialogs (`ConfirmDialog`)** before destructive or high-impact actions (cancelling/releasing bookings, signing out, deleting records).
6. **Social Icons:** Always use the modern **X** icon (never the old Twitter bird) wherever social icons appear.
