import React from "react";

export default function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-signpost-split" />{" "}
            <span data-i18n="process.eyebrow">منهجية العمل</span>
          </span>
          <h2 data-i18n="process.title">
            خطة عملنا من الفكرة حتى الاعتماد والتسليم
          </h2>
        </div>
        <div className="process-roadmap reveal">
          <div className="roadmap-line" />
          <div className="roadmap-grid">
            <article className="roadmap-step reveal roadmap-step--left">
              <div className="roadmap-step__badge">
                <span>01</span>
                <i className="bi bi-search" />
              </div>
              <h3 data-i18n="process.step1Title">تحليل المتطلبات</h3>
              <p data-i18n="process.step1Text">
                فهم احتياجات العميل والمشروع قبل وضع أي حل.
              </p>
            </article>
            <article className="roadmap-step reveal roadmap-step--right">
              <div className="roadmap-step__badge">
                <span>02</span>
                <i className="bi bi-bar-chart-line" />
              </div>
              <h3 data-i18n="process.step2Title">دراسة التحديات الفنية</h3>
              <p data-i18n="process.step2Text">
                تقييم المخاطر والقيود وتحديد أولويات العمل.
              </p>
            </article>
            <article className="roadmap-step reveal roadmap-step--left">
              <div className="roadmap-step__badge">
                <span>03</span>
                <i className="bi bi-brush" />
              </div>
              <h3 data-i18n="process.step3Title">تصميم حلول السلامة</h3>
              <p data-i18n="process.step3Text">
                إعداد حلول حريق ووقاية تتوافق مع التخصصات المطلوبة.
              </p>
            </article>
            <article className="roadmap-step reveal roadmap-step--right">
              <div className="roadmap-step__badge">
                <span>04</span>
                <i className="bi bi-pencil-square" />
              </div>
              <h3 data-i18n="process.step4Title">إعداد المخططات</h3>
              <p data-i18n="process.step4Text">
                مخططات دقيقة ومراجعة منسجمة مع المعايير المعتمدة.
              </p>
            </article>
            <article className="roadmap-step reveal roadmap-step--left">
              <div className="roadmap-step__badge">
                <span>05</span>
                <i className="bi bi-award" />
              </div>
              <h3 data-i18n="process.step5Title">مراجعة الجودة</h3>
              <p data-i18n="process.step5Text">
                ضمان التزام الحلول بالاشتراطات والوثائق الفنية.
              </p>
            </article>
            <article className="roadmap-step reveal roadmap-step--right">
              <div className="roadmap-step__badge">
                <span>06</span>
                <i className="bi bi-people" />
              </div>
              <h3 data-i18n="process.step6Title">الرفع والتنسيق</h3>
              <p data-i18n="process.step6Text">
                تنسيق العمل مع الجهات المعنية والتحديثات الفنية المستمرة.
              </p>
            </article>
            <article className="roadmap-step reveal roadmap-step--left">
              <div className="roadmap-step__badge">
                <span>07</span>
                <i className="bi bi-check-circle" />
              </div>
              <h3 data-i18n="process.step7Title">الإشراف والتسليم</h3>
              <p data-i18n="process.step7Text">
                متابعة التنفيذ وإصدار التقارير النهائية والشهادات.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
