import { Link } from "react-router-dom";
import { HOME_QUESTIONS } from "../data/site-data";
import { ScrollSettle } from "./motion/ScrollSettle";

export function QuestionsSection() {
  return (
    <section
      className="section ground-surface"
      id="questions"
      aria-labelledby="questions-h"
    >
      <div className="wrap">
        <div className="section-head--split">
          <div className="section-head">
            <h2 id="questions-h">Questions on share ownership</h2>
            <p>
              Direct answers on share structure, early registration eligibility,
              and document checks.
            </p>
          </div>
          <Link to="/faq" className="link">
            View all 12 Q&amp;As (EN &amp; বাংলা)
          </Link>
        </div>
        <div className="faq faq--columns">
          {HOME_QUESTIONS.map((item, idx) => (
            <ScrollSettle key={item.question} delay={idx * 0.03}>
              <div className="faq__item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            </ScrollSettle>
          ))}
        </div>
      </div>
    </section>
  );
}
