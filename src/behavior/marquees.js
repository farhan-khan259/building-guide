// List of client logo files (auto-generated from workspace directory)
const clientLogoFiles = [
  "1.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "2.jpg",
  "23.png.png",
  "2323.png",
  "32.png.png",
  "34.png.jpg",
  "4.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "Ministry-of-Labor-and-Social-Development.png",
  "QKbsa-6g_400x400.jpg",
  "Riyadh_Metro_Logo.png.png",
  "SGS_LOGO_2.png",
  "Screenshot_1.jpg",
  "Screenshot_10.jpg",
  "Screenshot_11.jpg",
  "Screenshot_12.jpg",
  "Screenshot_13.jpg",
  "Screenshot_2.jpg",
  "Screenshot_3.jpg",
  "Screenshot_4.jpg",
  "Screenshot_5.jpg",
  "Screenshot_6.jpg",
  "Screenshot_7.jpg",
  "Screenshot_8.jpg",
  "Screenshot_9.jpg",
  "Untitled.png",
  "fda936a68b90-61731.jpg",
  "fe9fe7b2-6395-4bdf-b223-4ce1f044955a_16x9_1200x676.jpg",
  "images.png",
  "tas_helat_logo.jpg",
];

/**
 * Split the master logo list roughly in half so the TOP track and the
 * BOTTOM track show different (but overlapping-free) sets of logos,
 * matching what the reference screenshots show (two independent rows).
 * Both halves are still "the full client roster" — nothing is dropped —
 * they're just distributed between the two rows.
 */
function splitLogoFiles(files) {
  const mid = Math.ceil(files.length / 2);
  return {
    top: files.slice(0, mid),
    bottom: files.slice(mid).length ? files.slice(mid) : files.slice(0, mid),
  };
}

function populateClientTrack() {
  const topTrack = document.getElementById("clients-track-top");
  const bottomTrack = document.getElementById("clients-track-bottom");
  const { top, bottom } = splitLogoFiles(clientLogoFiles);

  const fillOne = (track, list) => {
    if (!track) return;
    const folder =
      track.getAttribute("data-client-folder") || " Our logo clinets/";
    track.innerHTML = "";
    list.forEach((fn) => {
      const wrap = document.createElement("div");
      wrap.className = "trust-strip__brand";
      const img = document.createElement("img");
      img.src = encodeURI(folder + fn);
      img.alt = fn;
      img.loading = "lazy";
      wrap.appendChild(img);
      track.appendChild(wrap);
    });
    // Store the pristine, single-copy markup so we can always rebuild
    // cleanly from scratch (prevents runaway duplication on repeated calls).
    track.dataset.originalHtml = track.innerHTML;
  };

  fillOne(topTrack, top);
  fillOne(bottomTrack, bottom);

  // The direction is declared in index.html via data-marquee-dir. It is never
  // derived from the document direction, so changing Arabic/English cannot
  // reverse either client row.
}

function ensureSeamlessTrack(track) {
  if (!track) return 0;

  // A marquee is a geometric animation, not text. Lock both the viewport and
  // its track to a physical LTR coordinate system so switching the document
  // to Arabic cannot re-anchor a max-content track from the right edge.
  const marquee = track.parentElement;
  if (marquee) marquee.style.direction = "ltr";
  track.style.direction = "ltr";

  // Restore to the single, original set of logos first so repeated calls
  // never compound (avoids the runaway-clone bug from the old code).
  if (track.dataset.originalHtml === undefined) {
    track.dataset.originalHtml = track.innerHTML;
  } else {
    track.innerHTML = track.dataset.originalHtml;
  }

  const originalChildren = Array.from(track.children);
  if (!originalChildren.length) return 0;

  const gap =
    parseFloat(
      getComputedStyle(track).columnGap || getComputedStyle(track).gap || "0",
    ) || 0;
  const originalGroup = document.createElement("div");
  originalGroup.className = "marquee__group";
  originalGroup.style.cssText = `display:flex; flex:0 0 auto; gap:${gap}px;`;
  originalChildren.forEach((node) => originalGroup.appendChild(node));
  track.appendChild(originalGroup);

  // The direct children are groups, so the track gap is also the gap at the
  // copy boundary. This is the true repeat distance, including that boundary.
  const cycleWidth = originalGroup.scrollWidth + gap;
  if (!cycleWidth) return 0;

  const requiredWidth = cycleWidth + (marquee ? marquee.clientWidth : 0);
  let guard = 0;
  while (track.scrollWidth < requiredWidth && guard < 20) {
    track.appendChild(originalGroup.cloneNode(true));
    guard += 1;
  }

  track._marqueeCycleWidth = cycleWidth;
  return cycleWidth;
}

