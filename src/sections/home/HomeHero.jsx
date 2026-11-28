import React from "react";
import { homePath, servicePath } from "../../routes";

export default function HomeHero() {
  return (
    <section className="hero" id="hero-top">
      <div className="hero__media" aria-hidden="true">
        <img
          className="hero__slide is-active"
          src={
            "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2100&q=85"
          }
          alt={""}
        />
        <img
          className="hero__slide"
          src={
            "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=2100&q=85"
          }
          alt={""}
        />
        <img
          className="hero__slide"
          src={
            "https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=2100&q=85"
          }
          alt={""}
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
          <i className="bi bi-patch-check-fill" />{" "}
          <span data-i18n="hero.eyebrow">استشارات هندسية معتمدة</span>
        </span>
        <h1>
          <span data-i18n="hero.title.part1">
            نصمم الحلول التي يراها الآخرون{" "}
          </span>
          <span className="hero__title-accent" data-i18n="hero.title.part2">
            مستحيلة.
          </span>
        </h1>
        <p data-i18n="hero.description">
          {" "}
          في دليل المباني نساعد المطورين والمستثمرين والجهات الحكومية على تحويل
          التحديات الهندسية إلى حلول عملية ومعتمدة، وفق أعلى المعايير
          السعودية.{" "}
        </p>
        <div className="hero__actions">
          <a
            href={homePath("#contact", false)}
            className="btn btn-primary btn-lg"
            data-i18n="hero.primaryBtn"
          >
            احصل على استشارة
          </a>
          <a
            href={servicePath()}
            className="btn btn-outline btn-lg"
            data-i18n="hero.secondaryBtn"
          >
            استكشف خدماتنا
          </a>
        </div>
        <div className="hero__counters">
          <div className="hero-counter">
            <span className="hero-counter__ring">
              <strong className="counter" data-target="250">
                0
              </strong>
            </span>
            <span className="hero-counter__label" data-i18n="stats.clients">
              عميل
            </span>
          </div>
          <div className="hero-counter">
            <span className="hero-counter__ring">
              <strong className="counter" data-target="21">
                0
              </strong>
            </span>
            <span className="hero-counter__label" data-i18n="stats.years">
              سنوات خبرة
            </span>
          </div>
          <div className="hero-counter">
            <span className="hero-counter__ring">
              <strong className="counter" data-target="500">
                0
              </strong>
            </span>
            <span className="hero-counter__label" data-i18n="stats.projects">
              مشروع
            </span>
          </div>
        </div>
      </div>
      <div className="hero__controls">
        <div className="hero__progress" aria-hidden="true">
          <span className="hero__index">01</span>
          <span className="hero__bar">
            <i />
          </span>
          <span className="hero__total">03</span>
        </div>
        <div className="hero__nav">
          <button
            className="hero__nav-btn"
            type="button"
            data-hero-prev=""
            aria-label="السابق"
          >
            <i className="bi bi-chevron-right" />
          </button>
          <button
            className="hero__nav-btn"
            type="button"
            data-hero-next=""
            aria-label="التالي"
          >
            <i className="bi bi-chevron-left" />
          </button>
        </div>
      </div>
      <a
        href={homePath("#about", false)}
        className="hero__scroll-cue"
        aria-hidden="true"
      >
        <span data-i18n="hero.scrollHint">مرر للاستكشاف</span>
        <i className="bi bi-arrow-down" />
      </a>
    </section>
  );
}
