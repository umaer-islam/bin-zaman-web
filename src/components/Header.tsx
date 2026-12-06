import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { COMPANY, NAV_LINKS } from "../data/site-data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[72px] w-full border-b border-[#DCE2E8] bg-white/96 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center"
          aria-label={`${COMPANY.name} — ${COMPANY.tagline}`}
        >
          <img
            src={COMPANY.logoPath}
            alt={COMPANY.name}
            width={175}
            height={32}
            className="h-8 w-auto"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#162B44]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={COMPANY.phoneHref}
            className="tabular-specs hidden text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2E4A68] lg:inline-block"
          >
            {COMPANY.phoneDisplay}
          </a>

          <a
            href="#contact"
            className="hidden rounded-[2px] bg-[#162B44] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2E4A68] sm:inline-flex"
          >
            Book Site Visit
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#DCE2E8] text-[#162B44] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-b border-[#DCE2E8] bg-white px-4 py-5 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#F1F5F9] pb-2.5 text-sm font-medium text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={COMPANY.phoneHref}
              className="tabular-specs pt-1 text-sm font-semibold text-[#162B44]"
            >
              {COMPANY.phoneDisplay}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-[2px] bg-[#162B44] px-5 py-3 text-sm font-semibold text-white"
            >
              Book Site Visit
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
