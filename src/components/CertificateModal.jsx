import React from "react";

export default function CertificateModal() {
  return (
    <div
      className="certificate-modal"
      id="certificate-modal"
      aria-hidden="true"
    >
      <div className="certificate-modal__backdrop" data-certificate-close="" />
      <section
        className="certificate-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
      >
        <div className="certificate-modal__header">
          <h2 id="certificate-modal-title" />
          <button
            className="certificate-modal__close"
            type="button"
            data-certificate-close=""
            aria-label="إغلاق"
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>
        <iframe
          id="certificate-modal-frame"
          className="certificate-modal__frame"
          title="Company certificate"
        />
      </section>
    </div>
  );
}
