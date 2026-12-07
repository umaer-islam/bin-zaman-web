import { DOCUMENT_ROWS } from "../data/site-data";

export function DocumentsSection() {
  return (
    <section
      className="section ground-surface"
      id="documents"
      aria-labelledby="documents-h"
    >
      <div className="wrap grid split-balanced">
        <div className="span-6">
          <div className="section-head">
            <h2 id="documents-h">Documents for land verification</h2>
            <p>
              Inspect copies of the full survey and mutation file at the office
              with your legal advisor.
            </p>
          </div>
          <ul className="rows">
            {DOCUMENT_ROWS.map((doc) => (
              <li key={doc.name}>
                <span className="rows__name">
                  {doc.name}
                  <small>{doc.purpose}</small>
                </span>
                <span className="rows__value">{doc.status}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="span-6 start-7">
          <div className="counter__photo counter__photo--top">
            <img
              src="/assets/img/photo-c823-960.jpg"
              srcSet="/assets/img/photo-c823-500.jpg 500w, /assets/img/photo-c823-960.jpg 960w"
              sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw"
              width={960}
              height={1379}
              alt="Overlapping pale archival card sheets arranged neatly for property record classification"
              loading="lazy"
              decoding="async"
              data-source="library-057"
              data-subject="texture"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
