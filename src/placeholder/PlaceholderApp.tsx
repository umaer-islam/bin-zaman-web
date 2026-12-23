import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import MoltenMetal from "@/components/ui/MoltenMetal";
import WaitlistForm from "@/components/ui/WaitlistForm";
import { PROJECT_ROWS, SITE_INFO, buildWhatsAppLink } from "@/data/site-data";

const PLACEHOLDER_FAQS = [
  {
    question: "What does Bin Zaman Group offer at Al Qamar Palace?",
    answer:
      "Bin Zaman Group offers registered 1/30th undivided residential land shares in Al Qamar Palace at Zam Zam City, Dhaka (only 3km away from Bosila Bridge) — a 5.5-katha North/South-facing plot with 25 ft & 30 ft roads, electricity connection, planned 10-storey building (3 flats/floor, approx. 1,200 sq ft each) at ৳4,70,000 per share (only 4 of 30 remaining) via Saf Kabla deed.",
  },
  {
    question: "What is the current share price and remaining share count?",
    answer:
      "Each undivided share in Al Qamar Palace (Zam Zam City, Dhaka · 3km from Bosila Bridge) is priced at ৳4,70,000 (4.7 Lakh BDT). Out of 30 total shares, 26 are allocated and only 4 shares remain open for booking.",
  },
  {
    question: "Can buyers inspect land records while the website is being updated?",
    answer:
      "Yes. Buyers and independent legal counsel can inspect CS, SA, RS, BRSA/BS khatians, Namjari mutation, DCR, Khajna receipts, and Bia deeds at our Mohammadpur office (House 10, Road 04, Shuchona Model Town, Dhaka-1207).",
  },
  {
    question: "How can I reach Bin Zaman Group right now?",
    answer:
      "Visit Sat–Thu 10:00 AM–10:00 PM at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, call or WhatsApp +880 1954-220792 (Alt: +880 1840-465778), or email binzamangroup@gmail.com to arrange a guided Zam Zam City site visit.",
  },
  {
    question: "How do I join the Bin Zaman Group priority waitlist?",
    answer:
      "Submit your email address (and optional phone number or share note) in the Join Waitlist form on binzamangroup.com/#waitlist to receive priority alerts when the full platform launches, when new land shares open at Al Qamar Palace (৳4,70,000/share), or when upcoming projects release.",
  },
] as const;

const HIGHLIGHT_PILLS = [
  "Project: Al Qamar Palace · Zam Zam City, Dhaka",
  "3km From Bosila Bridge · 5.5 Katha",
  "1,200 Sq Ft · 10-Storey (3 Flats/Floor)",
  "25 & 30 Ft Roads · North/South Facing",
  "Only 4 of 30 Shares Left · ৳4,70,000",
] as const;

const CARD_STYLE: CSSProperties = {
  background:
    "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(248,250,252,0.84) 100%)",
  WebkitBackdropFilter: "blur(18px) saturate(150%)",
  backdropFilter: "blur(18px) saturate(150%)",
};

