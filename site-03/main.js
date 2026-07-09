/* =========================================================================
   JANNAT BARBERS — main.js
   Vanilla JS, no dependencies. Progressive enhancement:
   the site is fully usable with JS disabled. Respects reduced-motion.
   ========================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Current year in footer ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ---------------------------------------------------------------
     1. Scroll reveal (IntersectionObserver, graceful fallback)
     --------------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------
     2. Magnetic / springy buttons (desktop pointer, motion allowed)
     --------------------------------------------------------------- */
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !reduceMotion) {
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      var strength = 0.35;
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * strength;
        var y = (e.clientY - (r.top + r.height / 2)) * strength;
        btn.style.transform = "translate(" + x + "px," + y + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------------
     3. Sticker jitter on hover (playful rotate)
     --------------------------------------------------------------- */
  if (!reduceMotion) {
    document.querySelectorAll("[data-jitter]").forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        el.style.transition = "transform 0.15s ease";
        el.style.transform = "rotate(-6deg) scale(1.05)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------------
     4. Custom cursor dot (desktop pointer only, motion allowed)
     --------------------------------------------------------------- */
  if (fine && !reduceMotion) {
    var dot = document.querySelector(".cursor-dot");
    if (dot) {
      var cx = 0, cy = 0, dx = 0, dy = 0, raf = null;
      document.addEventListener("mousemove", function (e) {
        cx = e.clientX; cy = e.clientY;
        document.body.classList.add("cursor-active");
        if (!raf) { raf = requestAnimationFrame(follow); }
      });
      document.addEventListener("mouseleave", function () {
        document.body.classList.remove("cursor-active");
      });
      function follow() {
        // simple spring easing
        dx += (cx - dx) * 0.2;
        dy += (cy - dy) * 0.2;
        dot.style.transform = "translate(" + dx + "px," + dy + "px) translate(-50%,-50%)";
        raf = requestAnimationFrame(follow);
      }
      // Grow + colour shift over interactive elements
      var hotSel = "a, button, .card, .panel, summary, [tabindex]";
      document.querySelectorAll(hotSel).forEach(function (el) {
        el.addEventListener("mouseenter", function () { document.body.classList.add("cursor-hot"); });
        el.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-hot"); });
      });
    }
  }

  /* ---------------------------------------------------------------
     5. Canvas gallery patterns (code-drawn, offline, DPR-aware)
        NOT photos — decorative abstract compositions.
     --------------------------------------------------------------- */
  var PAPER = "#f5f4ef", INK = "#111111", LIME = "#c8f000", BLUE = "#1a4bff";

  function drawPattern(canvas) {
    var kind = canvas.getAttribute("data-pattern");
    var ctx = canvas.getContext("2d");
    if (!ctx) { return; }

    // Match the CSS box, account for device pixel ratio (crisp, no blur/shift)
    var rect = canvas.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) || 400;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var W = size, H = size;
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);

    if (kind === "stripes") {
      // Diagonal thick stripes alternating ink / lime
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate(-Math.PI / 4);
      var step = W / 7;
      for (var i = -10; i < 10; i++) {
        ctx.fillStyle = (i % 2 === 0) ? INK : LIME;
        ctx.fillRect(i * step, -H, step, H * 3);
      }
      ctx.restore();
      // Blue dot accent
      ctx.fillStyle = BLUE;
      ctx.beginPath();
      ctx.arc(W * 0.72, H * 0.28, W * 0.09, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    } else if (kind === "grid") {
      // Halftone-ish grid of ink dots, a few popped to lime
      var cells = 7;
      var gap = W / cells;
      for (var r = 0; r < cells; r++) {
        for (var c = 0; c < cells; c++) {
          var px = gap * c + gap / 2;
          var py = gap * r + gap / 2;
          var radius = gap * 0.28;
          var pop = ((r + c) % 5 === 0);
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fillStyle = pop ? LIME : INK;
          ctx.fill();
          if (pop) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
        }
      }
    }
  }

  var canvases = document.querySelectorAll("canvas[data-pattern]");
  function drawAll() { canvases.forEach(drawPattern); }
  if (canvases.length) {
    drawAll();
    // Redraw on resize (debounced) to keep crisp; layout size unchanged so no shift.
    var t = null;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(drawAll, 200);
    });
  }
})();
