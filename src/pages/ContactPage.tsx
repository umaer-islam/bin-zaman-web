import { FormEvent, useState } from "react";
import { Mail, MessageSquare, Phone, ExternalLink } from "lucide-react";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import {
  GoogleMapEmbed,
  PageHeader,
  RelatedRoutes,
} from "../components/ui/PageShell";

export function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setStatus("Please fill in your name and phone number.");
      return;
    }
    const text = `Assalamu Alaikum Bin Zaman Group, my name is ${name.trim()} (${phone.trim()}). ${
      note.trim() || "I would like to schedule a visit to your Mohammadpur office and inspect the Al Qamar Palace plot (Zam Zam City, Dhaka — 3km from Bosila Bridge)."
    }`;
    setStatus("Redirecting to WhatsApp with your inquiry...");
    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <article>
      <PageHeader
        eyebrow="Mohammadpur Office · Sat–Thu 10:00 AM–10:00 PM"
        title="Contact Bin Zaman Group & Book a Site Visit"
        summary="Visit Bin Zaman Group's office at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 to review property documents and tour the 5.5-katha Al Qamar Palace plot in Zam Zam City, Dhaka (3km from Bosila Bridge). Call or WhatsApp +880 1954-220792 or email binzamangroup@gmail.com."
        highlights={[
          "House 10, Road 04, Shuchona Model Town",
          "+880 1954-220792",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="section">
        <div className="wrap grid grid--top split-balanced">
          <ScrollSettle className="span-6">
            <div className="section-head">
              <h2>Direct WhatsApp Inquiry (3 Fields)</h2>
              <p>
                Enter your details below to send a pre-filled visit inquiry
                directly to our Mohammadpur desk on WhatsApp.
              </p>
            </div>
            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="field field--full">
                <label htmlFor="c-name">Full name</label>
                <input
                  id="c-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="field field--full">
                <label htmlFor="c-phone">Phone / WhatsApp number</label>
                <input
                  id="c-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="field field--full">
                <label htmlFor="c-note">Preferred day or question</label>
                <input
                  id="c-note"
                  type="text"
                  placeholder="e.g. Saturday 11:00 AM — review 2 shares & khatians"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
              <div className="btn-row form__actions-row">
                <button type="submit" className="btn btn--primary">
                  <MessageSquare size={16} aria-hidden="true" />
                  Send inquiry via WhatsApp
                </button>
                <a className="btn btn--secondary" href={SITE_INFO.phoneHref}>
                  <Phone size={16} aria-hidden="true" />
                  Call office
                </a>
              </div>
              {status && (
                <p className="form__status" role="status">
                  {status}
                </p>
              )}
            </form>
          </ScrollSettle>

          <ScrollSettle className="span-6 start-7" delay={0.08}>
            <div className="info-cards-stack">
              <div className="info-card">
                <Phone size={18} aria-hidden="true" />
                <div>
                  <h3>Phone &amp; WhatsApp</h3>
                  <p>
                    <a className="link" href={SITE_INFO.phoneHref}>
                      {SITE_INFO.phoneDisplay}
                    </a>{" "}
                    ·{" "}
                    <a className="link" href={SITE_INFO.altPhoneHref}>
                      {SITE_INFO.altPhoneDisplay} (Alt)
                    </a>
                    <br />
                    <a
                      className="link"
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open WhatsApp chat
                    </a>
                  </p>
                </div>
              </div>
              <div className="info-card">
                <Mail size={18} aria-hidden="true" />
                <div>
                  <h3>Email &amp; Facebook</h3>
                  <p>
                    <a className="link" href={`mailto:${SITE_INFO.email}`}>
                      {SITE_INFO.email}
                    </a>
                    <br />
                    <a
                      className="link"
                      href={SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="me noopener noreferrer"
                    >
                      facebook.com/binzamangroup{" "}
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </p>
                </div>
              </div>
              <div className="info-card">
                <MessageSquare size={18} aria-hidden="true" />
                <div>
                  <h3>Office Visit Guidance</h3>
                  <p>
                    <strong>Address:</strong> {SITE_INFO.officeAddress}
                    <br />
                    <strong>Hours:</strong> Sat to Thu, 10:00 AM–10:00 PM (Friday by
                    appointment). Please bring your preferred schedule when requesting
                    lawyer review of property documents.
                  </p>
                </div>
              </div>
            </div>
          </ScrollSettle>
        </div>
      </section>

      <section className="section ground-surface">
        <div className="wrap">
          <GoogleMapEmbed title="Bin Zaman Group Office Location Map" />
        </div>
      </section>

      <RelatedRoutes currentPath="/contact" />
    </article>
  );
}
