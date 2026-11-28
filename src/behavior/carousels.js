const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initHeroSlider() {
  const slides = document.querySelectorAll(".hero__slide");
  if (slides.length < 2) return;
  const idxEl = document.querySelector(".hero__index");
  const totalEl = document.querySelector(".hero__total");
  const bar = document.querySelector(".hero__bar i");
  const prev = document.querySelector("[data-hero-prev]");
  const next = document.querySelector("[data-hero-next]");
  const total = slides.length;
  let i = 0,
    timer;

  if (totalEl) totalEl.textContent = String(total).padStart(2, "0");
  if (bar) bar.style.width = `${100 / total}%`;

  const show = (n) => {
    i = (n + total) % total;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    if (idxEl) idxEl.textContent = String(i + 1).padStart(2, "0");
    if (bar)
      bar.style.transform = `translateX(${(document.documentElement.dir === "rtl" ? 1 : -1) * i * 100}%)`;
  };
  const restart = () => {
    clearInterval(timer);
    if (!prefersReducedMotion()) timer = setInterval(() => show(i + 1), 5500);
  };
  const go = (n) => {
    show(n);
    restart();
  };
  if (prev) prev.addEventListener("click", () => go(i - 1));
  if (next) next.addEventListener("click", () => go(i + 1));
  show(0);
  restart();
}

export function initProjectCarousel() {
  const track = document.querySelector(".project-track");
  if (!track) return;
  const prev = document.querySelector("[data-proj-prev]");
  const next = document.querySelector("[data-proj-next]");
  const cur = document.querySelector("[data-proj-current]");
  const totalEl = document.querySelector("[data-proj-total]");
  const cards = track.querySelectorAll(".project-card");
  if (!cards.length) return;
  if (totalEl) totalEl.textContent = String(cards.length).padStart(2, "0");

  const step = () => {
    const cs = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap || cs.gap || "0") || 0;
    return cards[0].getBoundingClientRect().width + gap;
  };
  const isRtl = () => getComputedStyle(track).direction === "rtl";
  const update = () => {
    const idx = Math.round(Math.abs(track.scrollLeft) / step());
    if (cur)
      cur.textContent = String(Math.min(idx + 1, cards.length)).padStart(
        2,
        "0",
      );
  };
  const move = (forward) => {
    const sign = (isRtl() ? -1 : 1) * (forward ? 1 : -1);
    track.scrollBy({ left: sign * step(), behavior: "smooth" });
  };
  if (prev) prev.addEventListener("click", () => move(false));
  if (next) next.addEventListener("click", () => move(true));
  track.addEventListener("scroll", () => requestAnimationFrame(update), {
    passive: true,
  });
  update();
}
