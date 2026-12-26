/* =========================================================
   Aurora Explorer 2.0 — Arctic Explorer Map
   Seven Lapland places, zoom/pan/touch, saved visits
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const data = window.AURORA_DATA;
  const places = data.explorer;
  const ach = window.AURORA_ACH;
  const VISITED_KEY = "aurora-explorer-visited-v1";
  const W = 800;
  const H = 620;
  const MIN_SCALE = 1;
  const MAX_SCALE = 3.4;

  const svg = document.getElementById("explorer-map-svg");
  if (!svg) return;
  const world = document.getElementById("explorer-world");
  const pinsGroup = document.getElementById("explorer-pins");
  const chipsWrap = document.getElementById("explorer-pins-list");
  const detail = {
    image: document.getElementById("explorer-image"),
    badge: document.getElementById("explorer-visited-badge"),
    region: document.getElementById("explorer-region"),
    name: document.getElementById("explorer-name"),
    description: document.getElementById("explorer-description"),
    facts: document.getElementById("explorer-facts"),
    activities: document.getElementById("explorer-activities"),
    aurora: document.getElementById("explorer-aurora"),
    meta: document.getElementById("explorer-meta"),
    visitBtn: document.getElementById("explorer-visit-btn")
  };

  let selected = places[0].key;
  let visited = loadVisited();
  let scale = 1;
  let tx = 0;
  let ty = 0;

  function loadVisited() {
    try {
      const raw = window.localStorage.getItem(VISITED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) return arr.filter((k) => places.some((p) => p.key === k));
    } catch (e) { /* storage unavailable */ }
    return [];
  }

  function saveVisited() {
    try { window.localStorage.setItem(VISITED_KEY, JSON.stringify(visited)); }
    catch (e) { /* storage unavailable — visits remain in memory */ }
  }

  function placeCopy(key, field) {
    return t("explorer.places." + key + "." + field);
  }

  function clampPan() {
    tx = Math.min(0, Math.max(W - W * scale, tx));
    ty = Math.min(0, Math.max(H - H * scale, ty));
  }

  function applyView() {
    clampPan();
    world.setAttribute("transform", "translate(" + tx.toFixed(2) + "," + ty.toFixed(2) + ") scale(" + scale.toFixed(3) + ")");
  }

  function zoomAt(nextScale, cx, cy) {
    const s = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
    if (s === scale) return;
    const ratio = s / scale;
    tx = cx - (cx - tx) * ratio;
    ty = cy - (cy - ty) * ratio;
    scale = s;
    if (scale === MIN_SCALE) { tx = 0; ty = 0; }
    applyView();
  }

  function resetView() {
    scale = 1; tx = 0; ty = 0;
    applyView();
  }

  /* ---------- Build pins & chips ---------- */
  function buildPins() {
    pinsGroup.innerHTML = "";
    chipsWrap.innerHTML = "";
    places.forEach((p) => {
      const name = placeCopy(p.key, "name");
      const pin = document.createElementNS("http://www.w3.org/2000/svg", "g");
      pin.setAttribute("class", "exp-pin");
      pin.setAttribute("data-key", p.key);
      pin.setAttribute("tabindex", "0");
      pin.setAttribute("role", "button");
      pin.setAttribute("aria-label", t("explorer.pinAria", { name }));
      pin.setAttribute("transform", "translate(" + p.x + "," + p.y + ")");

      const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      ring.setAttribute("class", "exp-ring");
      ring.setAttribute("r", "17");
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("class", "exp-dot");
      dot.setAttribute("r", "6");
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("class", "exp-label");
      label.setAttribute("x", String(p.label.dx));
      label.setAttribute("y", String(p.label.dy));
      label.setAttribute("text-anchor", p.label.anchor);
      label.textContent = name;
      pin.append(ring, dot, label);
      pin.addEventListener("click", () => { if (!dragMoved) selectPlace(p.key); });
      pin.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPlace(p.key);
        }
      });
      pinsGroup.appendChild(pin);

      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "exp-chip";
      chip.dataset.key = p.key;
      chip.textContent = name;
      chip.addEventListener("click", () => selectPlace(p.key));
      chipsWrap.appendChild(chip);
    });
    syncSelection();
  }

  function syncSelection() {
    pinsGroup.querySelectorAll(".exp-pin").forEach((pin) => {
      const key = pin.dataset.key;
      pin.classList.toggle("is-active", key === selected);
      pin.classList.toggle("is-visited", visited.includes(key));
      pin.setAttribute("aria-pressed", String(key === selected));
    });
    chipsWrap.querySelectorAll(".exp-chip").forEach((chip) => {
      const key = chip.dataset.key;
      chip.classList.toggle("is-active", key === selected);
      chip.classList.toggle("is-visited", visited.includes(key));
      chip.setAttribute("aria-pressed", String(key === selected));
    });
    document.getElementById("explorer-visited-count").textContent =
      t("explorer.visited", { count: visited.length });
  }

  function fillList(el, items) {
    el.innerHTML = "";
    (items || []).forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      el.appendChild(li);
    });
  }

  function renderDetail() {
    const p = places.find((x) => x.key === selected);
    if (!p) return;
    const isVisited = visited.includes(p.key);
    const name = placeCopy(p.key, "name");

    detail.image.src = data.asset(p.image);
    detail.image.alt = placeCopy(p.key, "imageAlt");
    detail.badge.hidden = !isVisited;
    detail.badge.textContent = t("explorer.visitedBadge");
    detail.region.textContent = placeCopy(p.key, "region");
    detail.name.textContent = name;
    detail.description.textContent = placeCopy(p.key, "description");
    fillList(detail.facts, placeCopy(p.key, "facts"));
    fillList(detail.activities, placeCopy(p.key, "activities"));
    detail.aurora.textContent = placeCopy(p.key, "aurora");
    detail.meta.textContent = t("explorer.coords") + ": " + p.coords +
      " · " + t("explorer.minKp", { kp: p.minKp });
    detail.visitBtn.textContent = isVisited
      ? "\u2713 " + t("explorer.visitedBadge")
      : t("explorer.markVisited");
    detail.visitBtn.classList.toggle("is-visited", isVisited);
    detail.visitBtn.setAttribute("aria-pressed", String(isVisited));
  }

  function selectPlace(key) {
    if (!places.some((p) => p.key === key)) return;
    selected = key;
    syncSelection();
    renderDetail();
  }

  detail.visitBtn.addEventListener("click", () => {
    const idx = visited.indexOf(selected);
    if (idx >= 0) {
      visited.splice(idx, 1);
    } else {
      visited.push(selected);
      ach.trigger("place-visited", { key: selected });
    }
    saveVisited();
    syncSelection();
    renderDetail();
  });

  /* ---------- Zoom / Pan / Touch ---------- */
  document.getElementById("explorer-zoom-in").addEventListener("click", () => zoomAt(scale * 1.35, W / 2, H / 2));
  document.getElementById("explorer-zoom-out").addEventListener("click", () => zoomAt(scale / 1.35, W / 2, H / 2));
  document.getElementById("explorer-zoom-reset").addEventListener("click", resetView);

  function svgCoords(clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H
    };
  }

  const pointers = new Map();
  let dragMoved = false;
  let lastPinchDist = 0;

  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    svg.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, svgCoords(e.clientX, e.clientY));
    dragMoved = false;
    svg.classList.add("is-dragging");
    lastPinchDist = 0;
  });

  svg.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const now = svgCoords(e.clientX, e.clientY);
    pointers.set(e.pointerId, now);

    if (pointers.size >= 2) {
      const pts = Array.from(pointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      if (lastPinchDist > 0 && dist > 0) {
        tx += mid.x - prev.x;
        ty += mid.y - prev.y;
        zoomAt(scale * (dist / lastPinchDist), mid.x, mid.y);
      }
      lastPinchDist = dist;
      dragMoved = true;
    } else {
      const dx = now.x - prev.x;
      const dy = now.y - prev.y;
      if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) dragMoved = true;
      if (dragMoved) {
        tx += dx;
        ty += dy;
        applyView();
      }
    }
  });

  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) lastPinchDist = 0;
    if (!pointers.size) svg.classList.remove("is-dragging");
    if (dragMoved) window.setTimeout(() => { dragMoved = false; }, 30);
  }
  svg.addEventListener("pointerup", endPointer);
  svg.addEventListener("pointercancel", endPointer);

  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const pt = svgCoords(e.clientX, e.clientY);
    zoomAt(scale * (e.deltaY < 0 ? 1.16 : 1 / 1.16), pt.x, pt.y);
  }, { passive: false });

  svg.addEventListener("keydown", (e) => {
    const step = 45;
    if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomAt(scale * 1.3, W / 2, H / 2); }
    else if (e.key === "-" || e.key === "_") { e.preventDefault(); zoomAt(scale / 1.3, W / 2, H / 2); }
    else if (e.key === "0") { e.preventDefault(); resetView(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); tx += step; applyView(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); tx -= step; applyView(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); ty += step; applyView(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); ty -= step; applyView(); }
  });

  i18n.onChange(() => {
    buildPins();
    renderDetail();
  });

  buildPins();
  renderDetail();
  applyView();
})();
