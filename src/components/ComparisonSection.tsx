import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MinusCircle, ArrowRight } from "lucide-react";
import { COMPARISON_ROWS } from "../data/site-data";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";
import { AnimatedPillTabs } from "./motionbrew/AnimatedPillTabs";

type FocusMode = "both" | "land-share" | "ready-flat";

const TAB_OPTIONS = [
  { id: "both", label: "Side-by-Side" },
  { id: "land-share", label: "Land Share Model" },
  { id: "ready-flat", label: "Ready Flat Buying" },
] as const;

export function ComparisonSection() {
  const [focus, setFocus] = useState<FocusMode>("both");

  return (
    <section
      id="comparison"
      className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="LAND SHARE VS. READY FLAT"
            title="Compare Title Security & Cost Structure"
            description="Understand how joint Land Share acquisition differs from traditional ready-flat buying across legal title, pricing, and transparency."
          />

          <AnimatedPillTabs
            options={TAB_OPTIONS}
            activeId={focus}
            onChange={setFocus}
            layoutGroupId="comparison-tabs"
            ariaLabel="Comparison view filter"
          />
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-2xs">
          <div className="hidden grid-cols-12 border-b border-[#E2E8F0] bg-[#233C55] text-white md:grid">
            <div className="col-span-3 px-6 py-4 font-mono text-[11px] font-semibold tracking-wider uppercase">
              Evaluation Factor
            </div>
            {focus !== "ready-flat" && (
              <div
                className={`px-6 py-4 font-mono text-[11px] font-semibold tracking-wider uppercase ${
                  focus === "land-share" ? "col-span-9 bg-[#192B3E]" : "col-span-5 bg-[#192B3E]"
                }`}
              >
                Bin Zaman Land Share
              </div>
            )}
            {focus !== "land-share" && (
              <div
                className={`px-6 py-4 font-mono text-[11px] font-semibold tracking-wider uppercase ${
                  focus === "ready-flat" ? "col-span-9" : "col-span-4"
                }`}
              >
                Traditional Ready Flat
              </div>
            )}
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {COMPARISON_ROWS.map((row, idx) => (
              <motion.div
                key={row.dimension}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5 md:col-span-3 md:border-r md:border-b-0">
                  <span className="font-mono text-[11px] font-semibold text-[#547083]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#233C55]">
                    {row.dimension}
                  </h3>
                </div>

                {focus !== "ready-flat" && (
                  <div
                    className={`px-6 py-5 ${
                      focus === "land-share"
                        ? "md:col-span-9"
                        : "border-b border-[#E2E8F0] md:col-span-5 md:border-r md:border-b-0"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#233C55]"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-[1.7] text-[#1E293B]">
                        {row.landShare}
                      </p>
                    </div>
                  </div>
                )}

                {focus !== "land-share" && (
                  <div
                    className={`bg-[#F8FAFC]/50 px-6 py-5 ${
                      focus === "ready-flat" ? "md:col-span-9" : "md:col-span-4"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <MinusCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-[1.7] text-[#475569]">
                        {row.readyFlat}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <ActionButton variant="secondary" to="/land-share-guide">
            <span>Read Full Land Share Guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
