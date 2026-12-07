import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { SITE_ROUTE_HUB } from "../data/pages-data";

export function Footer() {
  const [emailInput, setEmailInput] = useState("");
  const [captureNote, setCaptureNote] = useState("");
  // Keep first accordion column expanded by default on mobile for crawlability
  const [openCols, setOpenCols] = useState<Record<string, boolean>>({
    [SITE_ROUTE_HUB[0].group]: true,
    [SITE_ROUTE_HUB[1].group]: false,
    [SITE_ROUTE_HUB[2].group]: false,
  });

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned || !cleaned.includes("@")) {
      setCaptureNote("Please enter a valid email address.");
      return;
    }
    setCaptureNote(
      "Opening direct email request for plot updates & verification checklist."
    );
    const subject = encodeURIComponent(
      "Request Land Share Info & Verification Files - Bin Zaman Group"
    );
    const body = encodeURIComponent(
      `Assalamu Alaikum Bin Zaman Group,\n\nPlease send the Shuchona Model Town 5 Katha land share details and document verification checklist to: ${cleaned}\n\nThank you.`
    );
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
    setEmailInput("");
  };

  const toggleCol = (group: string) => {
    setOpenCols((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  return (
    <footer
      className="footer-sunset ground-inverse"
      id="contact"
      aria-labelledby="footer-wordmark-h"
    >
      {/* Low-center radial sunset glow + 5% fractal noise overlay */}
      <div className="footer-sunset__glow" aria-hidden="true" />
      <div className="footer-sunset__noise" aria-hidden="true" />

      <div className="footer-sunset__container">
        {/* Top 12-col mega-footer region */}
        <div className="footer-sunset__top-grid">
          {/* Brand + Newsletter / Update Capture (5 cols desktop) */}
          <div className="footer-sunset__brand-col">
            <div className="footer-sunset__brand-top">
              <Link className="footer__logo" to="/">
                <img
                  src="/brand/footer-logo.svg"
                  alt={SITE_INFO.brandName}
                  width={205}
                  height={30}
                />
              </Link>
              <p className="footer-sunset__tagline">
                {SITE_INFO.tagline}{" "}
                <span className="footer-sunset__bn" lang="bn">
                  {SITE_INFO.taglineBn}
                </span>
              </p>
              <p className="footer-sunset__nap">
                {SITE_INFO.officeAddress}
                <br />
                Sat to Thu, 10:00 AM to 10:00 PM (Fri by appointment)
              </p>
            </div>

            <div className="footer-sunset__capture-wrap">
              <p className="footer-sunset__capture-kicker">
                Direct plot updates &amp; verification files.
              </p>
              <form
                className="footer-sunset__pill-form"
                onSubmit={handleSubscribe}
                noValidate
              >
                <span className="footer-sunset__pill-icon" aria-hidden="true">
                  <Mail size={16} />
                </span>
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                />
                <button type="submit" className="footer-sunset__submit">
                  <span>Request info</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </form>
              <p className="footer-sunset__microcopy">
                {captureNote ||
                  "Direct office desk response. Zero spam, zero obligations."}
              </p>
            </div>
          </div>

          {/* Three sitelink columns (7 cols desktop, 3-up tablet, accordions mobile) */}
          <div className="footer-sunset__cols-wrap">
            {SITE_ROUTE_HUB.map((group) => {
              const isOpen = Boolean(openCols[group.group]);
              return (
                <div
                  className={`footer-sunset__col${isOpen ? " is-open" : ""}`}
                  key={group.group}
                >
                  <h3 className="footer-sunset__col-heading">
                    <span className="footer-sunset__desktop-title">
                      {group.group}
                    </span>
                    <button
                      type="button"
                      className="footer-sunset__accordion-btn"
                      aria-expanded={isOpen}
                      onClick={() => toggleCol(group.group)}
                    >
                      <span>{group.group}</span>
                      <span
                        className="footer-sunset__accordion-icon"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                  </h3>

                  <ul
                    className={`footer-sunset__links${
                      isOpen ? " is-mobile-open" : ""
                    }`}
                  >
                    {group.links.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="footer-sunset__link">
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Giant oversized gradient wordmark over soft glow bloom */}
        <div className="footer-sunset__wordmark-zone">
          <div className="footer-sunset__wordmark-bloom" aria-hidden="true" />
          <h2 id="footer-wordmark-h" className="footer-sunset__wordmark">
            BIN ZAMAN
          </h2>
        </div>
      </div>

      {/* Bottom ink scrim + single legal/social horizontal row */}
      <div className="footer-sunset__bottom-scrim">
        <div className="footer-sunset__container">
          <div className="footer-sunset__legal-bar">
            <div className="footer-sunset__legal-left">
              <span>&copy; 2026 {SITE_INFO.brandName}</span>
              <nav
                className="footer-sunset__legal-links"
                aria-label="Legal and discovery links"
              >
                <a href="/privacy.html" className="footer-sunset__link">
                  <span>Privacy</span>
                </a>
                <a href="/terms.html" className="footer-sunset__link">
                  <span>Terms</span>
                </a>
                <a href="/llms.txt" className="footer-sunset__link">
                  <span>AI Profile</span>
                </a>
                <a href="/sitemap.xml" className="footer-sunset__link">
                  <span>Sitemap</span>
                </a>
                <a href="/credits.html" className="footer-sunset__link">
                  <span>Credits</span>
                </a>
              </nav>
            </div>

            <div className="footer-sunset__socials">
              <motion.a
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                href={SITE_INFO.phoneHref}
                className="footer-sunset__social-chip"
                aria-label={`Call ${SITE_INFO.phoneDisplay}`}
                title={SITE_INFO.phoneDisplay}
              >
                <Phone size={15} aria-hidden="true" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-sunset__social-chip"
                aria-label="WhatsApp Bin Zaman Group"
                title={`WhatsApp ${SITE_INFO.phoneDisplay}`}
              >
                <MessageCircle size={15} aria-hidden="true" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                href={`mailto:${SITE_INFO.email}`}
                className="footer-sunset__social-chip"
                aria-label={`Email ${SITE_INFO.email}`}
                title={SITE_INFO.email}
              >
                <Mail size={15} aria-hidden="true" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="footer-sunset__social-chip"
                aria-label="Bin Zaman Group on Facebook"
                title="Facebook"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.5-1.5h1.6V4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1V10H7.5v3h2.7v8h3.3Z" />
                </svg>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
