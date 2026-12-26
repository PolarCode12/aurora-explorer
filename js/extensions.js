/* =========================================================
   Aurora Explorer 2.0 — Extension navigation & shared hooks
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const ach = window.AURORA_ACH;
  const wrap = document.getElementById("nav-more");
  const toggle = document.getElementById("nav-more-btn");
  const menu = document.getElementById("nav-more-menu");

  /* ---------- Discover dropdown ---------- */
  function setOpen(open) {
    wrap.classList.toggle("is-open", open);
    menu.hidden = open ? false : true;
    toggle.setAttribute("aria-expanded", String(open));
  }

  if (wrap && toggle && menu) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(menu.hidden);
    });
    document.addEventListener("click", (e) => {
      if (window.innerWidth >= 1080 && !wrap.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && wrap.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      if (window.innerWidth >= 1080) setOpen(false);
    }));
    window.addEventListener("resize", () => {
      if (window.innerWidth < 1080) setOpen(false);
    });
  }

  /* ---------- Track visits to extension sections ---------- */
  const newSections = ["forecast", "explorer", "simulator", "wildlife", "achievements"];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) ach.trigger("section-viewed", { key: entry.target.id });
      });
    }, { threshold: 0.25 });
    newSections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  i18n.onChange(() => {
    if (toggle) toggle.textContent = t("ui.navDiscover");
  });
})();
