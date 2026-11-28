import React from "react";

export default function Industries() {
  return (
    <section className="industries section section--soft">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-grid-1x2" />{" "}
            <span data-i18n="industries.eyebrow">القطاعات التي نخدمها</span>
          </span>
          <h2 data-i18n="industries.title">خبرات متنوعة في مختلف القطاعات</h2>
        </div>
        <div className="industry-showcase reveal">
          <div className="industry-showcase__mesh" />
          <div className="industry-chip-grid">
            <div className="industry-chip reveal">
              <i className="bi bi-house-door" />
              <span data-i18n="industry1">المشاريع السكنية</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-building" />
              <span data-i18n="industry2">الأبراج</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-shop" />
              <span data-i18n="industry3">المجمعات التجارية</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-hospital" />
              <span data-i18n="industry4">المستشفيات</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-building-fill-check" />
              <span data-i18n="industry5">الفنادق</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-mortarboard" />
              <span data-i18n="industry6">المدارس</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-gear" />
              <span data-i18n="industry7">المصانع</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-boxes" />
              <span data-i18n="industry8">المستودعات</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-bank" />
              <span data-i18n="industry9">المباني الحكومية</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-fuel-pump" />
              <span data-i18n="industry10">محطات الوقود</span>
            </div>
            <div className="industry-chip reveal">
              <i className="bi bi-diagram-3" />
              <span data-i18n="industry11">المشاريع متعددة الاستخدام</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
