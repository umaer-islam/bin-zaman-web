import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileCheck2, ArrowRight } from "lucide-react";
import { LEGAL_CHECKLIST_ITEMS } from "../data/site-data";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";
import { SpotlightCard } from "./reactbits/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

export function LegalChecklistSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".legal-doc-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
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
      id="legal-verification"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="OPEN DUE DILIGENCE"
            title="Six Documents You Can Verify Before Booking"
            description="We encourage every buyer to inspect original land records at our Shuchona Model Town office alongside their own legal counsel."
          />

          <ActionButton variant="secondary" to="/legal-verification">
            <span>Full Verification Guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEGAL_CHECKLIST_ITEMS.map((item) => (
            <SpotlightCard
              key={item.code}
              className="legal-doc-card h-full rounded-2xl border border-[#CBD5E1] bg-white p-7 transition-colors hover:border-[#233C55]/60"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#547083]">
                      {item.code}
                    </span>
                    <FileCheck2
                      className="h-5 w-5 text-[#233C55]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#233C55]">
                    {item.term}
                  </h3>
                  <p className="font-bangla mt-1 text-xs font-semibold text-[#547083]">
                    {item.termBn}
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-[#475569]">
                    {item.purpose}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F1F5F9] pt-4 font-mono text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
                  Open for Independent Vetting
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
