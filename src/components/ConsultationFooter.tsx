import React, { useState } from "react";
import { motion } from "framer-motion";
import { COMPANY, buildWhatsAppUrl } from "../data/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

const INQUIRY_OPTIONS = [
  "Book Site Visit",
  "Full Payment Free Registration",
  "Request Details",
] as const;

export function ConsultationFooter() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_OPTIONS[0]);
  const [error, setError] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone / WhatsApp number.");
      return;
    }

    const message = [
      "Assalamu Alaikum Bin Zaman Group,",
      `Name: ${name.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Inquiry Type: ${inquiryType}`,
      "Project: Shuchona Model Town 5 Katha Land Share (৳3,50,000/share)",
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    setWhatsappHref(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <footer id="contact" className="bg-[#162B44] text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left: Verified Office & Direct Contact */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Visit Our Shuchona Model Town Office
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
              Review original land deeds and walk the 5 Katha residential plot
              in one appointment.
            </p>

            <dl className="mt-10 divide-y divide-white/15 border-y border-white/15">
              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  Office Address
                </dt>
                <dd className="mt-1 text-base text-white">{COMPANY.address}</dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  Call / WhatsApp
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-4">
                  <a
                    href={COMPANY.phoneHref}
                    className="tabular-specs text-base font-semibold text-white hover:underline"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-300 underline underline-offset-4 hover:text-white"
                  >
                    Message on WhatsApp
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={COMPANY.emailHref}
                    className="text-base text-white hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  Facebook
                </dt>
                <dd className="mt-1">
                  <a
                    href={COMPANY.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-white hover:underline"
                  >
                    {COMPANY.facebookDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Minimal 3-Field Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="border border-white/15 bg-white/5 p-7 sm:p-10">
              {whatsappHref ? (
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Consultation Request Ready
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    Your inquiry has been formatted for WhatsApp (
                    <span className="tabular-specs text-white">
                      {COMPANY.phoneDisplay}
                    </span>
                    ). Click below if it did not open automatically.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-[2px] bg-white px-6 py-3.5 text-sm font-semibold text-[#162B44] transition-colors hover:bg-[#F5F6F8]"
                    >
                      Open WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setWhatsappHref(null)}
                      className="inline-flex items-center justify-center rounded-[2px] border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Request a Private Consultation
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Submit your details to open a direct WhatsApp brief with
                      our team.
                    </p>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-red-300/40 bg-red-950/50 px-4 py-3 text-sm text-red-100"
                    >
                      {error}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 block h-12 w-full rounded-[2px] border border-white/25 bg-white px-4 text-base text-[#0F172A] placeholder:text-[#64748B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className="mt-2 block h-12 w-full rounded-[2px] border border-white/25 bg-white px-4 text-base text-[#0F172A] placeholder:text-[#64748B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-inquiry"
                      className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-inquiry"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-2 block h-12 w-full rounded-[2px] border border-white/25 bg-white px-4 text-base text-[#0F172A]"
                    >
                      {INQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-[2px] bg-white px-7 text-sm font-semibold text-[#162B44] transition-colors hover:bg-[#F5F6F8] cursor-pointer"
                  >
                    Continue to WhatsApp Consultation
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Minimal Single-Row Footer Bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <a href="#top" aria-label={COMPANY.name}>
            <img
              src={COMPANY.logoPath}
              alt={COMPANY.name}
              width={175}
              height={32}
              className="h-7 w-auto brightness-0 invert"
            />
          </a>

          <p className="text-sm text-slate-300">{COMPANY.tagline}</p>

          <p className="text-xs text-slate-400">
            © 2026 {COMPANY.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
