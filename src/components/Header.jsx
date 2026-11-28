import React, { useState } from "react";
import { homePath, servicePath } from "../routes";

export default function Header({ isServices }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function updateMenu(open) {
    document.body.style.overflow = open ? "hidden" : "";
    setMenuOpen(open);
  }

  return (
    <header className="site-header" id="top">
      <div className="container header__inner">
        <a
          href={homePath("#home", isServices)}
          className="brand"
          aria-label="دليل المباني للاستشارات الهندسية"
        >
          <img src="logo.jpeg" alt="شعار دليل المباني للاستشارات الهندسية" />
          <div>
            <strong data-i18n="brandName">دليل المباني</strong>
            <span data-i18n="brandTag">الاستشارات الهندسية</span>
          </div>
        </a>
        <button
          className={menuOpen ? "menu-toggle is-active" : "menu-toggle"}
          onClick={() => updateMenu(!menuOpen)}
          aria-label="فتح القائمة"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          onClick={(event) => {
            if (menuOpen && event.target.closest("a")) updateMenu(false);
          }}
          aria-label="القائمة الرئيسية"
        >
          <a
            href={homePath("#home", isServices)}
            className={isServices ? undefined : "active"}
            data-i18n="nav.home"
          >
            الرئيسية
          </a>
          <a href={homePath("#about", isServices)} data-i18n="nav.about">
            من نحن
          </a>
          <a
            href={servicePath()}
            className={isServices ? "active" : undefined}
            data-i18n="nav.services"
          >
            خدماتنا
          </a>
          <a href={homePath("#process", isServices)} data-i18n="nav.process">
            منهجيتنا
          </a>
          <a href={homePath("#projects", isServices)} data-i18n="nav.projects">
            مشاريعنا
          </a>
          <a href={homePath("#clients", isServices)} data-i18n="nav.clients">
            عملاؤنا
          </a>
          <a href={homePath("#contact", isServices)} data-i18n="nav.contact">
            تواصل معنا
          </a>
        </nav>
        <a
          href={homePath("#contact", isServices)}
          className="btn btn-primary header-cta"
          data-i18n="nav.cta"
        >
          اطلب استشارة
        </a>
      </div>
    </header>
  );
}
