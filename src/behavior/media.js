export function initImageFallbacks() {
  const fallbackSVG = (label) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stop-color='%23eef4f9'/>
          <stop offset='1' stop-color='%23dfe9f2'/>
        </linearGradient>
      </defs>
      <rect width='100%' height='100%' fill='url(%23g)' />
      <g fill='none' stroke='%23c3d4e3' stroke-width='1'>
        ${Array.from({ length: 12 })
          .map(
            (_, i) => `<line x1='${i * 100}' y1='0' x2='${i * 100}' y2='800'/>`,
          )
          .join("")}
        ${Array.from({ length: 8 })
          .map(
            (_, i) =>
              `<line x1='0' y1='${i * 100}' x2='1200' y2='${i * 100}'/>`,
          )
          .join("")}
      </g>
      <text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle' fill='%2356708f' font-family='Arial, Helvetica, sans-serif' font-size='26' font-weight='700'>${label}</text>
    </svg>
  `)}`;

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      const label = img.alt ? img.alt : "Daleel Al-Mabani";
      img.src = fallbackSVG(label);
      img.style.objectFit = "cover";
    });
  });
}

export function initCertificateModal() {
  const modal = document.getElementById("certificate-modal");
  const frame = document.getElementById("certificate-modal-frame");
  const title = document.getElementById("certificate-modal-title");
  const triggers = document.querySelectorAll("[data-certificate-src]");
  if (!modal || !frame || !title || !triggers.length) return;

  let lastTrigger = null;
  let clearTimer = null;
  const close = () => {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("certificate-modal-open");
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => {
      frame.src = "about:blank";
    }, 260);
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      lastTrigger = trigger;
      clearTimeout(clearTimer);
      title.textContent = trigger.textContent.trim();
      frame.src = encodeURI(trigger.dataset.certificateSrc);
      modal.setAttribute("aria-hidden", "false");
      modal.classList.add("is-open");
      document.body.classList.add("certificate-modal-open");
      modal.querySelector(".certificate-modal__close").focus();
    });
  });

  modal.querySelectorAll("[data-certificate-close]").forEach((control) => {
    control.addEventListener("click", close);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}
