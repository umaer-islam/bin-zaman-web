import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COMPANY, FLAGSHIP_PROJECT, createWhatsAppLink } from "../data/site-data";
import { SplitText } from "./reactbits/SplitText";
import { BlurText } from "./reactbits/BlurText";
import { ActionButton } from "./ui/ActionButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const whatsappHref = createWhatsAppLink();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(frameRef.current, {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] architectural-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-112 w-112 rounded-full bg-[#547083]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#233C55]/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Headline & Unified Action Buttons */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#233C55] shadow-2xs"
            >
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 text-[#547083]"
                aria-hidden="true"
              />
              <span>
                5 Katha • 3.5 Lakh BDT / Share • Free Registration for First 10
                Full-Payment Buyers
              </span>
            </motion.div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#233C55] leading-[1.08] sm:text-5xl lg:text-[3.35rem]">
              <SplitText text="Transparent Land Share Ownership in Mohammadpur, Dhaka." />
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#475569] sm:text-[17px]">
              <BlurText
                delay={0.28}
                text="Acquire direct undivided land ownership in Shuchona Model Town, Mohammadpur (Dhaka-1207) on a 5 Katha residential plot divided into 30 shares at 3,50,000 BDT per share—with verified documents and open Saf Kabla registration."
              />
            </p>

            {/* Taglines EN + BN */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-l-2 border-[#233C55] pl-4"
            >
              <span className="font-mono text-xs font-semibold tracking-wider text-[#233C55] uppercase">
                {COMPANY.taglineEn}
              </span>
              <span className="font-bangla text-sm font-semibold text-[#547083]">
                {COMPANY.taglineBn}
              </span>
            </motion.div>

            {/* Unified Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <ActionButton variant="primary" href="#current-project">
                <span>View Share Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>

              <ActionButton
                variant="secondary"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#547083]"
                  aria-hidden="true"
                />
                <span>WhatsApp Now ({COMPANY.phoneDisplay})</span>
              </ActionButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E2E8F0] pt-5 text-xs font-medium text-[#475569]"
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
                Direct {FLAGSHIP_PROJECT.registrationTermBn} Registration
              </span>
            </motion.div>
          </div>

          {/* Right Column: Parallax Architectural Project Frame */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              ref={frameRef}
              className="rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
                  ACTIVE PROJECT BRIEF
                </span>
                <span className="rounded-md bg-[#233C55] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                  {FLAGSHIP_PROJECT.sharesRemaining} OF{" "}
                  {FLAGSHIP_PROJECT.totalShares} AVAILABLE
                </span>
              </div>

              {/* Uniform 16:10 Architectural Emblem Frame */}
              <div className="my-5 flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 architectural-grid-fine">
                <img
                  src={COMPANY.assets.iconSvg}
                  alt="Bin Zaman Group Architectural Emblem"
                  width={220}
                  height={118}
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </div>

              {/* Equal-height 2x2 Telemetry Grid */}
              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <dt className="font-medium text-[#64748B]">Land Area</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#233C55]">
                    {FLAGSHIP_PROJECT.landArea}
                  </dd>
                </div>
                <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <dt className="font-medium text-[#64748B]">Price Per Share</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#233C55]">
                    {FLAGSHIP_PROJECT.priceFormatted}
                  </dd>
                </div>
                <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <dt className="font-medium text-[#64748B]">Shares Sold</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#1E293B]">
                    {FLAGSHIP_PROJECT.sharesSold} Shares
                  </dd>
                </div>
                <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <dt className="font-medium text-[#64748B]">Remaining</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#233C55]">
                    {FLAGSHIP_PROJECT.sharesRemaining} Shares
                  </dd>
                </div>
              </dl>

              <div className="mt-4 rounded-lg border border-[#233C55]/20 bg-[#233C55]/5 p-4">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#233C55] uppercase">
                  {FLAGSHIP_PROJECT.earlyBirdOfferTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E293B]">
                  {FLAGSHIP_PROJECT.earlyBirdOfferDetail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
