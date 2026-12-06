import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Image as ImageIcon, Layers, ArrowRight } from "lucide-react";
import { SITE_MEDIA_SLOTS } from "../data/site-data";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";
import { SpotlightCard } from "./reactbits/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const SLOT_ICONS = [ImageIcon, Compass, Layers] as const;

export function SiteGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".site-slot-card", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="site-gallery"
      className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="SITE VISUALS & ARCHITECTURAL SLOTS"
            title="Verified Plot Inspection & Layout Documentation"
            description="We never publish fabricated 3D building renders. Each uniform frame below is reserved for authentic Shuchona Model Town plot photography, survey alignment, and architectural floor schematics."
          />

          <ActionButton variant="secondary" href="#contact">
            <span>Schedule On-Site Walkthrough</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>

        {/* Strict Equal-Image-Size & Equal-Height 3-Column Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {SITE_MEDIA_SLOTS.map((slot, idx) => {
            const Icon = SLOT_ICONS[idx];
            return (
              <SpotlightCard
                key={slot.id}
                className="site-slot-card h-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-5 transition-colors hover:border-[#233C55]/60 hover:bg-white"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Uniform 16:10 Image/Blueprint Frame across all cards */}
                    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-[#CBD5E1] bg-white p-4 architectural-grid-fine">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#547083]">
                          {slot.code}
                        </span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#233C55]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="my-auto flex flex-col items-center justify-center text-center px-2">
                        <span className="rounded-md bg-[#233C55]/6 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide text-[#233C55]">
                          {slot.slotLabel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F1F5F9] pt-2 font-mono text-[10px] text-[#64748B]">
                        <span>SHUCHONA MODEL TOWN</span>
                        <span>5 KATHA • 30 SHARES</span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-lg font-bold leading-snug text-[#233C55]">
                      {slot.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.7] text-[#475569]">
                      {slot.caption}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#233C55] hover:underline"
                    >
                      <span>Inspect at Mohammadpur Office</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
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
