import { motion } from "framer-motion";

interface ShinyTextProps {
  text: string;
  className?: string;
}

export function ShinyText({ text, className = "" }: ShinyTextProps) {
  return (
    <motion.span
      initial={{ backgroundPosition: "200% 0" }}
      animate={{ backgroundPosition: "-200% 0" }}
      transition={{ repeat: Infinity, duration: 5.5, ease: "linear" }}
      style={{
        backgroundImage:
          "linear-gradient(110deg, #233C55 35%, #7690A1 50%, #233C55 65%)",
        backgroundSize: "200% 100%",
        WebkitBackgroundClip: "text",
        color: "transparent",
      }}
      className={`inline-block font-semibold ${className}`}
    >
      {text}
    </motion.span>
  );
}
