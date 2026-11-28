const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = () => window.matchMedia("(pointer: fine)").matches;

export function initHeroTilt() {
  const visual = document.querySelector(".hero__visual");
  const card = document.querySelector(".hero-card--main");
  if (!visual || !card) return;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;

  visual.addEventListener("mousemove", (e) => {
    const rect = visual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
  visual.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateY(0) rotateX(0)";
  });
}

export function initHeroSplit() {
  const heading = document.querySelector(".hero h1");
  if (!heading || prefersReducedMotion() || heading.dataset.split) return;
  heading.dataset.split = "1";

  const units = [];
  heading.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split(/(\s+)/).forEach((chunk) => {
        if (chunk.trim() === "") {
          if (chunk.length) units.push({ space: true });
        } else units.push({ text: chunk });
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      units.push({ html: node.outerHTML });
    }
  });

  const wordUnits = units.filter((u) => !u.space);
  const lastIndex = wordUnits.length - 1;

  heading.innerHTML = "";
  let i = 0;
  units.forEach((u) => {
    if (u.space) {
      heading.appendChild(document.createTextNode(" "));
      return;
    }
    const wrap = document.createElement("span");
    wrap.className = "split-word";
    const inner = document.createElement("span");
    if (u.html) inner.innerHTML = u.html;
    else inner.textContent = u.text;
    // accent the final word for a premium gold flourish
    if (i === lastIndex) inner.classList.add("text-gold");
    inner.style.animationDelay = `${0.34 + i * 0.055}s`;
    wrap.appendChild(inner);
    heading.appendChild(wrap);
    i += 1;
  });
}

export function initMagnetic() {
  if (prefersReducedMotion() || !isFinePointer()) return;
  const targets = document.querySelectorAll(
    ".btn-primary, .header-cta, .back-to-top, .whatsapp-float",
  );
  targets.forEach((el) => {
    const strength = 0.32;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength - 3}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

export function initParallax() {
  if (prefersReducedMotion()) return;
  const layers = [
    { el: document.querySelector(".hero__glow--one"), speed: 0.12 },
    { el: document.querySelector(".hero__glow--two"), speed: -0.08 },
    { el: document.querySelector(".hero__visual"), speed: 0.05 },
  ].filter((l) => l.el);
  if (!layers.length) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    layers.forEach(({ el, speed }) => {
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );
}

export function initSectionStack() {
  const sections = document.querySelectorAll("main > section:not(.hero)");
  if (!sections.length) return;
  sections.forEach((s) => s.classList.add("stack-panel"));

  if (prefersReducedMotion()) {
    sections.forEach((s) => s.classList.add("is-inview"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -7% 0px" },
  );

  sections.forEach((s) => io.observe(s));
}
