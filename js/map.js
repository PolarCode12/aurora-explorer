/* =========================================================
   Aurora Explorer — Interactive Lapland map
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const data = window.AURORA_DATA;
  const locations = data.locations;
  const svg = document.getElementById("aurora-map-svg");
  const oval = document.getElementById("aurora-oval");
  const kpSlider = document.getElementById("kp-slider");
  const kpValue = document.getElementById("kp-value");
  const kpStatus = document.getElementById("kp-status");
  const pins = Array.from(document.querySelectorAll(".map-pin"));
  const quickpicks = Array.from(document.querySelectorAll(".quickpick"));

  const el = {
    image: document.getElementById("location-image"),
    badge: document.getElementById("location-badge"),
    region: document.getElementById("location-region"),
    name: document.getElementById("location-name"),
    coords: document.getElementById("location-coords"),
    desc: document.getElementById("location-desc"),
    facts: document.getElementById("location-facts"),
    tip: document.getElementById("location-tip"),
    visKp: document.getElementById("visibility-kp"),
    visPill: document.getElementById("visibility-pill")
  };

  const BASE = { w: 800, h: 600 };
  let view = { x: 0, y: 0, w: 800, h: 600 };
  let selected = "akaslompolo";

  /* ---------- Visibility rating ---------- */
  function visibilityFor(kp, minKp) {
    const diff = kp - minKp;
    if (diff >= 2) return { level: "excellent", key: "map.excellent" };
    if (diff >= 0) return { level: "good", key: "map.good" };
    if (diff >= -2) return { level: "fair", key: "map.fair" };
    return { level: "low", key: "map.rare" };
  }

  function kpLevel(kp) {
    if (kp <= 1) return { level: "quiet", key: "map.kpQuiet" };
    if (kp <= 3) return { level: "active", key: "map.kpActive" };
    if (kp <= 5) return { level: "strong", key: "map.kpStrong" };
    return { level: "storm", key: "map.kpStorm" };
  }

  function updateKpDisplay() {
    const kp = Number(kpSlider.value);
    const status = kpLevel(kp);
    kpValue.textContent = "Kp " + kp;
    kpSlider.setAttribute("aria-valuetext", "Kp " + kp + " – " + t(status.key));
    kpStatus.textContent = t(status.key);
    kpStatus.dataset.level = status.level;
    oval.setAttribute("opacity", String(Math.min(1, 0.18 + kp * 0.09).toFixed(2)));
    el.visKp.textContent = "Kp " + kp;

    const vis = visibilityFor(kp, locations[selected].minKp);
    el.visPill.textContent = t(vis.key);
    el.visPill.dataset.level = vis.level;
  }

  function renderPinLabels() {
    pins.forEach((pin) => {
      const key = pin.dataset.location;
      pin.setAttribute("aria-label", t("map.pinAria", { name: t("locations." + key + ".name") }));
    });
  }

  /* ---------- Location selection ---------- */
  function selectLocation(key) {
    const loc = locations[key];
    const copy = i18n.t("locations." + key);
    if (!loc || !copy) return;
    selected = key;

    pins.forEach((pin) => {
      const active = pin.dataset.location === key;
      pin.classList.toggle("is-selected", active);
      pin.setAttribute("aria-pressed", String(active));
    });
    quickpicks.forEach((btn) => {
      const active = btn.dataset.location === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    el.image.src = data.asset(loc.image);
    el.image.alt = copy.alt;
    el.badge.textContent = t(key === "rovaniemi" ? "map.badgeArctic" : "map.badgeOval");
    el.region.textContent = copy.region;
    el.name.textContent = copy.name;
    el.coords.textContent = loc.coords;
    el.desc.textContent = copy.description;
    el.tip.textContent = copy.tip;
    el.facts.innerHTML = loc.factKeys
      .map(([labelKey, valueKey]) => '<div class="fact"><span>' + t("map." + labelKey) + "</span><strong>" + t("map." + valueKey) + "</strong></div>")
      .join("");
    updateKpDisplay();
  }

  pins.forEach((pin) => {
    pin.addEventListener("click", () => {
      if (suppressClick) return;
      selectLocation(pin.dataset.location);
    });
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectLocation(pin.dataset.location);
      }
    });
  });
  quickpicks.forEach((btn) => btn.addEventListener("click", () => selectLocation(btn.dataset.location)));
  kpSlider.addEventListener("input", updateKpDisplay);
  i18n.onChange(() => {
    renderPinLabels();
    selectLocation(selected);
  });

  /* ---------- Map zoom & pan ---------- */
  function applyView() {
    view.w = Math.min(BASE.w, Math.max(300, view.w));
    view.h = view.w * (BASE.h / BASE.w);
    view.x = Math.min(BASE.w - view.w, Math.max(0, view.x));
    view.y = Math.min(BASE.h - view.h, Math.max(0, view.y));
    svg.setAttribute("viewBox", [view.x, view.y, view.w, view.h].map((n) => n.toFixed(1)).join(" "));
  }

  function zoomBy(factor) {
    const cx = view.x + view.w / 2;
    const cy = view.y + view.h / 2;
    view.w *= factor;
    view.x = cx - view.w / 2;
    view.y = cy - view.h / 2;
    applyView();
  }

  document.getElementById("map-zoom-in").addEventListener("click", () => zoomBy(0.78));
  document.getElementById("map-zoom-out").addEventListener("click", () => zoomBy(1.28));
  document.getElementById("map-zoom-reset").addEventListener("click", () => {
    view = { x: 0, y: 0, w: BASE.w, h: BASE.h };
    applyView();
  });

  svg.addEventListener("keydown", (e) => {
    const step = view.w * 0.1;
    if (e.key === "+" || e.key === "=") { zoomBy(0.8); e.preventDefault(); }
    else if (e.key === "-" || e.key === "_") { zoomBy(1.25); e.preventDefault(); }
    else if (e.key === "0") { view = { x: 0, y: 0, w: BASE.w, h: BASE.h }; applyView(); e.preventDefault(); }
    else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      if (e.key === "ArrowLeft") view.x -= step;
      if (e.key === "ArrowRight") view.x += step;
      if (e.key === "ArrowUp") view.y -= step;
      if (e.key === "ArrowDown") view.y += step;
      applyView();
      e.preventDefault();
    }
  });

  let pointerDown = false;
  let dragging = false;
  let suppressClick = false;
  let startX = 0, startY = 0, startView = null;

  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    pointerDown = true;
    dragging = false;
    startX = e.clientX;
    startY = e.clientY;
    startView = { ...view };
  });

  window.addEventListener("pointermove", (e) => {
    if (!pointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!dragging && Math.hypot(dx, dy) > 5) {
      dragging = true;
      svg.classList.add("is-dragging");
    }
    if (dragging) {
      const scale = startView.w / (svg.clientWidth || 800);
      view.x = startView.x - dx * scale;
      view.y = startView.y - dy * scale;
      applyView();
    }
  });

  window.addEventListener("pointerup", () => {
    if (!pointerDown) return;
    pointerDown = false;
    svg.classList.remove("is-dragging");
    if (dragging) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
    }
    dragging = false;
  });

  /* ---------- Initial render ---------- */
  renderPinLabels();
  selectLocation("akaslompolo");
})();
