import React from "react";
import { FAQ_ITEMS } from "@/lib/seo";
import RevealText from "@/components/animation/RevealText";

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mxd-section padding-pre-grid mobile-grid-s"
    >
      <div className="mxd-container grid-container">
        <div className="mxd-block">
          <div className="mxd-section-title">
            <div className="container-fluid p-0">
              <div className="row g-0">
                <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                  <div className="mxd-section-title__hrtitle anim-uni-in-up">
                    <RevealText
                      as="h2"
                      id="faq-heading"
                      className="reveal-type"
                    >
                      Frequently Asked Questions
                    </RevealText>
                  </div>
                </div>
                <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                  <div className="mxd-section-title__hrdescr">
                    <p className="anim-uni-in-up">
                      Direct answers on engineering stack, open-weight AI
                      models, verified security research, leadership, and
                      collaboration.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mxd-block">
          <div className="kj-faq-list">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                className="kj-faq-item"
                open={idx < 2}
              >
                <summary className="kj-faq-question">
                  <span className="kj-faq-index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="kj-faq-title">{item.question}</span>
                  <span className="kj-faq-icon" aria-hidden="true">
                    <i className="ph-bold ph-plus" />
                  </span>
                </summary>
                <div className="kj-faq-answer">
                  <p className="t-small">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
