/*
 * Seasonal Christmas & Winter Ice controller for download.bingwaflash.co.ke.
 * Set SEASONAL_CHRISTMAS_ENABLED = false after the holiday season to disable
 * all seasonal overlays, snowflakes, and CSS tokens cleanly.
 */
(function () {
  "use strict";

  var SEASONAL_CHRISTMAS_ENABLED = true;
  if (!SEASONAL_CHRISTMAS_ENABLED) return;

  var path = (window.location && window.location.pathname ? window.location.pathname : "/").toLowerCase();
  var level = path.indexOf("/tutorials") === 0 ? "subtle" : "medium";

  var root = document.documentElement;
  root.setAttribute("data-season", "christmas");
  root.setAttribute("data-season-level", level);

  var SVG_NS = "http://www.w3.org/2000/svg";

  function createSvgElement(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, String(attrs[key]));
      });
    }
    return el;
  }

  /* Inject ambient frost backdrop and header icicle/fairy-light garland. */
  function injectDecorations() {
    if (!document.body) return;

    if (!document.querySelector(".bf-xmas-backdrop")) {
      var backdrop = document.createElement("div");
      backdrop.className = "bf-xmas-backdrop";
      backdrop.setAttribute("aria-hidden", "true");
      document.body.insertBefore(backdrop, document.body.firstChild);
    }

    var header = document.querySelector("header.site-header");
    if (header && !header.querySelector(".bf-xmas-garland")) {
      var garland = document.createElement("div");
      garland.className = "bf-xmas-garland";
      garland.setAttribute("aria-hidden", "true");

      var icicleSvg = createSvgElement("svg", {
        class: "bf-xmas-icicles",
        viewBox: "0 0 600 14",
        preserveAspectRatio: "none"
      });
      icicleSvg.appendChild(createSvgElement("path", {
        d: "M0,0 L16,0 L10,11 L5,0 L34,0 L28,7 L23,0 L58,0 L50,13 L43,0 L86,0 L80,8 L74,0 L118,0 L110,12 L103,0 L146,0 L140,7 L134,0 L180,0 L172,13 L165,0 L212,0 L206,8 L200,0 L248,0 L240,12 L233,0 L282,0 L276,7 L270,0 L318,0 L310,13 L303,0 L350,0 L344,8 L338,0 L386,0 L378,12 L371,0 L420,0 L414,7 L408,0 L456,0 L448,13 L441,0 L490,0 L484,8 L478,0 L526,0 L518,12 L511,0 L562,0 L556,7 L550,0 L600,0 L592,10 L585,0 Z"
      }));
      garland.appendChild(icicleSvg);

      var lights = document.createElement("div");
      lights.className = "bf-xmas-lights";
      var palette = ["ice", "gold", "red", "green"];
      var count = window.innerWidth < 540 ? 10 : 18;
      for (var i = 0; i < count; i++) {
        var bulb = document.createElement("span");
        bulb.className = "bf-xmas-bulb bf-xmas-bulb--" + palette[i % palette.length];
        lights.appendChild(bulb);
      }
      garland.appendChild(lights);
      header.appendChild(garland);
    }
  }

  /* Canvas falling snow, rotating 6-arm ice crystals, and frost sparkles. */
  function initSnowCanvas() {
    if (!document.body || document.getElementById("bf-snow-canvas")) return;

    var canvas = document.createElement("canvas");
    canvas.id = "bf-snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var particles = [];
    var rafId = 0;
    var lastTime = 0;
    var resizeTimer = 0;

    var motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var reducedMotion = motionQuery ? motionQuery.matches : false;

    function isLightMode() {
      return root.getAttribute("data-theme") === "light";
    }

    function targetParticleCount() {
      var narrow = width < 640;
      if (level === "medium") return narrow ? 26 : 44;
      return narrow ? 14 : 24;
    }

    function createParticle(randomY) {
      var roll = Math.random();
      var kind = roll < 0.2 ? "crystal" : (roll < 0.32 ? "sparkle" : "snow");
      var depth = 0.45 + Math.random() * 0.75;

      return {
        kind: kind,
        x: Math.random() * Math.max(width, 320),
        y: randomY ? Math.random() * Math.max(height, 480) : -14 - Math.random() * 40,
        size: kind === "crystal" ? (4.5 + Math.random() * 4) * depth : (kind === "sparkle" ? 2.4 + Math.random() * 2 : (1.5 + Math.random() * 2.5) * depth),
        vy: 18 + Math.random() * 26 * depth,
        vx: (Math.random() - 0.5) * 14,
        swayAmp: 8 + Math.random() * 16,
        swayFreq: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.65,
        alpha: 0.35 + Math.random() * 0.48,
        tone: Math.random()
      };
    }

    function populateParticles() {
      var count = targetParticleCount();
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push(createParticle(true));
      }
    }

    function resizeCanvas() {
      width = window.innerWidth || document.documentElement.clientWidth || 360;
      height = window.innerHeight || document.documentElement.clientHeight || 640;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populateParticles();
    }

    function drawCrystal(p, color) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, p.size * 0.16);
      ctx.lineCap = "round";
      var r = p.size;
      for (var arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * arm);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(-r * 0.25, -r * 0.78);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(r * 0.25, -r * 0.78);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawSparkle(p, color) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = color;
      var s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.35, -s * 0.35);
      ctx.lineTo(s, 0);
      ctx.lineTo(s * 0.35, s * 0.35);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.35, s * 0.35);
      ctx.lineTo(-s, 0);
      ctx.lineTo(-s * 0.35, -s * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function particleColor(p, light) {
      var a = p.alpha;
      if (light) {
        if (p.kind === "sparkle" && p.tone > 0.85) return "rgba(217, 119, 6, " + (a * 0.72).toFixed(2) + ")";
        if (p.kind === "crystal") return "rgba(2, 132, 199, " + (a * 0.72).toFixed(2) + ")";
        return "rgba(14, 165, 233, " + (a * 0.58).toFixed(2) + ")";
      }
      if (p.kind === "sparkle" && p.tone > 0.88) return "rgba(250, 204, 21, " + (a * 0.85).toFixed(2) + ")";
      if (p.kind === "crystal") return "rgba(186, 230, 253, " + (a * 0.88).toFixed(2) + ")";
      return "rgba(255, 255, 255, " + (a * 0.82).toFixed(2) + ")";
    }

    function renderFrame(dt, elapsedSec) {
      ctx.clearRect(0, 0, width, height);
      var light = isLightMode();

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (dt > 0) {
          p.y += p.vy * dt;
          p.x += (p.vx + Math.sin(elapsedSec * p.swayFreq + p.phase) * p.swayAmp) * dt;
          p.rot += p.rotSpeed * dt;

          if (p.y > height + 20) {
            particles[i] = createParticle(false);
            p = particles[i];
          } else if (p.x < -20) {
            p.x = width + 18;
          } else if (p.x > width + 20) {
            p.x = -18;
          }
        }

        var color = particleColor(p, light);
        if (p.kind === "crystal") {
          drawCrystal(p, color);
        } else if (p.kind === "sparkle") {
          drawSparkle(p, color);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function step(now) {
      if (reducedMotion || document.hidden) {
        rafId = 0;
        return;
      }
      if (!lastTime) lastTime = now;
      var dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(dt, now / 1000);
      rafId = window.requestAnimationFrame(step);
    }

    function startOrDraw() {
      stopLoop();
      lastTime = 0;
      if (reducedMotion) {
        renderFrame(0, 0);
        return;
      }
      if (!document.hidden) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    resizeCanvas();
    startOrDraw();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopLoop();
      } else {
        startOrDraw();
      }
    });

    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeCanvas();
        if (reducedMotion) renderFrame(0, 0);
      }, 150);
    });

    if (window.MutationObserver) {
      var themeObserver = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          if (mutations[i].attributeName === "data-theme" && reducedMotion) {
            renderFrame(0, 0);
            break;
          }
        }
      });
      themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    }

    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener("change", function (event) {
        reducedMotion = event.matches;
        startOrDraw();
      });
    }
  }

  function boot() {
    injectDecorations();
    initSnowCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
