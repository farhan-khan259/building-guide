import { translations } from "./translations";
import { initHeroSplit } from "./motion";
import { restartAutoMarquees } from "./marquees";

const state = { currentLang: "ar" };
const languageToggle = () => document.querySelector("[data-lang-toggle]");
function safeGetStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {
    /* ignore */
  }
}

function setLanguage(lang, persist = true) {
  state.currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = translations[lang][key];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = translations[lang][key];
    if (value !== undefined) el.setAttribute("placeholder", value);
  });

  languageToggle().querySelector("span").textContent =
    lang === "ar" ? "EN" : "AR";
  languageToggle().setAttribute(
    "aria-label",
    lang === "ar" ? "تبديل اللغة" : "Switch language",
  );
  document.body.classList.toggle("lang-en", lang === "en");
  document.body.classList.toggle("lang-ar", lang === "ar");
  const certificateClose = document.querySelector(".certificate-modal__close");
  const certificateFrame = document.getElementById("certificate-modal-frame");
  if (certificateClose)
    certificateClose.setAttribute(
      "aria-label",
      lang === "ar" ? "إغلاق" : "Close",
    );
  if (certificateFrame)
    certificateFrame.title =
      lang === "ar" ? "شهادة الشركة" : "Company certificate";

  applyFooterTranslations(lang);

  // re-apply the cinematic word-split after i18n rewrites the headline text
  const heroH1 = document.querySelector(".hero h1");
  if (heroH1) {
    heroH1.removeAttribute("data-split");
    initHeroSplit();
  }

  if (persist) safeSetStorage("dam-lang", lang);

  // Restart marquee motion after RTL/LTR layout changes so the track offset
  // and cycle width are recalculated correctly for the current language.
  // Direction is driven by data-marquee-dir (set once in populateClientTrack),
  // NOT by document direction, so top/bottom rows never flip relative to
  // each other when switching between Arabic and English.
  restartAutoMarquees();
}

// Update footer CTA and booking form text/placeholders for EN/AR
function applyFooterTranslations(lang) {
  var en = {
    title: "Book Consultation",
    desc: "Get a quick consultation from our team — we will call you back during business hours.",
    namePlaceholder: "Full name",
    phonePlaceholder: "Phone number",
    datePlaceholder: "Date",
    serviceDefault: "Choose service",
    service1: "Engineering Consultancy for Safety",
    service2: "Engineering Design",
    service4: "Licensing & Approvals",
    submit: "Book Now",
  };

  var title = document.getElementById("footer-cta-title");
  var desc = document.getElementById("footer-cta-desc");
  var name = document.getElementById("bf-name");
  var phone = document.getElementById("bf-phone");
  var date = document.getElementById("bf-date");
  var service = document.getElementById("bf-service");
  var submit = document.getElementById("bf-submit");

  if (!title || !desc || !name || !phone || !service || !submit) return;

  if (lang === "en") {
    title.textContent = en.title;
    desc.textContent = en.desc;
    name.setAttribute("placeholder", en.namePlaceholder);
    phone.setAttribute("placeholder", en.phonePlaceholder);
    if (date) date.setAttribute("placeholder", en.datePlaceholder);
    if (service && service.options) {
      service.options.length = 0;
      service.add(new Option(en.serviceDefault, ""));
      service.add(new Option(en.service1, "s1"));
      service.add(new Option(en.service2, "s2"));
      service.add(new Option(en.service4, "s4"));
    }
    submit.textContent = en.submit;
  } else {
    title.textContent = "احجز الآن";
    desc.textContent =
      "احصل على استشارة سريعة من فريقنا — سنعاود الاتصال خلال ساعات العمل.";
    name.setAttribute("placeholder", "الاسم");
    phone.setAttribute("placeholder", "رقم الهاتف");
    if (date) date.removeAttribute("placeholder");
    if (service && service.options) {
      service.options.length = 0;
      service.add(new Option("اختر الخدمة", ""));
      service.add(new Option("الاستشارات الهندسية للسلامة", "s1"));
      service.add(new Option("التصميم الهندسي", "s2"));
      service.add(new Option("التراخيص والاعتمادات", "s4"));
    }
    submit.textContent = "احجز الآن";
  }
}
export function initLanguage() {
  setLanguage(safeGetStorage("dam-lang") === "en" ? "en" : "ar", false);
  languageToggle().addEventListener("click", () => {
    setLanguage(state.currentLang === "ar" ? "en" : "ar");
  });
}

export function submissionLabel() {
  return translations[state.currentLang]["form.sent"];
}
