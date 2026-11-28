import React from "react";

export default function ServicesHero() {
  return (
    <section className="hero services-hero" id="hero-top">
      <div className="hero__media" aria-hidden="true">
        <img
          src="assets/services-hero.jpg"
          alt="فريق عربي يرتدي الزي التقليدي يناقش مخططات المشروع"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__socials" aria-label="روابط التواصل الاجتماعي">
        <a href="#" aria-label="Instagram">
          <i className="bi bi-instagram" />
        </a>
        <a href="#" aria-label="Facebook">
          <i className="bi bi-facebook" />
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
      </div>
      <div className="container hero__inner reveal-seq">
        <span className="eyebrow">
          <i className="bi bi-clipboard-check" />{" "}
          <span data-i18n="services.eyebrow">خدماتنا</span>
        </span>
        <h1>
          <span data-i18n="services.heroTitleBefore" />
          <span className="text-gold" data-i18n="services.heroTitleHighlight">
            التسليم
          </span>
          <span data-i18n="services.heroTitleAfter">.</span>
        </h1>
      </div>
    </section>
  );
}
