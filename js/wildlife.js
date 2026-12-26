/* =========================================================
   Aurora Explorer 2.0 — Arctic Wildlife
   Eight local Wikimedia Commons portraits + full credits
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const data = window.AURORA_DATA;
  const ach = window.AURORA_ACH;
  const grid = document.getElementById("wildlife-grid");
  if (!grid) return;

  const modal = document.getElementById("wildlife-modal");
  const fields = {
    img: document.getElementById("wildlife-modal-img"),
    name: document.getElementById("wildlife-modal-name"),
    latin: document.getElementById("wildlife-modal-latin"),
    latinName: document.getElementById("wildlife-modal-latin-name"),
    desc: document.getElementById("wildlife-modal-desc"),
    habitat: document.getElementById("wildlife-modal-habitat"),
    diet: document.getElementById("wildlife-modal-diet"),
    traits: document.getElementById("wildlife-modal-traits"),
    fact: document.getElementById("wildlife-modal-fact"),
    credit: document.getElementById("wildlife-modal-credit")
  };
  const closeBtn = document.getElementById("wildlife-modal-close");
  let activeKey = null;
  let lastOpener = null;

  function animalCopy(key, field) {
    return t("wildlife.animals." + key + "." + field);
  }

  function renderGrid() {
    grid.innerHTML = "";
    data.wildlife.forEach((animal) => {
      const name = animalCopy(animal.key, "name");
      const card = document.createElement("button");
      card.type = "button";
      card.className = "wildlife-card";
      card.dataset.key = animal.key;
      card.setAttribute("aria-label", t("wildlife.openProfile", { name }));

      const img = document.createElement("img");
      img.src = animal.image;
      img.alt = animalCopy(animal.key, "imageAlt");
      img.loading = "lazy";
      img.decoding = "async";

      const body = document.createElement("span");
      body.className = "wildlife-card-body";
      const strong = document.createElement("strong");
      strong.textContent = name;
      const latin = document.createElement("small");
      latin.className = "wildlife-card-latin";
      latin.textContent = animal.latin;
      body.append(strong, latin);
      card.append(img, body);
      card.addEventListener("click", () => open(animal.key, card));
      grid.appendChild(card);
    });
  }

  function renderCredits(animal) {
    fields.credit.innerHTML = "";
    const text = document.createElement("span");
    text.textContent = t("wildlife.credit", { artist: animal.artist, license: animal.license }) + " · ";
    const commons = document.createElement("a");
    commons.href = animal.commons;
    commons.target = "_blank";
    commons.rel = "noopener noreferrer";
    commons.textContent = t("wildlife.commonsLink");
    const license = document.createElement("a");
    license.href = animal.licenseUrl;
    license.target = "_blank";
    license.rel = "noopener noreferrer";
    license.textContent = t("wildlife.licenseLink");
    fields.credit.append(text, commons, document.createTextNode(" · "), license);
  }

  function renderModal() {
    if (!activeKey) return;
    const animal = data.wildlife.find((a) => a.key === activeKey);
    if (!animal) return;
    modal.setAttribute("aria-label", t("wildlife.modalAria", { name: animalCopy(activeKey, "name") }));
    fields.img.src = animal.image;
    fields.img.alt = animalCopy(activeKey, "imageAlt");
    fields.name.textContent = animalCopy(activeKey, "name");
    fields.latin.textContent = animal.latin;
    fields.latinName.textContent = animal.latin;
    fields.desc.textContent = animalCopy(activeKey, "description");
    fields.habitat.textContent = animalCopy(activeKey, "habitat");
    fields.diet.textContent = animalCopy(activeKey, "diet");
    fields.traits.textContent = animalCopy(activeKey, "traits");
    fields.fact.textContent = t("wildlife.fact") + " " + animalCopy(activeKey, "fact");
    renderCredits(animal);
  }

  function open(key, opener) {
    activeKey = key;
    lastOpener = opener || null;
    renderModal();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
    ach.trigger("animal-viewed", { key });
  }

  function close() {
    activeKey = null;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastOpener) lastOpener.focus();
  }

  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") {
      const focusables = Array.from(modal.querySelectorAll("button, a[href]"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  i18n.onChange(() => {
    renderGrid();
    renderModal();
  });

  renderGrid();
})();
