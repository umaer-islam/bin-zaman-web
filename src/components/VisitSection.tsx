import { SITE_INFO } from "../data/site-data";

export function VisitSection() {
  return (
    <section
      className="section"
      id="visit"
      aria-label="Contact and site visit booking"
      aria-labelledby="visit-h"
    >
      <div className="wrap grid grid--top split-balanced">
        <div className="span-6">
          <div className="section-head">
            <h2 id="visit-h">Book a plot and record review</h2>
            <p>
              Send your preferred visit day to review the 5-katha site and title
              folder in Mohammadpur.
            </p>
          </div>
          <form
            className="form"
            action={`mailto:${SITE_INFO.email}?subject=Site%20Visit%20Request%20-%20Bin%20Zaman%20Group`}
            method="post"
            encType="text/plain"
            data-endpoint=""
            noValidate
          >
            <div className="field">
              <label htmlFor="f-name">Full name</label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-describedby="f-name-err"
              />
              <p className="field__error" id="f-name-err" hidden>
                Write the name for your visit booking.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-phone">Phone number</label>
              <input
                id="f-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                aria-describedby="f-phone-err"
              />
              <p className="field__error" id="f-phone-err" hidden>
                Write a phone number where our office can reach you.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-date">Preferred visit day</label>
              <input
                id="f-date"
                name="date"
                type="text"
                autoComplete="off"
                required
                aria-describedby="f-date-err"
              />
              <p className="field__error" id="f-date-err" hidden>
                Write the day or date you would like to visit.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-shares">Shares to discuss</label>
              <select id="f-shares" name="shares" defaultValue="1 Share">
                <option value="1 Share">1 Share (3,50,000 BDT)</option>
                <option value="2 Shares">2 Shares (7,00,000 BDT)</option>
                <option value="3 Shares">3 Shares (10,50,000 BDT)</option>
                <option value="Installment Inquiry">Installment Inquiry</option>
              </select>
            </div>
            <div className="field field--full">
              <label htmlFor="f-notes">Preferred time or question</label>
              <input
                id="f-notes"
                name="notes"
                type="text"
                autoComplete="off"
              />
            </div>
            <div className="btn-row form__actions-row">
              <button className="btn btn--primary" type="submit">
                {SITE_INFO.primaryCta}
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </button>
            </div>
            <p className="form__status" role="status" data-form-status="" />
          </form>
        </div>
        <div className="span-6 start-7">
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
                <dl className="hours" data-tz="Asia/Dhaka" data-assumed="">
                  <dt>Sat to Thu</dt>
                  <dd>10:00 to 18:00</dd>
                  <dt>Fri</dt>
                  <dd>By appointment</dd>
                </dl>
              </div>
            </div>
            <ul className="visit__rows">
              <li>
                <span>Phone &amp; WhatsApp</span>
                <span>
                  <a
                    className="link"
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </span>
              </li>
              <li>
                <span>Email</span>
                <span>
                  <a className="link" href={`mailto:${SITE_INFO.email}`}>
                    {SITE_INFO.email}
                  </a>
                </span>
              </li>
              <li>
                <span>Verification files</span>
                <span>CS, SA, RS, BRSA &amp; Namjari</span>
              </li>
              <li>
                <span>Early-buyer term</span>
                <span>Free registration for first 10 buyers</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
