import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ESSENTIAL_FAQS } from "../data/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(ESSENTIAL_FAQS[0].id);

  return (
    <section
      id="faq"
      className="border-b border-[#DCE2E8] bg-[#F5F6F8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
            Clear Answers
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-[17px]">
            Direct answers to the five questions buyers ask most before visiting
            our Shuchona Model Town office.
          </p>
        </motion.div>

        <div className="mt-10 divide-y divide-[#DCE2E8] border-y border-[#DCE2E8]">
          {ESSENTIAL_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-btn-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#0F172A] sm:text-lg">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <Minus
                        className="h-5 w-5 shrink-0 text-[#162B44]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Plus
                        className="h-5 w-5 shrink-0 text-[#475569]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-base leading-relaxed text-[#475569]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
