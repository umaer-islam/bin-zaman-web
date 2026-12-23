import { FormEvent, useState } from "react";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { ScrollSettle } from "./motion/ScrollSettle";
import { WaitlistForm } from "./ui/WaitlistForm";

export function VisitSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [shares, setShares] = useState("1 Share (৳4,70,000)");
  const [visitDay, setVisitDay] = useState("");
  const [notes, setNotes] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setStatusMsg("Please enter your name and phone number first.");
      return;
    }
    const text = `Assalamu Alaikum Bin Zaman Group, my name is ${name.trim()} (${phone.trim()}). I would like to book a site visit & document review for ${shares}${
      visitDay.trim() ? ` on ${visitDay.trim()}` : ""
    }.${notes.trim() ? ` Notes: ${notes.trim()}` : ""}`;
    setStatusMsg("Opening WhatsApp with your booking details...");
    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className="section"
      id="visit"
      aria-label="Contact and site visit booking"
      aria-labelledby="visit-h"
    >
      <div className="wrap grid grid--top split-balanced">
        <ScrollSettle className="span-6">
          <div className="section-head">
            <h2 id="visit-h">Book a plot and record review</h2>
            <p>
              Meet at our Mohammadpur office (House 10, Road 04, Shuchona Model
              Town) to verify title papers and tour the 5.5-katha Al Qamar
              Palace plot in Zam Zam City, Dhaka (3km from Bosila Bridge).
            </p>
          </div>
          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="f-name">Full name</label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="f-phone">Phone number</label>
              <input
                id="f-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="f-date">Preferred visit day</label>
              <input
                id="f-date"
                name="date"
                type="text"
                autoComplete="off"
                placeholder="e.g. Saturday 11:00 AM"
                value={visitDay}
                onChange={(e) => setVisitDay(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="f-shares">Shares to discuss</label>
              <select
                id="f-shares"
                name="shares"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
              >
                <option value="1 Share (৳4,70,000)">
                  1 Share (৳4,70,000)
                </option>
                <option value="2 Shares (৳9,40,000)">
                  2 Shares (৳9,40,000)
                </option>
                <option value="3 Shares (৳14,10,000)">
                  3 Shares (৳14,10,000)
                </option>
                <option value="4 Shares (৳18,80,000)">
                  4 Shares (৳18,80,000)
                </option>
                <option value="Installment Consultation">
                  Installment Consultation
                </option>
              </select>
            </div>
            <div className="field field--full">
              <label htmlFor="f-notes">Preferred time or question</label>
              <input
                id="f-notes"
                name="notes"
                type="text"
                autoComplete="off"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <div className="btn-row form__actions-row">
              <button className="btn btn--primary" type="submit">
                Send via WhatsApp
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </button>
              <a className="btn btn--secondary" href={SITE_INFO.phoneHref}>
                Call {SITE_INFO.phoneDisplay}
              </a>
            </div>
            {statusMsg && (
              <p className="form__status" role="status">
                {statusMsg}
              </p>
            )}
          </form>
        </ScrollSettle>
        <ScrollSettle className="span-6 start-7" delay={0.08}>
          <div className="visit visit--card">
            <div className="visit__head">
              <p className="t-label muted">Mohammadpur Office</p>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="visit-pin"
              >
                <path
                  d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
            </div>
            <div className="visit__cols">
              <div className="visit__col stack-4">
                <address className="visit__address">
                  House 10, Road 04
                  <br />
                  Shuchona Model Town
                  <br />
                  Mohammadpur, Dhaka-1207
                </address>
                <a
                  className="link"
                  href={SITE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </div>
              <div className="visit__col">
                <p className="t-label muted">Office hours</p>
                <dl className="hours" data-tz="Asia/Dhaka">
                  <dt>Sat to Thu</dt>
                  <dd>10:00 AM – 10:00 PM</dd>
                  <dt>Fri</dt>
                  <dd>By appointment</dd>
                </dl>
              </div>
            </div>
            <div className="visit__cols">
              <div className="visit__col">
                <p className="t-label muted">Phone &amp; WhatsApp</p>
                <a className="link" href={SITE_INFO.phoneHref}>
                  {SITE_INFO.phoneDisplay}
                </a>
                <br />
                <a className="link" href={SITE_INFO.altPhoneHref}>
                  {SITE_INFO.altPhoneDisplay} (Alt)
                </a>
              </div>
              <div className="visit__col">
                <p className="t-label muted">Email</p>
                <a className="link" href={`mailto:${SITE_INFO.email}`}>
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
            <div className="visit__cols">
              <div className="visit__col">
                <p className="t-label muted">Verification files</p>
                <span>CS, SA, RS, BS/BRSA &amp; Namjari</span>
              </div>
              <div className="visit__col">
                <p className="t-label muted">Current allocation</p>
                <span>4 of 30 shares left · {SITE_INFO.sharePriceFormatted} each</span>
              </div>
            </div>
          </div>
        </ScrollSettle>
      </div>
      <div className="wrap" style={{ marginTop: "var(--s-7)" }}>
        <WaitlistForm variant="main" id="waitlist" />
      </div>
    </section>
  );
}
