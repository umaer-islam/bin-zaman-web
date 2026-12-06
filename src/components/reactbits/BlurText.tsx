import { motion } from "framer-motion";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function BlurText({
  text,
  className = "",
  delay = 0.25,
}: BlurTextProps) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block will-change-[transform,opacity,filter] ${className}`}
    >
      {text}
    </motion.span>
  );
}
