import React from "react";

export default function Statistics() {
  return (
    <section className="stats section section--soft">
      <div className="stats__blueprint" aria-hidden="true" />
      <div className="container stats__grid">
        <article className="stat-card reveal">
          <i className="bi bi-calendar3" />
          <strong className="counter" data-target="21">
            0
          </strong>
          <span data-i18n="stats.years">سنوات خبرة</span>
        </article>
        <article className="stat-card reveal">
          <i className="bi bi-kanban" />
          <strong className="counter" data-target="500">
            0
          </strong>
          <span data-i18n="stats.projects">مشروع</span>
        </article>
        <article className="stat-card reveal">
          <i className="bi bi-people" />
          <strong className="counter" data-target="250">
            0
          </strong>
          <span data-i18n="stats.clients">عميل</span>
        </article>
        <article className="stat-card reveal">
          <i className="bi bi-person-workspace" />
          <strong className="counter" data-target="15">
            0
          </strong>
          <span data-i18n="stats.engineers">مهندس واستشاري</span>
        </article>
        <article className="stat-card reveal">
          <i className="bi bi-emoji-smile" />
          <strong className="counter" data-target="98">
            0
          </strong>
          <span data-i18n="stats.satisfaction">نسبة الرضا</span>
        </article>
      </div>
    </section>
  );
}
