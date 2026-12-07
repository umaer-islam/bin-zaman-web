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

  /* Architectural Navy & Slate shadcn-compatible tokens */
  --background: #0a1017;
  --foreground: #f8fafc;
  --muted-foreground: #94a3b8;
  --primary: #3b74ad;
  --secondary: #233c55;
  --destructive: #7db3e8;
  --border: rgba(148, 163, 184, 0.18);

  --pill-bg-1: color-mix(in oklch, var(--foreground) 5%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 2%, transparent);
  --pill-shadow: color-mix(in oklch, var(--background) 60%, transparent);
  --pill-highlight: color-mix(in oklch, var(--foreground) 12%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--background) 85%, transparent);
  --pill-border: color-mix(in oklch, var(--foreground) 12%, transparent);

  --pill-bg-1-hover: color-mix(in oklch, #4b83ba 18%, transparent);
  --pill-bg-2-hover: color-mix(in oklch, #233c55 12%, transparent);
  --pill-border-hover: color-mix(in oklch, #93c5fd 42%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--background) 75%, transparent);
  --pill-highlight-hover: color-mix(in oklch, #93c5fd 26%, transparent);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.55; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.92; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(75, 131, 186, 0.24) 0%,
    rgba(35, 60, 85, 0.22) 44%,
    transparent 72%
  );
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
    0 10px 30px -10px var(--pill-shadow),
    inset 0 1px 1px var(--pill-highlight),
    inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  color: var(--foreground);
}

.cinematic-footer-wrapper .footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow:
    0 20px 40px -10px var(--pill-shadow-hover),
    inset 0 1px 1px var(--pill-highlight-hover);
  color: #ffffff;
}

.footer-giant-bg-text {
  font-family: var(--font-display, "After", "HindSiliguri-SemiBold", sans-serif);
  font-size: 17.5vw;
  line-height: 0.84;
  font-weight: var(--display-weight, 400);
  letter-spacing: var(--display-tracking-xl, -0.025em);
  color: transparent;
  -webkit-text-stroke: 1px rgba(147, 197, 253, 0.1);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, transparent 72%);
  -webkit-background-clip: text;
  background-clip: text;
}

.footer-text-glow {
  background: linear-gradient(180deg, #ffffff 0%, #cbd5e1 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 24px rgba(125, 179, 232, 0.18));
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
    <span>Shuchona Model Town · Mohammadpur</span>
    <span className="text-[#93c5fd]/75">✦</span>
    <span>5 Katha · 30 Undivided Shares</span>
    <span className="text-[#93c5fd]/75">✦</span>
    <span>৳3,50,000 Per Share</span>
    <span className="text-[#93c5fd]/75">✦</span>
    <span>25 Shares Remaining</span>
    <span className="text-[#93c5fd]/75">✦</span>
    <span>Free Registration for First 10 Buyers</span>
    <span className="text-[#93c5fd]/75">✦</span>
    <span>Saf Kabla Direct Ownership</span>
    <span className="text-[#93c5fd]/75">✦</span>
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
          className="ground-inverse relative flex w-full flex-col justify-between overflow-hidden bg-[#0a1017] text-[#f8fafc] cinematic-footer-wrapper md:fixed md:bottom-0 md:left-0 md:h-screen"
        >
          {/* Interactive WebGL MoltenMetal Background + Contrast Scrim & Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <MoltenMetal
              colors={["#1e3a5f", "#233c55", "#3b74ad", "#60a5fa"]}
              coreColor="#93c5fd"
              backgroundColor="transparent"
              colorMode="frost"
              speed={0.32}
              scale={3.4}
              detail={3}
              glow={1.8}
              thickness={1.05}
              haze={0.8}
              brightness={1.3}
              grain={0.04}
              opacity={0.72}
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
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_46%,rgba(10,16,23,0.1)_0%,rgba(10,16,23,0.48)_90%)]"
          />
          <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0 opacity-50" />

          {/* Giant background wordmark */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text pointer-events-none absolute -bottom-[3vh] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap"
          >
            BIN ZAMAN
          </div>

          {/* 1. Diagonal Sleek Marquee positioned cleanly below floating navbar */}
          <div className="relative z-10 mt-24 w-full -rotate-1 scale-105 overflow-hidden border-y border-white/10 bg-[#0a1017]/75 py-2.5 shadow-2xl backdrop-blur-md md:mt-24 md:py-3">
            <div className="flex w-max animate-footer-scroll-marquee text-[11px] font-bold uppercase tracking-[0.26em] text-[#94a3b8] md:text-xs">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-7 md:py-6">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#93c5fd]">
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
                    className="text-[#93c5fd] transition-colors group-hover:text-white"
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
                    className="text-[#93c5fd] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                  5 Katha Project Specs
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={SITE_INFO.phoneHref}
                  className="footer-glass-pill group flex flex-row items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold md:px-8 md:py-3.5 md:text-base"
                >
                  <Phone
                    size={18}
                    className="text-[#93c5fd] transition-colors group-hover:text-white"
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
                    className="footer-glass-pill rounded-full px-4 py-2 text-xs font-medium text-[#cbd5e1] hover:text-white md:px-5 md:py-2.5 md:text-sm"
                  >
                    {item.label}
                  </MagneticButton>
                ))}
              </nav>

              {/* Direct NAP & Channels */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-[#94a3b8]">
                <a
                  href={SITE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Compass size={13} aria-hidden="true" />
                  <span>House 10, Road 04, Shuchona Model Town, Dhaka-1207</span>
                </a>
                <a
                  href={SITE_INFO.altPhoneHref}
                  className="hover:text-white"
                >
                  Alt: {SITE_INFO.altPhoneDisplay}
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Bottom Legal & Social Bar */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 pb-6 pt-4 md:flex-row md:px-10">
            <div className="order-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-medium tracking-wider text-[#94a3b8] uppercase md:order-1">
              <span>&copy; 2026 {SITE_INFO.brandName}</span>
              <a href="/privacy.html" className="hover:text-white">
                Privacy
              </a>
              <a href="/terms.html" className="hover:text-white">
                Terms
              </a>
              <a href="/llms.txt" className="hover:text-white">
                AI Profile
              </a>
              <a href="/sitemap.xml" className="hover:text-white">
                Sitemap
              </a>
            </div>

            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="me noopener noreferrer"
              className="footer-glass-pill order-1 flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-[#e2e8f0] md:order-2"
            >
              <span>Sat–Thu 10 AM–10 PM</span>
              <span className="text-[#93c5fd]">·</span>
              <span>Facebook</span>
            </a>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="footer-glass-pill group order-3 flex h-11 w-11 items-center justify-center rounded-full text-[#cbd5e1] hover:text-white"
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
