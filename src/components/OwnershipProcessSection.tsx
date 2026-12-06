import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { OWNERSHIP_STEPS } from "../data/site-data";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";

gsap.registerPlugin(ScrollTrigger);

export function OwnershipProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-container",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".timeline-step-card").forEach((card) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ownership-process"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="5-STEP OWNERSHIP PROCESS"
            title="Step-by-Step Path to Your Registered Land Share"
            description="Every stage is structured and verifiable—from inspecting the Shuchona Model Town site and original deeds to Sub-Registry Saf Kabla registration and planned building development."
          />

          <ActionButton variant="primary" href="#contact">
            <span>Start with Step 1: Site Visit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>

        {/* GSAP ScrollTrigger Timeline */}
        <div className="timeline-container relative mt-12 pl-9 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-3.5 w-0.5 bg-[#CBD5E1] sm:left-5"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top" }}
            className="absolute top-4 bottom-4 left-3.5 w-0.5 bg-linear-to-b from-[#233C55] to-[#547083] sm:left-5"
          />

          <div className="space-y-6">
            {OWNERSHIP_STEPS.map((item) => (
              <div
                key={item.step}
                className="timeline-step-card relative rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-2xs transition-colors hover:border-[#233C55]/60 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-7 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#233C55] bg-white font-mono text-[11px] font-bold text-[#233C55] sm:-left-11 sm:h-8 sm:w-8 sm:text-xs"
                >
                  {item.step}
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#547083] uppercase">
                      STEP {item.step} — {item.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-[#233C55]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#233C55]">
                    {item.badge}
                  </span>
                </div>

                <p className="mt-3.5 max-w-3xl text-sm leading-[1.7] text-[#475569] sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
