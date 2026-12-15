import { Link } from "react-router-dom";
import { AlertTriangle, BookOpenCheck, Calculator } from "lucide-react";
import { SITE_INFO } from "../data/site-data";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import { PageHeader, RelatedRoutes } from "../components/ui/PageShell";

export function BuyingGuidePage() {
  return (
    <article>
      <PageHeader
        eyebrow="Pillar Buyer Guide · Bangladesh"
        title="Land Share Buying Guide in Dhaka, Bangladesh"
        summary="A land share in Bangladesh is an undivided proportional ownership stake in a residential plot registered directly in a buyer's name through a Saf Kabla deed before construction starts. Multiple co-owners acquire the land jointly at land value and then share actual multi-storey building construction costs proportionally together."
        highlights={[
          "undivided proportional ownership stake",
          "Saf Kabla deed",
          "actual multi-storey building construction costs",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Guides", to: "/guides/land-share-buying-guide-dhaka" },
          { label: "Dhaka Land Share Buying Guide" },
        ]}
      />

      <section className="section">
        <div className="wrap grid grid--top">
          <ScrollSettle className="span-7 guide-article">
            <div className="prose-block">
              <h2>What is a Land Share and How Saf Kabla Co-Ownership Works</h2>
              <p>
                When buying a traditional ready apartment from a developer, a
                buyer pays a single combined market rate covering land value,
                built materials, marketing expenses, financing interest, and
                developer profit margin. Under the{" "}
                <strong>land share model</strong> in Dhaka, co-buyers first
                form a defined group of undivided landowners on one residential
                plot.
              </p>
              <h3>Direct Registration by Saf Kabla Deed</h3>
              <p>
                Upon completing land payment and document checks, each buyer
                receives an individual registered <strong>Saf Kabla</strong>{" "}
                transfer deed from the local Sub-Registry office reflecting
                their proportional undivided share (for example, 1/30th of a
                5.5-katha residential plot in Mohammadpur).
              </p>

              <h2>Understanding Construction-at-Cost Math</h2>
              <p>
                Instead of paying a pre-packaged flat markup upfront, co-owners
                separate land acquisition from building execution:
              </p>
              <div className="callout-card">
                <Calculator size={18} aria-hidden="true" />
                <div>
                  <h3>Conceptual Cost Separation (No Hidden Markups)</h3>
                  <p>
                    Total acquisition involves two clear stages: (1) direct entry
                    price per undivided land share (such as{" "}
                    {SITE_INFO.sharePriceFormatted} per share at Al Qamar Palace
                    in Zam Zam City, Dhaka), followed later by (2) proportional shares of RAJUK
                    drawing approval and actual raw material and engineering
                    construction costs supervised collectively by shareholders.
                  </p>
                </div>
              </div>

              <h2>Critical Checks &amp; Risks to Verify Before Buying</h2>
              <p>
                Lower entry cost never replaces legal diligence. Every buyer
                should confirm these points prior to placing booking money:
              </p>
              <ul className="plain-check-list">
                <li>
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>
                    <strong>Verify continuous Khatiyan chain:</strong> Trace CS,
                    SA, RS, BS/BRSA records and updated Namjari mutation so zero
                    ownership gaps exist.
                  </span>
                </li>
                <li>
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>
                    <strong>Inspect physical road &amp; plot boundaries:</strong>{" "}
                    Confirm the actual residential street width and neighborhood
                    status rather than relying on brochure renders.
                  </span>
                </li>
                <li>
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>
                    <strong>Confirm exact share count &amp; unit rules:</strong>{" "}
                    Verify how many total shares exist on the plot (e.g., 30 shares
                    on 5.5 Katha) and how residential floors map to co-owners.
                  </span>
                </li>
              </ul>

              <p style={{ marginTop: "var(--s-5)" }}>
                Next step: review our{" "}
                <Link
                  to="/guides/land-document-verification-checklist-bangladesh"
                  className="link"
                >
                  Bangladesh Land Document Verification Checklist
                </Link>{" "}
                or compare{" "}
                <Link
                  to="/guides/land-share-vs-ready-flat-dhaka"
                  className="link"
                >
                  Land Share vs. Ready Flat
                </Link>
                .
              </p>
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-5 guide-sidebar" delay={0.08}>
            <div className="bangla-box" lang="bn">
              <div className="bangla-box__head">
                <BookOpenCheck size={18} aria-hidden="true" />
                <h2>সংক্ষেপে জেনে নিন</h2>
              </div>
              <p>
                জমির শেয়ার পদ্ধতিতে একজন ক্রেতা সরাসরি সাব-রেজিস্ট্রি অফিসের
                মাধ্যমে নির্দিষ্ট আবাসিক জমির অংশীদারিত্ব (যেমন: ৫.৫ কাঠায় ৩০
                ভাগের ১ ভাগ) নিজ নামে <strong>সাফ-কবলা দলিল</strong> করে নেন।
              </p>
              <ul>
                <li>
                  <strong>জমির মালিকানা আগে:</strong> ভবন নির্মাণের আগেই আপনার
                  নামে জমির আইনি মালিকানা নিশ্চিত হয়।
                </li>
                <li>
                  <strong>খরচে স্বচ্ছতা:</strong> নির্ধারিত শেয়ার মূল্যে জমি
                  কেনার পর সব শেয়ারহোল্ডার একসাথে প্রকৃত নির্মাণ খরচে বাড়ি তৈরি
                  করেন।
                </li>
                <li>
                  <strong>নথিপত্র যাচাই:</strong> বুকিং দেওয়ার আগে আইনজীবী দিয়ে
                  সিএস, এসএ, আরএস, বিএস খতিয়ান ও নামজারি সরাসরি দেখে নেওয়া জরুরি।
                </li>
              </ul>
              <div style={{ marginTop: "var(--s-5)" }}>
                <Link
                  className="btn btn--primary"
                  to="/projects/shuchona-model-town-land-share"
                >
                  View Al Qamar Palace Project
                </Link>
              </div>
            </div>
          </ScrollSettle>
        </div>
      </section>

      <RelatedRoutes currentPath="/guides/land-share-buying-guide-dhaka" />
    </article>
  );
}
