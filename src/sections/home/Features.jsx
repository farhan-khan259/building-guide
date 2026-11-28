import React from "react";

export default function Features() {
  return (
    <section className="features section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-gem" />{" "}
            <span data-i18n="features.eyebrow">لماذا يختارنا العملاء؟</span>
          </span>
          <h2 data-i18n="features.title">
            لأننا لا نقدم استشارات فقط… بل نقدم حلولاً هندسية تصنع الفارق
          </h2>
        </div>
        <div className="services-showcase">
          <div className="services-showcase__decor" />
          <div className="services-hero reveal">
            <span className="services-hero__tag">خدمة مميزة</span>
            <div className="services-hero__kicker">Engineering Services</div>
            <h3 data-i18n="features.item1Title">مشاريع معقدة</h3>
            <p data-i18n="features.item1Text">
              عند تعقيد الحلول، نرتقي بها إلى معادلة عملية وآمنة.
            </p>
          </div>
          <div className="service-cluster">
            <article className="service-card service-card--tall reveal">
              <div className="service-card__head">
                <div className="service-card__icon">
                  <i className="bi bi-stars" />
                </div>
                <span className="service-card__label">02</span>
              </div>
              <h3 data-i18n="features.item2Title">حلول مبتكرة</h3>
              <p data-i18n="features.item2Text">
                نحو تصميمات ذكية تتجاوز التوقعات وتحقق الاستدامة.
              </p>
              <span className="service-card__arrow">→</span>
            </article>
            <article className="service-card service-card--medium reveal">
              <div className="service-card__head">
                <div className="service-card__icon">
                  <i className="bi bi-person-badge" />
                </div>
                <span className="service-card__label">03</span>
              </div>
              <h3 data-i18n="features.item3Title">فريق خبير</h3>
              <p data-i18n="features.item3Text">
                خبرة ميدانية عميقة في المشاريع السكنية والتجارية والقطاع العام.
              </p>
              <span className="service-card__arrow">→</span>
            </article>
            <article className="service-card service-card--wide reveal">
              <div className="service-card__head">
                <div className="service-card__icon">
                  <i className="bi bi-file-earmark-check" />
                </div>
                <span className="service-card__label">04</span>
              </div>
              <h3 data-i18n="features.item4Title">اعتمادات كاملة</h3>
              <p data-i18n="features.item4Text">
                نحن نتابع إجراءات الاعتماد مع الجهات المختصة وتقديم كل الوثائق
                المطلوبة.
              </p>
              <span className="service-card__arrow">→</span>
            </article>
            <article className="service-card service-card--small reveal">
              <div className="service-card__head">
                <div className="service-card__icon">
                  <i className="bi bi-fire" />
                </div>
                <span className="service-card__label">05</span>
              </div>
              <h3 data-i18n="features.item5Title">سلامة ووقاية</h3>
              <p data-i18n="features.item5Text">
                تخطيط أنظمة إنذار ومكافحة حريق متوافق مع الكود السعودي.
              </p>
              <span className="service-card__arrow">→</span>
            </article>
            <article className="service-card service-card--small reveal">
              <div className="service-card__head">
                <div className="service-card__icon">
                  <i className="bi bi-rulers" />
                </div>
                <span className="service-card__label">06</span>
              </div>
              <h3 data-i18n="features.item6Title">التزام بالاشتراطات</h3>
              <p data-i18n="features.item6Text">
                مراجعة دقيقة ومطابقة صارمة لكل متطلبات الجهات المعنية.
              </p>
              <span className="service-card__arrow">→</span>
            </article>
            <article className="service-card service-card--medium reveal">
              <div className="service-card__head">
                <div className="service-card__icon">
                  <i className="bi bi-hand-thumbs-up" />
                </div>
                <span className="service-card__label">07</span>
              </div>
              <h3 data-i18n="features.item7Title">شريك حتى التسليم</h3>
              <p data-i18n="features.item7Text">
                نرافق المشروع من الإشراف الأولي إلى شهادة الاستلام النهائية.
              </p>
              <span className="service-card__arrow">→</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
