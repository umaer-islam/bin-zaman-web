import { QUESTION_ITEMS } from "../data/site-data";

export function QuestionsSection() {
  return (
    <section
      className="section ground-surface"
      id="questions"
      aria-labelledby="questions-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="questions-h">Questions on share ownership</h2>
          <p>
            Direct answers on share structure, early registration eligibility,
            and document checks.
          </p>
        </div>
        <div className="faq faq--columns">
          {QUESTION_ITEMS.map((item) => (
            <div className="faq__item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
