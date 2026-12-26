/* =========================================================
   Aurora Explorer 2.0 — Live Aurora Forecast
   NOAA SWPC planetary Kp + Open-Meteo weather (no API keys)
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const ach = window.AURORA_ACH;
  const KP_URL = "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json";
  const WEATHER_URL = "https://api.open-meteo.com/v1/forecast?latitude=66.50&longitude=25.73" +
    "&current=temperature_2m,cloud_cover,wind_speed_10m&hourly=cloud_cover&forecast_days=1&timezone=auto";
  const EMPTY = "\u2014";

  const el = {
    dot: document.getElementById("forecast-dot"),
    updated: document.getElementById("forecast-updated"),
    kp: document.getElementById("forecast-kp"),
    level: document.getElementById("forecast-level"),
    advice: document.getElementById("forecast-advice"),
    meter: document.getElementById("forecast-meter"),
    meterBar: document.getElementById("forecast-meter-bar"),
    location: document.getElementById("forecast-location"),
    error: document.getElementById("forecast-error"),
    weatherTime: document.getElementById("forecast-weather-time"),
    cloud: document.getElementById("forecast-cloud"),
    temp: document.getElementById("forecast-temp"),
    wind: document.getElementById("forecast-wind"),
    index: document.getElementById("forecast-index"),
    indexStat: document.getElementById("forecast-index-stat"),
    hourly: document.getElementById("forecast-hourly"),
    chart: document.getElementById("forecast-chart"),
    refresh: document.getElementById("forecast-refresh")
  };
  if (!el.chart) return;

  const ctx = el.chart.getContext("2d");
  let kpData = null;     // { current: number, series: [{time, kp}] }
  let weatherData = null; // { cloud, temp, wind, time, hourly: [{time, cloud}] }
  let loading = false;

  function fetchJson(url) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    return fetch(url, { signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .finally(() => window.clearTimeout(timer));
  }

  function formatTime(date) {
    try {
      return new Intl.DateTimeFormat(i18n.getLang(), { hour: "2-digit", minute: "2-digit" }).format(date);
    } catch (e) {
      return date.toLocaleTimeString();
    }
  }

  function formatUtcHour(iso, lang) {
    const d = new Date(iso.endsWith("Z") ? iso : iso + "Z");
    if (Number.isNaN(d.getTime())) return iso.slice(11, 16);
    try {
      return new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(d);
    } catch (e) { return iso.slice(11, 16) + " UTC"; }
  }

  function kpLevel(kp) {
    if (kp <= 1) return { level: "quiet", key: "forecast.levelQuiet", advice: "forecast.adviceQuiet" };
    if (kp <= 3) return { level: "active", key: "forecast.levelActive", advice: "forecast.adviceActive" };
    if (kp <= 5) return { level: "strong", key: "forecast.levelStrong", advice: "forecast.adviceStrong" };
    return { level: "storm", key: "forecast.levelStorm", advice: "forecast.adviceStorm" };
  }

  function cloudLevel(cloud) {
    if (cloud <= 25) return { level: "good", key: "forecast.skyGood" };
    if (cloud <= 60) return { level: "fair", key: "forecast.skyFair" };
    return { level: "poor", key: "forecast.skyPoor" };
  }

  function indexLevel(value) {
    if (value >= 65) return "good";
    if (value >= 35) return "fair";
    return "poor";
  }

  function parseKp(raw) {
    if (!Array.isArray(raw) || raw.length < 2) throw new Error("Empty Kp feed");
    const rows = raw.slice(-8).map((r) => ({
      time: String(r.time_tag || ""),
      kp: Number(r.Kp)
    })).filter((r) => r.time && Number.isFinite(r.kp));
    if (!rows.length) throw new Error("Invalid Kp feed");
    return { current: rows[rows.length - 1].kp, series: rows };
  }

  function parseWeather(raw) {
    const cur = raw && raw.current;
    const hourly = raw && raw.hourly;
    if (!cur || !hourly || !Array.isArray(hourly.time) || !Array.isArray(hourly.cloud_cover)) {
      throw new Error("Invalid weather feed");
    }
    const cloud = Number(cur.cloud_cover);
    const temp = Number(cur.temperature_2m);
    const wind = Number(cur.wind_speed_10m);
    if (![cloud, temp, wind].every(Number.isFinite)) throw new Error("Missing weather values");
    const startHour = String(cur.time).slice(0, 13) + ":00";
    let start = hourly.time.findIndex((h) => h >= startHour);
    if (start < 0) start = 0;
    return {
      cloud, temp, wind, time: String(cur.time),
      hourly: hourly.time.slice(start, start + 8).map((time, i) => ({
        time, cloud: Number(hourly.cloud_cover[start + i])
      }))
    };
  }

  /* ---------- Rendering ---------- */
  function renderKp() {
    if (!kpData) {
      el.kp.innerHTML = EMPTY + "<small>Kp</small>";
      el.level.textContent = "";
      el.advice.textContent = "";
      el.meterBar.style.width = "0%";
      return;
    }
    const kp = kpData.current;
    const info = kpLevel(kp);
    el.kp.innerHTML = (Math.round(kp * 10) / 10).toFixed(1).replace(".", i18n.getLang() === "en" ? "." : ",") + "<small>Kp</small>";
    el.level.textContent = t(info.key);
    el.level.dataset.level = info.level;
    el.advice.textContent = t(info.advice);
    el.meter.setAttribute("aria-valuenow", String(Math.round(kp)));
    el.meterBar.style.width = Math.min(100, Math.round((kp / 9) * 100)) + "%";
    el.location.textContent = t("forecast.sourceKp") + " · " + formatUtcHour(kpData.series[kpData.series.length - 1].time, i18n.getLang()) + " UTC";
  }

  function renderWeather() {
    if (!weatherData) {
      el.cloud.textContent = EMPTY;
      el.temp.textContent = EMPTY;
      el.wind.textContent = EMPTY;
      el.index.textContent = EMPTY;
      el.index.removeAttribute("data-level");
      el.weatherTime.textContent = "";
      el.hourly.innerHTML = "";
      return;
    }
    const sky = cloudLevel(weatherData.cloud);
    el.cloud.textContent = Math.round(weatherData.cloud) + " %";
    el.cloud.dataset.level = sky.level;
    el.temp.textContent = (Math.round(weatherData.temp * 10) / 10).toFixed(1).replace(".", i18n.getLang() === "en" ? "." : ",") + " °C";
    el.wind.textContent = Math.round(weatherData.wind) + " km/h";
    el.weatherTime.textContent = t(sky.key) + " · " + weatherData.time.slice(11, 16);

    let index = EMPTY;
    if (kpData) {
      const value = Math.round(0.65 * ((kpData.current / 9) * 100) + 0.35 * (100 - weatherData.cloud));
      index = String(value) + " / 100";
      el.index.dataset.level = indexLevel(value);
    } else {
      el.index.removeAttribute("data-level");
    }
    el.index.textContent = index;

    el.hourly.innerHTML = "";
    weatherData.hourly.forEach((h) => {
      const col = document.createElement("div");
      col.className = "hour-col";
      const wrap = document.createElement("div");
      wrap.className = "hour-bar-wrap";
      const bar = document.createElement("div");
      bar.className = "hour-bar";
      const clear = 100 - (Number.isFinite(h.cloud) ? Math.max(0, Math.min(100, h.cloud)) : 100);
      bar.style.height = Math.max(4, Math.round(clear * 0.54)) + "px";
      wrap.appendChild(bar);
      const small = document.createElement("small");
      small.textContent = h.time.slice(11, 13);
      col.append(wrap, small);
      el.hourly.appendChild(col);
    });
  }

  function renderChart() {
    const cssW = el.chart.clientWidth || 900;
    const cssH = 260;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    el.chart.width = Math.round(cssW * dpr);
    el.chart.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const pad = { l: 38, r: 16, t: 18, b: 34 };
    const plotW = Math.max(20, cssW - pad.l - pad.r);
    const plotH = cssH - pad.t - pad.b;
    const y = (kp) => pad.t + plotH - (Math.max(0, Math.min(9, kp)) / 9) * plotH;

    ctx.font = "600 11px 'Space Grotesk', sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    [0, 3, 5, 7, 9].forEach((kp) => {
      const yy = y(kp);
      ctx.beginPath();
      ctx.moveTo(pad.l, yy);
      ctx.lineTo(cssW - pad.r, yy);
      ctx.strokeStyle = kp === 5 ? "rgba(255,107,139,.35)" : "rgba(140,200,255,.12)";
      ctx.setLineDash(kp === 5 ? [5, 5] : []);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#7189a6";
      ctx.fillText(String(kp), pad.l - 8, yy);
    });

    if (!kpData || kpData.series.length < 2) {
      ctx.textAlign = "center";
      ctx.fillStyle = "#7189a6";
      ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(EMPTY, pad.l + plotW / 2, pad.t + plotH / 2);
      return;
    }

    const series = kpData.series;
    const x = (i) => pad.l + (i / (series.length - 1)) * plotW;

    const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + plotH);
    grad.addColorStop(0, "rgba(78,240,165,.42)");
    grad.addColorStop(0.6, "rgba(44,230,208,.14)");
    grad.addColorStop(1, "rgba(44,230,208,0)");
    ctx.beginPath();
    ctx.moveTo(x(0), pad.t + plotH);
    series.forEach((p, i) => ctx.lineTo(x(i), y(p.kp)));
    ctx.lineTo(x(series.length - 1), pad.t + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    series.forEach((p, i) => i === 0 ? ctx.moveTo(x(i), y(p.kp)) : ctx.lineTo(x(i), y(p.kp)));
    ctx.strokeStyle = "#4ef0a5";
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.stroke();

    series.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(x(i), y(p.kp), i === series.length - 1 ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = i === series.length - 1 ? "#2ce6d0" : "#eaf4ff";
      ctx.fill();
      if (i === 0 || i === series.length - 1 || series.length <= 8) {
        ctx.textAlign = i === 0 ? "left" : (i === series.length - 1 ? "right" : "center");
        ctx.fillStyle = "#7189a6";
        ctx.font = "600 10px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(formatUtcHour(p.time, i18n.getLang()), x(i), cssH - 14);
      }
    });
  }

  function renderError(msg) {
    if (!msg) {
      el.error.hidden = true;
      el.error.textContent = "";
      el.dot.classList.remove("is-error");
    } else {
      el.error.hidden = false;
      el.error.textContent = msg;
      el.dot.classList.add("is-error");
    }
  }

  function renderAll() {
    renderKp();
    renderWeather();
    renderChart();
    if (el.indexStat) el.indexStat.title = t("forecast.observationHelp");
    if (!loading) el.refresh.textContent = t("forecast.refresh");
  }

  function load() {
    if (loading) return;
    loading = true;
    el.refresh.disabled = true;
    el.refresh.textContent = t("forecast.refreshing");
    el.updated.classList.add("is-loading");
    el.updated.textContent = t("forecast.loading");

    Promise.allSettled([fetchJson(KP_URL), fetchJson(WEATHER_URL)])
      .then(([kpResult, weatherResult]) => {
        kpData = kpResult.status === "fulfilled" ? parseKp(kpResult.value) : null;
        weatherData = weatherResult.status === "fulfilled" ? parseWeather(weatherResult.value) : null;
        const kpOk = Boolean(kpData);
        const weatherOk = Boolean(weatherData);
        if (!kpOk && !weatherOk) renderError(t("forecast.errorBoth"));
        else if (!kpOk) renderError(t("forecast.errorKp"));
        else if (!weatherOk) renderError(t("forecast.errorWeather"));
        else renderError("");

        el.updated.classList.remove("is-loading");
        el.updated.textContent = (kpOk || weatherOk)
          ? t("forecast.updated", { time: formatTime(new Date()) })
          : EMPTY;
        renderAll();
        if (kpOk) ach.trigger("forecast-loaded");
      })
      .catch(() => {
        kpData = null;
        weatherData = null;
        renderError(t("forecast.errorBoth"));
        el.updated.classList.remove("is-loading");
        el.updated.textContent = EMPTY;
        renderAll();
      })
      .finally(() => {
        loading = false;
        el.refresh.disabled = false;
        el.refresh.textContent = t("forecast.refresh");
      });
  }

  el.refresh.addEventListener("click", load);
  i18n.onChange(renderAll);
  window.addEventListener("resize", () => window.requestAnimationFrame(renderChart));
  load();
})();
