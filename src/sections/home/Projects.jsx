import React from "react";

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-images" />{" "}
            <span data-i18n="projects.eyebrow">مشاريعنا المميزة</span>
          </span>
          <h2 data-i18n="projects.title">
            مجموعة من الأعمال التي تعكس خبرتنا واحترافيتنا
          </h2>
        </div>
        <div className="project-carousel reveal">
          <div className="project-track">
            <article className="project-card">
              <div className="project-card__media">
                <img src="assets/برج الامير العنود.jpeg" alt="مشروع سكني" />
              </div>
            </article>
            <article className="project-card">
              <div className="project-card__media">
                <img src="assets/برج الماسه.png" alt="مبنى تجاري" />
              </div>
            </article>
            <article className="project-card">
              <div className="project-card__media">
                <img src="assets/فيو ماريا العليا.jpg" alt="مستشفى" />
              </div>
            </article>
          </div>
        </div>
        <div className="project-foot reveal">
          <span className="carousel-index">
            <b data-proj-current="">01</b>{" "}
            <span className="carousel-index__sep">/</span>{" "}
            <span data-proj-total="">03</span>
          </span>
          <div className="carousel-nav">
            <button
              className="carousel-btn"
              type="button"
              data-proj-prev=""
              aria-label="السابق"
            >
              <i className="bi bi-chevron-right" />
            </button>
            <button
              className="carousel-btn"
              type="button"
              data-proj-next=""
              aria-label="التالي"
            >
              <i className="bi bi-chevron-left" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
