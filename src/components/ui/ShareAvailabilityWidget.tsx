import { useNavigate } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { MetricSplit } from "../motion-brew/MetricSplit";
import { SITE_INFO } from "../../data/site-data";

/**
 * Architectural share availability panel powered by Motion Brew's MetricSplit
 * plus a live 5/30 share allocation meter.
 */
export function ShareAvailabilityWidget({
  linkToProject = true,
}: {
  linkToProject?: boolean;
}) {
  const navigate = useNavigate();
  const barRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(barRef, { once: true, amount: 0.4 });
  const still = useReducedMotion();

  const soldPct = (SITE_INFO.soldShares / SITE_INFO.totalShares) * 100;

  return (
    <div className="share-widget-stack">
      <MetricSplit
        title="Shuchona Model Town Shares"
        subtitle="5 Katha residential plot · 30 total shares at ৳3,50,000"
        color="#233c55"
        locale="en-IN"
        metrics={["Sold Shares", "Open Shares", "Free Reg Offer"]}
        periods={[
          {
            label: "Shares",
            values: [
              SITE_INFO.soldShares,
              SITE_INFO.remainingShares,
              SITE_INFO.freeRegistrationLimit,
            ],
          },
          {
            label: "Plot Mix",
            values: [5, 25, 30],
          },
        ]}
        defaultPeriod="Shares"
        actionLabel={linkToProject ? "Full project specs" : "Book site visit"}
        onAction={() =>
          navigate(
            linkToProject
              ? "/projects/shuchona-model-town-land-share"
              : "/contact"
          )
        }
        className="w-full rounded-[20px] border border-[rgba(35,60,85,0.14)] bg-white shadow-none"
      />

      <div ref={barRef} className="share-meter-card">
        <div className="share-meter-card__top">
          <span>Current booking status</span>
          <strong>
            {SITE_INFO.soldShares} of {SITE_INFO.totalShares} shares booked (
            {SITE_INFO.remainingShares} available)
          </strong>
        </div>
        <div
          className="share-meter-track"
          role="progressbar"
          aria-valuenow={SITE_INFO.soldShares}
          aria-valuemin={0}
          aria-valuemax={SITE_INFO.totalShares}
          aria-label="5 of 30 shares booked"
        >
          <motion.div
            className="share-meter-fill"
            initial={still ? false : { width: "0%" }}
            animate={inView ? { width: `${soldPct}%` } : undefined}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <p className="share-meter-card__note">
          First {SITE_INFO.freeRegistrationLimit} full-payment buyers receive
          FREE Sub-Registry registration.
        </p>
      </div>
    </div>
  );
}
