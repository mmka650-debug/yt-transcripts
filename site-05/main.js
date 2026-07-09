/* =====================================================================
   Jannat Barbers — main.js
   - Living background: WebGL fragment shader -> Canvas 2D -> CSS gradient
   - Scroll reveal, mouse parallax, 3D-tilt cards, magnetic buttons
   - Generative decorative gallery
   All vanilla JS. No external dependencies. Zero console errors offline.
   ===================================================================== */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ------------------------------------------------------------------ *
   * 0. Small utilities
   * ------------------------------------------------------------------ */
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  // Current-year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------ *
   * 1. Living background — fallback ladder
   * ------------------------------------------------------------------ */
  var bg = document.querySelector(".bg");
  var canvas = document.getElementById("aurora");

  function useCssFallback() {
    if (bg) bg.classList.add("bg--css");
    if (canvas) canvas.style.display = "none";
  }

  // Reduced motion -> static CSS gradient (no animation, no canvas cost).
  if (prefersReduced || !canvas) {
    useCssFallback();
  } else {
    var started = startWebGL(canvas);
    if (!started) {
      var started2 = startCanvas2D(canvas);
      if (!started2) useCssFallback();
    }
  }

  /* ---------- Tier 1: WebGL fragment shader aurora ---------- */
  function startWebGL(cv) {
    var gl;
    try {
      var opts = { antialias: false, alpha: true, depth: false, stencil: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: false };
      gl = cv.getContext("webgl", opts) || cv.getContext("experimental-webgl", opts);
    } catch (e) { gl = null; }
    if (!gl) return false;

    var vertSrc =
      "attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}";

    // Aurora / liquid flow field. Layered domain-warped simplex-ish noise.
    var fragSrc = [
      "precision highp float;",
      "uniform vec2  u_res;",
      "uniform float u_time;",
      "uniform vec2  u_mouse;",   // 0..1
      "uniform float u_scroll;",  // 0..1
      // hash + value noise
      "float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
      "float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);",
      "float a=hash(i);float b=hash(i+vec2(1.0,0.0));float c=hash(i+vec2(0.0,1.0));float d=hash(i+vec2(1.0,1.0));",
      "return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}",
      "float fbm(vec2 p){float v=0.0;float a=0.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);",
      "for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=0.5;}return v;}",
      "void main(){",
      "  vec2 uv=gl_FragCoord.xy/u_res.xy;",
      "  vec2 aspect=vec2(u_res.x/u_res.y,1.0);",
      "  vec2 st=uv*aspect;",
      "  float t=u_time*0.05;",
      // mouse + scroll gentle influence
      "  vec2 mo=(u_mouse-0.5)*0.35;",
      "  st+=mo;",
      "  st.y+=u_scroll*0.35;",
      // domain warp
      "  vec2 q=vec2(fbm(st+t),fbm(st+vec2(5.2,1.3)-t));",
      "  vec2 r=vec2(fbm(st+2.0*q+vec2(1.7,9.2)+0.15*t),fbm(st+2.0*q+vec2(8.3,2.8)-0.12*t));",
      "  float f=fbm(st+2.0*r);",
      // palette: deep space -> violet -> teal -> rose
      "  vec3 base=vec3(0.039,0.027,0.075);",   // #0a0713
      "  vec3 violet=vec3(0.663,0.545,1.0);",   // #a98bff
      "  vec3 teal=vec3(0.357,0.878,0.816);",   // #5be0d0
      "  vec3 rose=vec3(1.0,0.607,0.768);",     // #ff9bc4
      "  vec3 col=base;",
      "  col=mix(col,violet,clamp(f*1.15,0.0,1.0));",
      "  col=mix(col,teal,clamp(r.x*0.9,0.0,1.0)*0.65);",
      "  col=mix(col,rose,clamp(q.y*0.8,0.0,1.0)*0.35);",
      // luminous ridges
      "  float glow=pow(clamp(f,0.0,1.0),2.5);",
      "  col+=violet*glow*0.35;",
      // vignette to keep edges deep
      "  float vig=smoothstep(1.25,0.25,length(uv-0.5));",
      "  col*=mix(0.55,1.05,vig);",
      // subtle dither to fight banding
      "  float dith=(hash(gl_FragCoord.xy)-0.5)/255.0;",
      "  col+=dith;",
      "  gl_FragColor=vec4(col,1.0);",
      "}"
    ].join("\n");

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
      return s;
    }

    var vs = compile(gl.VERTEX_SHADER, vertSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return false;

    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);

    // Full-screen triangle
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(prog, "u_res");
    var uTime = gl.getUniformLocation(prog, "u_time");
    var uMouse = gl.getUniformLocation(prog, "u_mouse");
    var uScroll = gl.getUniformLocation(prog, "u_scroll");

    var dpr = 1, mouse = { x: 0.5, y: 0.5 }, tMouse = { x: 0.5, y: 0.5 }, scroll = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.25 : 1.75);
      var w = Math.floor(cv.clientWidth * dpr);
      var h = Math.floor(cv.clientHeight * dpr);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w; cv.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    window.addEventListener("resize", resize, { passive: true });

    if (!isTouch) {
      window.addEventListener("mousemove", function (e) {
        tMouse.x = e.clientX / window.innerWidth;
        tMouse.y = 1 - e.clientY / window.innerHeight;
      }, { passive: true });
    }
    window.addEventListener("scroll", function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      scroll = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    }, { passive: true });

    resize();
    cv.classList.add("is-live");

    var start = performance.now();
    var running = true;
    var visible = true;
    var raf = 0;

    function frame(now) {
      if (!running) return;
      // ease mouse
      mouse.x += (tMouse.x - mouse.x) * 0.05;
      mouse.y += (tMouse.y - mouse.y) * 0.05;
      var elapsed = (now - start) / 1000;
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, scroll);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }

    function play() { if (!running && visible) { running = true; start = performance.now() - 0; raf = requestAnimationFrame(frame); } }
    function pause() { running = false; if (raf) cancelAnimationFrame(raf); }

    // Pause when tab hidden or hero off-screen
    document.addEventListener("visibilitychange", function () {
      visible = !document.hidden;
      if (document.hidden) pause(); else play();
    });

    // IntersectionObserver: pause when background not in view (it's fixed & full-viewport,
    // so observe the hero region as a proxy for "on screen").
    var hero = document.querySelector(".hero");
    if (hero && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        // Background is fixed full-screen; keep running while any early section is near.
        var anyVisible = entries.some(function (en) { return en.isIntersecting; });
        if (anyVisible) { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
        else { running = false; if (raf) cancelAnimationFrame(raf); }
      }, { rootMargin: "200px" });
      // observe first two sections so it stops well below the fold
      io.observe(hero);
      var pos = document.getElementById("positioning");
      if (pos) io.observe(pos);
      var svc = document.getElementById("services");
      if (svc) io.observe(svc);
    }

    raf = requestAnimationFrame(frame);
    return true;
  }

  /* ---------- Tier 2: Canvas 2D animated aurora ---------- */
  function startCanvas2D(cv) {
    var ctx;
    try { ctx = cv.getContext("2d"); } catch (e) { ctx = null; }
    if (!ctx) return false;

    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    var W = 0, H = 0;
    var blobs = [
      { c: "rgba(169,139,255,0.55)", x: 0.25, y: 0.25, r: 0.55, sx: 0.00007, sy: 0.00005, px: 0, py: 0 },
      { c: "rgba(91,224,208,0.42)",  x: 0.75, y: 0.30, r: 0.50, sx: -0.00006, sy: 0.00008, px: 1000, py: 500 },
      { c: "rgba(255,155,196,0.35)", x: 0.55, y: 0.80, r: 0.60, sx: 0.00005, sy: -0.00006, px: 2000, py: 1500 }
    ];

    function resize() {
      W = cv.width = Math.floor(cv.clientWidth * dpr);
      H = cv.height = Math.floor(cv.clientHeight * dpr);
    }
    window.addEventListener("resize", resize, { passive: true });
    resize();
    cv.classList.add("is-live");

    var running = true, raf = 0;

    function draw(now) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      // deep base
      ctx.fillStyle = "#0a0713";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < blobs.length; i++) {
        var b = blobs[i];
        var cx = (b.x + 0.18 * Math.sin(now * b.sx + b.px)) * W;
        var cy = (b.y + 0.18 * Math.cos(now * b.sy + b.py)) * H;
        var rad = b.r * Math.min(W, H);
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, b.c);
        g.addColorStop(1, "rgba(10,7,19,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { running = false; if (raf) cancelAnimationFrame(raf); }
      else if (!running) { running = true; raf = requestAnimationFrame(draw); }
    });

    raf = requestAnimationFrame(draw);
    return true;
  }

  /* ------------------------------------------------------------------ *
   * 2. Scroll reveal
   * ------------------------------------------------------------------ */
  (function () {
    var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------------------------ *
   * 3. Hero mouse parallax (layered)
   * ------------------------------------------------------------------ */
  (function () {
    if (prefersReduced || isTouch) return;
    var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    if (!layers.length) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    window.addEventListener("mousemove", function (e) {
      tx = (e.clientX / window.innerWidth - 0.5);
      ty = (e.clientY / window.innerHeight - 0.5);
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    function loop() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      layers.forEach(function (el) {
        var d = parseFloat(el.getAttribute("data-parallax")) || 0.1;
        el.style.transform = "translate3d(" + (-cx * d * 60) + "px," + (-cy * d * 60) + "px,0)";
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop);
      else raf = 0;
    }
  })();

  /* ------------------------------------------------------------------ *
   * 4. 3D tilt on glass cards
   * ------------------------------------------------------------------ */
  (function () {
    if (prefersReduced || isTouch) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll(".tilt"));
    cards.forEach(function (card) {
      var glow = card.querySelector(".card__glow");
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 8;   // rotateX
        var ry = (px - 0.5) * 8;   // rotateY
        card.style.transform = "perspective(800px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateZ(0)";
        if (glow) { glow.style.setProperty("--mx", (px * 100) + "%"); glow.style.setProperty("--my", (py * 100) + "%"); }
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  })();

  /* ------------------------------------------------------------------ *
   * 5. Magnetic buttons
   * ------------------------------------------------------------------ */
  (function () {
    if (prefersReduced || isTouch) return;
    var mags = Array.prototype.slice.call(document.querySelectorAll(".magnetic"));
    mags.forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var mx = e.clientX - (r.left + r.width / 2);
        var my = e.clientY - (r.top + r.height / 2);
        el.style.transform = "translate(" + (mx * 0.25) + "px," + (my * 0.35) + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  })();

  /* ------------------------------------------------------------------ *
   * 6. Generative decorative gallery (canvas orbs)
   * ------------------------------------------------------------------ */
  (function () {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;

    var palettes = [
      ["#a98bff", "#5be0d0", "#0a0713"],
      ["#ff9bc4", "#a98bff", "#140a24"],
      ["#5be0d0", "#b9a6ff", "#0a0713"],
      ["#b9a6ff", "#ff9bc4", "#140a24"]
    ];

    function makePanel(seed, pal) {
      var wrap = document.createElement("div");
      wrap.className = "gallery__panel";
      var c = document.createElement("canvas");
      var S = 480;
      c.width = S; c.height = Math.round(S * 1.25);
      wrap.appendChild(c);
      var ctx = c.getContext("2d");
      if (!ctx) return wrap;

      var W = c.width, H = c.height;
      // deep base
      var bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, pal[2]); bg.addColorStop(1, "#0a0713");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // seeded pseudo-random
      var s = seed * 9301 + 49297;
      function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }

      // orbs (additive)
      ctx.globalCompositeOperation = "lighter";
      var n = 5 + Math.floor(rnd() * 4);
      for (var i = 0; i < n; i++) {
        var x = rnd() * W, y = rnd() * H;
        var rad = (0.18 + rnd() * 0.4) * W;
        var col = pal[i % 2];
        var g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, hexA(col, 0.55));
        g.addColorStop(1, hexA(col, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      }

      // thin luminous strands
      ctx.globalCompositeOperation = "screen";
      ctx.lineWidth = 1.2;
      for (var k = 0; k < 3; k++) {
        ctx.beginPath();
        var yy = rnd() * H;
        ctx.moveTo(0, yy);
        for (var xx = 0; xx <= W; xx += 24) {
          yy += (rnd() - 0.5) * 60;
          ctx.lineTo(xx, yy);
        }
        ctx.strokeStyle = hexA(pal[k % 2], 0.35);
        ctx.stroke();
      }

      // grain
      ctx.globalCompositeOperation = "source-over";
      var img = ctx.getImageData(0, 0, W, H);
      var d = img.data;
      for (var p = 0; p < d.length; p += 4) {
        var nz = (Math.random() - 0.5) * 12;
        d[p] += nz; d[p + 1] += nz; d[p + 2] += nz;
      }
      ctx.putImageData(img, 0, 0);

      return wrap;
    }

    function hexA(hex, a) {
      var h = hex.replace("#", "");
      var r = parseInt(h.substring(0, 2), 16);
      var g = parseInt(h.substring(2, 4), 16);
      var b = parseInt(h.substring(4, 6), 16);
      return "rgba(" + r + "," + g + "," + b + "," + a + ")";
    }

    var count = 4;
    for (var i = 0; i < count; i++) {
      grid.appendChild(makePanel(i + 1, palettes[i % palettes.length]));
    }
  })();

})();
