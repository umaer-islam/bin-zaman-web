import { motion } from "framer-motion";

interface KineticMarqueeProps {
  items: readonly string[];
  className?: string;
}

export function KineticMarquee({ items, className = "" }: KineticMarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Verified Project Highlights"
      className={`relative overflow-hidden border-b border-[#E2E8F0] bg-[#233C55] py-3 text-white ${className}`}
    >
      <motion.div
        className="flex w-max items-center gap-8 will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 34,
          ease: "linear",
        }}
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F8FAFC] uppercase">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[#7690A1]"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
