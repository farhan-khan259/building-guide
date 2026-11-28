import React from "react";
import { homePath, servicePath } from "../routes";

export default function Footer({ isServices }) {
  return (
    <footer className="footer">
      <div className="footer__blueprint" aria-hidden="true" />
      <div className="footer-cta">
        <div className="container footer-cta__inner">
          <div className="footer-cta__title">
            <h2 id="footer-cta-title">احجز الآن</h2>
            <p id="footer-cta-desc">
              احصل على استشارة سريعة من فريقنا — سنعاود الاتصال خلال ساعات
              العمل.
            </p>
          </div>
          <form
            className="booking-form"
            action="#"
            method="post"
            aria-label="نموذج الحجز السريع"
          >
            <label className="bf-item">
              <span className="sr-only">الاسم</span>
              <input
                id="bf-name"
                type="text"
                name="name"
                placeholder="الاسم"
                required
              />
            </label>
            <label className="bf-item">
              <span className="sr-only">رقم الهاتف</span>
              <input
                id="bf-phone"
                type="tel"
                name="phone"
                placeholder="رقم الهاتف"
                required
              />
            </label>
            <label className="bf-item">
              <span className="sr-only">التاريخ</span>
              <input id="bf-date" type="date" name="date" />
            </label>
            <label className="bf-item bf-select">
              <select id="bf-service" name="service">
                <option value={""}>اختر الخدمة</option>
                <option value="s1">الاستشارات الهندسية للسلامة</option>
                <option value="s2">التصميم الهندسي</option>
                <option value="s4">التراخيص والاعتمادات</option>
              </select>
            </label>
            <button
              className="btn btn-primary bf-submit"
              id="bf-submit"
              type="submit"
            >
              احجز الآن
            </button>
          </form>
        </div>
      </div>
      <div className="container footer__grid">
        <div className="footer__brand-col">
          <a
            href={homePath(isServices ? "" : "#home", isServices)}
            className="brand footer-brand"
          >
            <img src="logo.jpeg" alt="شعار دليل المباني" />
            <div>
              <strong data-i18n="brandName">دليل المباني</strong>
              <span data-i18n="brandTag">الاستشارات الهندسية</span>
            </div>
          </a>
          <p data-i18n="footer.text">
            دليل المباني للاستشارات الهندسية هو مكتب استشاري متخصص في تقديم
            الحلول الهندسية المتكاملة، من خلال خدمات التصميم والمراجعة والإشراف
            والاستشارات الفنية، مع الالتزام بأعلى معايير الجودة والسلامة
            والأنظمة المعتمدة من الدفاع المدني، لضمان تنفيذ مشاريع مستدامة
          </p>
          <div className="footer__social">
            <a href="https://wa.me/966502274886" aria-label="WhatsApp">
              <i className="bi bi-whatsapp" />
            </a>
            <a
              href="https://www.linkedin.com/company/building-guide"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin" />
            </a>
            <a href="#" aria-label="X">
              <i className="bi bi-twitter-x" />
            </a>
            <a href="mailto:info@building-guide.com" aria-label="Email">
              <i className="bi bi-envelope" />
            </a>
          </div>
        </div>
        <div>
          <h3 data-i18n="footer.linksTitle">روابط سريعة</h3>
          <ul>
            <li>
              <a href={homePath("#about", isServices)} data-i18n="nav.about">
                من نحن
              </a>
            </li>
            <li>
              <a href={servicePath()} data-i18n="nav.services">
                خدماتنا
              </a>
            </li>
            <li>
              <a
                href={homePath("#projects", isServices)}
                data-i18n="nav.projects"
              >
                مشاريعنا
              </a>
            </li>
            <li>
              <a
                href={homePath("#contact", isServices)}
                data-i18n="nav.contact"
              >
                تواصل معنا
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 data-i18n="footer.servicesTitle">خدماتنا</h3>
          <ul>
            <li>
              <a href={servicePath("#service1")} data-i18n="services.s1Title">
                الاستشارات الهندسية للسلامة
              </a>
            </li>
            <li>
              <a href={servicePath("#service2")} data-i18n="services.s2Title">
                التصميم الهندسي
              </a>
            </li>
            <li>
              <a href={servicePath("#service4")} data-i18n="services.s4Title">
                التراخيص والاعتمادات
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 data-i18n="footer.contactTitle">تواصل</h3>
          <ul>
            <li>
              <a href="tel:+966502274886">+966502274886</a>
            </li>
            <li>
              <a href="mailto:info@building-guide.com">
                info@building-guide.com
              </a>
            </li>
            <li>
              <span data-i18n="contact.locationText">الرياض – السعودية</span>
            </li>
          </ul>
        </div>
      </div>
      <section
        className="container footer-certifications"
        aria-labelledby="certifications-title"
      >
        <div className="footer-certifications__heading">
          <span className="eyebrow">
            <i className="bi bi-patch-check" />{" "}
            <span data-i18n="certifications.eyebrow">اعتمادات الشركة</span>
          </span>
          {isServices && (
            <h2 id="certifications-title" data-i18n="certifications.title">
              شهادات الشركة
            </h2>
          )}
        </div>
        <div className="footer-certifications__list">
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صورة شهادة استيفاء المعايير الفنية - شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.technical"
          >
            شهادة استيفاء المعايير الفنية
          </button>
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صورة شهادة ضريبة القيمة المضافة -شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.vat"
          >
            شهادة ضريبة القيمة المضافة
          </button>
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صوره من ترخيص الدفاع المدني - شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.civilDefense"
          >
            ترخيص الدفاع المدني
          </button>
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صورة السجل التجاري-شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.commercial"
          >
            السجل التجاري
          </button>
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صورة رخصة بلدي - شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.balady"
          >
            رخصة بلدي
          </button>
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صورة ترخيص هيئة المهندسين  -شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.engineers"
          >
            ترخيص هيئة المهندسين
          </button>
          <button
            className="certificate-button"
            type="button"
            data-certificate-src={
              "certification company/صورة ترخيص مزاولة النشاط -شركة دليل المباني للاستشارات الهندسية.pdf"
            }
            data-i18n="certifications.practice"
          >
            ترخيص مزاولة النشاط
          </button>
        </div>
      </section>
      <div className="container footer__bottom">
        <span data-i18n="footer.rights">
          © 2026 دليل المباني للاستشارات الهندسية. جميع الحقوق محفوظة.
        </span>
      </div>
    </footer>
  );
}
