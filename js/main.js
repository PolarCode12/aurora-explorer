/* =========================================================
   Aurora Explorer — Core UI (navigation, reveals, science)
   ========================================================= */
(function () {
  "use strict";

  const data = window.AURORA_DATA;
  const i18n = window.AURORA_I18N;
  const t = i18n.t;

  i18n.init();

  /* ---------- Language switcher ---------- */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => i18n.setLang(btn.dataset.lang));
  });

  /* ---------- Header state & active navigation ---------- */
  const header = document.getElementById("site-header");
  const nav = document.getElementById("primary-nav");
  const navToggle = document.getElementById("nav-toggle");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = ["home", "map", "science", "gallery", "quiz", "game",
    "forecast", "explorer", "simulator", "wildlife", "achievements"]
    .map((id) => document.getElementById(id));
  const navMore = document.getElementById("nav-more");
  const newSectionIds = ["forecast", "explorer", "simulator", "wildlife", "achievements"];

  function closeMenu() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", t("ui.navOpen"));
    navBackdrop.hidden = true;
    header.classList.remove("is-menu-open");
  }

  function toggleMenu() {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", t(open ? "ui.navClose" : "ui.navOpen"));
    navBackdrop.hidden = !open;
    header.classList.toggle("is-menu-open", open);
  }

  navToggle.addEventListener("click", toggleMenu);
  navBackdrop.addEventListener("click", closeMenu);
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1079 && nav.classList.contains("is-open")) closeMenu();
  });
  i18n.onChange(() => {
    navToggle.setAttribute("aria-label", t(nav.classList.contains("is-open") ? "ui.navClose" : "ui.navOpen"));
  });

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      const pos = window.scrollY + header.offsetHeight + 120;
      let activeId = "home";
      sections.forEach((section) => {
        if (section && section.offsetTop <= pos) activeId = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        activeId = "achievements";
      }
      navLinks.forEach((link) => link.classList.toggle("is-active", link.dataset.nav === activeId));
      if (navMore) navMore.classList.toggle("is-active", newSectionIds.includes(activeId));
      scrollTicking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Science: interactive steps & diagram ---------- */
  const stepButtons = Array.from(document.querySelectorAll(".science-step"));
  const explainBox = document.getElementById("science-explain");
  const diagramParts = Array.from(document.querySelectorAll(".sci-part"));
  let activeStep = 0;

  function showStep(index) {
    activeStep = index;
    stepButtons.forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });
    explainBox.setAttribute("aria-labelledby", "science-step-" + index);
    explainBox.innerHTML = "<h4>" + t("science.step" + index + "Title") + "</h4>" + t("science.step" + index + "Html");
    diagramParts.forEach((part) => {
      const p = Number(part.dataset.part);
      part.classList.toggle("is-highlight", p === index);
      part.classList.toggle("is-past", p < index);
    });
  }

  stepButtons.forEach((btn) => btn.addEventListener("click", () => showStep(Number(btn.dataset.step))));
  const stepList = document.querySelector(".science-steps");
  stepList.addEventListener("keydown", (e) => {
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (activeStep + 1) % stepButtons.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (activeStep - 1 + stepButtons.length) % stepButtons.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = stepButtons.length - 1;
    if (next !== null) {
      e.preventDefault();
      showStep(next);
      stepButtons[next].focus();
    }
  });
  i18n.onChange(() => showStep(activeStep));
  showStep(0);

  /* ---------- Science: colour cards ---------- */
  const colorGrid = document.getElementById("color-grid");
  function renderColors() {
    colorGrid.innerHTML = "";
    data.colors.forEach((c) => {
      const card = document.createElement("article");
      card.className = "color-card";
      const prefix = "science." + c.key;
      const swatch = document.createElement("div");
      swatch.className = "color-swatch";
      swatch.style.background = c.swatch;
      swatch.style.color = c.swatch;
      const h4 = document.createElement("h4");
      h4.textContent = t(prefix + "Name");
      const alt = document.createElement("p");
      alt.className = "color-altitude";
      alt.textContent = t(prefix + "Altitude") + " · " + t(prefix + "Meta");
      const p = document.createElement("p");
      p.textContent = t(prefix + "Text");
      card.append(swatch, h4, alt, p);
      colorGrid.appendChild(card);
    });
  }
  i18n.onChange(renderColors);
  renderColors();

  /* ---------- Image credits in footer ---------- */
  const credits = document.createElement("details");
  credits.className = "credits";
  const summary = document.createElement("summary");
  const list = document.createElement("ul");
  data.credits.forEach(([title, author, license, url]) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = title;
    li.append(link, document.createTextNode(" — " + author + " (" + license + ")"));
    list.appendChild(li);
  });
  credits.append(summary, list);
  document.querySelector(".footer-bottom").after(credits);
  function renderCredits() { summary.textContent = t("ui.creditsSummary"); }
  i18n.onChange(renderCredits);
  renderCredits();

  /* ---------- Back to top ---------- */
  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
