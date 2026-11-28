import React from "react";

export default function ChiefExecutive() {
  return (
    <section className="ceo section section--soft" id="ceo">
      <div className="container ceo__inner reveal">
        <div className="ceo__grid">
          <figure className="ceo__photo">
            <img src="ceo.png" alt="CEO Mohammed Al-Qahtani" />
          </figure>
          <div className="ceo__content">
            <h2 data-i18n="ceo.heading">كلمة المدير التنفيذي</h2>
            <p data-i18n="ceo.text">
              في دليل المباني للاستشارات الهندسية نلتزم بتقديم حلول واستشارات
              هندسية احترافية تدعم مستهدفات رؤية المملكة 2030، من خلال الجودة،
              والابتكار، والالتزام بأعلى المعايير الهندسية. نسعى إلى بناء مشاريع
              أكثر كفاءة واستدامة، وأن نكون شريكًا موثوقًا في نجاح عملائنا.
            </p>
            <div className="ceo__sign">
              <strong data-i18n="ceo.name">محمد بن أحمد القحطاني</strong>
              <span data-i18n="ceo.title">المدير التنفيذي</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
