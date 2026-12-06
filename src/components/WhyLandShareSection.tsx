import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Landmark, FileSearch, HardHat, Compass } from "lucide-react";
import { WHY_LAND_SHARE_PILLARS } from "../data/site-data";
import { SpotlightCard } from "./reactbits/SpotlightCard";
import { SectionHeader } from "./ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Landmark, HardHat, FileSearch, Compass] as const;

export function WhyLandShareSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".why-pillar-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="how-land-share-works"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="WHY LAND SHARE?"
          title="Built Around Legal Clarity & Equal Co-Owner Governance"
          description="Unlike traditional ready-flat purchases where developer markups are bundled upfront and title transfer waits years, Land Share secures your proportional land ownership first—with open verification and construction-at-cost visibility."
        />

        {/* Strict Equal-Height & Equal-Width 4-Column Service/Benefit Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WHY_LAND_SHARE_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx];
            return (
              <SpotlightCard
                key={pillar.code}
                className="why-pillar-card h-full rounded-2xl border border-[#CBD5E1] bg-white p-7 shadow-2xs transition-colors hover:border-[#233C55]/60"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#547083]">
                        {pillar.code}
                      </span>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#233C55]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="mt-6 text-lg font-bold leading-snug text-[#233C55]">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.7] text-[#475569]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#F1F5F9] pt-4 font-mono text-[11px] font-semibold text-[#547083]">
                    BIN ZAMAN STANDARD
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
