"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUp,
  Building2,
  Compass,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import MoltenMetal from "@/components/ui/MoltenMetal";
import { SITE_INFO, buildWhatsAppLink } from "@/data/site-data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', 'Inter', 'HindSiliguri-SemiBold', sans-serif;
  -webkit-font-smoothing: antialiased;

  /* White Ground + Architectural Navy & Slate shadcn-compatible tokens */
  --background: #ffffff;
  --foreground: #1e293b;
  --muted-foreground: #547083;
  --primary: #233c55;
  --secondary: #f1f5f9;
  --destructive: #3b74ad;
  --border: rgba(35, 60, 85, 0.14);

  --pill-bg-1: rgba(255, 255, 255, 0.88);
  --pill-bg-2: rgba(248, 250, 252, 0.78);
  --pill-shadow: rgba(30, 41, 59, 0.08);
  --pill-highlight: rgba(255, 255, 255, 0.96);
  --pill-inset-shadow: rgba(35, 60, 85, 0.05);
  --pill-border: rgba(35, 60, 85, 0.16);

  --pill-bg-1-hover: rgba(255, 255, 255, 0.98);
  --pill-bg-2-hover: rgba(239, 246, 255, 0.9);
  --pill-border-hover: rgba(35, 60, 85, 0.38);
  --pill-shadow-hover: rgba(35, 60, 85, 0.14);
  --pill-highlight-hover: rgba(255, 255, 255, 1);
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, rgba(35, 60, 85, 0.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(35, 60, 85, 0.045) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 28%, black 72%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 28%, black 72%, transparent);
}

.cinematic-footer-wrapper .footer-glass-pill {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
  white-space: nowrap;
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow:
    0 10px 26px -10px var(--pill-shadow),
    inset 0 1px 1px var(--pill-highlight),
    inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  color: var(--foreground);
}

.cinematic-footer-wrapper .footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow:
    0 18px 34px -10px var(--pill-shadow-hover),
    inset 0 1px 1px var(--pill-highlight-hover);
  color: #0f172a;
}

