import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Phone } from "lucide-react";
import { SITE_INFO, TOP_NAV_LINKS } from "../data/site-data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

function isRouteActive(currentPath: string, itemPath: string): boolean {
  if (itemPath === "/") return currentPath === "/";
  if (itemPath.startsWith("/guides")) return currentPath.startsWith("/guides");
  return currentPath === itemPath;
}

export function Navbar() {
  const location = useLocation();
  const headerRef = useRef<HTMLElement | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    setMobileOpen(false);
    setHoveredPath(null);
  }, [location.pathname]);

  useEffect(() => {
    const darkFooter = document.querySelector("footer.ground-inverse");
    if (!darkFooter) {
      setIsOverDark(false);
      return;
    }
    const darkObserver = new IntersectionObserver(
      ([entry]) => {
        setIsOverDark(Boolean(entry?.isIntersecting));
      },
      { rootMargin: "0px 0px -88% 0px", threshold: 0 }
    );
    darkObserver.observe(darkFooter);
    return () => darkObserver.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        mobileOpen &&
        headerRef.current &&
        e.target instanceof Node &&
        !headerRef.current.contains(e.target)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onDesktop);
    };
  }, [mobileOpen]);

  useGSAP(
    (_context, contextSafe) => {
      const safe =
        contextSafe ?? (<T extends (...args: never[]) => void>(fn: T) => fn);

      const attachMagnet = (el: HTMLElement | null, strength = 0.2) => {
        if (!el) return undefined;

        const onMove = safe((e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
          }
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
          gsap.to(el, {
            x: gsap.utils.clamp(-5, 5, dx),
            y: gsap.utils.clamp(-4, 4, dy),
            duration: 0.28,
            ease: "power3.out",
          });
        });

        const onLeave = safe(() => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.45,
            ease: "elastic.out(1, 0.55)",
          });
        });

        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);

        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      };

      const detachLogo = attachMagnet(logoRef.current, 0.14);
      const detachCta = attachMagnet(ctaRef.current, 0.22);

      return () => {
        detachLogo?.();
        detachCta?.();
      };
    },
    { scope: headerRef }
  );

  const activeItem =
    TOP_NAV_LINKS.find((item) => isRouteActive(location.pathname, item.to))
      ?.to ?? null;
  const indicatorTarget = hoveredPath ?? activeItem;

  return (
    <header
      ref={headerRef}
      className={`nav nav--centre nav--floating${
        isScrolled ? " is-scrolled" : ""
      }${isOverDark ? " is-over-dark" : ""}${
        mobileOpen ? " is-drawer-open" : ""
      }`}
    >
      <div className="wrap nav__shell">
        <div ref={capsuleRef} className="nav__bar nav__capsule">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <Link ref={logoRef} className="nav__logo gsap-nav-item" to="/">
            <img
              src={isOverDark ? "/brand/footer-logo.svg" : "/brand/nav-logo.svg"}
              alt={SITE_INFO.brandName}
              width={185}
              height={24}
            />
          </Link>
          <nav
            className="nav__links gsap-nav-item"
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredPath(null)}
          >
            {TOP_NAV_LINKS.map((item) => {
              const isCurrent = isRouteActive(location.pathname, item.to);
              const isHighlighted = indicatorTarget === item.to;
              return (
                <div className="nav__item" key={item.to}>
                  <Link
                    className={`nav__link${isCurrent ? " is-active" : ""}${
                      isHighlighted ? " is-line-on" : ""
                    }`}
                    to={item.to}
                    onMouseEnter={() => setHoveredPath(item.to)}
                    onFocus={() => setHoveredPath(item.to)}
                    onBlur={() => setHoveredPath(null)}
                  >
                    <span className="nav__label">{item.label}</span>
                    {isHighlighted && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="nav__underline"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 460,
                          damping: 36,
                          mass: 0.75,
                        }}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>
          <div className="nav__actions gsap-nav-item">
            <a
              className="nav__phone-link"
              href={SITE_INFO.phoneHref}
              aria-label={`Call ${SITE_INFO.phoneDisplay}`}
            >
              <Phone size={14} aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <Link ref={ctaRef} className="btn btn--primary nav__cta" to="/contact">
              {SITE_INFO.primaryCta}
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </Link>
          </div>
          <button
            className="nav__burger"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-sheet"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.5 5.5h13M2.5 12.5h13"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-sheet"
              className="nav__drawer"
              initial={{ opacity: 0.9, y: -10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <nav className="nav__drawer-links" aria-label="Mobile navigation">
                {TOP_NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`nav__drawer-link${
                      isRouteActive(location.pathname, item.to) ? " is-active" : ""
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/faq"
                  className={`nav__drawer-link${
                    location.pathname === "/faq" ? " is-active" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  FAQ (EN &amp; বাংলা)
                </Link>
              </nav>
              <div className="nav__drawer-footer">
                <Link
                  className="btn btn--primary nav__drawer-cta"
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                >
                  {SITE_INFO.primaryCta}
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </Link>
                <a className="nav__drawer-phone" href={SITE_INFO.phoneHref}>
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
