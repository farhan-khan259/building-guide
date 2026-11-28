import React from "react";

import { submissionLabel } from "../../behavior/language";

export default function Contact() {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const label = button.querySelector("span");
    if (button.classList.contains("is-sent")) return;
    const original = label.textContent;
    label.textContent = submissionLabel();
    button.classList.add("is-sent");
    setTimeout(() => {
      label.textContent = original;
      button.classList.remove("is-sent");
      form.reset();
    }, 2200);
  }

  return (
    <section className="contact section" id="contact">
      <div className="container contact__grid">
        <div className="contact__details reveal">
          <span className="eyebrow">
            <i className="bi bi-headset" />{" "}
            <span data-i18n="contact.eyebrow">تواصل معنا</span>
          </span>
          <h2 data-i18n="contact.title">نحن مستعدون لمساعدتك في كل مرحلة</h2>
          <p data-i18n="contact.text">
            أرسل لنا بيانات مشروعك وسنعود إليك فوراً مع خطة أولية مناسبة.
          </p>
          <ul className="contact-list">
            <li>
              <a href="tel:+966502274886">
                <i className="bi bi-telephone" /> +966502274886
              </a>
            </li>
            <li>
              <a href="mailto:info@building-guide.com">
                <i className="bi bi-envelope" /> info@building-guide.com
              </a>
            </li>
            <li>
              <span>
                <i className="bi bi-geo-alt" />{" "}
                <span data-i18n="contact.locationText">الرياض – السعودية</span>
              </span>
            </li>
          </ul>
          <div className="contact__quick">
            <a href="https://wa.me/966502274886" className="btn btn-secondary">
              <i className="bi bi-whatsapp" />{" "}
              <span data-i18n="contact.whatsappBtn">واتساب فوري</span>
            </a>
            <a href="tel:+966502274886" className="btn btn-secondary">
              <i className="bi bi-telephone" />{" "}
              <span data-i18n="contact.callBtn">اتصال مباشر</span>
            </a>
          </div>
        </div>
        <div className="contact__card reveal">
          <form className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <label>
                <span data-i18n="form.name">الاسم</span>
                <input
                  type="text"
                  data-i18n-placeholder="form.namePlaceholder"
                  placeholder="أدخل اسمك"
                  required
                />
              </label>
              <label>
                <span data-i18n="form.company">اسم المنشأة</span>
                <input
                  type="text"
                  data-i18n-placeholder="form.companyPlaceholder"
                  placeholder="اسم المنشأة"
                />
              </label>
            </div>
            <label>
              <span data-i18n="form.service">نوع الخدمة</span>
              <select>
                <option data-i18n="form.serviceOpt1">
                  الاستشارات الهندسية للسلامة
                </option>
                <option data-i18n="form.serviceOpt2">التصميم الهندسي</option>
                <option data-i18n="form.serviceOpt3">التقارير الفنية</option>
                <option data-i18n="form.serviceOpt4">
                  التراخيص والاعتمادات
                </option>
                <option data-i18n="form.serviceOpt5">الإشراف والاستلام</option>
              </select>
            </label>
            <label>
              <span data-i18n="form.project">وصف المشروع</span>
              <textarea
                rows="4"
                data-i18n-placeholder="form.projectPlaceholder"
                placeholder="أخبرنا عن مشروعك"
              />
            </label>
            <button type="submit" className="btn btn-primary btn-lg btn-block">
              <span data-i18n="form.submit">إرسال الطلب</span>
              <i className="bi bi-send" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
