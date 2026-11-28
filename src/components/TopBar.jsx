import React from "react";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__contact">
          <a href="tel:+966502274886">
            <i className="bi bi-telephone" /> +966502274886
          </a>
          <a href="mailto:info@building-guide.com">
            <i className="bi bi-envelope" /> info@building-guide.com
          </a>
          <span className="topbar__location">
            <i className="bi bi-geo-alt" />{" "}
            <span data-i18n="topbar.location">
              الرياض، المملكة العربية السعودية
            </span>
          </span>
        </div>
        <div className="topbar__actions">
          <div className="topbar__social">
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
          </div>
          <button
            className="lang-switch"
            data-lang-toggle=""
            aria-label="Switch language"
          >
            <i className="bi bi-globe2" />
            <span>EN</span>
          </button>
        </div>
      </div>
    </div>
  );
}
