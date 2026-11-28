import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Collapsible from "../../components/Collapsible";

export default function ServiceCard({ id, icon, title, description, details }) {
  const [open, setOpen] = useState(false);
  const card = useRef(null);
  const cardId = `service${id}`;
  const detailsId = `${cardId}-details`;
  const translationKey = `services.s${id}`;

  useLayoutEffect(() => {
    card.current.classList.toggle("is-open", open);
  }, [open]);

  useEffect(() => {
    let timer;

    function openFromHash() {
      clearTimeout(timer);
      if (location.hash !== `#${cardId}`) return;
      timer = setTimeout(() => {
        setOpen(true);
        card.current.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [cardId]);

  return (
    <article
      ref={card}
      id={cardId}
      className="service-sheet reveal"
      data-sheet={id}
    >
      <div className="service-sheet__head">
        <span className="service-sheet__num">
          {String(id).padStart(2, "0")}
        </span>
        <div className="service-icon">
          <i className={`bi ${icon}`} />
        </div>
      </div>
      <h3 data-i18n={`${translationKey}Title`}>{title}</h3>
      <p data-i18n={`${translationKey}Text`}>{description}</p>
      <button
        className="service-sheet__toggle"
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen(!open)}
      >
        <span data-i18n="services.detailsToggle">تفاصيل الخدمة</span>
        <i className="bi bi-chevron-down" />
      </button>
      <Collapsible
        as="ul"
        id={detailsId}
        className="service-sheet__list"
        open={open}
      >
        {details.map((detail, index) => (
          <li key={detail} data-i18n={`${translationKey}List${index + 1}`}>
            {detail}
          </li>
        ))}
      </Collapsible>
    </article>
  );
}
