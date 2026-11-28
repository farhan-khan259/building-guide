import React from "react";

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__grid">
        <div className="about__visual reveal">
          <div className="about__visual-main">
            <img
              src={
                "https://plus.unsplash.com/premium_photo-1664300897998-d2522c523b08?auto=format&fit=crop&w=900&q=85"
              }
              alt="فريق عربي يتناقش في اجتماع مكتب هندسي"
            />
          </div>
          <div className="about__visual-sub">
            <img
              src={
                "https://plus.unsplash.com/premium_photo-1661964445777-66da4c1ba229?auto=format&fit=crop&w=600&q=85"
              }
              alt="مجموعة عربية تجتمع في مكتب استشارات هندسية"
            />
          </div>
          <div className="about__badge">
            <strong>21+</strong>
            <span data-i18n="stats.years">سنوات خبرة</span>
          </div>
        </div>
        <div className="about__content reveal">
          <span className="eyebrow">
            <i className="bi bi-buildings" />{" "}
            <span data-i18n="about.eyebrow">من نحن</span>
          </span>
          <h2 data-i18n="about.title">
            شريكك الهندسي لتحقيق مشاريع أكثر أماناً وكفاءة
          </h2>
          <p data-i18n="about.p1">
            {" "}
            نحن مكتب هندسي متخصص في تقديم الاستشارات الهندسية للسلامة، التصميم
            المعماري والإنشائي، والتراخيص والاعتمادات وفق أعلى المعايير
            والمواصفات.{" "}
          </p>
          <p data-i18n="about.p2">
            {" "}
            يمتد عملنا من التحليل الأولي إلى الإشراف على التنفيذ والتصديق
            النهائي، مع تركيزنا على الجودة والابتكار والالتزام باللوائح
            السعودية.{" "}
          </p>
          <div className="about__pillars">
            <div className="pillar-card">
              <i className="bi bi-lightning-charge" />
              <div>
                <h3 data-i18n="about.pillar1Title">حلول مبتكرة</h3>
                <p data-i18n="about.pillar1Text">
                  أساليب عملية تنسجم مع طبيعة كل مشروع.
                </p>
              </div>
            </div>
            <div className="pillar-card">
              <i className="bi bi-people" />
              <div>
                <h3 data-i18n="about.pillar2Title">فريق متخصص</h3>
                <p data-i18n="about.pillar2Text">
                  أكثر من 15 مهندساً واستشارياً في مختلف التخصصات.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
