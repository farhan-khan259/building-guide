import { initLanguage } from "./language";
import {
  populateClientTrack,
  initMarquees,
  startAutoMarquees,
} from "./marquees";
import {
  initHeroTilt,
  initMagnetic,
  initParallax,
  initSectionStack,
} from "./motion";
import { initHeroSlider, initProjectCarousel } from "./carousels";
import {
  initImageFallbacks,
  initCertificateModal,
} from "./media";
import {
  initStickyHeader,
  initBackToTop,
  initScrollSpy,
  initReveal,
  animateCounters,
  initLoader,
  initAnchorNavigation,
} from "./scroll";

export function initializeSite() {
  populateClientTrack();
  initMarquees();
  initLanguage();

  initLoader();
  initStickyHeader();
  initReveal();
  animateCounters();
  initAnchorNavigation();
  initBackToTop();
  initCertificateModal();
  initImageFallbacks();
  initHeroTilt();
  initMagnetic();
  initParallax();
  initScrollSpy();
  initHeroSlider();
  initProjectCarousel();
  initSectionStack();

  if (document.readyState === "complete") startAutoMarquees();
  else
    window.addEventListener("load", () => startAutoMarquees(), { once: true });
}
