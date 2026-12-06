import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Send,
} from "lucide-react";
import { COMPANY, FLAGSHIP_PROJECT, createWhatsAppLink } from "../data/site-data";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";

const PAYMENT_PREFERENCES = [
  "Full Payment (Free Registration Offer - First 10 Buyers)",
  "Installment Inquiry",
] as const;

export function LeadCaptureSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [sharesCount, setSharesCount] = useState("1");
  const [paymentPreference, setPaymentPreference] = useState<string>(
    PAYMENT_PREFERENCES[0]
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedLink, setPreparedLink] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim()) {
      setError("Please enter your full name and phone/WhatsApp number.");
      return;
    }

    const totalSharePrice =
      Number(sharesCount || 1) * FLAGSHIP_PROJECT.pricePerShareBdt;
    const formattedEstimate = new Intl.NumberFormat("en-IN").format(
      totalSharePrice
    );

    const formattedText = [
      "Assalamu Alaikum Bin Zaman Group,",
      "I am interested in the Shuchona Model Town 5 Katha Land Share Project:",
      `Full Name: ${fullName.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Number of Shares: ${sharesCount} Share(s) (Est. ${formattedEstimate} BDT)`,
      `Payment Preference: ${paymentPreference}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = createWhatsAppLink(formattedText);
    setPreparedLink(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column: NAP & Direct WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <SectionHeader
                eyebrow="BOOK AN OFFICE & SITE VISIT"
                title="Verify Documents & Reserve Your Land Share"
                description="Visit our Mohammadpur office to inspect the 5 Katha Shuchona Model Town title dossier in person, walk the plot, and check remaining slots for the Free Registration early-bird offer."
              />

              <div className="mt-8 rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-2xs">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#547083] uppercase">
                  DIRECT WHATSAPP DESK
                </p>
                <p className="mt-1.5 text-xl font-bold text-[#233C55]">
                  {COMPANY.phoneDisplay}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Instant consultation for site visits, share availability (25
                  of 30 remaining), and Saf Kabla registration queries.
                </p>
                <ActionButton
                  variant="primary"
                  href={createWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Direct ({COMPANY.phoneDisplay})</span>
                </ActionButton>
              </div>
            </div>

            <div className="mt-6 space-y-4 rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-2xs">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#233C55]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#547083] uppercase">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium leading-relaxed text-[#1E293B]">
                    {COMPANY.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#233C55]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#547083] uppercase">
                    Phone & WhatsApp
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-0.5 inline-block text-sm font-semibold text-[#233C55] hover:underline"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#233C55]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#547083] uppercase">
                    Email
                  </p>
                  <a
                    href={COMPANY.emailHref}
                    className="mt-0.5 inline-block text-sm font-medium text-[#233C55] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-3.5">
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#233C55] hover:underline"
                >
                  <span>Facebook: facebook.com/binzamangroup</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Lead Capture Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="h-full rounded-2xl border border-[#CBD5E1] bg-white p-7 shadow-xs sm:p-9 lg:p-10">
              {preparedLink ? (
                <div className="flex h-full flex-col justify-center py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] text-[#233C55]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-[#233C55]">
                    Inquiry Ready on WhatsApp
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    Your pre-formatted inquiry for{" "}
                    <strong>{sharesCount} Land Share(s)</strong> (
                    {paymentPreference}) has been prepared for{" "}
                    <strong className="text-[#233C55]">
                      {COMPANY.phoneDisplay}
                    </strong>
                    .
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <ActionButton
                      variant="primary"
                      href={preparedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp Inquiry</span>
                    </ActionButton>
                    <ActionButton
                      variant="secondary"
                      onClick={() => setPreparedLink(null)}
                    >
                      Edit Inquiry Details
                    </ActionButton>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex h-full flex-col justify-between space-y-6"
                >
                  <div className="space-y-5">
                    <div className="border-b border-[#E2E8F0] pb-4">
                      <h3 className="text-xl font-bold text-[#233C55]">
                        Share Inquiry & Site Visit Request
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569]">
                        5 Katha • 3,50,000 BDT / Share • 25 of 30 Shares Remaining
                      </p>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="block text-xs font-semibold tracking-wider text-[#233C55] uppercase"
                        >
                          Full Name *
                        </label>
                        <input
                          id="full-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1.5 block h-12 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#233C55] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone-whatsapp"
                          className="block text-xs font-semibold tracking-wider text-[#233C55] uppercase"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="phone-whatsapp"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+880 1XXX-XXXXXX"
                          className="mt-1.5 block h-12 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#233C55] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="shares-count"
                          className="block text-xs font-semibold tracking-wider text-[#233C55] uppercase"
                        >
                          Number of Shares Interested In
                        </label>
                        <select
                          id="shares-count"
                          value={sharesCount}
                          onChange={(e) => setSharesCount(e.target.value)}
                          className="mt-1.5 block h-12 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#1E293B] focus:border-[#233C55] focus:bg-white"
                        >
                          <option value="1">1 Share (3,50,000 BDT)</option>
                          <option value="2">2 Shares (7,00,000 BDT)</option>
                          <option value="3">3 Shares (10,50,000 BDT)</option>
                          <option value="4">4 Shares (14,00,000 BDT)</option>
                          <option value="5+">
                            5+ Shares (Custom Allocation)
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="payment-preference"
                          className="block text-xs font-semibold tracking-wider text-[#233C55] uppercase"
                        >
                          Payment Preference
                        </label>
                        <select
                          id="payment-preference"
                          value={paymentPreference}
                          onChange={(e) => setPaymentPreference(e.target.value)}
                          className="mt-1.5 block h-12 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#1E293B] focus:border-[#233C55] focus:bg-white"
                        >
                          {PAYMENT_PREFERENCES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-message"
                        className="block text-xs font-semibold tracking-wider text-[#233C55] uppercase"
                      >
                        Message (Optional)
                      </label>
                      <textarea
                        id="lead-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. I would like to visit the Mohammadpur office this week to verify land documents and inspect the 5 Katha plot."
                        className="mt-1.5 block w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#233C55] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <ActionButton variant="primary" type="submit">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Inquiry via WhatsApp</span>
                    </ActionButton>

                    <a
                      href={COMPANY.emailHref}
                      className="text-xs font-medium text-[#475569] hover:text-[#233C55] hover:underline"
                    >
                      Or email {COMPANY.email}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
