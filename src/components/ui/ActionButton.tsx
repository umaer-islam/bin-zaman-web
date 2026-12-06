import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

type ButtonVariant = "primary" | "secondary" | "light";

interface ActionButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#233C55] text-white border border-[#233C55] shadow-xs hover:bg-[#192B3E] hover:border-[#192B3E] hover:shadow-sm",
  secondary:
    "bg-white text-[#233C55] border border-[#CBD5E1] shadow-2xs hover:border-[#233C55] hover:bg-[#F8FAFC]",
  light:
    "bg-white text-[#233C55] border border-white shadow-xs hover:bg-[#F8FAFC]",
};

const BASE_CLASSES =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer select-none whitespace-nowrap";

const MotionLink = motion.create(Link);

export function ActionButton({
  children,
  variant = "primary",
  to,
  href,
  target,
  rel,
  type = "button",
  onClick,
  className = "",
  ariaLabel,
}: ActionButtonProps) {
  const combinedClass = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if (to) {
    return (
      <MotionLink
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.15 }}
        to={to}
        aria-label={ariaLabel}
        onClick={onClick}
        className={combinedClass}
      >
        {children}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <motion.a
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.15 }}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={combinedClass}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.15 }}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combinedClass}
    >
      {children}
    </motion.button>
  );
}
