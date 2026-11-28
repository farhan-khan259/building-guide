import React from "react";

export default function WatermarkBand() {
  return (
    <section className="watermark-band" aria-hidden="true">
      <div className="container">
        <span className="watermark-band__text" data-i18n="brandName">
          دليل المباني
        </span>
        <span className="watermark-band__sub" data-i18n="brandTag">
          الاستشارات الهندسية
        </span>
      </div>
    </section>
  );
}
