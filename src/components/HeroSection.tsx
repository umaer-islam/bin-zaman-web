import { SITE_INFO } from "../data/site-data";

export function HeroSection() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text hero__text--balanced span-5">
            <div className="hero__top">
              <p className="hero__kicker">
                <span className="dot" aria-hidden="true" />
                25 of 30 shares open · {SITE_INFO.sharePriceFormatted} per share
              </p>
              <h1 id="hero-h">Residential land shares in Mohammadpur</h1>
              <p className="hero__lead">
                Own a registered undivided share in a 5-katha residential plot
                at Shuchona Model Town. Direct deed transfer and free
                registration for the first 10 buyers on full payment.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#visit">
                  {SITE_INFO.primaryCta}
                  <svg
                    className="m-arrow"
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                  >
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path
                      className="m-arrow__head"
                      d="M4.5 2.5 8 6l-3.5 3.5"
                    />
                  </svg>
                </a>
                <a className="btn btn--secondary" href="#shares">
                  View shares
                </a>
              </div>
            </div>
            <dl className="hero-facts hero-facts--ruled">
              <div>
                <dt>Plot size</dt>
                <dd>{SITE_INFO.plotArea}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>25 of 30 shares</dd>
              </div>
              <div>
                <dt>Early offer</dt>
                <dd>Free registration</dd>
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
              alt="Multi-storey concrete facade in clear daylight representing residential development quality"
              fetchPriority="high"
              data-source="stand-in"
              data-subject="stand-in"
            />
            <div className="ly-float">
              <div className="ly-float__row">
                <span className="ly-live">Active plot</span>
                <span>{SITE_INFO.plotArea}</span>
              </div>
              <div className="ly-float__title">
                25 shares open · Shuchona Model Town
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
