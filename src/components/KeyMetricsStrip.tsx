import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAGSHIP_PROJECT } from "../data/site-data";
import { AnimatedCounter } from "./reactbits/AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

export function KeyMetricsStrip() {
  const stripRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".metric-cell", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: stripRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, stripRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stripRef}
      aria-label="Flagship Land Share Key Figures"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 divide-y divide-[#E2E8F0] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="metric-cell py-8 pr-4 lg:px-8 lg:first:pl-0">
            <dt className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
              Total Land Area
            </dt>
            <dd className="mt-2 font-mono text-2xl font-bold text-[#233C55] sm:text-3xl">
              <AnimatedCounter target={5} suffix=" Katha" />
            </dd>
            <p className="mt-1 text-xs text-[#64748B]">
              Shuchona Model Town, Dhaka-1207
            </p>
          </div>

          <div className="metric-cell py-8 pl-4 lg:px-8">
            <dt className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
              Total Share Units
            </dt>
            <dd className="mt-2 font-mono text-2xl font-bold text-[#233C55] sm:text-3xl">
              <AnimatedCounter target={FLAGSHIP_PROJECT.totalShares} suffix=" Shares" />
            </dd>
            <p className="mt-1 text-xs text-[#64748B]">
              Equal undivided land allocation
            </p>
          </div>

          <div className="metric-cell py-8 pr-4 lg:px-8">
            <dt className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
              Availability Status
            </dt>
            <dd className="mt-2 font-mono text-2xl font-bold text-[#233C55] sm:text-3xl">
              <AnimatedCounter target={FLAGSHIP_PROJECT.sharesRemaining} />{" "}
              <span className="text-lg font-medium text-[#547083]">
                / {FLAGSHIP_PROJECT.totalShares} Open
              </span>
            </dd>
            <p className="mt-1 text-xs text-[#64748B]">
              {FLAGSHIP_PROJECT.sharesSold} shares already booked
            </p>
          </div>

          <div className="metric-cell py-8 pl-4 lg:px-8 lg:last:pr-0">
            <dt className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
              Price Per Share
            </dt>
            <dd className="mt-2 font-mono text-2xl font-bold text-[#233C55] sm:text-3xl">
              <AnimatedCounter
                target={FLAGSHIP_PROJECT.pricePerShareBdt}
                suffix=" BDT"
              />
            </dd>
            <p className="mt-1 text-xs text-[#64748B]">
              Free registration (1st 10 full payment)
            </p>
          </div>
        </dl>
      </div>
    </section>
  );
}
