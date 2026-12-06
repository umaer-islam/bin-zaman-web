import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { COMPANY, NAV_LINKS, createWhatsAppLink } from "../data/site-data";
import { ActionButton } from "./ui/ActionButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="bg-white text-[#1E293B]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <img
                src={COMPANY.assets.footerLogo}
                alt={`${COMPANY.name} — ${COMPANY.taglineEn}`}
                width={246}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-4 font-mono text-xs font-semibold tracking-wider text-[#233C55] uppercase">
              {COMPANY.taglineEn}
            </p>
            <p className="font-bangla mt-1 text-sm font-medium text-[#547083]">
              {COMPANY.taglineBn}
            </p>
            <p className="mt-4 max-w-md text-sm leading-[1.7] text-[#475569]">
              Modern residential Land Share development in Dhaka grounded in
              open document verification, direct Saf Kabla (সাফ-কবলা) land
              registration, and transparent construction-at-cost governance.
            </p>
          </div>

          {/* Explore Pages Column */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#233C55] uppercase">
              Explore Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#475569] transition-colors hover:text-[#233C55] hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/llms.txt"
                  className="font-mono text-xs text-[#547083] transition-colors hover:text-[#233C55] hover:underline"
                >
                  llms.txt (AI Brief)
                </a>
              </li>
            </ul>
          </div>

          {/* Corporate Office NAP Column */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#233C55] uppercase">
              Corporate Office
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#233C55]"
                  aria-hidden="true"
                />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#233C55]"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-[#233C55] hover:underline"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#233C55]"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.emailHref}
                  className="text-[#233C55] hover:underline"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <ActionButton
                variant="secondary"
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 text-xs"
              >
                <span>WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ActionButton>
              <ActionButton
                variant="secondary"
                href={COMPANY.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 text-xs"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ActionButton>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0] bg-[#233C55] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#E2E8F0] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-[#CBD5E1]">
            {COMPANY.taglineEn}
          </p>
        </div>
      </div>
    </footer>
  );
}
