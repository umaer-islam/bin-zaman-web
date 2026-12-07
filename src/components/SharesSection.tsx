import { useState } from "react";
import { PROJECT_ROWS, SITE_INFO } from "../data/site-data";

function formatBdt(amount: number): string {
  return new Intl.NumberFormat("en-IN").format(amount) + " BDT";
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
        <div className="span-6">
          <div className="section-head">
            <h2 id="shares-h">Shares in Shuchona Model Town</h2>
            <p>
              Fixed plot dimensions, open share inventory, and clear pricing per
              undivided stake in Dhaka-1207.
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
                <option value={5}>5 shares (5/30th stake)</option>
              </select>
            </div>
            <div className="share-calc__out" aria-live="polite">
              <span className="share-calc__total">{formatBdt(totalAmount)}</span>
              <span className="share-calc__note">
                Free registration eligible on full payment (first 10 buyers)
              </span>
            </div>
          </div>
        </div>
        <div className="span-6 start-7">
          <div className="counter__photo">
            <img
              src="/assets/img/photo-d183.jpg"
              srcSet="/assets/img/photo-d183-500.jpg 500w, /assets/img/photo-d183-960.jpg 960w, /assets/img/photo-d183.jpg 1280w"
              sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw"
              width={1280}
              height={853}
              alt="Open blank ledger notebook and pencil on a wooden office desk for reviewing land share allocation"
              loading="lazy"
              decoding="async"
              data-source="library-057"
              data-subject="desk"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
