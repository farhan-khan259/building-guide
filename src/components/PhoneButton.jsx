import React from "react";

export default function PhoneButton() {
  return (
    <a
      href="tel:+966502274886"
      className="phone-float"
      aria-label="اتصال هاتفي"
    >
      <i className="bi bi-telephone-fill" />
    </a>
  );
}
