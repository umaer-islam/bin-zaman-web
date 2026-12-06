import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { FAQ_LIST, type FaqCategory } from "../data/site-data";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";
import { AnimatedPillTabs } from "./motionbrew/AnimatedPillTabs";

const CATEGORY_TABS = [
  { id: "All", label: "All Questions" },
  { id: "Ownership & Law", label: "Ownership & Law" },
  { id: "Pricing & Shares", label: "Pricing & Shares" },
  { id: "Free Registration", label: "Free Registration" },
  { id: "Verification & Visits", label: "Verification & Visits" },
] as const;

interface FaqSectionProps {
  showCategoryFilter?: boolean;
  showMoreLink?: boolean;
}

export function FaqSection({
  showCategoryFilter = true,
  showMoreLink = false,
}: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("All");
  const [openId, setOpenId] = useState<string>(FAQ_LIST[0].id);

  const visibleFaqs =
    activeCategory === "All"
      ? FAQ_LIST
      : FAQ_LIST.filter((item) => item.category === activeCategory);

  return (
    <section
      id="faq"
      className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="BUYER QUESTIONS & ANSWERS"
          title="Frequently Asked Questions"
          description="Clear, factual answers about our 5 Katha Shuchona Model Town Land Share project, Saf Kabla registration, and document verification."
        />

        {showCategoryFilter && (
          <div className="mt-8 flex justify-center">
            <AnimatedPillTabs
              options={CATEGORY_TABS}
              activeId={activeCategory}
              onChange={(cat) => {
                setActiveCategory(cat);
                const first =
                  cat === "All"
                    ? FAQ_LIST[0]
                    : FAQ_LIST.find((f) => f.category === cat);
                if (first) setOpenId(first.id);
              }}
              layoutGroupId="faq-category-tabs"
              ariaLabel="Filter FAQ by topic"
            />
          </div>
        )}

        <div className="mt-10 divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] shadow-2xs">
          {visibleFaqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className="bg-white">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#233C55] sm:text-[17px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#547083] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#233C55]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F1F5F9] px-6 py-5 text-sm leading-[1.7] text-[#475569] sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {showMoreLink && (
          <div className="mt-8 flex justify-center">
            <ActionButton variant="secondary" to="/faq">
              <span>Explore Full FAQ Knowledge Hub</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionButton>
          </div>
        )}
      </div>
    </section>
  );
}
