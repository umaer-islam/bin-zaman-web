import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { NAV_LINKS, SITE_INFO } from "../data/site-data";

gsap.registerPlugin(useGSAP);

const NAV_ITEMS = [{ label: "Home", href: "#top" }, ...NAV_LINKS] as const;

export function Navbar() {
  const headerRef = useRef<HTMLElement | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#top");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
    if (latest < 240) {
      setActiveHref("#top");
    }
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.querySelector(item.href)
    ).filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (!sections.length) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-28% 0px -52% 0px", threshold: [0.15, 0.4, 0.7] }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    const darkFooter = document.querySelector("footer.ground-inverse");
    let darkObserver: IntersectionObserver | null = null;
    if (darkFooter) {
      darkObserver = new IntersectionObserver(
        ([entry]) => {
          setIsOverDark(Boolean(entry?.isIntersecting));
        },
        { rootMargin: "0px 0px -88% 0px", threshold: 0 }
      );
      darkObserver.observe(darkFooter);
    }

    return () => {
      sectionObserver.disconnect();
      darkObserver?.disconnect();
    };
  }, []);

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

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(capsuleRef.current, {
          y: -14,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".gsap-nav-item", {
          y: -6,
          opacity: 0,
          duration: 0.45,
          stagger: 0.045,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });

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
        mm.revert();
      };
    },
    { scope: headerRef }
  );

  const indicatorTarget = hoveredHref ?? activeHref;

  return (
    <header
      ref={headerRef}
      className={`nav nav--centre nav--floating${isScrolled ? " is-scrolled" : ""}${
        isOverDark ? " is-over-dark" : ""
      }${mobileOpen ? " is-drawer-open" : ""}`}
    >
      <div className="wrap nav__shell">
        <div ref={capsuleRef} className="nav__bar nav__capsule">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a ref={logoRef} className="nav__logo gsap-nav-item" href="#top">
            <img
              src={isOverDark ? "/brand/footer-logo.svg" : "/brand/nav-logo.svg"}
              alt={SITE_INFO.brandName}
              width={185}
              height={24}
            />
          </a>
          <nav
            className="nav__links gsap-nav-item"
            aria-label="Main"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isHighlighted = indicatorTarget === item.href;
              const isActiveSection = activeHref === item.href;
              return (
                <div className="nav__item" key={item.href}>
                  <a
                    className={`nav__link${isActiveSection ? " is-active" : ""}${
                      isHighlighted ? " is-line-on" : ""
                    }`}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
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
                  </a>
                </div>
              );
            })}
          </nav>
          <div className="nav__actions gsap-nav-item">
            <a ref={ctaRef} className="btn btn--primary nav__cta" href="#visit">
              {SITE_INFO.primaryCta}
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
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
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            >
              <nav className="nav__drawer-links" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className={`nav__drawer-link${
                      activeHref === item.href ? " is-active" : ""
                    }`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * idx, duration: 0.22 }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <div className="nav__drawer-footer">
                <a
                  className="btn btn--primary nav__drawer-cta"
                  href="#visit"
                  onClick={() => setMobileOpen(false)}
                >
                  {SITE_INFO.primaryCta}
                  <svg
                    className="m-arrow"
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                  >
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path
                      className="m-arrow__head"
                      d="M4.5 2.5 8 6l-3.5 3.5"
                    />
                  </svg>
                </a>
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
