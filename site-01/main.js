/* =========================================================================
   Jannat Barbers — interaction layer
   - Scroll progress line
   - Header condense on scroll
   - Mobile nav toggle
   - IntersectionObserver on-scroll reveals (staggered)
   - Subtle parallax (scroll + mouse) on the hero wordmark
   - Canvas ambient golden glow (respects prefers-reduced-motion)
   All self-contained. No external dependencies.
   ========================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Current year in footer ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- Scroll progress + header state ---- */
  var bar = document.getElementById("scrollBar");
  var header = document.getElementById("siteHeader");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var doc = document.documentElement;
      var scrollTop = doc.scrollTop || document.body.scrollTop;
      var height = doc.scrollHeight - doc.clientHeight;
      var pct = height > 0 ? (scrollTop / height) * 100 : 0;
      if (bar) bar.style.width = pct.toFixed(2) + "%";
      if (header) header.classList.toggle("is-scrolled", scrollTop > 24);

      // Hero parallax tied to scroll
      if (!reduceMotion && heroWord && scrollTop < window.innerHeight) {
        heroWord.style.transform = "translateY(" + (scrollTop * 0.18).toFixed(1) + "px)";
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav ---- */
  var toggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      mobileNav.hidden = open;
    });
    // Close on link click
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        mobileNav.hidden = true;
      });
    });
  }

  /* ---- On-scroll reveals (staggered within a shared parent) ---- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // Stagger siblings that share the same parent
        var siblings = Array.prototype.slice.call(el.parentElement.querySelectorAll(":scope > [data-reveal]"));
        var idx = siblings.indexOf(el);
        var delay = idx > 0 ? Math.min(idx, 8) * 80 : 0;
        el.style.transitionDelay = delay + "ms";
        el.classList.add("is-visible");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Hero mouse parallax ---- */
  var heroWord = document.querySelector(".hero-word");
  var hero = document.querySelector(".hero");
  if (heroWord && hero && !reduceMotion) {
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      heroWord.style.setProperty("--mx", (dx * 14).toFixed(1) + "px");
      heroWord.style.setProperty("--my", (dy * 10).toFixed(1) + "px");
      // Compose mouse offset via translate; scroll handled separately, so keep light
      heroWord.style.transform = "translate(" + (dx * 14).toFixed(1) + "px," + (dy * 10).toFixed(1) + "px)";
    });
    hero.addEventListener("mouseleave", function () {
      heroWord.style.transform = "translate(0,0)";
    });
  }

  /* ---- Canvas ambient glow ---- */
  var canvas = document.getElementById("heroCanvas");
  if (canvas && canvas.getContext && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0;

    // Drifting soft golden orbs
    var orbs = [
      { x: 0.30, y: 0.35, r: 0.42, hue: "239,217,161", a: 0.16, sx: 0.00006, sy: 0.00004, px: 0, py: 0 },
      { x: 0.70, y: 0.60, r: 0.50, hue: "201,162,75", a: 0.14, sx: -0.00005, sy: 0.00006, px: 2, py: 1 },
      { x: 0.50, y: 0.80, r: 0.38, hue: "201,162,75", a: 0.10, sx: 0.00004, sy: -0.00005, px: 4, py: 3 }
    ];

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    var t = 0;
    var running = true;

    function draw() {
      if (!running) return;
      t += 1;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < orbs.length; i++) {
        var o = orbs[i];
        // gentle drift via sine so orbs breathe rather than wander off
        var cx = (o.x + Math.sin(t * o.sx + o.px) * 0.06) * W;
        var cy = (o.y + Math.cos(t * o.sy + o.py) * 0.06) * H;
        var rad = o.r * Math.min(W, H);
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, "rgba(" + o.hue + "," + o.a + ")");
        g.addColorStop(1, "rgba(" + o.hue + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);

    // Pause when tab hidden to save cycles
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(draw);
    });
  }
})();
