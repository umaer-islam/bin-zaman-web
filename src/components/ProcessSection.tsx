import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PROCESS_ROWS } from "../data/site-data";
import { ScrollSettle } from "./motion/ScrollSettle";

export function ProcessSection() {
  return (
    <section className="section" id="process" aria-labelledby="process-h">
      <div className="wrap grid split-balanced">
        <ScrollSettle className="span-6">
          <div className="section-head">
            <h2 id="process-h">Process from inspection to deed</h2>
            <p>
              Every buyer follows one clear sequence from plot walk-through in
              Mohammadpur to Sub-Registry Saf Kabla execution.
            </p>
          </div>
          <ul className="rows">
            {PROCESS_ROWS.map((item) => (
              <li key={item.step}>
                <span className="rows__name">
                  {item.step}
                  <small>{item.summary}</small>
                </span>
                <span className="rows__value">{item.timing}</span>
              </li>
            ))}
          </ul>
        </ScrollSettle>
        <ScrollSettle className="span-6 start-7" delay={0.08}>
          <div className="process-panel">
            <div className="process-panel__head">
              <p className="t-label muted">Local &amp; Buyer Resources</p>
              <h3>Explore how land shares work before booking</h3>
            </div>
            <ul className="process-panel__links">
              <li>
                <Link to="/land-share-mohammadpur" className="guide-row-link">
                  <div>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>
                      <strong>Land Share in Mohammadpur</strong>
                      <small>Why Shuchona Model Town &amp; local site access matter</small>
                    </span>
                  </div>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/land-share-buying-guide-dhaka"
                  className="guide-row-link"
                >
                  <div>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>
                      <strong>Dhaka Land Share Buying Guide</strong>
                      <small>Saf Kabla co-ownership &amp; Bangla summary</small>
                    </span>
                  </div>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/land-share-vs-ready-flat-dhaka"
                  className="guide-row-link"
                >
                  <div>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>
                      <strong>Land Share vs. Ready Flat Comparison</strong>
                      <small>Side-by-side table on deed, cost &amp; timeline</small>
                    </span>
                  </div>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </ScrollSettle>
      </div>
    </section>
  );
}
