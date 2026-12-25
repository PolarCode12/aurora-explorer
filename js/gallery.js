/* =========================================================
   Aurora Explorer — Gallery & zoomable lightbox
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const data = window.AURORA_DATA;
  const items = data.gallery;
  const grid = document.getElementById("gallery-grid");
  const filterBar = document.getElementById("gallery-filters");
  const lightbox = document.getElementById("lightbox");
  const lbBackdrop = document.getElementById("lightbox-backdrop");
  const lbImage = document.getElementById("lightbox-image");
  const lbFrame = document.getElementById("lightbox-image-frame");
  const lbStage = document.getElementById("lightbox-stage");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbError = document.getElementById("lightbox-error");
  const lbThumbs = document.getElementById("lightbox-thumbs");
  const lbZoomLevel = document.getElementById("lightbox-zoom-level");
  const closeBtn = document.getElementById("lightbox-close");

  const copy = (item) => ({
    title: t("gallery.items." + item.key + ".title"),
    desc: t("gallery.items." + item.key + ".desc"),
    alt: t("gallery.items." + item.key + ".alt")
  });

  let currentList = items.map((_, i) => i);
  let currentFilter = "all";
  let currentPos = 0;
  let zoom = 1;
  let tx = 0, ty = 0;
  let lastFocused = null;

  /* ---------- Build gallery grid ---------- */
  function renderGrid() {
    grid.innerHTML = "";
    currentList.forEach((itemIndex, pos) => {
      const item = items[itemIndex];
      const text = copy(item);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item" + (currentFilter === "all" && pos === 0 ? " is-featured" : "");
      btn.setAttribute("aria-label", t("gallery.enlarge", { title: text.title }));

      const img = document.createElement("img");
      img.src = data.asset(item.src);
      img.alt = text.alt;
      img.loading = "lazy";
      img.decoding = "async";

      const zoomIcon = document.createElement("span");
      zoomIcon.className = "gallery-zoom";
      zoomIcon.setAttribute("aria-hidden", "true");
      zoomIcon.innerHTML = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.7"/><path d="M13.5 13.5 18 18M9 6.5v5M6.5 9h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

      const caption = document.createElement("span");
      caption.className = "gallery-caption";
      const strong = document.createElement("strong");
      strong.textContent = text.title;
      const span = document.createElement("span");
      span.textContent = text.desc;
      caption.append(strong, span);

      btn.append(img, zoomIcon, caption);
      btn.addEventListener("click", () => openLightbox(pos));
      grid.appendChild(btn);
    });
  }

  /* ---------- Category filters ---------- */
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    filterBar.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip === btn;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    const filter = btn.dataset.filter;
    currentFilter = filter;
    currentList = items.map((_, i) => i).filter((i) => filter === "all" || items[i].category === filter);
    renderGrid();
  });

  /* ---------- Zoom helpers ---------- */
  function applyTransform() {
    lbImage.style.transform = "translate(" + tx + "px, " + ty + "px) scale(" + zoom + ")";
    lbZoomLevel.textContent = Math.round(zoom * 100) + "%";
    lbFrame.classList.toggle("is-zoomed", zoom > 1);
  }

  function setZoom(value) {
    zoom = Math.min(3, Math.max(1, value));
    if (zoom === 1) { tx = 0; ty = 0; }
    applyTransform();
  }

  function resetZoom() { setZoom(1); }

  /* ---------- Lightbox rendering ---------- */
  function renderThumbs() {
    lbThumbs.innerHTML = "";
    currentList.forEach((itemIndex, pos) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = pos === currentPos ? "is-active" : "";
      btn.setAttribute("aria-label", t("ui.showImage", { title: copy(items[itemIndex]).title }));
      const img = document.createElement("img");
      img.src = data.asset(items[itemIndex].src);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      btn.appendChild(img);
      btn.addEventListener("click", () => showAt(pos));
      lbThumbs.appendChild(btn);
    });
  }

  function showAt(pos) {
    currentPos = (pos + currentList.length) % currentList.length;
    const item = items[currentList[currentPos]];
    const text = copy(item);
    lbError.textContent = t("errors.imageLoad");
    lbError.hidden = true;
    lbImage.src = data.asset(item.src);
    lbImage.alt = text.alt;
    lbTitle.textContent = text.title;
    lbDesc.textContent = text.desc;
    lbCounter.textContent = (currentPos + 1) + " / " + currentList.length;
    resetZoom();
    renderThumbs();
  }

  function openLightbox(pos) {
    lastFocused = document.activeElement;
    showAt(pos);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  lbImage.addEventListener("error", () => { lbError.hidden = false; });
  lbImage.addEventListener("load", () => { lbError.hidden = true; });

  /* ---------- Lightbox controls ---------- */
  document.getElementById("lightbox-prev").addEventListener("click", () => showAt(currentPos - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => showAt(currentPos + 1));
  document.getElementById("lightbox-zoom-in").addEventListener("click", () => setZoom(zoom + 0.5));
  document.getElementById("lightbox-zoom-out").addEventListener("click", () => setZoom(zoom - 0.5));
  document.getElementById("lightbox-zoom-reset").addEventListener("click", resetZoom);
  closeBtn.addEventListener("click", closeLightbox);
  lbBackdrop.addEventListener("click", closeLightbox);
  lbStage.addEventListener("click", (e) => {
    if (e.target === lbStage || e.target === lbFrame) closeLightbox();
  });

  lbImage.addEventListener("click", (e) => {
    e.stopPropagation();
    if (dragMoved) return;
    setZoom(zoom > 1 ? 1 : 2);
  });

  lbStage.addEventListener("wheel", (e) => {
    e.preventDefault();
    setZoom(zoom + (e.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  /* ---------- Drag to pan when zoomed ---------- */
  let panning = false, dragMoved = false, panStartX = 0, panStartY = 0, panOriginX = 0, panOriginY = 0;

  lbFrame.addEventListener("pointerdown", (e) => {
    if (zoom <= 1 || e.button !== 0) return;
    panning = true;
    dragMoved = false;
    panStartX = e.clientX;
    panStartY = e.clientY;
    panOriginX = tx;
    panOriginY = ty;
    lbFrame.classList.add("is-dragging");
    lbFrame.setPointerCapture(e.pointerId);
  });

  lbFrame.addEventListener("pointermove", (e) => {
    if (!panning) return;
    const dx = e.clientX - panStartX;
    const dy = e.clientY - panStartY;
    if (Math.hypot(dx, dy) > 4) dragMoved = true;
    const limit = (zoom - 1) * 320;
    tx = Math.min(limit, Math.max(-limit, panOriginX + dx));
    ty = Math.min(limit, Math.max(-limit, panOriginY + dy));
    applyTransform();
  });

  function endPan() {
    panning = false;
    lbFrame.classList.remove("is-dragging");
    setTimeout(() => { dragMoved = false; }, 0);
  }
  lbFrame.addEventListener("pointerup", endPan);
  lbFrame.addEventListener("pointercancel", endPan);

  /* ---------- Keyboard navigation ---------- */
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") { closeLightbox(); }
    else if (e.key === "ArrowLeft") { showAt(currentPos - 1); }
    else if (e.key === "ArrowRight") { showAt(currentPos + 1); }
    else if (e.key === "+" || e.key === "=") { setZoom(zoom + 0.5); }
    else if (e.key === "-" || e.key === "_") { setZoom(zoom - 0.5); }
    else if (e.key === "0") { resetZoom(); }
    else if (e.key === "Tab") {
      const focusables = Array.from(lightbox.querySelectorAll("button:not([disabled])"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !lightbox.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !lightbox.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  i18n.onChange(() => {
    lbError.textContent = t("errors.imageLoad");
    renderGrid();
    if (!lightbox.hidden) showAt(currentPos);
  });

  renderGrid();
})();
