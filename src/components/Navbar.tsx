import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { NAV_LINKS, SITE_INFO } from "../data/site-data";

gsap.registerPlugin(useGSAP);

const PILL_ITEMS = [{ label: "Home", href: "#top" }, ...NAV_LINKS] as const;

export function Navbar() {
  const headerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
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

    const observer = new IntersectionObserver(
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

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    (_context, contextSafe) => {
      const safe =
        contextSafe ?? (<T extends (...args: never[]) => void>(fn: T) => fn);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gsap-nav-item", {
          y: -10,
          opacity: 0,
          duration: 0.52,
          stagger: 0.055,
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

  const pillTarget = hoveredHref ?? activeHref;

  return (
    <header
      ref={headerRef}
      className={`nav nav--centre nav--glass${isScrolled ? " is-scrolled" : ""}`}
    >
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a ref={logoRef} className="nav__logo gsap-nav-item" href="#top">
          <img
            src="/brand/nav-logo.svg"
            alt={SITE_INFO.brandName}
            width={195}
            height={26}
          />
        </a>
        <nav
          className="nav__links gsap-nav-item"
          aria-label="Main"
          onMouseLeave={() => setHoveredHref(null)}
        >
          <div className="nav__track">
            {PILL_ITEMS.map((item) => {
              const isCurrent = pillTarget === item.href;
              const isActiveSection = activeHref === item.href;
              return (
                <div className="nav__item" key={item.href}>
                  <a
                    className={`nav__link${isActiveSection ? " is-active" : ""}${
                      isCurrent ? " is-pill-on" : ""
                    }`}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav__pill"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 34,
                          mass: 0.75,
                        }}
                      />
                    )}
                    <span className="nav__label">{item.label}</span>
                  </a>
                </div>
              );
            })}
          </div>
        </nav>
        <div className="nav__actions gsap-nav-item">
          <a className="nav__phone" href={SITE_INFO.phoneHref}>
            {SITE_INFO.phoneDisplay}
          </a>
          <a ref={ctaRef} className="btn btn--primary nav__cta" href="#visit">
            {SITE_INFO.primaryCta}
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label="Menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
