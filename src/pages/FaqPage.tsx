import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ALL_FAQ_QUESTIONS } from "../data/pages-data";
import { buildWhatsAppLink } from "../data/site-data";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import { PageHeader, RelatedRoutes } from "../components/ui/PageShell";

type LangFilter = "all" | "en" | "bn";

export function FaqPage() {
  const [filter, setFilter] = useState<LangFilter>("all");

  const visibleQuestions =
    filter === "all"
      ? ALL_FAQ_QUESTIONS
      : ALL_FAQ_QUESTIONS.filter((q) => q.lang === filter);

  const tabs: { key: LangFilter; label: string }[] = [
    { key: "all", label: `All (${ALL_FAQ_QUESTIONS.length})` },
    {
      key: "en",
      label: `English (${ALL_FAQ_QUESTIONS.filter((q) => q.lang !== "bn").length})`,
    },
    {
      key: "bn",
      label: `বাংলা (${ALL_FAQ_QUESTIONS.filter((q) => q.lang === "bn").length})`,
    },
  ];

  return (
    <article>
      <PageHeader
        eyebrow="Answer Engine Knowledge Base · EN & বাংলা"
        title="Frequently Asked Questions on Residential Land Shares"
        summary="Find concise answers in English and Bangla on Bin Zaman Group's Al Qamar Palace 5.5-katha residential land share project at Zam Zam City, Dhaka (3km from Bosila Bridge). Understand the ৳4,70,000 share allocation, 1,200 sq ft units, 10-storey plan, remaining 4 of 30 shares, and Saf Kabla deed transfer steps."
        highlights={[
          "Al Qamar Palace",
          "৳4,70,000 per share",
          "4 shares remaining",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "FAQ" },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="faq-toolbar">
            <div className="faq-tabs" role="tablist" aria-label="Filter FAQ language">
              {tabs.map((tab) => {
                const isSelected = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.key)}
                    className={`faq-tab${isSelected ? " is-selected" : ""}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="faq-filter-pill"
                        className="faq-tab__bg"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="faq-tab__label">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="btn-row">
              <a
                className="btn btn--primary"
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask directly on WhatsApp
              </a>
              <Link className="btn btn--secondary" to="/contact">
                Office visit
              </Link>
            </div>
          </div>

          <div className="faq faq--columns" style={{ marginTop: "var(--s-6)" }}>
            {visibleQuestions.map((item) => (
              <ScrollSettle key={item.question}>
                <div className="faq__item" lang={item.lang}>
                  <h2>{item.question}</h2>
                  <p>{item.answer}</p>
                </div>
              </ScrollSettle>
            ))}
          </div>
        </div>
      </section>

      <RelatedRoutes currentPath="/faq" />
    </article>
  );
}
