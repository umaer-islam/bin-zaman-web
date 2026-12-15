import { useState } from "react";
import { Link } from "react-router-dom";
import { PROJECT_ROWS, SITE_INFO } from "../data/site-data";
import { ShareAvailabilityWidget } from "./ui/ShareAvailabilityWidget";
import { ScrollSettle } from "./motion/ScrollSettle";

function formatBdt(amount: number): string {
  return "৳" + new Intl.NumberFormat("en-IN").format(amount);
}

export function SharesSection() {
  const [shareCount, setShareCount] = useState(1);
  const totalAmount = shareCount * SITE_INFO.sharePriceBdt;

  return (
    <section
      className="section ground-surface"
      id="shares"
      aria-labelledby="shares-h"
    >
      <div className="wrap grid split-balanced">
        <ScrollSettle className="span-6">
          <div className="section-head">
            <h2 id="shares-h">Shares in Al Qamar Palace</h2>
            <p>
              5.5-katha residential plot in Zam Zam City, Dhaka (only 3km away
              from Bosila Bridge) featuring 1,200 sq ft units in a planned
              10-storey building (3 flats/floor), 25 ft &amp; 30 ft roads,
              electricity connection, and North/South facing.{" "}
              {SITE_INFO.soldShares}/{SITE_INFO.totalShares} shares allocated,{" "}
              {SITE_INFO.remainingShares} remaining at{" "}
              {SITE_INFO.sharePriceFormatted}.{" "}
              <Link
                to="/projects/shuchona-model-town-land-share"
                className="link"
              >
                Inspect full project details
              </Link>
            </p>
          </div>
          <ul className="rows">
            {PROJECT_ROWS.map((row) => (
              <li key={row.label}>
                <span className="rows__name">
                  {row.label}
                  <small>{row.detail}</small>
                </span>
                <span className="rows__value">{row.value}</span>
              </li>
            ))}
          </ul>
          <div className="share-calc">
            <div className="field">
              <label htmlFor="share-count">Estimate shares</label>
              <select
                id="share-count"
                value={shareCount}
                onChange={(e) => setShareCount(Number(e.target.value))}
              >
                <option value={1}>1 share (1/30th stake)</option>
                <option value={2}>2 shares (2/30th stake)</option>
                <option value={3}>3 shares (3/30th stake)</option>
                <option value={4}>4 shares (4/30th stake)</option>
              </select>
            </div>
            <div className="share-calc__out" aria-live="polite">
              <span className="share-calc__total">{formatBdt(totalAmount)}</span>
              <span className="share-calc__note">
                Only {SITE_INFO.remainingShares} shares remaining at{" "}
                {SITE_INFO.sharePriceFormatted} per share · Direct Saf Kabla
              </span>
            </div>
          </div>
        </ScrollSettle>
        <ScrollSettle className="span-6 start-7" delay={0.08}>
          <ShareAvailabilityWidget linkToProject />
        </ScrollSettle>
      </div>
    </section>
  );
}
