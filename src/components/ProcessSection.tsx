import { PROCESS_ROWS } from "../data/site-data";

export function ProcessSection() {
  return (
    <section className="section" id="process" aria-labelledby="process-h">
      <div className="wrap grid split-balanced">
        <div className="span-6">
          <div className="section-head">
            <h2 id="process-h">Process from inspection to deed</h2>
            <p>
              Every buyer follows one clear sequence from plot walk-through to
              Sub-Registry execution.
            </p>
          </div>
          <ul className="rows">
            {PROCESS_ROWS.map((item) => (
              <li key={item.step}>
                <span className="rows__name">
                  {item.step}
                  <small>{item.summary}</small>
                </span>
                <span className="rows__value">{item.timing}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="span-6 start-7">
          <div className="counter__photo">
            <img
              src="/assets/img/photo-c877.jpg"
              srcSet="/assets/img/photo-c877-500.jpg 500w, /assets/img/photo-c877-960.jpg 960w, /assets/img/photo-c877.jpg 1280w"
              sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw"
              width={1280}
              height={854}
              alt="Stacked bound volumes representing structured deed and legal archive files"
              loading="lazy"
              decoding="async"
              data-source="library-057"
              data-subject="desk"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
