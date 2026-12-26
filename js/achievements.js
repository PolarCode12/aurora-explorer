/* =========================================================
   Aurora Explorer 2.0 — Shared achievements & rewards
   Uses its own storage key; reads the game save read-only.
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const defs = window.AURORA_DATA.achievements;
  const SAVE_KEY = "aurora-explorer-achievements-v1";
  const GAME_SAVE_KEY = "aurora-catcher-save-v1";
  const EVENT = "aurora:progress";

  function defaultState() {
    return {
      version: 1,
      stats: {
        quizCompleted: 0,
        bestQuizScore: 0,
        levelsCompleted: 0,
        finishedGame: 0,
        visitedPlaces: [],
        viewedAnimals: [],
        forecastLoaded: 0,
        simAdjustments: 0,
        simRandom: 0,
        languagesUsed: [],
        sectionsViewed: []
      },
      unlocked: {}
    };
  }

  function loadState() {
    const base = defaultState();
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      const s = parsed.stats && typeof parsed.stats === "object" ? parsed.stats : {};
      const arr = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
      base.stats = Object.assign(base.stats, s, {
        quizCompleted: Number(s.quizCompleted) || 0,
        bestQuizScore: Number(s.bestQuizScore) || 0,
        levelsCompleted: Number(s.levelsCompleted) || 0,
        finishedGame: s.finishedGame ? 1 : 0,
        forecastLoaded: Number(s.forecastLoaded) || 0,
        simAdjustments: Number(s.simAdjustments) || 0,
        simRandom: s.simRandom ? 1 : 0,
        visitedPlaces: arr(s.visitedPlaces),
        viewedAnimals: arr(s.viewedAnimals),
        languagesUsed: arr(s.languagesUsed),
        sectionsViewed: arr(s.sectionsViewed)
      });
      if (parsed.unlocked && typeof parsed.unlocked === "object") base.unlocked = parsed.unlocked;
    } catch (e) { /* storage unavailable — session-only progress */ }
    return base;
  }

  let state = loadState();
  const newlyUnlocked = [];

  function persist() {
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
    catch (e) { /* storage unavailable — achievements remain in memory */ }
  }

  function statValue(stat) {
    const v = state.stats[stat];
    return Array.isArray(v) ? v.length : (Number(v) || 0);
  }

  function addUnique(key, value) {
    if (typeof value !== "string" || !value) return;
    const list = state.stats[key];
    if (!list.includes(value)) list.push(value);
  }

  /* Read-only access to the existing game save so earlier progress counts. */
  function seedFromGameSave() {
    let game;
    try {
      const raw = window.localStorage.getItem(GAME_SAVE_KEY);
      if (!raw) return;
      game = JSON.parse(raw);
    } catch (e) { return; }
    if (!game || typeof game !== "object") return;
    const cleared = Math.min(6, Math.max(0, (Number(game.unlocked) || 1) - 1));
    const bestLevels = game.levelBest && typeof game.levelBest === "object" ? Object.keys(game.levelBest).length : 0;
    const total = Math.min(6, Math.max(cleared, bestLevels));
    if (total > state.stats.levelsCompleted) state.stats.levelsCompleted = total;
    if (total >= 6 || Number(game.unlocked) > 6) state.stats.finishedGame = 1;
  }

  function checkUnlocks() {
    defs.forEach((def) => {
      if (state.unlocked[def.key]) return;
      if (statValue(def.stat) >= def.target) {
        state.unlocked[def.key] = Date.now();
        newlyUnlocked.push(def.key);
      }
    });
  }

  const toast = document.getElementById("ach-toast");
  let toastTimer = null;
  let toastOpen = false;

  function showNextToast() {
    if (!toast || !newlyUnlocked.length || toastOpen) return;
    const key = newlyUnlocked.shift();
    const title = t("achievements.defs." + key + ".title");
    const description = t("achievements.defs." + key + ".description");
    document.getElementById("ach-toast-title").textContent = t("achievements.toastTitle");
    document.getElementById("ach-toast-body").textContent = t("achievements.toastBody", { title, description });
    const def = defs.find((d) => d.key === key);
    document.getElementById("ach-toast-icon").textContent = def ? def.icon : "★";
    toast.hidden = false;
    toastOpen = true;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
      toastOpen = false;
      showNextToast();
    }, 4500);
  }

  function handleProgress(detail) {
    if (!detail || typeof detail.type !== "string") return;
    switch (detail.type) {
      case "quiz-complete":
        state.stats.quizCompleted = Math.max(state.stats.quizCompleted, 1);
        state.stats.bestQuizScore = Math.max(state.stats.bestQuizScore, Number(detail.score) || 0);
        break;
      case "level-complete":
        state.stats.levelsCompleted = Math.max(state.stats.levelsCompleted, Number(detail.levelsCompleted) || 0);
        if (detail.final) state.stats.finishedGame = 1;
        break;
      case "place-visited":
        addUnique("visitedPlaces", detail.key);
        break;
      case "animal-viewed":
        addUnique("viewedAnimals", detail.key);
        break;
      case "forecast-loaded":
        state.stats.forecastLoaded = Math.max(state.stats.forecastLoaded, 1);
        break;
      case "sim-adjust":
        state.stats.simAdjustments += 1;
        break;
      case "sim-random":
        state.stats.simRandom = 1;
        break;
      case "section-viewed":
        addUnique("sectionsViewed", detail.key);
        break;
      default:
        return;
    }
    checkUnlocks();
    persist();
    render();
    showNextToast();
  }

  /* ---------- Rendering ---------- */
  function render() {
    const quizEl = document.getElementById("ach-stat-quiz");
    if (!quizEl) return;

    quizEl.textContent = Math.min(12, state.stats.bestQuizScore) + " / 12";
    document.getElementById("ach-stat-levels").textContent = Math.min(6, statValue("levelsCompleted")) + " / 6";
    document.getElementById("ach-stat-places").textContent = Math.min(7, statValue("visitedPlaces")) + " / 7";
    document.getElementById("ach-stat-animals").textContent = Math.min(8, statValue("viewedAnimals")) + " / 8";

    const unlockedCount = defs.filter((d) => Boolean(state.unlocked[d.key])).length;
    const percent = Math.round((unlockedCount / defs.length) * 100);
    document.getElementById("ach-count").textContent = t("achievements.unlockedCount", {
      unlocked: unlockedCount, total: defs.length
    });
    document.getElementById("ach-progress-fill").style.width = percent + "%";
    document.getElementById("ach-progress-track").setAttribute("aria-valuenow", String(percent));

    const grid = document.getElementById("ach-grid");
    grid.innerHTML = "";
    defs.forEach((def) => {
      const value = Math.min(statValue(def.stat), def.target);
      const isUnlocked = Boolean(state.unlocked[def.key]);
      const card = document.createElement("article");
      card.className = "ach-card" + (isUnlocked ? " is-unlocked" : "");

      const badge = document.createElement("div");
      badge.className = "ach-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = def.icon;

      const body = document.createElement("div");
      body.className = "ach-card-body";
      const title = document.createElement("strong");
      title.textContent = t("achievements.defs." + def.key + ".title");
      const desc = document.createElement("p");
      desc.textContent = t("achievements.defs." + def.key + ".description");
      body.append(title, desc);

      const progress = document.createElement("div");
      progress.className = "ach-card-progress";
      const bar = document.createElement("div");
      bar.style.width = Math.round((value / def.target) * 100) + "%";
      progress.appendChild(bar);

      const count = document.createElement("span");
      count.className = "ach-card-count";
      count.textContent = isUnlocked
        ? t("achievements.unlockedLabel")
        : value + " / " + def.target;
      body.append(progress, count);
      card.append(badge, body);
      grid.appendChild(card);
    });
  }

  function trigger(type, payload) {
    document.dispatchEvent(new CustomEvent(EVENT, {
      detail: Object.assign({ type }, payload || {})
    }));
  }

  /* ---------- Init ---------- */
  seedFromGameSave();
  addUnique("languagesUsed", i18n.getLang());
  checkUnlocks();
  persist();

  document.addEventListener(EVENT, (e) => handleProgress(e.detail));
  i18n.onChange(() => {
    addUnique("languagesUsed", i18n.getLang());
    checkUnlocks();
    persist();
    render();
  });
  render();

  window.AURORA_ACH = { trigger, render, getState: () => state };
})();
