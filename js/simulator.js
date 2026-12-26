/* =========================================================
   Aurora Explorer 2.0 — Aurora Simulator (Canvas 2D)
   Adjustable curtains, colours, speed, intensity, stars
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const data = window.AURORA_DATA;
  const ach = window.AURORA_ACH;

  const canvas = document.getElementById("sim-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const viewport = document.getElementById("sim-viewport");
  const note = document.getElementById("sim-note");
  const colorsWrap = document.getElementById("sim-colors");
  const fullscreenBtn = document.getElementById("sim-fullscreen");

  const DEFAULTS = { intensity: 65, speed: 45, curtains: 4, stars: 130, palette: "classic" };
  let cfg = Object.assign({}, DEFAULTS);
  let stars = [];
  let W = 960;
  let H = 540;
  let time = 0;
  let lastFrame = 0;
  let rafId = null;
  let visible = true;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sliders = {
    intensity: document.getElementById("sim-intensity"),
    speed: document.getElementById("sim-speed"),
    curtains: document.getElementById("sim-curtains"),
    stars: document.getElementById("sim-stars")
  };
  const outputs = {
    intensity: document.getElementById("sim-intensity-out"),
    speed: document.getElementById("sim-speed-out"),
    curtains: document.getElementById("sim-curtains-out"),
    stars: document.getElementById("sim-stars-out")
  };

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgba(rgb, a) {
    return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")";
  }
  function palette(key) {
    return data.simPalettes.find((p) => p.key === key) || data.simPalettes[0];
  }

  function makeStars() {
    // Deterministic distribution so stars do not jump when count changes.
    let seed = 987654321;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    stars = [];
    for (let i = 0; i < cfg.stars; i++) {
      stars.push({
        x: rand(), y: rand() * 0.78,
        r: 0.4 + rand() * 1.35,
        phase: rand() * Math.PI * 2,
        alpha: 0.3 + rand() * 0.7
      });
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion || !visible) draw();
  }

  function drawSky() {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#030712");
    bg.addColorStop(0.62, "#07162c");
    bg.addColorStop(1, "#0c2138");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const pal = palette(cfg.palette);
    const glow = ctx.createRadialGradient(W * 0.5, H * 0.72, 0, W * 0.5, H * 0.72, W * 0.65);
    glow.addColorStop(0, rgba(hexToRgb(pal.stops[0]), 0.14 * (cfg.intensity / 100)));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    stars.forEach((s) => {
      const twinkle = reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(time * 1.6 + s.phase);
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(234,244,255," + (s.alpha * twinkle).toFixed(3) + ")";
      ctx.fill();
    });
  }

  function curtainWave(i, u, t) {
    const phase = i * 1.7;
    return Math.sin(u * 5.2 + t * 0.7 + phase) * 0.045 +
           Math.sin(u * 11.5 - t * 0.45 + phase * 1.4) * 0.022 +
           Math.cos(u * 2.1 + t * 0.25 + phase * 0.7) * 0.035;
  }

  function drawCurtains() {
    const pal = palette(cfg.palette);
    const c1 = hexToRgb(pal.stops[0]);
    const c2 = hexToRgb(pal.stops[1]);
    const c3 = hexToRgb(pal.stops[2]);
    const intensity = cfg.intensity / 100;
    const n = cfg.curtains;
    const steps = 48;
    const t = time * (0.25 + cfg.speed / 70);

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < n; i++) {
      const offset = (i / Math.max(1, n)) * 1.4 - 0.2;
      const center = W * (0.18 + ((offset + 0.2) * 0.62));
      const span = W * (0.42 + (i % 3) * 0.12);
      const left = center - span / 2;
      const topBase = H * (0.08 + (i % 3) * 0.055);
      const depth = H * (0.48 + (i % 4) * 0.065);
      const topPts = [];
      const botPts = [];

      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = left + u * span;
        const wave = curtainWave(i, u, t);
        const edgeFade = Math.sin(u * Math.PI);
        const height = depth * (0.55 + 0.45 * edgeFade) *
          (0.85 + 0.15 * Math.sin(u * 15 + t * 1.1 + i));
        const topY = topBase + wave * H * 2.2 + (1 - edgeFade) * H * 0.08;
        topPts.push({ x, y: topY });
        botPts.push({ x, y: Math.min(H * 0.9, topY + height) });
      }

      const grad = ctx.createLinearGradient(0, topBase, 0, topBase + depth * 1.25);
      const alpha = (0.14 + 0.22 * intensity) / Math.sqrt(n / 3);
      grad.addColorStop(0, rgba(c3, alpha * 0.08));
      grad.addColorStop(0.18, rgba(c3, alpha * 0.72));
      grad.addColorStop(0.5, rgba(c2, alpha));
      grad.addColorStop(0.82, rgba(c1, alpha * 0.65));
      grad.addColorStop(1, rgba(c1, 0));

      // Vertical strips with a sine fade at both ends avoid hard ribbon edges.
      ctx.fillStyle = grad;
      for (let s = 0; s < steps; s++) {
        const u = (s + 0.5) / steps;
        ctx.globalAlpha = Math.pow(Math.sin(u * Math.PI), 0.75);
        ctx.beginPath();
        ctx.moveTo(topPts[s].x, topPts[s].y);
        ctx.lineTo(topPts[s + 1].x, topPts[s + 1].y);
        ctx.lineTo(botPts[s + 1].x, botPts[s + 1].y);
        ctx.lineTo(botPts[s].x, botPts[s].y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Fine vertical ray structure typical of aurora curtains.
      const rays = 22;
      for (let r = 0; r <= rays; r++) {
        const idx = Math.round((r / rays) * steps);
        const top = topPts[idx];
        const bot = botPts[idx];
        const edgeFadeRay = Math.sin((r / rays) * Math.PI);
        const flicker = (0.55 + 0.45 * Math.sin(r * 2.3 + t * 2.2 + i * 3.1)) * edgeFadeRay;
        ctx.globalAlpha = flicker * 0.8;
        ctx.beginPath();
        ctx.moveTo(top.x, top.y + (bot.y - top.y) * 0.12);
        ctx.lineTo(top.x + 3, bot.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = W / 260;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawHorizon() {
    ctx.save();
    const far = ctx.createLinearGradient(0, H * 0.72, 0, H);
    far.addColorStop(0, "#081a2e");
    far.addColorStop(1, "#030912");
    ctx.fillStyle = far;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H * 0.86);
    ctx.lineTo(W * 0.12, H * 0.79);
    ctx.lineTo(W * 0.26, H * 0.85);
    ctx.lineTo(W * 0.42, H * 0.76);
    ctx.lineTo(W * 0.58, H * 0.84);
    ctx.lineTo(W * 0.76, H * 0.78);
    ctx.lineTo(W * 0.91, H * 0.85);
    ctx.lineTo(W, H * 0.81);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#030712";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H * 0.93);
    ctx.quadraticCurveTo(W * 0.22, H * 0.88, W * 0.45, H * 0.94);
    ctx.quadraticCurveTo(W * 0.72, H * 0.99, W, H * 0.9);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    drawSky();
    drawCurtains();
    drawHorizon();
  }

  function frame(now) {
    rafId = null;
    if (!visible || document.hidden) return;
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    time += dt * (0.2 + cfg.speed / 45);
    draw();
    if (!reducedMotion) rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (rafId !== null || !visible || document.hidden) return;
    lastFrame = 0;
    if (reducedMotion) { draw(); return; }
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    rafId = null;
  }

  function syncControls() {
    Object.keys(sliders).forEach((key) => {
      sliders[key].value = String(cfg[key]);
      outputs[key].textContent = (key === "intensity" || key === "speed")
        ? cfg[key] + " %" : String(cfg[key]);
    });
    colorsWrap.querySelectorAll(".sim-color-btn").forEach((btn) => {
      const active = btn.dataset.palette === cfg.palette;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function buildPaletteButtons() {
    colorsWrap.innerHTML = "";
    data.simPalettes.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-color-btn";
      btn.dataset.palette = p.key;
      btn.setAttribute("aria-pressed", "false");
      const sw = document.createElement("span");
      sw.className = "swatch";
      sw.style.background = p.swatch;
      sw.style.color = p.swatch;
      const label = document.createElement("span");
      label.textContent = t("sim.palette" + p.key.charAt(0).toUpperCase() + p.key.slice(1));
      btn.append(sw, label);
      btn.addEventListener("click", () => {
        cfg.palette = p.key;
        syncControls();
        if (reducedMotion) draw();
        ach.trigger("sim-adjust");
      });
      colorsWrap.appendChild(btn);
    });
  }

  Object.keys(sliders).forEach((key) => {
    sliders[key].addEventListener("input", () => {
      cfg[key] = Number(sliders[key].value);
      outputs[key].textContent = (key === "intensity" || key === "speed")
        ? cfg[key] + " %" : String(cfg[key]);
      if (key === "stars") makeStars();
      if (reducedMotion) draw();
    });
    sliders[key].addEventListener("change", () => ach.trigger("sim-adjust"));
  });

  document.getElementById("sim-reset").addEventListener("click", () => {
    cfg = Object.assign({}, DEFAULTS);
    makeStars();
    syncControls();
    if (reducedMotion) draw();
  });

  document.getElementById("sim-random").addEventListener("click", () => {
    cfg = {
      intensity: 25 + Math.floor(Math.random() * 76),
      speed: 10 + Math.floor(Math.random() * 86),
      curtains: 1 + Math.floor(Math.random() * 8),
      stars: 20 + Math.floor(Math.random() * 210),
      palette: data.simPalettes[Math.floor(Math.random() * data.simPalettes.length)].key
    };
    makeStars();
    syncControls();
    if (reducedMotion) draw();
    ach.trigger("sim-random");
  });

  function updateFullscreenLabel() {
    const isFull = document.fullscreenElement === viewport;
    fullscreenBtn.textContent = t(isFull ? "sim.exitFullscreen" : "sim.fullscreen");
  }
  fullscreenBtn.addEventListener("click", () => {
    if (document.fullscreenElement === viewport) {
      document.exitFullscreen?.();
    } else {
      viewport.requestFullscreen?.().catch(() => { /* fullscreen unsupported or denied */ });
    }
  });
  document.addEventListener("fullscreenchange", () => {
    updateFullscreenLabel();
    window.setTimeout(resize, 60);
  });

  i18n.onChange(() => {
    buildPaletteButtons();
    syncControls();
    updateFullscreenLabel();
    if (reducedMotion) note.hidden = false;
  });

  if (reducedMotion) {
    note.hidden = false;
    note.textContent = t("sim.reducedMotion");
  }

  buildPaletteButtons();
  makeStars();
  syncControls();
  resize();
  start();

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(viewport);
  else window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0.01 }).observe(canvas);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });
})();