export function PlaceholderApp() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Strictly animate transform only — never leave elements stuck at opacity: 0
      gsap.from(".ph-rise", {
        y: 18,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full overflow-x-clip bg-white text-[#1e293b] selection:bg-[#233c55]/15 selection:text-[#0f172a]"
    >
      {/* Interactive Light-Mode MoltenMetal Liquid-Ink Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <MoltenMetal
          colors={["#bae6fd", "#60a5fa", "#3b74ad"]}
          coreColor="#233c55"
          backgroundColor="transparent"
          lightMode
          colorMode="frost"
          speed={0.26}
          scale={3.6}
          detail={3}
          glow={1.45}
          thickness={1}
          haze={0.78}
          brightness={1.16}
          grain={0.03}
          opacity={0.34}
          intro={false}
          mouseInteraction
          mouseStrength={0.45}
          flareOnClick
          dpr={1.5}
          className="h-full w-full"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_32%,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.28)_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-75"
        style={{
          backgroundSize: "56px 56px",
          backgroundImage:
            "linear-gradient(to right, rgba(35, 60, 85, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(35, 60, 85, 0.04) 1px, transparent 1px)",
        }}
      />

      {/* Floating Glass Header */}
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
        <div
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[#233c55]/14 px-4 py-2.5 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.12)] sm:px-6"
          style={{
            background: "rgba(255, 255, 255, 0.76)",
            WebkitBackdropFilter: "blur(22px) saturate(175%)",
            backdropFilter: "blur(22px) saturate(175%)",
          }}
        >
          <a
            href="#top"
            className="inline-flex shrink-0 items-center"
            aria-label={SITE_INFO.brandName}
          >
            <img
              src="/brand/nav-logo.svg"
              alt={SITE_INFO.brandName}
              width={168}
              height={22}
              className="h-5 w-auto sm:h-6"
            />
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-[#233c55]/15 bg-[#f8fafc]/90 px-3.5 py-1.5 text-xs font-medium text-[#233c55] md:inline-flex">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#3b74ad] ph-pulse-dot"
              aria-hidden="true"
            />
            <span>Full Website Under Testing &amp; Maintenance</span>
          </div>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#233c55] px-4 py-2 text-xs font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1a2e42] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Book a Visit</span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 md:pt-14">
        {/* Hero / Screen Stage */}
        <section
          aria-labelledby="placeholder-hero-title"
          className="mx-auto max-w-4xl text-center"
        >
          <div className="ph-rise mb-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#233c55]/15 bg-white/85 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#233c55] shadow-sm sm:px-4 sm:text-xs">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#3b74ad] ph-pulse-dot"
              aria-hidden="true"
            />
            <span>Launching Soon · Office &amp; Visits Open</span>
          </div>

          <p className="ph-rise mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#3b74ad] sm:text-sm">
            {SITE_INFO.tagline}{" "}
            <span className="mx-1.5 text-[#94a3b8]">·</span>{" "}
            <span lang="bn" className="normal-case tracking-normal text-[#233c55]">
              {SITE_INFO.taglineBn}
            </span>
          </p>

          <h1
            id="placeholder-hero-title"
            className="ph-rise mx-auto max-w-3xl text-balance text-4xl leading-[1.06] tracking-[-0.025em] text-[#0f172a] sm:text-5xl md:text-6xl"
            style={{
              fontFamily:
                'var(--font-display, "After", "HindSiliguri-SemiBold", sans-serif)',
            }}
          >
            Our new digital home is in preparation.
          </h1>

          <p className="ph-rise mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            <strong>{SITE_INFO.brandName}</strong> is currently refining our
            full web platform under testing and maintenance. Our Mohammadpur
            office remains fully open for document inspection, guided site tours,
            and{" "}
            <strong className="font-semibold text-[#1e293b]">
              Al Qamar Palace (Zam Zam City, Dhaka · 3km from Bosila Bridge ·
              5.5 Katha · 4 Shares Left)
            </strong>{" "}
            bookings.
          </p>

          {/* Animated Action Pills */}
          <div className="ph-rise mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#233c55] px-6 py-3.5 text-sm font-medium text-white shadow-[0_14px_30px_-10px_rgba(35,60,85,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#192c40] sm:px-7"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp Visit Desk</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href="#waitlist"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#233c55]/25 bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#233c55] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#233c55] hover:bg-white sm:px-7"
            >
              <Mail size={16} className="text-[#3b74ad]" aria-hidden="true" />
              <span>Join Waitlist</span>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#233c55]/20 bg-white/90 px-6 py-3.5 text-sm font-medium text-[#1e293b] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#233c55]/45 hover:bg-white sm:px-7"
            >
              <Phone size={16} className="text-[#3b74ad]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#233c55]/20 bg-white/90 px-6 py-3.5 text-sm font-medium text-[#1e293b] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#233c55]/45 hover:bg-white sm:px-7"
            >
              <Mail size={16} className="text-[#3b74ad]" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>

          {/* Fact Strip */}
          <div className="ph-rise mt-8 flex flex-wrap items-center justify-center gap-2">
            {HIGHLIGHT_PILLS.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#233c55]/12 bg-[#f8fafc]/90 px-3.5 py-1.5 text-xs font-medium text-[#334155]"
              >
                {pill}
              </span>
            ))}
          </div>
        </section>

        {/* Core Information Grid: Contact + Active Project + Office Hours */}
        <section
          aria-label="Official Contact and Project Details"
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {/* Card 1: Direct Contact & Social */}
          <div
            className="ph-rise flex flex-col justify-between rounded-2xl border border-[#233c55]/14 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)]"
            style={CARD_STYLE}
          >
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#233c55]/8 text-[#233c55]">
                <Phone size={19} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">
                Direct Contact Channels
              </h2>
              <p className="mt-1 text-sm text-[#547083]">
                Speak directly with our Mohammadpur desk for plot walks and
                record reviews.
              </p>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-[#233c55]/10 pb-2.5">
                  <dt className="text-[#547083]">Primary &amp; WhatsApp</dt>
                  <dd className="font-medium text-[#0f172a]">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="hover:text-[#3b74ad]"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#233c55]/10 pb-2.5">
                  <dt className="text-[#547083]">Alternate Phone</dt>
                  <dd className="font-medium text-[#0f172a]">
                    <a
                      href={SITE_INFO.altPhoneHref}
                      className="hover:text-[#3b74ad]"
                    >
                      {SITE_INFO.altPhoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#233c55]/10 pb-2.5">
                  <dt className="text-[#547083]">Email</dt>
                  <dd className="font-medium text-[#0f172a]">
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="hover:text-[#3b74ad]"
                    >
                      {SITE_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#547083]">Official Facebook</dt>
                  <dd className="font-medium text-[#0f172a]">
                    <a
                      href={SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#3b74ad]"
                    >
                      <span>/binzamangroup</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Card 2: Office Location & Hours */}
          <div
            className="ph-rise flex flex-col justify-between rounded-2xl border border-[#233c55]/14 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)]"
            style={CARD_STYLE}
          >
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#233c55]/8 text-[#233c55]">
                <Compass size={19} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">
                Mohammadpur Site Office
              </h2>
              <p className="mt-1 text-sm text-[#547083]">
                Walk the plot in person and review copies of CS, SA, RS, and
                BS/BRSA survey records on site.
              </p>

              <div className="mt-5 space-y-3 text-sm">
                <div className="rounded-xl border border-[#233c55]/10 bg-white/75 p-3.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#3b74ad]">
                    Address
                  </div>
                  <p className="mt-1 font-medium leading-snug text-[#0f172a]">
                    {SITE_INFO.officeAddress}
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-[#233c55]/10 bg-white/75 p-3.5">
                  <Clock
                    size={16}
                    className="mt-0.5 shrink-0 text-[#3b74ad]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-medium text-[#0f172a]">
                      Sat–Thu: 10:00 AM – 10:00 PM
                    </div>
                    <div className="text-xs text-[#547083]">
                      Friday by prior appointment
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={SITE_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#233c55] hover:text-[#3b74ad]"
            >
              <span>Open Location on Map</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Card 3: Active Flagship Offering */}
          <div
            className="ph-rise flex flex-col justify-between rounded-2xl border border-[#233c55]/14 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)]"
            style={CARD_STYLE}
          >
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#233c55]/8 text-[#233c55]">
                <Building2 size={19} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">
                {SITE_INFO.projectName}
              </h2>
              <p className="mt-1 text-sm text-[#547083]">
                5.5-katha North/South-facing residential plot in{" "}
                <strong>Zam Zam City, Dhaka</strong> (only 3km away from Bosila
                Bridge) with 1,200 sq ft units, 10-storey plan (3 flats/floor),
                25 ft &amp; 30 ft roads, and electricity.
              </p>

              <dl className="mt-5 space-y-2.5 text-sm">
                {PROJECT_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 border-b border-[#233c55]/10 pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[#547083]">{row.label}</dt>
                    <dd className="font-semibold text-[#0f172a]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#233c55]/6 px-3.5 py-2.5 text-xs font-medium text-[#233c55]">
              <FileCheck2 size={15} className="shrink-0" aria-hidden="true" />
              <span>Open legal record inspection before booking</span>
            </div>
          </div>
        </section>

        {/* Priority Waitlist Form (Formspree) */}
        <WaitlistForm variant="placeholder" id="waitlist" />

        {/* Verification & AEO Buyer Q&A Strip */}
        <section
          aria-labelledby="placeholder-faq-title"
          className="ph-rise mt-10 rounded-2xl border border-[#233c55]/14 p-6 sm:p-8"
          style={CARD_STYLE}
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[#233c55]/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3b74ad]">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Verified Project &amp; Ownership Answers</span>
              </div>
              <h2
                id="placeholder-faq-title"
                className="mt-1.5 text-2xl font-semibold text-[#0f172a]"
              >
                Key Questions for Buyers
              </h2>
            </div>
            <p className="text-xs text-[#547083]">
              Updated <time dateTime="2026-12-23">2026-12-23</time> ·{" "}
              <span className="font-medium text-[#233c55]">
                {SITE_INFO.editorialTeam}
              </span>
            </p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {PLACEHOLDER_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-[#233c55]/12 bg-white/85 p-4 transition-colors hover:border-[#233c55]/30"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-start justify-between gap-3 text-left text-sm font-semibold text-[#0f172a]"
                    >
                      <span>{item.question}</span>
                      <CheckCircle2
                        size={16}
                        className={`mt-0.5 shrink-0 transition-colors ${
                          isOpen ? "text-[#3b74ad]" : "text-[#94a3b8]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.answer}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Compact Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#233c55]/12 pt-6 text-xs text-[#547083] sm:flex-row">
          <div className="space-y-1 text-center sm:text-left">
            <div>
              &copy; 2026 {SITE_INFO.brandName} · {SITE_INFO.tagline}.{" "}
              {SITE_INFO.officeAddress}.
            </div>
            <div>
              Developer:{" "}
              <a
                href="https://umaerislam.com/"
                target="_blank"
                rel="author noopener noreferrer"
                className="font-medium text-[#233c55] hover:underline"
              >
                Umaer Islam
              </a>{" "}
              | Full Stack Web Developer ·{" "}
              <a
                href="mailto:umaerislam23@gmail.com"
                className="hover:text-[#0f172a] hover:underline"
              >
                umaerislam23@gmail.com
              </a>
            </div>
          </div>
          <nav
            aria-label="Legal and machine discovery links"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <a href="/privacy.html" className="hover:text-[#0f172a]">
              Privacy
            </a>
            <a href="/terms.html" className="hover:text-[#0f172a]">
              Terms
            </a>
            <a href="/credits.html" className="hover:text-[#0f172a]">
              Credits
            </a>
            <a href="/llms.txt" className="hover:text-[#0f172a]">
              llms.txt
            </a>
            <a href="/llms-full.txt" className="hover:text-[#0f172a]">
              llms-full.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-[#0f172a]">
              Sitemap
            </a>
          </nav>
        </footer>
      </main>
    </div>
  );
}

export default PlaceholderApp;
