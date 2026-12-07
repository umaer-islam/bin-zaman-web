import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollSettleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered subtle vertical settle that strictly preserves opacity: 1
 * so SSR crawlers and visitors never encounter hidden content.
 */
export function ScrollSettle({
  children,
  className = "",
  delay = 0,
}: ScrollSettleProps) {
  const still = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 1, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * GSAP ScrollTrigger hairline divider rule that draws horizontally on scroll.
 */
export function AnimatedHairline({ className = "" }: { className?: string }) {
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0.15, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, []);

  return <div ref={lineRef} className={`hairline-rule ${className}`} />;
}

/**
 * Numeric count-up animation triggered on scroll view (always legible at opacity: 1).
 */
export function CountTicker({
  value,
  prefix = "",
  suffix = "",
  locale = "en-IN",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const still = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || still) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, still, value]);

  const formatted = new Intl.NumberFormat(locale).format(display);

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
