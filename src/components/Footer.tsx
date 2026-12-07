import { NAV_LINKS, SITE_INFO } from "../data/site-data";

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
                25 shares open at {SITE_INFO.sharePriceFormatted} with free
                registration for the first 10 buyers on full payment.
              </p>
            </div>
            <a className="btn btn--primary" href="#visit">
              {SITE_INFO.primaryCta}
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
          </div>
          <div className="close__media">
            <img
              src="/assets/img/photo-887.jpg"
              srcSet="/assets/img/photo-887-500.jpg 500w, /assets/img/photo-887-960.jpg 960w, /assets/img/photo-887.jpg 1280w"
              sizes="(max-width: 639px) 188vw, 100vw"
              width={1280}
              height={853}
              alt="Clean multi-storey residential concrete facade with rhythmic balconies"
              loading="lazy"
              decoding="async"
              data-source="library-057"
              data-subject="building"
            />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-3 footer__brand stack-4">
              <a className="footer__logo" href="#top">
                <img
                  src="/brand/footer-logo.svg"
                  alt={SITE_INFO.brandName}
                  width={205}
                  height={30}
                />
              </a>
              <p className="footer__lede">
                Registered residential land share ownership in Shuchona Model
                Town, Dhaka.
              </p>
            </div>
            <div className="span-2 footer__col">
              <h3>Project</h3>
              <ul>
                {NAV_LINKS.slice(0, 2).map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Process</h3>
              <ul>
                {NAV_LINKS.slice(2).map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Office</h3>
              <ul>
                <li>House 10, Road 04</li>
                <li>Mohammadpur, Dhaka-1207</li>
              </ul>
            </div>
            <div className="span-3 footer__col">
              <h3>Direct</h3>
              <ul>
                <li>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                </li>
              </ul>
            </div>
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
