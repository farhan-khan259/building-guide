import ServiceCard from "./ServiceCard";
import React from "react";
import { homePath } from "../../routes";

const services = [
  {
    id: 1,
    icon: "bi-shield-lock",
    title: "الاستشارات الهندسية للسلامة",
    description:
      "استشارات وقائية، تقييم مخاطر، ومراجعات تصاميم معتمدة وفق الكود السعودي.",
    details: [
      "استشارات السلامة والوقاية من الحريق",
      "دراسة اشتراطات الكود السعودي",
      "تقييم مخاطر المنشآت",
      "إعداد حلول السلامة للمشاريع",
      "مراجعة واعتماد تصاميم السلامة",
    ],
  },
  {
    id: 2,
    icon: "bi-building",
    title: "التصميم الهندسي",
    description:
      "تصميم مخططات السلامة، أنظمة إنذار ومكافحة الحريق، ومخططات ميكانيكية متكاملة.",
    details: [
      "تصميم مخططات السلامة",
      "تصميم أنظمة إنذار الحريق",
      "تصميم أنظمة مكافحة الحريق",
      "تصميم شبكات الإطفاء",
      "تصميم المخططات الميكانيكية",
      "إعداد مخططات الإخلاء والطوارئ",
      "تحديث وتعديل المخططات القائمة",
      "التصميم المعماري والإنشائي للمشاريع",
    ],
  },
  {
    id: 3,
    icon: "bi-file-earmark-medical",
    title: "التقارير الفنية",
    description:
      "تقارير كشف على المنشآت، تقارير مطابقة اشتراطات السلامة، وتقييم المخاطر.",
    details: [
      "إصدار التقارير الفنية المعتمدة",
      "تقارير الكشف على المنشآت",
      "تقارير سلامة المباني",
      "تقارير سلامة التمديدات الكهربائية",
      "تقارير مطابقة اشتراطات السلامة",
      "تقارير تقييم المخاطر",
    ],
  },
  {
    id: 4,
    icon: "bi-award",
    title: "التراخيص والاعتمادات",
    description:
      "إصدار وتجديد الرخص، متابعة الاعتماد لدى الجهات المختصة، ومعاملات الصكوك والقرارات.",
    details: [
      "إصدار رخص الدفاع المدني",
      "تجديد رخص الدفاع المدني",
      "إصدار تصاريح السلامة",
      "تجديد تصاريح السلامة",
      "إصدار شهادات السلامة",
      "متابعة إجراءات الاعتماد لدى الجهات المختصة",
      "استخراج رخص البناء",
      "تعديل الرخص الإنشائية",
      "معاملات الصكوك",
      "أعمال الدمج وتجزئة الأراضي",
      "أعمال القرارات المساحية",
    ],
  },
  {
    id: 5,
    icon: "bi-binoculars",
    title: "الإشراف والاستلام",
    description:
      "مراجعة تنفيذ الأنظمة، اختبارها قبل التسليم وإعداد تقارير الاستلام النهائية.",
    details: [
      "الإشراف على تنفيذ أنظمة السلامة",
      "استلام مشاريع السلامة",
      "مراجعة أعمال المقاولين",
      "اختبار الأنظمة قبل التسليم",
      "إعداد تقارير الاستلام النهائي",
    ],
  },
];

export default function ServiceCatalog() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-bezier2" />{" "}
            <span data-i18n="services.eyebrow">حلولنا</span>
          </span>
          <h2 data-i18n="services.title">
            كل خدمة مصممة لتناسب متطلبات مشاريعك
          </h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
          <article className="service-sheet service-sheet--cta reveal">
            <i className="bi bi-headset" />
            <h3 data-i18n="services.needHelpTitle">تحتاج استشارة سريعة؟</h3>
            <p data-i18n="services.needHelpText">
              تواصل مع فريقنا الفني وسنعاود الاتصال بك خلال ساعات العمل.
            </p>
            <a
              href={homePath("#contact", true)}
              className="btn btn-primary"
              data-i18n="services.needHelpBtn"
            >
              تواصل الآن
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
