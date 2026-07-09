/* ============================================================
   Jannat Barbers — Scandinavian Editorial (site-04)
   Progressive enhancement only: the page is fully readable
   without JS. Everything here is refined, quiet motion.
   ============================================================ */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* -------------------- Footer year -------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* -------------------- Scroll reveal via IntersectionObserver -------------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  if (prefersReduced || !("IntersectionObserver" in window)) {
    // Show everything immediately if motion is reduced or unsupported.
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* -------------------- SVG line-draw animation --------------------
     Measure each path length so the dash animation runs cleanly,
     then trigger the draw when the path scrolls into view. */
  const drawEls = Array.from(document.querySelectorAll(".draw"));
  drawEls.forEach((el) => {
    try {
      const len = Math.ceil(el.getTotalLength());
      el.style.setProperty("--len", len);
    } catch (e) {
      /* getTotalLength unsupported on this element — leave the fallback */
    }
  });

  if (prefersReduced || !("IntersectionObserver" in window)) {
    drawEls.forEach((el) => el.classList.add("is-drawn"));
  } else {
    const drawObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-drawn");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    drawEls.forEach((el) => drawObs.observe(el));
  }

  /* -------------------- Desktop-only refinements --------------------
     Custom minimal cursor + magnetic soft-follow on key links.
     Skipped entirely on touch / coarse pointers and reduced motion. */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    .matches;

  if (finePointer && !prefersReduced) {
    /* ---- Minimal cursor dot ---- */
    const dot = document.querySelector(".cursor-dot");
    if (dot) {
      let dotX = window.innerWidth / 2;
      let dotY = window.innerHeight / 2;
      let curX = dotX;
      let curY = dotY;
      let raf = null;

      const render = () => {
        // easing toward the target for a soft trailing feel
        curX += (dotX - curX) * 0.2;
        curY += (dotY - curY) * 0.2;
        dot.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
        raf = requestAnimationFrame(render);
      };

      window.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType && e.pointerType !== "mouse") return;
          dotX = e.clientX;
          dotY = e.clientY;
          dot.classList.add("is-active");
          if (raf === null) raf = requestAnimationFrame(render);
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", () =>
        dot.classList.remove("is-active")
      );

      // Grow the dot over interactive elements
      const hoverTargets = "a, button, summary, .svc-row";
      document.addEventListener("mouseover", (e) => {
        if (e.target.closest(hoverTargets)) dot.classList.add("is-hover");
      });
      document.addEventListener("mouseout", (e) => {
        if (e.target.closest(hoverTargets)) dot.classList.remove("is-hover");
      });
    }

    /* ---- Magnetic soft-follow on primary links ---- */
    const magnets = Array.from(document.querySelectorAll("[data-magnetic]"));
    const STRENGTH = 0.28; // subtle
    magnets.forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${mx * STRENGTH}px, ${
          my * STRENGTH
        }px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "translate(0, 0)";
      });
      // ensure the transition is smooth on release
      el.style.transition = "transform 0.4s cubic-bezier(0.22,1,0.36,1)";
    });
  }

  /* -------------------- Smooth in-page anchor focus (a11y) --------------------
     After a hash jump, move focus to the target for keyboard users. */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      // let native smooth scroll happen; then set focus without extra scroll
      window.setTimeout(() => {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }, 500);
    });
  });
})();