.footer-giant-bg-text {
  font-family: var(--font-display, "After", "HindSiliguri-SemiBold", sans-serif);
  font-size: 17.5vw;
  line-height: 0.84;
  font-weight: var(--display-weight, 400);
  letter-spacing: var(--display-tracking-xl, -0.025em);
  color: transparent;
  -webkit-text-stroke: 1px rgba(35, 60, 85, 0.16);
  background: linear-gradient(
    180deg,
    rgba(35, 60, 85, 0.18) 0%,
    rgba(35, 60, 85, 0.09) 62%,
    rgba(35, 60, 85, 0.025) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
}

.footer-text-glow {
  background: linear-gradient(180deg, #0f172a 0%, #233c55 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
`;

export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
    to?: string;
  };

export const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.35,
            y: y * 0.35,
            rotationX: -y * 0.12,
            rotationY: x * 0.12,
            scale: 1.04,
            ease: "power2.out",
            duration: 0.36,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.35)",
            duration: 1.0,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as EventListener);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener(
            "mousemove",
            handleMouseMove as EventListener
          );
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement | null) => {
          (localRef as React.MutableRefObject<HTMLElement | null>).current =
            node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) {
            (
              forwardedRef as React.MutableRefObject<HTMLElement | null>
            ).current = node;
          }
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

const MarqueeItem = () => (
  <div className="flex items-center space-x-10 px-5">
    <span>Al Qamar Palace · Zam Zam City, Dhaka</span>
    <span className="text-[#3b74ad]">✦</span>
    <span>Only 3km From Bosila Bridge · 5.5 Katha</span>
    <span className="text-[#3b74ad]">✦</span>
    <span>1,200 Sq Ft · 10-Storey · 3 Flats/Floor</span>
    <span className="text-[#3b74ad]">✦</span>
    <span>25 &amp; 30 Ft Roads · North/South Facing</span>
    <span className="text-[#3b74ad]">✦</span>
    <span>Only 4 Shares Left · ৳4,70,000</span>
    <span className="text-[#3b74ad]">✦</span>
  </div>
);

const SECONDARY_ROUTES = [
  { label: "Home", to: "/" },
  { label: "Mohammadpur", to: "/land-share-mohammadpur" },
  { label: "Buying Guide", to: "/guides/land-share-buying-guide-dhaka" },
  {
    label: "Checklist",
    to: "/guides/land-document-verification-checklist-bangladesh",
  },
  { label: "Land vs Flat", to: "/guides/land-share-vs-ready-flat-dhaka" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [isCurtainNear, setIsCurtainNear] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setIsCurtainNear(Boolean(entry?.isIntersecting));
      },
      { rootMargin: "200px 0px", threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Strictly keep opacity: 1 (zero scroll-hiding bugs) while animating depth & settle
      gsap.fromTo(
        giantTextRef.current,
        { y: "8vh", scale: 0.9 },
        {
          y: "0vh",
          scale: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 28 },
        {
          y: 0,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 55%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Curtain Reveal Wrapper: fixed curtain on desktop/tablet, standard flow on mobile so small viewports never clip */}
      <div
        ref={wrapperRef}
        data-footer-curtain="true"
        className="relative w-full md:h-screen"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer
          id="contact"
          className="relative flex w-full flex-col justify-between overflow-hidden border-t border-slate-200/80 bg-white text-[#1e293b] cinematic-footer-wrapper md:fixed md:bottom-0 md:left-0 md:h-screen"
        >
          {/* Interactive WebGL MoltenMetal Light-Ink Background + Contrast Scrim & Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <MoltenMetal
              colors={["#93c5fd", "#4b83ba", "#3b74ad"]}
              coreColor="#233c55"
              backgroundColor="transparent"
              lightMode
              colorMode="frost"
              speed={0.3}
              scale={3.6}
              detail={3}
              glow={1.55}
              thickness={1}
              haze={0.75}
              brightness={1.18}
              grain={0.03}
              opacity={0.44}
              intro={false}
              mouseInteraction
              mouseStrength={0.5}
              flareOnClick
              paused={!isCurtainNear}
              dpr={1.5}
              className="h-full w-full"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.42)_0%,rgba(255,255,255,0.12)_88%)]"
          />
          <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0 opacity-75" />

          {/* Giant background wordmark */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text pointer-events-none absolute -bottom-[3vh] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap"
          >
            BIN ZAMAN
          </div>

          {/* 1. Diagonal Sleek Marquee positioned cleanly below floating navbar */}
          <div className="relative z-10 mt-24 w-full -rotate-1 scale-105 overflow-hidden border-y border-slate-200/90 bg-white/85 py-2.5 shadow-sm backdrop-blur-md md:mt-24 md:py-3">
            <div className="flex w-max animate-footer-scroll-marquee text-[11px] font-bold uppercase tracking-[0.26em] text-[#334155] md:text-xs">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-7 md:py-6">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#233c55]">
              {SITE_INFO.tagline} ·{" "}
              <span lang="bn">{SITE_INFO.taglineBn}</span>
            </p>

            <h2
              ref={headingRef}
              className="footer-text-glow mb-8 text-center text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
            >
              Ready to inspect?
            </h2>

            {/* Interactive Magnetic Pills */}
            <div
              ref={linksRef}
              className="flex w-full flex-col items-center gap-4"
            >
              {/* Primary Action Pills */}
              <div className="flex w-full flex-wrap justify-center gap-3">
                <MagneticButton
                  as="a"
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-glass-pill group flex flex-row items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold md:px-8 md:py-3.5 md:text-base"
                >
                  <MessageCircle
                    size={18}
                    className="text-[#3b74ad] transition-colors group-hover:text-[#233c55]"
                    aria-hidden="true"
                  />
                  Book via WhatsApp
                </MagneticButton>

                <MagneticButton
                  as={Link}
                  to="/projects/shuchona-model-town-land-share"
                  className="footer-glass-pill group flex flex-row items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold md:px-8 md:py-3.5 md:text-base"
                >
                  <Building2
                    size={18}
                    className="text-[#3b74ad] transition-colors group-hover:text-[#233c55]"
                    aria-hidden="true"
                  />
                  Al Qamar Palace Specs
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={SITE_INFO.phoneHref}
                  className="footer-glass-pill group flex flex-row items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold md:px-8 md:py-3.5 md:text-base"
                >
                  <Phone
                    size={18}
                    className="text-[#3b74ad] transition-colors group-hover:text-[#233c55]"
                    aria-hidden="true"
                  />
                  {SITE_INFO.phoneDisplay}
                </MagneticButton>
              </div>

              {/* All 9 Route Navigation Pills */}
              <nav
                aria-label="Footer navigation"
                className="mt-1 flex w-full flex-wrap justify-center gap-2 md:gap-2.5"
              >
                {SECONDARY_ROUTES.map((item) => (
                  <MagneticButton
                    key={item.to}
                    as={Link}
                    to={item.to}
                    className="footer-glass-pill rounded-full px-4 py-2 text-xs font-medium text-[#334155] hover:text-[#0f172a] md:px-5 md:py-2.5 md:text-sm"
                  >
                    {item.label}
                  </MagneticButton>
                ))}
              </nav>

              {/* Direct NAP & Channels */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-[#475569]">
                <a
                  href={SITE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0f172a]"
                >
                  <Compass size={13} aria-hidden="true" />
                  <span>House 10, Road 04, Shuchona Model Town, Dhaka-1207</span>
                </a>
                <a
                  href={SITE_INFO.altPhoneHref}
                  className="hover:text-[#0f172a]"
                >
                  Alt: {SITE_INFO.altPhoneDisplay}
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#0f172a]"
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Bottom Legal & Social Bar */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-slate-200/80 px-6 pb-6 pt-4 md:flex-row md:px-10">
            <div className="order-2 flex flex-col items-center gap-1.5 text-center md:order-1 md:items-start md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-medium tracking-wider text-[#475569] uppercase md:justify-start">
                <span>&copy; 2026 {SITE_INFO.brandName}</span>
                <a href="/privacy.html" className="hover:text-[#0f172a]">
                  Privacy
                </a>
                <a href="/terms.html" className="hover:text-[#0f172a]">
                  Terms
                </a>
                <a href="/credits.html" className="hover:text-[#0f172a]">
                  Credits
                </a>
                <a href="/llms.txt" className="hover:text-[#0f172a]">
                  AI Profile
                </a>
                <a href="/sitemap.xml" className="hover:text-[#0f172a]">
                  Sitemap
                </a>
              </div>
              <div className="text-[11px] text-[#64748b]">
                Developer:{" "}
                <a
                  href="https://umaerislam.com/"
                  target="_blank"
                  rel="author noopener noreferrer"
                  className="font-medium text-[#233c55] hover:underline"
                >
                  Umaer Islam
                </a>{" "}
                | Full Stack Web Developer ·{" "}
                <a
                  href="mailto:umaerislam23@gmail.com"
                  className="hover:text-[#0f172a] hover:underline"
                >
                  umaerislam23@gmail.com
                </a>
              </div>
            </div>

            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="me noopener noreferrer"
              className="footer-glass-pill order-1 flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-[#1e293b] md:order-2"
            >
              <span>Sat–Thu 10 AM–10 PM</span>
              <span className="text-[#3b74ad]">·</span>
              <span>Facebook</span>
            </a>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="footer-glass-pill group order-3 flex h-11 w-11 items-center justify-center rounded-full text-[#233c55] hover:text-[#0f172a]"
            >
              <ArrowUp
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}

export default CinematicFooter;
