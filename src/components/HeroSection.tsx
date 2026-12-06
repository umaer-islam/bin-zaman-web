import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, MapPin, ShieldCheck } from "lucide-react";
import { COMPANY, FLAGSHIP_PROJECT, MARQUEE_ITEMS, createWhatsAppLink } from "../data/site-data";
import { SplitText } from "./reactbits/SplitText";
import { BlurText } from "./reactbits/BlurText";
import { ShinyText } from "./reactbits/ShinyText";
import { Magnet } from "./reactbits/Magnet";
import { KineticMarquee } from "./motionbrew/KineticMarquee";
import { ActionButton } from "./ui/ActionButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(frameRef.current, {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#F8FAFC] via-white to-white"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-30">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Minimal Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#233C55] uppercase"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#233C55]"
                aria-hidden="true"
              />
              <span>
                5 Katha • 3.5 Lakh BDT / Share • Free Registration (First 10 Full
                Payment)
              </span>
            </motion.p>

            <h1
              id="hero-heading"
              className="mt-7 text-4xl font-extrabold tracking-tight text-[#233C55] leading-[1.06] sm:text-5xl lg:text-[3.5rem]"
            >
              <SplitText text="Own Your Land Share First. Build in Dhaka at Cost." />
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#475569] sm:text-[17px]">
              <BlurText
                delay={0.25}
                text="Bin Zaman Group brings transparent residential Land Share ownership to Shuchona Model Town, Mohammadpur, Dhaka-1207. Verify every document in person and secure direct Saf Kabla land registration before construction begins."
              />
            </p>

            {/* Clean EN / BN Tagline Rule */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-l-2 border-[#233C55] pl-4"
            >
              <span className="font-mono text-xs font-semibold tracking-wider text-[#233C55] uppercase">
                {COMPANY.taglineEn}
              </span>
              <span className="font-bangla text-sm font-medium text-[#547083]">
                {COMPANY.taglineBn}
              </span>
            </motion.div>

            {/* Dual Unified CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Magnet strength={0.14}>
                <ActionButton variant="primary" to="/project/shuchona-model-town">
                  <span>View Share Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ActionButton>
              </Magnet>

              <ActionButton
                variant="secondary"
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#547083]"
                  aria-hidden="true"
                />
                <span>WhatsApp ({COMPANY.phoneDisplay})</span>
              </ActionButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.48 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E2E8F0] pt-5 text-xs font-medium text-[#475569]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#233C55]" aria-hidden="true" />
                {COMPANY.address}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[#233C55]"
                  aria-hidden="true"
                />
                Direct {FLAGSHIP_PROJECT.registrationTermBn} Title
              </span>
            </motion.div>
          </div>

          {/* Right: Clean Minimal Architectural Monolith */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              ref={frameRef}
              className="rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
                  SHUCHONA MODEL TOWN
                </span>
                <span className="rounded-md bg-[#233C55] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                  {FLAGSHIP_PROJECT.sharesRemaining} / {FLAGSHIP_PROJECT.totalShares}{" "}
                  OPEN
                </span>
              </div>

              <div className="my-6 flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 architectural-grid-fine">
                <img
                  src={COMPANY.assets.iconSvg}
                  alt="Bin Zaman Group Architectural Emblem"
                  width={220}
                  height={118}
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-xs">
                <span className="font-medium text-[#475569]">
                  Early-Bird Full Payment Benefit
                </span>
                <ShinyText
                  text="FREE REGISTRATION"
                  className="font-mono text-xs tracking-wide"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <KineticMarquee items={MARQUEE_ITEMS} />
    </section>
  );
}
