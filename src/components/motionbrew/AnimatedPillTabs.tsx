import { motion } from "framer-motion";

interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface AnimatedPillTabsProps<T extends string> {
  options: readonly TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutGroupId: string;
  ariaLabel: string;
  className?: string;
}

export function AnimatedPillTabs<T extends string>({
  options,
  activeId,
  onChange,
  layoutGroupId,
  ariaLabel,
  className = "",
}: AnimatedPillTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-1 ${className}`}
    >
      {options.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isActive ? "text-white" : "text-[#475569] hover:text-[#233C55]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#233C55]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
