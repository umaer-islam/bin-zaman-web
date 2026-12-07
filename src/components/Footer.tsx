import { Link } from "react-router-dom";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { SITE_ROUTE_HUB } from "../data/pages-data";

export function Footer() {
  return (
    <footer
      className="footer closing footer--dark ground-inverse"
      id="contact"
      aria-labelledby="close-h"
    >
      <div className="wrap">
        <div className="closing__cta close--photo">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Inspect the plot in Mohammadpur</h2>
              <p className="t-lead">
                {SITE_INFO.remainingShares} shares remaining at{" "}
                {SITE_INFO.sharePriceFormatted} with free registration for the
                first {SITE_INFO.freeRegistrationLimit} buyers on full payment.
              </p>
            </div>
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
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
            </div>
          </div>
          <div className="close__media">
            <img
              src="/assets/img/photo-887.jpg"
              srcSet="/assets/img/photo-887-500.jpg 500w, /assets/img/photo-887-960.jpg 960w, /assets/img/photo-887.jpg 1280w"
              sizes="(max-width: 639px) 188vw, 100vw"
              width={1280}
              height={853}
              alt="Clean multi-storey residential concrete facade representing collective apartment development"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="closing__links">
          <div className="grid footer-hub-grid">
            <div className="span-3 footer__brand stack-4">
              <Link className="footer__logo" to="/">
                <img
                  src="/brand/footer-logo.svg"
                  alt={SITE_INFO.brandName}
                  width={205}
                  height={30}
                />
              </Link>
              <p className="footer__lede">
                {SITE_INFO.tagline}
                <br />
                <span lang="bn">{SITE_INFO.taglineBn}</span>
              </p>
              <p className="footer__nap">
                {SITE_INFO.officeAddress}
                <br />
                <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a> ·{" "}
                <a href={SITE_INFO.altPhoneHref}>{SITE_INFO.altPhoneDisplay}</a>
                <br />
                <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
              </p>
            </div>

            {SITE_ROUTE_HUB.map((group) => (
              <div className="span-3 footer__col" key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.links.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer__legal">
            <div className="footer__legal-meta">
              <span>&copy; 2026 {SITE_INFO.brandName}</span>
              <span className="footer__policy">
                <a href="/privacy.html">Privacy</a>
                <a href="/terms.html">Terms</a>
                <a href="/llms.txt">AI Profile</a>
                <a href="/sitemap.xml">Sitemap</a>
              </span>
            </div>
            <div className="socials">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Bin Zaman Group on Facebook"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.5-1.5h1.6V4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1V10H7.5v3h2.7v8h3.3Z" />
                </svg>
              </a>
            </div>
            <a className="credits" href="/credits.html">
              Photographs via Unsplash and Wikimedia Commons
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
