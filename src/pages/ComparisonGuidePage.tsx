import { Link } from "react-router-dom";
import { COMPARISON_ROWS } from "../data/pages-data";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import { PageHeader, RelatedRoutes } from "../components/ui/PageShell";

export function ComparisonGuidePage() {
  return (
    <article>
      <PageHeader
        eyebrow="Buyer Comparison · Dhaka Real Estate"
        title="Land Share vs. Ready Flat in Dhaka"
        summary="Choosing between a residential land share and a ready flat in Dhaka depends on urgency and budget structure. A land share grants an earlier registered Saf Kabla land title at lower initial capital, requiring shared construction coordination later, whereas a ready flat provides immediate handover at full retail pricing."
        highlights={[
          "registered Saf Kabla land title",
          "lower initial capital",
          "immediate handover",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Guides", to: "/guides/land-share-buying-guide-dhaka" },
          { label: "Land Share vs. Ready Flat" },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <ScrollSettle>
            <div className="section-head">
              <h2>Side-by-Side Comparison: Land Share vs. Ready Flat</h2>
              <p>
                Evaluate ownership mechanics, financial phasing, layout control,
                and due diligence requirements before deciding.
              </p>
            </div>
            <div className="table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Evaluation Factor</th>
                    <th scope="col">Residential Land Share</th>
                    <th scope="col">Ready Developer Flat</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row">{row.criterion}</th>
                      <td>{row.landShare}</td>
                      <td>{row.readyFlat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollSettle>

          <ScrollSettle className="grid comparison-decision" delay={0.08}>
            <div className="span-6 info-card">
              <div>
                <h3>When a Land Share Fits Better</h3>
                <p>
                  Ideal for families planning ahead who want lower initial capital
                  entry into Mohammadpur residential property, registered Saf Kabla
                  security upfront, and direct voice over finishing quality.
                </p>
                <div className="btn-row" style={{ marginTop: "var(--s-4)" }}>
                  <Link
                    className="btn btn--primary"
                    to="/projects/shuchona-model-town-land-share"
                  >
                    See ৳3,50,000 Share Offer
                  </Link>
                </div>
              </div>
            </div>
            <div className="span-6 info-card">
              <div>
                <h3>When a Ready Flat Fits Better</h3>
                <p>
                  Suitable when you require keys for immediate relocation this month
                  and are comfortable paying full completed construction plus
                  developer retail margin in one purchase price.
                </p>
                <div className="btn-row" style={{ marginTop: "var(--s-4)" }}>
                  <Link className="btn btn--secondary" to="/faq">
                    Read 12 Buyer Q&amp;As
                  </Link>
                </div>
              </div>
            </div>
          </ScrollSettle>
        </div>
      </section>

      <RelatedRoutes currentPath="/guides/land-share-vs-ready-flat-dhaka" />
    </article>
  );
}
