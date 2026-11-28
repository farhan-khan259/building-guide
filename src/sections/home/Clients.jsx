import React from "react";

export default function Clients() {
  return (
    <section className="clients section section--soft">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <i className="bi bi-building" />{" "}
            <span data-i18n="clients.eyebrow">شركاء النجاح</span>
          </span>
          <h2 data-i18n="clients.title">جهات ومؤسسات نتعاون معها</h2>
        </div>
        <div
          className={
            "clients-marquee trust-strip__marquee reveal clients-marquee--top"
          }
        >
          <div
            className="trust-strip__track"
            id="clients-track-top"
            data-client-folder=" Our logo clinets/"
            data-marquee-dir="right"
          />
        </div>
        <div
          className={
            "clients-marquee trust-strip__marquee reveal clients-marquee--bottom"
          }
        >
          <div
            className="trust-strip__track"
            id="clients-track-bottom"
            data-client-folder=" Our logo clinets/"
            data-marquee-dir="left"
          />
        </div>
      </div>
    </section>
  );
}
