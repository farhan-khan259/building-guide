import React from "react";

export default function Approach() {
  return (
    <section className="approach section section--lines">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-bezier2" />{" "}
            <span data-i18n="approach.eyebrow">أسلوبنا في العمل</span>
          </span>
          <h2 data-i18n="approach.title">نحب إيجاد الحلول للتحديات المعقدة</h2>
        </div>
        <div className="approach-row reveal">
          <div className="approach-row__media">
            <img
              src={
                "https://plus.unsplash.com/premium_photo-1664302457363-3930f2c9f10c?auto=format&fit=crop&w=1000&q=85"
              }
              alt="فريق عربي يناقش دراسة المشروع"
            />
          </div>
          <div className="approach-row__body">
            <span className="approach-row__num">01</span>
            <h3 data-i18n="approach.s1Title">الدراسة والتحليل</h3>
            <p data-i18n="approach.s1Text">
              نبدأ بفهم عميق لاحتياجات المشروع ودراسة الموقع والاشتراطات قبل
              اقتراح أي حل هندسي.
            </p>
            <span className="approach-row__tag" data-i18n="approach.s1Tag">
              تحليل المتطلبات
            </span>
          </div>
        </div>
        <div className="approach-row reveal">
          <div className="approach-row__media">
            <img
              src={
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85"
              }
              alt={""}
            />
          </div>
          <div className="approach-row__body">
            <span className="approach-row__num">02</span>
            <h3 data-i18n="approach.s2Title">الفكرة والتصميم</h3>
            <p data-i18n="approach.s2Text">
              نحوّل التحديات إلى تصاميم عملية ومبتكرة تجمع بين الجمال والوظيفة
              والالتزام بالكود السعودي.
            </p>
            <span className="approach-row__tag" data-i18n="approach.s2Tag">
              حلول مبتكرة
            </span>
          </div>
        </div>
        <div className="approach-row reveal">
          <div className="approach-row__media">
            <img
              src={
                "https://images.unsplash.com/photo-1581094480465-4e6c25fb4a52?auto=format&fit=crop&w=1000&q=85"
              }
              alt="مراجعة مخططات هندسية"
            />
          </div>
          <div className="approach-row__body">
            <span className="approach-row__num">03</span>
            <h3 data-i18n="approach.s3Title">المراجعة والاعتماد</h3>
            <p data-i18n="approach.s3Text">
              مراجعة فنية دقيقة وضمان جودة، ثم متابعة الاعتماد لدى الدفاع المدني
              والجهات المختصة.
            </p>
            <span className="approach-row__tag" data-i18n="approach.s3Tag">
              ضمان الجودة
            </span>
          </div>
        </div>
        <div className="approach-row reveal">
          <div className="approach-row__media">
            <img
              src={
                "https://images.unsplash.com/photo-1607596798924-ae8a3d31090b?auto=format&fit=crop&w=1000&q=85"
              }
              alt="إشراف موقع بناء"
            />
          </div>
          <div className="approach-row__body">
            <span className="approach-row__num">04</span>
            <h3 data-i18n="approach.s4Title">الإشراف والتسليم</h3>
            <p data-i18n="approach.s4Text">
              نرافق التنفيذ ميدانياً ونختبر الأنظمة ونصدر التقارير النهائية حتى
              تسليم المشروع بنجاح.
            </p>
            <span className="approach-row__tag" data-i18n="approach.s4Tag">
              حتى التسليم
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
