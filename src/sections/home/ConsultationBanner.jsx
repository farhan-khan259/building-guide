import React from "react";
import { homePath } from "../../routes";

export default function ConsultationBanner() {
  return (
    <section className="cta-banner section">
      <div className="cta-banner__blueprint" aria-hidden="true" />
      <div className="container cta-banner__card reveal">
        <div>
          <span className="eyebrow">
            <i className="bi bi-rocket-takeoff" />{" "}
            <span data-i18n="cta.eyebrow">تواصل معنا</span>
          </span>
          <h2 data-i18n="cta.title">هل لديك مشروع يحتاج إلى حل هندسي متخصص؟</h2>
          <p data-i18n="cta.text">
            شاركنا تفاصيل مشروعك، ودع فريقنا يساعدك في دراسة التحديات وتطوير
            الحلول الهندسية المناسبة.
          </p>
        </div>
        <div className="cta-banner__actions">
          <a
            href={homePath("#contact", false)}
            className="btn btn-primary btn-lg"
            data-i18n="cta.primaryBtn"
          >
            اطلب استشارة
          </a>
          <a
            href="https://wa.me/966502274886"
            className="btn btn-ghost btn-lg"
            data-i18n="cta.secondaryBtn"
          >
            تواصل عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}
