import { HighlightText } from "./motion-brew/HighlightText";
import { Link } from "react-router-dom";
import { ScrollSettle } from "./motion/ScrollSettle";
import { SITE_INFO } from "../data/site-data";

export function StatementSection() {
  return (
    <section
      className="section"
      id="statement"
      aria-labelledby="statement-h"
    >
      <div className="wrap grid grid--top statement__grid">
        <ScrollSettle className="span-5">
          <div className="section-head statement__head">
            <p className="t-label muted">
              {SITE_INFO.tagline} ·{" "}
              <span lang="bn">{SITE_INFO.taglineBn}</span>
            </p>
            <h2 id="statement-h">Direct land title before construction</h2>
          </div>
        </ScrollSettle>
        <ScrollSettle className="span-6 start-7 statement__body" delay={0.06}>
          <HighlightText
            text="Every buyer reviews the CS, SA, RS, and BS khatians plus mutation files before booking. Each undivided share transfers into the buyer's own name by Saf Kabla deed before collective building planning begins."
            highlights={[
              "CS, SA, RS, and BS khatians",
              "Saf Kabla deed",
            ]}
            color="rgba(35, 60, 85, 0.12)"
            duration={0.65}
            className="mo-wh__text"
          />
          <div className="inline-actions">
            <Link to="/about" className="link">
              Read Bin Zaman Group company philosophy
            </Link>
            <Link
              to="/guides/land-share-buying-guide-dhaka"
              className="link"
            >
              Read the Dhaka Land Share Guide
            </Link>
          </div>
        </ScrollSettle>
      </div>
    </section>
  );
}
