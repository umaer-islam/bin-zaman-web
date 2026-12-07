export function StatementSection() {
  return (
    <section
      className="section"
      id="statement"
      data-moment="word-highlight"
      aria-labelledby="statement-h"
    >
      <div className="wrap grid grid--top statement__grid">
        <div className="span-5">
          <div className="section-head statement__head">
            <p className="t-label muted">Verification standard</p>
            <h2 id="statement-h">Direct land title before construction</h2>
          </div>
        </div>
        <div className="span-6 start-7 statement__body">
          <p className="mo-wh__text">
            Every buyer reviews the{" "}
            <strong>CS, SA, RS, and BRSA records</strong> before making a
            commitment. Each undivided share transfers into the{" "}
            <strong>buyer&apos;s own name</strong> before joint building design
            begins.
          </p>
        </div>
      </div>
    </section>
  );
}
