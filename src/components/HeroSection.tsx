import { Link } from "react-router-dom";
import { AnnotationText } from "./motion-brew/AnnotationText";
import { BlurText } from "./motion-brew/BlurText";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { CountTicker } from "./motion/ScrollSettle";

export function HeroSection() {
  return (
    <section className="hero hero--split" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text hero__text--balanced span-5">
            <div className="hero__top">
              <p className="hero__kicker">
                <span className="dot" aria-hidden="true" />
                {SITE_INFO.projectName} · {SITE_INFO.remainingShares} of{" "}
                {SITE_INFO.totalShares} shares left ·{" "}
                {SITE_INFO.sharePriceFormatted} per share
              </p>
              <BlurText
                as="h1"
                text="Trusted real estate, land shares & flats in Bangladesh"
                by="word"
                blur={6}
                duration={0.55}
                stagger={0.045}
                trigger="mount"
                className="text-balance"
              />
              <p className="hero__lead">
                A full-service Bangladeshi real estate developer &amp; advisory:
                project-wise land shares first, completed residential flats
                after construction, plus legal verification &amp; buyer
                consultations. Active flagship:{" "}
                <strong className="font-semibold text-[#0f172a]">
                  {SITE_INFO.projectName}
                </strong>{" "}
                at{" "}
                <AnnotationText
                  type="underline"
                  color="#233c55"
                  strokeWidth={1.6}
                >
                  Zam Zam City, Dhaka
                </AnnotationText>{" "}
                (3km from Bosila Bridge · 5.5 Katha · 1,200 sq ft · only{" "}
                {SITE_INFO.remainingShares} of {SITE_INFO.totalShares} shares
                left at {SITE_INFO.sharePriceFormatted}).
              </p>
              <div className="btn-row">
                <a
                  className="btn btn--primary"
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_INFO.primaryCta}
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path
                      className="m-arrow__head"
                      d="M4.5 2.5 8 6l-3.5 3.5"
                    />
                  </svg>
                </a>
                <Link
                  className="btn btn--secondary"
                  to="/projects/shuchona-model-town-land-share"
                >
                  Project specs
                </Link>
              </div>
            </div>
            <dl className="hero-facts hero-facts--ruled">
              <div>
                <dt>Plot size</dt>
                <dd>{SITE_INFO.plotArea}</dd>
              </div>
              <div>
                <dt>Available now</dt>
                <dd>
                  <CountTicker value={SITE_INFO.remainingShares} /> of{" "}
                  {SITE_INFO.totalShares} shares
                </dd>
              </div>
              <div>
                <dt>Ownership</dt>
                <dd>Direct Saf Kabla</dd>
              </div>
            </dl>
          </div>
          <div className="hero__media span-6 start-7">
            <img
              src="/assets/img/photo-f13334076.jpg"
              srcSet="/assets/img/photo-f13334076-500.jpg 500w, /assets/img/photo-f13334076.jpg 1280w"
              sizes="(max-width: 639px) 100vw, 90vw"
              width={1280}
              height={853}
              alt="Multi-storey concrete facade in clear daylight representing residential development quality in Mohammadpur, Dhaka"
            />
            <div className="ly-float">
              <div className="ly-float__row">
                <span className="ly-live">Active project</span>
                <span>{SITE_INFO.plotArea}</span>
              </div>
              <div className="ly-float__title">
                Al Qamar Palace · Only {SITE_INFO.remainingShares} shares left
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
