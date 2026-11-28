export function initStickyHeader() {
  const header = document.querySelector(".site-header");
  const progressBar = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector(".back-to-top");
  const onScroll = () => {
    const scrolled = window.scrollY > 60;
    header.classList.toggle("is-scrolled", scrolled);
    document.body.classList.toggle("is-scrolled", scrolled);
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? (scrollTop / height) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    backToTop.classList.toggle("is-visible", scrollTop > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export function initBackToTop() {
  document.querySelector(".back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

export function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll('.main-nav > a[href^="#"]');
  if (!sections.length || !navLinks.length) return;
  const byId = {};
  navLinks.forEach((a) => {
    byId[a.getAttribute("href")] = a;
  });

  const homeLink = byId["#home"];
  const setActive = (link) => {
    if (!link) return;
    navLinks.forEach((a) => a.classList.remove("active"));
    link.classList.add("active");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (window.scrollY < 260) {
        setActive(homeLink);
        return;
      }
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        setActive(byId["#" + entry.target.id]);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );

  sections.forEach((s) => observer.observe(s));

  // near the top, the hero (no section id) should keep "Home" active
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 260) setActive(homeLink);
    },
    { passive: true },
  );
}

export function initReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  revealItems.forEach((item) => observer.observe(item));
}

export function animateCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(
          el.getAttribute("data-target") || el.getAttribute("data-count"),
        );
        const isPercent = target === 98;
        const duration = 1500;
        const start = performance.now();
        const step = (timestamp) => {
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(eased * target);
          el.textContent =
            isPercent && el.classList.contains("counter")
              ? `${value}%`
              : el.classList.contains("counter")
                ? `${value}+`
                : `${value}`;
          if (progress < 1) requestAnimationFrame(step);
          else
            el.textContent =
              isPercent && el.classList.contains("counter")
                ? `${target}%`
                : el.classList.contains("counter")
                  ? `${target}+`
                  : `${target}`;
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.6 },
  );

  document
    .querySelectorAll(".counter, [data-count]")
    .forEach((counter) => observer.observe(counter));
}

export function initLoader() {
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.querySelector(".loading-screen").classList.add("is-hidden");
    }, 450);
  });
  // fallback in case load event already fired or is delayed
  setTimeout(() => {
    document.querySelector(".loading-screen").classList.add("is-hidden");
  }, 2500);
}
export function initAnchorNavigation() {
  const header = document.querySelector(".site-header");
  function scrollToTarget(hash, behavior) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const offset = header.offsetHeight + 10;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const hash = anchor.hash;
      if (!document.getElementById(hash.slice(1))) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      if (location.hash !== hash) history.pushState(null, "", hash);
      scrollToTarget(hash, "smooth");
    });
  });

  if (location.hash && !/^#service[1-5]$/.test(location.hash)) {
    requestAnimationFrame(() => scrollToTarget(location.hash, "instant"));
  }
}