function initMarquees() {
  const fillTracks = () => {
    const tracks = document.querySelectorAll(
      ".trust-strip__track, .partners-row__track",
    );
    tracks.forEach((track) => ensureSeamlessTrack(track));
  };

  const runWhenImagesSettle = () => {
    const imgs = document.querySelectorAll(
      ".trust-strip__track img, .partners-row__track img",
    );
    if (!imgs.length) {
      fillTracks();
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      fillTracks();
    };
    const allDone = () => Array.from(imgs).every((i) => i.complete);
    if (allDone()) {
      finish();
      return;
    }
    imgs.forEach((img) => {
      img.addEventListener("load", () => {
        if (allDone()) finish();
      });
      img.addEventListener("error", () => {
        if (allDone()) finish();
      });
    });
    // Safety net in case some images never fire load/error promptly.
    setTimeout(finish, 1600);
  };

  window.addEventListener("load", runWhenImagesSettle);
  if (document.readyState === "complete") runWhenImagesSettle();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    // On resize, re-run the full fill+restart so cycle widths recompute
    // and rows stay seamless at the new container width.
    resizeTimer = setTimeout(() => {
      try {
        restartAutoMarquees(48);
      } catch (e) {
        fillTracks();
      }
    }, 300);
  });
}

function startAutoMarquees(speedPxPerSec = 48) {
  const tracks = document.querySelectorAll(
    ".trust-strip__track, .partners-row__track",
  );
  tracks.forEach((track) => {
    // Already running — leave it alone.
    if (track._marquee && track._marquee.raf) return;

    const marquee = track.parentElement;
    if (!marquee) return;

    const originalWidth = ensureSeamlessTrack(track);
    if (!originalWidth) return;

    track.style.animation = "none";
    track.style.willChange = "transform";

    const dir = track.dataset.marqueeDir === "left" ? -1 : 1;

    let last = performance.now();
    let offset = 0;
    let cycleWidth = originalWidth;

    function step(now) {
      const dt = now - last;
      last = now;

      if (document.hidden) {
        track._marquee.raf = requestAnimationFrame(step);
        return;
      }

      const move = (speedPxPerSec * dt) / 1000;
      offset = (offset + move) % cycleWidth;

      // Left-moving rows use the first copy followed by the next one. For a
      // right-moving row, start at the preceding copy instead, so its left
      // edge is always occupied and never reveals a blank gap.
      const translate = dir < 0 ? -offset : -cycleWidth + offset;
      track.style.transform = `translate3d(${translate.toFixed(3)}px, 0, 0)`;

      track._marquee.raf = requestAnimationFrame(step);
    }

    track._marquee = {
      raf: requestAnimationFrame(step),
      stop() {
        if (this.raf) cancelAnimationFrame(this.raf);
        track._marquee = null;
      },
    };
  });
}

function stopAutoMarquees() {
  document
    .querySelectorAll(".trust-strip__track, .partners-row__track")
    .forEach((track) => {
      if (track._marquee && track._marquee.raf)
        cancelAnimationFrame(track._marquee.raf);
      track._marquee = null;
      track.style.transform = "";
      track.style.animation = "";
    });
}

function restartAutoMarquees(speedPxPerSec = 48) {
  stopAutoMarquees();
  startAutoMarquees(speedPxPerSec);
}
export {
  populateClientTrack,
  initMarquees,
  startAutoMarquees,
  restartAutoMarquees,
};
