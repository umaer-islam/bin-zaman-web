interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignmentClasses} ${className}`}>
      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#547083] uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#233C55] leading-[1.15] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#475569] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
