/* =========================================================
   Aurora Explorer — Aurora Catcher
   Side-scrolling arctic platformer (Canvas 2D, no dependencies)
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const DEF = window.AURORA_LEVELS;
  const LEVELS = DEF.levels;
  const VIEW_W = DEF.VIEW_W;
  const VIEW_H = DEF.VIEW_H;
  const GROUND_Y = DEF.GROUND_Y;

  const SAVE_KEY = "aurora-catcher-save-v1";
  const P_W = 34;
  const P_H = 52;
  const GRAVITY = 1750;
  const JUMP_V = -720;
  const COYOTE = 0.10;
  const JUMP_BUFFER = 0.13;
  const ORB_SCORE = 100;
  const STAR_SCORE = 500;
  const LIFE_BONUS = 200;

  /* ---------------- Save data ---------------- */
  function defaultSave() {
    return { unlocked: 1, highscore: 0, totalScore: 0, levelBest: {}, sfx: true, music: false };
  }
  function loadSave() {
    const base = defaultSave();
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return base;
      return Object.assign(base, data, {
        unlocked: Math.min(LEVELS.length, Math.max(1, Number(data.unlocked) || 1)),
        highscore: Number(data.highscore) || 0,
        totalScore: Number(data.totalScore) || 0,
        levelBest: data.levelBest && typeof data.levelBest === "object" ? data.levelBest : {}
      });
    } catch (e) { return base; }
  }
  function persist() {
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(save)); }
    catch (e) { /* storage unavailable — game still playable */ }
  }
  let save = loadSave();

  /* ---------------- DOM ---------------- */
  const $ = (id) => document.getElementById(id);
  const canvas = $("game-canvas");
  if (!canvas) return; // section not present
  const ctx = canvas.getContext("2d");
  const el = {
    section: $("game"),
    hud: $("game-hud"), hudLevel: $("game-hud-level"), hudScore: $("game-hud-score"),
    hudOrbs: $("game-hud-orbs"), hudLives: $("game-hud-lives"), pauseBtn: $("game-pause-btn"),
    progress: $("game-progress"), progressBar: $("game-progress-bar"),
    banner: $("game-banner"), bannerKicker: $("game-banner-kicker"), bannerTitle: $("game-banner-title"),
    menu: $("game-menu"), highscore: $("game-highscore"), progressStat: $("game-progress-stat"),
    playBtn: $("game-play-btn"), levelsBtn: $("game-levels-btn"),
    sfxToggle: $("game-sfx-toggle"), musicToggle: $("game-music-toggle"),
    levelsOverlay: $("game-levels"), levelsGrid: $("game-levels-grid"), levelsBack: $("game-levels-back"),
    pauseOverlay: $("game-pause"), resumeBtn: $("game-resume-btn"),
    pauseRestart: $("game-pause-restart"), pauseMenu: $("game-pause-menu"),
    resultsOverlay: $("game-results"), resultsLevel: $("game-results-level"),
    resultsScore: $("game-results-score"), resultsOrbs: $("game-results-orbs"),
    resultsBest: $("game-results-best"), newRecord: $("game-new-record"),
    nextBtn: $("game-next-btn"), resultsReplay: $("game-results-replay"), resultsMenu: $("game-results-menu"),
    gameoverOverlay: $("game-gameover"), retryBtn: $("game-retry-btn"), gameoverMenu: $("game-gameover-menu"),
    endingOverlay: $("game-ending"), endingScore: $("game-ending-score"), endingBest: $("game-ending-best"),
    endingMenu: $("game-ending-menu"),
    touch: $("game-touch"), touchLeft: $("touch-left"), touchRight: $("touch-right"), touchJump: $("touch-jump"),
    hintBar: $("game-hint-bar")
  };

  /* ---------------- Audio (synthesized, zero external assets) ---------------- */
  const audio = {
    ctx: null,
    musicTimer: null,
    note: 0,
    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { this.ctx = new AC(); } catch (e) { return null; }
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    },
    tone(freq, duration, type, volume, endFreq, delay) {
      const ac = this.ensure();
      if (!ac) return;
      const now = ac.currentTime + (delay || 0);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume || 0.08), now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    sfx(name) {
      if (!save.sfx) return;
      switch (name) {
        case "orb": this.tone(660, 0.14, "sine", 0.09, 990); this.tone(990, 0.18, "triangle", 0.045, 1320, 0.05); break;
        case "jump": this.tone(290, 0.16, "triangle", 0.07, 520); break;
        case "hurt": this.tone(210, 0.30, "sawtooth", 0.08, 85); this.tone(140, 0.28, "square", 0.035, 65, 0.04); break;
        case "star": [660, 880, 1100, 1320].forEach((f, i) => this.tone(f, 0.22, "sine", 0.07, f * 1.05, i * 0.06)); break;
        case "checkpoint": [523, 659, 784].forEach((f, i) => this.tone(f, 0.28, "triangle", 0.055, null, i * 0.07)); break;
        case "complete": [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.36, "sine", 0.075, null, i * 0.09)); break;
        case "menu": this.tone(520, 0.08, "sine", 0.045, 680); break;
        default: break;
      }
    },
    startMusic() {
      if (!save.music || this.musicTimer) return;
      this.ensure();
      const scale = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
      const pattern = [0, 2, 4, 5, 4, 2, 3, 1, 0, 3, 5, 7, 5, 4, 2, 1];
      this.musicTimer = window.setInterval(() => {
        if (!save.music || (state !== "playing" && state !== "paused")) return;
        const f = scale[pattern[this.note % pattern.length]];
        this.tone(f, 0.55, "sine", 0.022, f * 1.002);
        if (this.note % 4 === 0) this.tone(f / 2, 1.2, "triangle", 0.016);
        this.note++;
      }, 420);
    },
    stopMusic() {
      if (this.musicTimer) { window.clearInterval(this.musicTimer); this.musicTimer = null; }
    },
    sync() { if (save.music && state === "playing") this.startMusic(); else this.stopMusic(); }
  };

  /* ---------------- State ---------------- */
  let state = "menu"; // menu | levels | playing | paused | results | gameover | ending
  let run = null;
  let worldTime = 0;
  let lastFrame = 0;
  let resizeDirty = true;
  const input = { left: false, right: false, jump: false, jumpPressed: false, jumpReleased: false };

  /* ---------------- Deterministic scenery ---------------- */
  function seeded(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  const stars = [];
  {
    const rnd = seeded(202612);
    for (let i = 0; i < 130; i++) {
      stars.push({ x: rnd() * VIEW_W * 1.4, y: rnd() * 320, r: 0.6 + rnd() * 1.5, p: rnd() * 6.28, sp: 0.6 + rnd() * 1.8 });
    }
  }
  function makeMountains(seed, count, span, minH, maxH) {
    const rnd = seeded(seed);
    const out = [];
    let x = -100;
    for (let i = 0; i < count; i++) {
      const w = 140 + rnd() * 220;
      const h = minH + rnd() * (maxH - minH);
      out.push({ x, w, h, cap: 0.22 + rnd() * 0.18 });
      x += w * 0.62;
    }
    return out;
  }
  const farMountains = makeMountains(101, 70, 5200, 130, 250);
  const nearMountains = makeMountains(202, 85, 5200, 90, 190);
  const trees = [];
  {
    const rnd = seeded(303);
    let x = -40;
    while (x < 5200 * 0.65 + VIEW_W) {
      trees.push({ x, h: 48 + rnd() * 62, w: 22 + rnd() * 18, snow: 0.5 + rnd() * 0.5 });
      x += 26 + rnd() * 36;
    }
  }
  const cabins = [];
  {
    const rnd = seeded(404);
    for (let x = 320; x < 5200 * 0.55 + VIEW_W; x += 620 + rnd() * 420) {
      cabins.push({ x, y: 438, w: 62 + rnd() * 24, h: 36 + rnd() * 14 });
    }
  }
  const snow = [];
  {
    const rnd = seeded(505);
    for (let i = 0; i < 190; i++) {
      snow.push({ x: rnd() * VIEW_W, y: rnd() * VIEW_H, r: 1 + rnd() * 2.4, sp: 0.55 + rnd() * 0.9, ph: rnd() * 6.28 });
    }
  }

  /* ---------------- Canvas helpers ---------------- */
  function rrect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function starPath(cx, cy, outer, inner, points, rot) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 ? inner : outer;
      const a = (i * Math.PI) / points + (rot || 0);
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(VIEW_W * dpr);
    canvas.height = Math.round(VIEW_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    resizeDirty = false;
  }
  window.addEventListener("resize", () => { resizeDirty = true; });

  /* ---------------- Drawing: background ---------------- */
  function drawSky(theme, camX) {
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, theme.skyTop);
    g.addColorStop(0.58, theme.skyMid);
    g.addColorStop(1, theme.skyBottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const sx = ((s.x - camX * 0.03) % (VIEW_W + 40) + VIEW_W + 40) % (VIEW_W + 40) - 20;
      const a = theme.starAlpha * (0.45 + 0.55 * Math.sin(worldTime * s.sp + s.p));
      ctx.fillStyle = "rgba(225,242,255," + Math.max(0.05, a).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(sx, s.y, s.r, 0, 6.283);
      ctx.fill();
    }
  }

  function drawAurora(theme, camX) {
    const cols = theme.aurora;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let b = 0; b < theme.auroraBands; b++) {
      const phase = worldTime * theme.auroraSpeed + b * 1.7;
      const baseY = 70 + b * 34;
      const amp = 30 + b * 9;
      const thickness = 72 + b * 16;
      const col = cols[b % cols.length];
      const g = ctx.createLinearGradient(0, baseY - amp, 0, baseY + thickness);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.28, hexAlpha(col, 0.42 * theme.auroraAlpha));
      g.addColorStop(0.62, hexAlpha(cols[(b + 1) % cols.length], 0.24 * theme.auroraAlpha));
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-20, baseY + thickness);
      for (let x = -20; x <= VIEW_W + 20; x += 24) {
        const wx = x + camX * 0.06;
        const y = baseY + Math.sin(wx * 0.0055 + phase) * amp + Math.sin(wx * 0.011 - phase * 0.7) * 12;
        ctx.lineTo(x, y);
      }
      for (let x = VIEW_W + 20; x >= -20; x -= 24) {
        const wx = x + camX * 0.06;
        const y = baseY + thickness + Math.sin(wx * 0.0055 + phase + 0.6) * (amp * 0.7);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();

      // soft curtain rays
      ctx.strokeStyle = hexAlpha(col, 0.11 * theme.auroraAlpha);
      ctx.lineWidth = 10;
      for (let k = 0; k < 8; k++) {
        const rx = ((k * 140 - camX * 0.06 + phase * 18) % (VIEW_W + 160) + VIEW_W + 160) % (VIEW_W + 160) - 80;
        const ry = baseY + Math.sin((rx + camX * 0.06) * 0.0055 + phase) * amp;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + 12, ry + thickness * 0.9);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function hexAlpha(hex, a) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a.toFixed(3) + ")";
  }

  function drawMountainLayer(list, theme, camX, factor, bodyColor) {
    ctx.save();
    ctx.translate(-camX * factor, 0);
    const start = Math.max(0, Math.floor((camX * factor - 200) / 100));
    for (let i = start; i < list.length; i++) {
      const m = list[i];
      if (m.x > camX * factor + VIEW_W + 300) break;
      const peakX = m.x + m.w / 2;
      const peakY = VIEW_H - 70 - m.h;
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.moveTo(m.x, VIEW_H - 60);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(m.x + m.w, VIEW_H - 60);
      ctx.closePath();
      ctx.fill();
      // snow cap
      const capW = m.w * m.cap;
      ctx.fillStyle = hexAlpha(theme.snowCap, factor < 0.2 ? 0.45 : 0.7);
      ctx.beginPath();
      ctx.moveTo(peakX - capW / 2, peakY + capW * 0.55);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(peakX + capW / 2, peakY + capW * 0.55);
      ctx.lineTo(peakX + capW * 0.16, peakY + capW * 0.42);
      ctx.lineTo(peakX, peakY + capW * 0.62);
      ctx.lineTo(peakX - capW * 0.18, peakY + capW * 0.42);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawForest(theme, camX) {
    const factor = 0.38;
    ctx.save();
    ctx.translate(-camX * factor, 0);
    const from = Math.max(0, Math.floor((camX * factor - 100) / 26));
    ctx.fillStyle = theme.tree;
    for (let i = from; i < trees.length; i++) {
      const tr = trees[i];
      if (tr.x > camX * factor + VIEW_W + 100) break;
      const baseY = 466;
      const topY = baseY - tr.h;
      ctx.beginPath();
      ctx.moveTo(tr.x, topY);
      ctx.lineTo(tr.x + tr.w * 0.55, baseY);
      ctx.lineTo(tr.x - tr.w * 0.55, baseY);
      ctx.closePath();
      ctx.fill();
      // snow on upper branches
      ctx.fillStyle = hexAlpha(theme.treeSnow, 0.55 * tr.snow);
      ctx.beginPath();
      ctx.moveTo(tr.x, topY);
      ctx.lineTo(tr.x + tr.w * 0.24, topY + tr.h * 0.38);
      ctx.lineTo(tr.x - tr.w * 0.24, topY + tr.h * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = theme.tree;
    }
    ctx.restore();
  }

  function drawCabinsAndLake(theme, camX) {
    const factor = 0.52;
    // frozen lake
    const lakeY = 462;
    const lg = ctx.createLinearGradient(0, lakeY, 0, VIEW_H);
    lg.addColorStop(0, hexAlpha(theme.lake, 0.95));
    lg.addColorStop(1, theme.skyBottom);
    ctx.fillStyle = lg;
    ctx.fillRect(0, lakeY, VIEW_W, VIEW_H - lakeY);
    ctx.strokeStyle = hexAlpha(theme.iceEdge, 0.22);
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      const y = lakeY + 8 + i * 7;
      const off = Math.sin(worldTime * 0.7 + i) * 14 - camX * 0.1;
      ctx.beginPath();
      ctx.moveTo(((i * 190 + off) % (VIEW_W + 260) + VIEW_W + 260) % (VIEW_W + 260) - 130, y);
      ctx.lineTo(((i * 190 + off + 95) % (VIEW_W + 260) + VIEW_W + 260) % (VIEW_W + 260) - 130, y);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(-camX * factor, 0);
    for (let i = 0; i < cabins.length; i++) {
      const c = cabins[i];
      if (c.x + c.w < camX * factor - 100) continue;
      if (c.x > camX * factor + VIEW_W + 100) break;
      const x = c.x, y = c.y, w = c.w, h = c.h;
      // cabin body
      ctx.fillStyle = theme.cabin;
      ctx.fillRect(x, y, w, h);
      // wood lines
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth = 1;
      for (let k = 1; k < 4; k++) {
        ctx.beginPath(); ctx.moveTo(x, y + (h / 4) * k); ctx.lineTo(x + w, y + (h / 4) * k); ctx.stroke();
      }
      // snowy roof
      ctx.fillStyle = theme.cabinRoof;
      ctx.beginPath();
      ctx.moveTo(x - 8, y + 2);
      ctx.lineTo(x + w / 2, y - 20);
      ctx.lineTo(x + w + 8, y + 2);
      ctx.closePath();
      ctx.fill();
      // chimney + smoke
      ctx.fillStyle = "#2b1e18";
      ctx.fillRect(x + w * 0.72, y - 17, 9, 18);
      ctx.fillStyle = "rgba(220,238,255,0.16)";
      for (let s = 0; s < 3; s++) {
        const sy = y - 22 - s * 12 - ((worldTime * 9) % 12);
        ctx.beginPath(); ctx.arc(x + w * 0.76 + Math.sin(worldTime + s) * 5, sy, 3 + s * 1.6, 0, 6.283); ctx.fill();
      }
      // warm glowing window
      const glow = ctx.createRadialGradient(x + w * 0.35, y + h * 0.5, 1, x + w * 0.35, y + h * 0.5, 26);
      glow.addColorStop(0, hexAlpha(theme.window, 0.55));
      glow.addColorStop(1, hexAlpha(theme.window, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(x + w * 0.35 - 26, y + h * 0.5 - 26, 52, 52);
      ctx.fillStyle = theme.window;
      ctx.fillRect(x + w * 0.24, y + h * 0.34, 13, 13);
      ctx.fillStyle = "rgba(60,30,10,0.5)";
      ctx.fillRect(x + w * 0.24 + 6, y + h * 0.34, 1.5, 13);
    }
    ctx.restore();
  }

  /* ---------------- Drawing: terrain & entities ---------------- */
  function drawGround(theme, camX, ground) {
    for (let i = 0; i < ground.length; i++) {
      const seg = ground[i];
      const x = seg[0] - camX, w = seg[1], y = seg[2];
      if (x + w < -20 || x > VIEW_W + 20) continue;
      // snow body
      const g = ctx.createLinearGradient(0, y, 0, VIEW_H);
      g.addColorStop(0, theme.groundBody);
      g.addColorStop(1, "#071322");
      ctx.fillStyle = g;
      ctx.fillRect(x, y + 10, w, VIEW_H - y + 10);
      // snow cap
      ctx.fillStyle = theme.groundTop;
      rrect(x - 2, y, w + 4, 16, 7);
      ctx.fill();
      // icy rim
      ctx.fillStyle = hexAlpha(theme.iceEdge, 0.55);
      ctx.fillRect(x, y + 14, w, 3);
      // snow shadows & tufts
      ctx.strokeStyle = hexAlpha(theme.iceEdge, 0.35);
      ctx.lineWidth = 1.5;
      for (let sx = Math.max(seg[0], Math.floor((camX - 60) / 70) * 70); sx < seg[0] + w; sx += 70) {
        const px = sx - camX;
        if (px < -20 || px > VIEW_W + 20) continue;
        ctx.beginPath();
        ctx.moveTo(px, y + 20);
        ctx.lineTo(px + 18, y + 36);
        ctx.stroke();
      }
    }
  }

  function drawPlatform(p, theme, camX, time) {
    const x = p.x - camX, y = p.y;
    if (x + p.w < -40 || x > VIEW_W + 40) return;
    const moving = p.moveX || p.moveY;
    if (moving) {
      ctx.strokeStyle = hexAlpha(theme.iceEdge, 0.22);
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      const bx = p.baseX - camX + p.w / 2;
      const by = p.baseY + p.h / 2;
      if (p.moveX) { ctx.moveTo(bx - p.range, by); ctx.lineTo(bx + p.range, by); }
      else { ctx.moveTo(bx, by - p.range); ctx.lineTo(bx, by + p.range); }
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = moving ? "#21466a" : theme.groundBody;
    rrect(x, y + 5, p.w, p.h - 5, 6);
    ctx.fill();
    ctx.fillStyle = theme.groundTop;
    rrect(x - 2, y, p.w + 4, 10, 5);
    ctx.fill();
    ctx.fillStyle = hexAlpha(moving ? "#2ce6d0" : theme.iceEdge, 0.7);
    ctx.fillRect(x + 4, y + 10, p.w - 8, 2);
    if (moving) {
      ctx.fillStyle = "rgba(44,230,208," + (0.35 + 0.25 * Math.sin(time * 4)).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(x + p.w / 2, y + 5, 3, 0, 6.283); ctx.fill();
    }
  }

  function drawOrb(o, camX, time) {
    if (o.taken) return;
    const x = o.x - camX;
    if (x < -40 || x > VIEW_W + 40) return;
    const y = o.y + Math.sin(time * 3.2 + o.x * 0.01) * 4;
    const pulse = 1 + 0.14 * Math.sin(time * 5 + o.x * 0.02);
    const g = ctx.createRadialGradient(x, y, 1, x, y, 22 * pulse);
    g.addColorStop(0, "rgba(230,255,248,0.95)");
    g.addColorStop(0.32, "rgba(78,240,165,0.72)");
    g.addColorStop(0.65, "rgba(44,230,208,0.25)");
    g.addColorStop(1, "rgba(44,230,208,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, 22 * pulse, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#d9fff4";
    ctx.beginPath(); ctx.arc(x, y, 6.5, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, 10 * pulse, time * 1.5, time * 1.5 + 2.2); ctx.stroke();
  }

  function drawStar(s, camX, time) {
    if (s.taken) return;
    const x = s.x - camX;
    if (x < -50 || x > VIEW_W + 50) return;
    const y = s.y + Math.sin(time * 2.6 + s.x) * 5;
    const g = ctx.createRadialGradient(x, y, 2, x, y, 32);
    g.addColorStop(0, "rgba(255,236,160,0.85)");
    g.addColorStop(0.4, "rgba(255,207,112,0.35)");
    g.addColorStop(1, "rgba(155,107,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, 32, 0, 6.283); ctx.fill();
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(time * 1.8) * 0.18);
    ctx.fillStyle = "#ffe08a";
    ctx.strokeStyle = "#fff7d6";
    ctx.lineWidth = 1.5;
    starPath(0, 0, 15, 6.5, 5, -Math.PI / 2);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawCheckpoint(cp, camX, time) {
    const x = cp.x - camX;
    if (x < -60 || x > VIEW_W + 60) return;
    ctx.strokeStyle = "#b8d8f0";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, GROUND_Y); ctx.lineTo(x, GROUND_Y - 82); ctx.stroke();
    ctx.fillStyle = cp.active ? "#4ef0a5" : "#7ba6c9";
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y - 82);
    ctx.lineTo(x + 34, GROUND_Y - 72 + Math.sin(time * 3 + cp.x) * 3);
    ctx.lineTo(x, GROUND_Y - 58);
    ctx.closePath();
    ctx.fill();
    if (cp.active) {
      const g = ctx.createRadialGradient(x, GROUND_Y - 70, 2, x, GROUND_Y - 70, 34);
      g.addColorStop(0, "rgba(78,240,165,0.5)");
      g.addColorStop(1, "rgba(78,240,165,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, GROUND_Y - 70, 34, 0, 6.283); ctx.fill();
    }
  }

  function drawHazard(h, camX, time) {
    const x = h.x - camX;
    if (x < -80 || x > VIEW_W + 80) return;
    if (h.type === "spikes") {
      const n = Math.max(2, Math.round(h.w / 18));
      const sw = h.w / n;
      for (let i = 0; i < n; i++) {
        const sx = x + i * sw;
        const sh = 22 + (i % 2) * 7;
        const g = ctx.createLinearGradient(sx, h.y - sh, sx, h.y);
        g.addColorStop(0, "#e6f8ff");
        g.addColorStop(0.5, "#7cd6f0");
        g.addColorStop(1, "#2b7cae");
        ctx.fillStyle = g;
        ctx.strokeStyle = "#123654";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx, h.y);
        ctx.lineTo(sx + sw / 2, h.y - sh);
        ctx.lineTo(sx + sw, h.y);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else if (h.type === "snowball") {
      const y = h.y - h.r;
      const g = ctx.createRadialGradient(x - h.r * 0.3, y - h.r * 0.3, 2, x, y, h.r);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.7, "#cfe8f8");
      g.addColorStop(1, "#8bb8d8");
      ctx.fillStyle = g;
      ctx.strokeStyle = "#387094";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, h.r, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((h.x - h.minX) / h.r * (h.dir || 1));
      ctx.strokeStyle = "rgba(70,130,175,0.55)";
      ctx.lineWidth = 1.6;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.arc(0, 0, h.r * (0.38 + k * 0.22), k * 1.4, k * 1.4 + 1.8);
        ctx.stroke();
      }
      ctx.restore();
    } else if (h.type === "wisp") {
      const y = h.y;
      const col = h.hot ? "#ff7b9c" : "#9b6bff";
      const core = h.hot ? "#ffe0a8" : "#e0d2ff";
      const g = ctx.createRadialGradient(x, y, 1, x, y, h.r * 2.2);
      g.addColorStop(0, hexAlpha(core, 0.95));
      g.addColorStop(0.35, hexAlpha(col, 0.65));
      g.addColorStop(1, hexAlpha(col, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, h.r * 2.2, 0, 6.283); ctx.fill();
      ctx.strokeStyle = core;
      ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) {
        const a = time * 3 + k * Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5);
        ctx.lineTo(x + Math.cos(a + 0.45) * (h.r + 4), y + Math.sin(a + 0.45) * (h.r + 4));
        ctx.stroke();
      }
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill();
    }
  }

  function drawGoal(level, camX, time) {
    const x = level.goalX - camX;
    if (x < -120 || x > VIEW_W + 120) return;
    const y = GROUND_Y;
    const g = ctx.createRadialGradient(x, y - 58, 6, x, y - 58, 92);
    g.addColorStop(0, "rgba(78,240,165,0.5)");
    g.addColorStop(0.45, "rgba(44,230,208,0.25)");
    g.addColorStop(1, "rgba(155,107,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y - 58, 92, 0, 6.283); ctx.fill();
    // aurora arch gate
    ctx.strokeStyle = "#4ef0a5";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y - 10, 48, Math.PI, 0);
    ctx.stroke();
    ctx.strokeStyle = "rgba(155,107,255,0.7)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y - 10, 38, Math.PI, 0);
    ctx.stroke();
    // swirling ribbons inside
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = ["#2ce6d0", "#4ef0a5", "#9b6bff"][i];
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.05) {
        const px = x - 34 + t * 68;
        const py = y - 24 - Math.sin(t * Math.PI + time * 3 + i) * 24;
        if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------------- Drawing: the Finnish reindeer ---------------- */
  function drawReindeer(cx, bottom, dir, opts) {
    const o = opts || {};
    const time = worldTime;
    const run = o.running ? Math.sin(time * 15) : 0;
    const jump = !!o.jumping;
    const happy = (o.happy || 0) > 0;
    const hurt = (o.hurt || 0) > 0;
    const shield = (o.shield || 0) > 0;
    const bob = o.running ? Math.abs(Math.sin(time * 15)) * 2.5 : Math.sin(time * 2.6) * 1.2;

    ctx.save();
    ctx.translate(cx, bottom - bob);
    ctx.scale(dir, 1);

    // shield aura
    if (shield) {
      const g = ctx.createRadialGradient(0, -28, 4, 0, -28, 38);
      g.addColorStop(0, "rgba(255,224,138,0.18)");
      g.addColorStop(0.7, "rgba(255,207,112,0.22)");
      g.addColorStop(1, "rgba(255,207,112,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, -28, 38, 0, 6.283); ctx.fill();
      ctx.strokeStyle = "rgba(255,224,138," + (0.55 + 0.3 * Math.sin(time * 8)).toFixed(2) + ")";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -28, 33, 0, 6.283); ctx.stroke();
    }

    // shadow
    if (!jump) {
      ctx.fillStyle = "rgba(3,10,22,0.32)";
      ctx.beginPath(); ctx.ellipse(0, bob + 2, 21, 5, 0, 0, 6.283); ctx.fill();
    }

    if (hurt) ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 40);
    if (o.invuln && !hurt && Math.sin(time * 24) > 0.2) ctx.globalAlpha = 0.55;

    const outline = "#2b160d";
    const fur = "#9c6038";
    const furDark = "#7a4526";
    const cream = "#f3e2c8";

    // back legs
    const leg1 = jump ? -7 : run * 7;
    const leg2 = jump ? 5 : -run * 7;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    function leg(lx, swing, back) {
      ctx.save();
      ctx.translate(lx, -16);
      ctx.rotate(swing * 0.04);
      ctx.fillStyle = back ? furDark : fur;
      rrect(-4, 0, 8, jump ? 12 : 17, 3);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#332018";
      rrect(-5, jump ? 10 : 15, 10, 5, 2);
      ctx.fill();
      ctx.restore();
    }
    leg(-10, leg1, true);
    leg(9, leg2, true);

    // tail
    ctx.fillStyle = cream;
    ctx.strokeStyle = outline;
    ctx.beginPath();
    ctx.ellipse(-19, -28 + Math.sin(time * 5) * 1.5, 5, 4, -0.3, 0, 6.283);
    ctx.fill(); ctx.stroke();

    // body
    const bg = ctx.createLinearGradient(0, -44, 0, -14);
    bg.addColorStop(0, "#b47549");
    bg.addColorStop(1, fur);
    ctx.fillStyle = bg;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(-1, -29, 19, 14, -0.05, 0, 6.283); ctx.fill(); ctx.stroke();
    // cream belly
    ctx.fillStyle = cream;
    ctx.beginPath(); ctx.ellipse(1, -23, 13, 7.5, 0, 0, 6.283); ctx.fill();

    // front legs
    leg(-7, jump ? -9 : -leg1, false);
    leg(11, jump ? 7 : -leg2, false);

    // neck & head
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.moveTo(9, -34);
    ctx.lineTo(16, -48);
    ctx.lineTo(23, -45);
    ctx.lineTo(17, -26);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // antlers (drawn before head so they emerge cleanly)
    ctx.strokeStyle = "#d7ab78";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    function antler(ax, ay, flip) {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(ax + flip * 2, ay - 11, ax + flip * 9, ay - 17);
      ctx.moveTo(ax + flip * 3, ay - 8);
      ctx.lineTo(ax + flip * 10, ay - 9);
      ctx.moveTo(ax + flip * 6, ay - 14);
      ctx.lineTo(ax + flip * 13, ay - 15);
      ctx.stroke();
    }
    antler(12, -50, -1);
    antler(19, -50, 1);

    // ears
    ctx.fillStyle = furDark;
    ctx.beginPath(); ctx.ellipse(8, -49, 5, 3, -0.5, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(23, -49, 5, 3, 0.5, 0, 6.283); ctx.fill(); ctx.stroke();

    // head
    ctx.fillStyle = "#b47549";
    ctx.beginPath(); ctx.ellipse(16, -46, 11.5, 10, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    // muzzle
    ctx.fillStyle = cream;
    ctx.beginPath(); ctx.ellipse(24, -41, 8, 6, 0.15, 0, 6.283); ctx.fill(); ctx.stroke();
    // nose
    ctx.fillStyle = "#3a241c";
    ctx.beginPath(); ctx.ellipse(30, -42, 2.8, 2.2, 0, 0, 6.283); ctx.fill();
    // friendly eye
    if (happy) {
      ctx.strokeStyle = "#24150f";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(20, -48, 3.2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(20, -48, 3.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#20130d";
      ctx.beginPath(); ctx.arc(21, -48, 2.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(21.8, -49, 0.9, 0, 6.283); ctx.fill();
    }
    // cheek blush
    ctx.fillStyle = "rgba(255,140,140,0.35)";
    ctx.beginPath(); ctx.arc(15, -42, 2.4, 0, 6.283); ctx.fill();

    // red Nordic scarf with snowflake pattern
    const wave = Math.sin(time * 8) * (o.running || jump ? 4 : 1.5);
    ctx.fillStyle = "#e6394e";
    ctx.strokeStyle = "#8c1b2c";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(6, -37);
    ctx.quadraticCurveTo(14, -33, 22, -38);
    ctx.lineTo(21, -32);
    ctx.quadraticCurveTo(14, -27, 6, -31);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // scarf tail waving behind
    ctx.beginPath();
    ctx.moveTo(7, -34);
    ctx.quadraticCurveTo(-3, -33 + wave * 0.5, -9, -27 + wave);
    ctx.lineTo(-6, -22 + wave);
    ctx.quadraticCurveTo(1, -28 + wave * 0.4, 8, -30);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // snowflake motifs
    ctx.fillStyle = "#fff2f4";
    [[12, -32], [18, -33], [-2, -29 + wave * 0.6]].forEach((p) => {
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.2, 0, 6.283); ctx.fill();
      ctx.fillRect(p[0] - 2.2, p[1] - 0.4, 4.4, 0.8);
      ctx.fillRect(p[0] - 0.4, p[1] - 2.2, 0.8, 4.4);
    });

    // hurt tint
    if (hurt) {
      ctx.fillStyle = "rgba(255,90,110,0.35)";
      ctx.beginPath(); ctx.ellipse(0, -30, 22, 24, 0, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------------- Particles & snow ---------------- */
  function burst(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * 6.283 + Math.random() * 0.4;
      const v = (speed || 120) * (0.4 + Math.random() * 0.8);
      run.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0.5 + Math.random() * 0.35, max: 0.85, r: 2 + Math.random() * 3, color });
    }
  }
  function popup(x, y, text, color) {
    run.popups.push({ x, y, text, color, life: 0.9 });
  }

  function drawParticles(camX) {
    for (let i = 0; i < run.particles.length; i++) {
      const p = run.particles[i];
      const a = Math.max(0, p.life / p.max);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x - camX, p.y, p.r * a, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.font = "700 14px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    for (let i = 0; i < run.popups.length; i++) {
      const p = run.popups[i];
      ctx.globalAlpha = Math.min(1, p.life * 1.6);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x - camX, p.y);
    }
    ctx.globalAlpha = 1;
  }

  function drawSnow(theme, dt) {
    const count = theme.snowCount;
    for (let i = 0; i < count; i++) {
      const s = snow[i];
      s.y += theme.snowSpeed * s.sp * dt;
      s.x += (theme.wind + Math.sin(worldTime * 1.6 + s.ph) * 16) * s.sp * dt;
      if (s.y > VIEW_H + 6) { s.y = -6; s.x = Math.random() * VIEW_W; }
      if (s.x < -8) s.x += VIEW_W + 16;
      if (s.x > VIEW_W + 8) s.x -= VIEW_W + 16;
      ctx.fillStyle = "rgba(235,247,255," + (0.35 + 0.45 * s.sp).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
  }

  /* ---------------- Level lifecycle ---------------- */
  function cloneLevel(src) {
    return {
      id: src.id, width: src.width, goalX: src.goalX, pace: src.pace, theme: src.theme,
      ground: src.ground.map((g) => g.slice()),
      platforms: src.platforms.map((p) => Object.assign({}, p, { baseX: p.x, baseY: p.y, x: p.x, y: p.y, dx: 0, dy: 0 })),
      hazards: src.hazards.map((h) => Object.assign({}, h, { baseX: h.x, baseY: h.y, dir: 1 })),
      orbs: src.orbs.map((o) => Object.assign({}, o, { taken: false })),
      stars: src.stars.map((s) => Object.assign({}, s, { taken: false })),
      checkpoints: src.checkpoints.map((c) => Object.assign({}, c, { active: false })),
      hintLevel: src.hintLevel
    };
  }

  function startLevel(id, fromCheckpoint) {
    const src = LEVELS.find((l) => l.id === id);
    if (!src || id > save.unlocked) return;
    const level = cloneLevel(src);
    const spawnX = fromCheckpoint && run && run.checkpointX ? run.checkpointX : 48;
    run = {
      level,
      player: {
        x: spawnX, y: GROUND_Y - P_H, vx: 0, vy: 0, dir: 1,
        onGround: false, coyote: 0, jumpBuf: 0, jumpHeld: false,
        invuln: 1.0, hurtT: 0, happyT: 0, shield: 0, standingOn: null,
        running: false, jumping: false
      },
      camX: 0,
      score: 0, orbs: 0, lives: 3,
      checkpointX: spawnX, deathT: 0,
      particles: [], popups: [],
      flash: 0, bannerT: 2.2, elapsed: 0,
      completeT: 0
    };
    input.left = input.right = input.jump = input.jumpPressed = input.jumpReleased = false;
    state = "playing";
    showOverlay(null);
    el.hud.hidden = false;
    el.progress.hidden = false;
    el.banner.hidden = false;
    el.bannerKicker.textContent = t("game.levelBanner", { n: id });
    el.bannerTitle.textContent = t("game.level" + id + "Name");
    refreshHUD();
    audio.sfx("menu");
    audio.sync();
    canvas.focus({ preventScroll: true });
  }

  function completeLevel() {
    if (state !== "playing") return;
    state = "results";
    const id = run.level.id;
    const lifeBonus = run.lives * LIFE_BONUS;
    run.score += lifeBonus;
    const prevBest = Number(save.levelBest[id]) || 0;
    const isRecord = run.score > prevBest;
    if (isRecord) save.levelBest[id] = run.score;
    save.totalScore += run.score;
    if (run.score > save.highscore) save.highscore = run.score;
    if (id >= save.unlocked && id < LEVELS.length) save.unlocked = id + 1;
    persist();
    audio.sfx("complete");
    audio.stopMusic();
    el.hud.hidden = true;
    el.progress.hidden = true;
    el.banner.hidden = true;
    el.newRecord.hidden = !isRecord;
    el.resultsLevel.textContent = t("game.level" + id + "Name");
    el.resultsScore.textContent = String(run.score);
    el.resultsOrbs.textContent = String(run.orbs);
    el.resultsBest.textContent = String(save.levelBest[id]);
    if (id === LEVELS.length) {
      state = "ending";
      el.endingScore.textContent = String(run.score);
      el.endingBest.textContent = String(save.highscore);
      showOverlay(el.endingOverlay);
    } else {
      showOverlay(el.resultsOverlay);
    }
    refreshMenuStats();
    document.dispatchEvent(new CustomEvent("aurora:progress", {
      detail: {
        type: "level-complete",
        level: id,
        levelsCompleted: Math.min(LEVELS.length, Math.max(save.unlocked - 1, Object.keys(save.levelBest).length)),
        score: run.score,
        final: id === LEVELS.length
      }
    }));
  }

  function triggerGameOver() {
    state = "gameover";
    audio.stopMusic();
    audio.sfx("hurt");
    el.hud.hidden = true;
    el.progress.hidden = true;
    el.banner.hidden = true;
    showOverlay(el.gameoverOverlay);
  }

  function showOverlay(which) {
    [el.menu, el.levelsOverlay, el.pauseOverlay, el.resultsOverlay, el.gameoverOverlay, el.endingOverlay]
      .forEach((o) => { o.hidden = o !== which; });
  }

  function setPaused(paused) {
    if (paused && state === "playing") {
      state = "paused";
      audio.stopMusic();
      showOverlay(el.pauseOverlay);
    } else if (!paused && state === "paused") {
      state = "playing";
      showOverlay(null);
      audio.sync();
      canvas.focus({ preventScroll: true });
    }
  }

  function goToMenu() {
    state = "menu";
    run = null;
    audio.stopMusic();
    el.hud.hidden = true;
    el.progress.hidden = true;
    el.banner.hidden = true;
    buildLevelSelect();
    refreshMenuStats();
    showOverlay(el.menu);
  }

  function refreshMenuStats() {
    el.highscore.textContent = String(save.highscore);
    el.progressStat.textContent = save.unlocked + " / " + LEVELS.length;
    el.sfxToggle.setAttribute("aria-pressed", String(save.sfx));
    el.musicToggle.setAttribute("aria-pressed", String(save.music));
  }

  function buildLevelSelect() {
    el.levelsGrid.innerHTML = "";
    LEVELS.forEach((lvl) => {
      const unlocked = lvl.id <= save.unlocked;
      const best = Number(save.levelBest[lvl.id]) || 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "game-level-card" + (best > 0 ? " is-cleared" : "");
      btn.disabled = !unlocked;
      const num = document.createElement("span");
      num.className = "game-level-num";
      num.textContent = String(lvl.id);
      const name = document.createElement("strong");
      name.textContent = t("game.level" + lvl.id + "Name");
      const desc = document.createElement("small");
      desc.textContent = t("game.level" + lvl.id + "Desc");
      btn.append(num, name, desc);
      if (best > 0) {
        const b = document.createElement("span");
        b.className = "game-level-best";
        b.textContent = t("game.levelBest", { score: best });
        btn.appendChild(b);
      }
      if (!unlocked) {
        const lock = document.createElement("span");
        lock.className = "game-level-lock";
        lock.setAttribute("aria-hidden", "true");
        lock.textContent = "\uD83D\uDD12";
        btn.appendChild(lock);
      }
      btn.addEventListener("click", () => { audio.sfx("menu"); startLevel(lvl.id); });
      el.levelsGrid.appendChild(btn);
    });
  }

  function refreshHUD() {
    if (!run) return;
    el.hudLevel.textContent = t("game.level" + run.level.id + "Name");
    el.hudScore.textContent = String(run.score);
    el.hudOrbs.textContent = String(run.orbs);
    el.hudLives.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      const h = document.createElement("span");
      h.className = "hud-heart" + (i >= run.lives ? " is-lost" : "");
      h.textContent = "\u2665";
      el.hudLives.appendChild(h);
    }
    const pct = Math.max(0, Math.min(100, ((run.player.x - 48) / (run.level.goalX - 48)) * 100));
    el.progressBar.style.width = pct.toFixed(1) + "%";
    if (run.level.hintLevel) {
      const step = run.elapsed < 6 ? 1 : run.elapsed < 12 ? 2 : 3;
      el.hintBar.textContent = t("game.tutorial" + step);
    } else {
      el.hintBar.textContent = "";
    }
  }

  /* ---------------- Physics & update ---------------- */
  function collideSolid(px, py) {
    const lvl = run.level;
    const boxes = [];
    for (let i = 0; i < lvl.ground.length; i++) {
      boxes.push({ x: lvl.ground[i][0], y: lvl.ground[i][2], w: lvl.ground[i][1], h: VIEW_H - lvl.ground[i][2] + 200 });
    }
    return boxes;
  }

  function overlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function hurtPlayer(fromPit) {
    const p = run.player;
    if (!fromPit && (p.invuln > 0 || p.shield > 0)) {
      if (p.shield > 0) {
        p.shield = 0;
        p.invuln = 1.2;
        burst(p.x + P_W / 2, p.y + P_H / 2, "#ffe08a", 22, 180);
        popup(p.x + P_W / 2, p.y - 6, t("game.shieldBreak"), "#ffe08a");
        audio.sfx("checkpoint");
      }
      return;
    }
    run.lives--;
    run.flash = 0.32;
    audio.sfx("hurt");
    burst(p.x + P_W / 2, p.y + P_H / 2, "#ff6b8b", 16, 150);
    if (run.lives <= 0) {
      p.hurtT = 0.4;
      run.deathT = 0.55;
      return;
    }
    p.hurtT = 0.42;
    p.invuln = 1.6;
    p.shield = 0;
    const respawnX = run.checkpointX;
    p.x = respawnX;
    p.y = GROUND_Y - P_H - (fromPit ? 0 : 26);
    p.vx = 0;
    p.vy = fromPit ? 0 : -260;
    p.onGround = false;
    p.standingOn = null;
    run.camX = Math.max(0, Math.min(run.level.width - VIEW_W, respawnX - VIEW_W * 0.35));
    refreshHUD();
  }

  function update(dt, override) {
    worldTime += dt;
    if (!run || state !== "playing") return;

    const lvl = run.level;
    const p = run.player;
    const ctrl = override || {
      left: input.left, right: input.right,
      jump: input.jump, jumpPressed: input.jumpPressed, jumpReleased: input.jumpReleased
    };
    input.jumpPressed = input.jumpReleased = false;
    run.elapsed += dt;
    if (run.bannerT > 0) {
      run.bannerT -= dt;
      if (run.bannerT <= 0) el.banner.hidden = true;
    }
    if (run.flash > 0) run.flash = Math.max(0, run.flash - dt);
    if (p.invuln > 0) p.invuln -= dt;
    if (p.hurtT > 0) p.hurtT -= dt;
    if (p.happyT > 0) p.happyT -= dt;
    if (p.shield > 0) p.shield -= dt;
    if (run.deathT > 0) {
      run.deathT -= dt;
      if (run.deathT <= 0) triggerGameOver();
      return;
    }

    // moving platforms
    for (let i = 0; i < lvl.platforms.length; i++) {
      const pl = lvl.platforms[i];
      const prevX = pl.x, prevY = pl.y;
      const off = Math.sin(run.elapsed * pl.speed + pl.phase) * pl.range;
      pl.x = pl.baseX + (pl.moveX ? off : 0);
      pl.y = pl.baseY + (pl.moveY ? off : 0);
      pl.dx = pl.x - prevX;
      pl.dy = pl.y - prevY;
      if (p.standingOn === pl) { p.x += pl.dx; p.y += pl.dy; }
    }

    // hazards
    for (let i = 0; i < lvl.hazards.length; i++) {
      const h = lvl.hazards[i];
      if (h.type === "snowball") {
        h.x += h.dir * h.speed * lvl.pace * dt;
        if (h.x >= h.maxX) { h.x = h.maxX; h.dir = -1; }
        if (h.x <= h.minX) { h.x = h.minX; h.dir = 1; }
      } else if (h.type === "wisp") {
        const off = Math.sin(run.elapsed * h.speed + (h.phase || 0));
        h.x = h.baseX + (h.rangeX ? off * h.rangeX : 0);
        h.y = h.baseY + (h.rangeY ? off * h.rangeY : 0);
      }
    }

    // horizontal movement
    const speed = 265 * lvl.pace;
    const dir = (ctrl.right ? 1 : 0) - (ctrl.left ? 1 : 0);
    if (p.hurtT <= 0) {
      if (dir !== 0) {
        p.vx += dir * 1900 * dt;
        p.vx = Math.max(-speed, Math.min(speed, p.vx));
        p.dir = dir;
      } else {
        const dec = (p.onGround ? 2200 : 900) * dt;
        p.vx = Math.abs(p.vx) <= dec ? 0 : p.vx - Math.sign(p.vx) * dec;
      }
    } else {
      p.vx *= Math.pow(0.2, dt);
    }
    p.running = p.onGround && Math.abs(p.vx) > 25;

    // jump (coyote + buffer + variable height)
    if (p.onGround) p.coyote = COYOTE; else p.coyote = Math.max(0, p.coyote - dt);
    if (ctrl.jumpPressed) p.jumpBuf = JUMP_BUFFER; else p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    if (p.jumpBuf > 0 && p.coyote > 0 && p.hurtT <= 0) {
      p.vy = JUMP_V;
      p.onGround = false;
      p.standingOn = null;
      p.coyote = 0;
      p.jumpBuf = 0;
      p.jumpHeld = true;
      audio.sfx("jump");
      burst(p.x + P_W / 2, p.y + P_H, "rgba(230,248,255,0.9)", 6, 70);
    }
    if (ctrl.jumpReleased && p.vy < -240) p.vy *= 0.55;
    p.jumping = !p.onGround;
    p.vy = Math.min(980, p.vy + GRAVITY * dt);

    // X axis against solid ground
    p.x += p.vx * dt;
    const solids = collideSolid();
    for (let i = 0; i < solids.length; i++) {
      const s = solids[i];
      if (overlap(p.x, p.y, P_W, P_H, s.x, s.y, s.w, s.h)) {
        if (p.vx > 0) p.x = s.x - P_W;
        else if (p.vx < 0) p.x = s.x + s.w;
        p.vx = 0;
      }
    }
    p.x = Math.max(0, Math.min(lvl.width - P_W, p.x));

    // Y axis
    const prevBottom = p.y + P_H;
    p.y += p.vy * dt;
    p.onGround = false;
    p.standingOn = null;
    if (p.vy >= 0) {
      for (let i = 0; i < solids.length; i++) {
        const s = solids[i];
        if (overlap(p.x, p.y, P_W, P_H, s.x, s.y, s.w, s.h)) {
          p.y = s.y - P_H;
          p.vy = 0;
          p.onGround = true;
        }
      }
      // one-way platforms
      for (let i = 0; i < lvl.platforms.length; i++) {
        const pl = lvl.platforms[i];
        if (prevBottom <= pl.y + 8 && overlap(p.x, p.y, P_W, P_H, pl.x, pl.y, pl.w, pl.h)) {
          p.y = pl.y - P_H;
          p.vy = 0;
          p.onGround = true;
          p.standingOn = pl;
        }
      }
    }

    // pit fall
    if (p.y > VIEW_H + 60) { hurtPlayer(true); return; }

    // orbs
    const pcx = p.x + P_W / 2, pcy = p.y + P_H / 2;
    for (let i = 0; i < lvl.orbs.length; i++) {
      const o = lvl.orbs[i];
      if (o.taken) continue;
      if (Math.hypot(pcx - o.x, pcy - o.y) < 28) {
        o.taken = true;
        run.score += ORB_SCORE;
        run.orbs++;
        p.happyT = 0.32;
        burst(o.x, o.y, "#4ef0a5", 12, 120);
        popup(o.x, o.y - 12, "+" + ORB_SCORE, "#4ef0a5");
        audio.sfx("orb");
      }
    }
    // bonus stars
    for (let i = 0; i < lvl.stars.length; i++) {
      const s = lvl.stars[i];
      if (s.taken) continue;
      if (Math.hypot(pcx - s.x, pcy - s.y) < 30) {
        s.taken = true;
        run.score += STAR_SCORE;
        p.shield = 6;
        p.happyT = 0.6;
        burst(s.x, s.y, "#ffe08a", 22, 170);
        popup(s.x, s.y - 16, "+" + STAR_SCORE + " \u2605", "#ffe08a");
        audio.sfx("star");
      }
    }
    // checkpoints
    for (let i = 0; i < lvl.checkpoints.length; i++) {
      const cp = lvl.checkpoints[i];
      if (!cp.active && pcx >= cp.x) {
        cp.active = true;
        run.checkpointX = cp.x - 12;
        burst(cp.x, GROUND_Y - 70, "#4ef0a5", 18, 130);
        popup(cp.x, GROUND_Y - 96, t("game.checkpoint"), "#4ef0a5");
        audio.sfx("checkpoint");
      }
    }
    // hazards
    if (p.hurtT <= 0 && p.invuln <= 0) {
      const hx = p.x + 6, hy = p.y + 6, hw = P_W - 12, hh = P_H - 10;
      for (let i = 0; i < lvl.hazards.length; i++) {
        const h = lvl.hazards[i];
        let hit = false;
        if (h.type === "spikes") hit = overlap(hx, hy, hw, hh, h.x + 5, h.y - 22, h.w - 10, 22);
        else if (h.type === "snowball") hit = Math.hypot(pcx - h.x, pcy - (h.y - h.r)) < h.r + 15;
        else if (h.type === "wisp") hit = Math.hypot(pcx - h.x, pcy - h.y) < h.r + 13;
        if (hit) { hurtPlayer(false); break; }
      }
    }

    // camera follow
    const target = Math.max(0, Math.min(lvl.width - VIEW_W, p.x - VIEW_W * 0.35));
    run.camX += (target - run.camX) * Math.min(1, dt * 6.5);

    // particles & popups
    for (let i = run.particles.length - 1; i >= 0; i--) {
      const q = run.particles[i];
      q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 260 * dt; q.life -= dt;
      if (q.life <= 0) run.particles.splice(i, 1);
    }
    for (let i = run.popups.length - 1; i >= 0; i--) {
      const q = run.popups[i];
      q.y -= 32 * dt; q.life -= dt;
      if (q.life <= 0) run.popups.splice(i, 1);
    }

    refreshHUD();

    // goal
    if (pcx >= lvl.goalX) completeLevel();
  }

  /* ---------------- Render ---------------- */
  function render(dt) {
    if (resizeDirty) resizeCanvas();
    const theme = run ? run.level.theme : LEVELS[0].theme;
    const camX = run ? run.camX : (worldTime * 14) % 1400;

    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    drawSky(theme, camX);
    drawAurora(theme, camX);
    drawMountainLayer(farMountains, theme, camX, 0.12, theme.mountainFar);
    drawMountainLayer(nearMountains, theme, camX, 0.24, theme.mountainNear);
    drawCabinsAndLake(theme, camX);
    drawForest(theme, camX);

    if (run) {
      const lvl = run.level;
      drawGround(theme, camX, lvl.ground);
      for (let i = 0; i < lvl.platforms.length; i++) drawPlatform(lvl.platforms[i], theme, camX, worldTime);
      for (let i = 0; i < lvl.checkpoints.length; i++) drawCheckpoint(lvl.checkpoints[i], camX, worldTime);
      drawGoal(lvl, camX, worldTime);
      for (let i = 0; i < lvl.orbs.length; i++) drawOrb(lvl.orbs[i], camX, worldTime);
      for (let i = 0; i < lvl.stars.length; i++) drawStar(lvl.stars[i], camX, worldTime);
      for (let i = 0; i < lvl.hazards.length; i++) drawHazard(lvl.hazards[i], camX, worldTime);
      drawParticles(camX);
      const p = run.player;
      drawReindeer(p.x + P_W / 2 - camX, p.y + P_H, p.dir, {
        running: p.running, jumping: p.jumping, happy: p.happyT, hurt: p.hurtT,
        invuln: p.invuln, shield: p.shield
      });
      if (run.flash > 0) {
        ctx.fillStyle = "rgba(255,70,100," + (run.flash * 0.55).toFixed(3) + ")";
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      }
    } else {
      // Menu scene: snowy hill + idling reindeer
      drawGround(theme, 0, [[0, VIEW_W + 100, GROUND_Y]]);
      drawReindeer(230 + Math.sin(worldTime * 0.6) * 22, GROUND_Y, 1, {});
    }
    drawSnow(theme, Math.min(dt, 0.05));
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0);
    lastFrame = now;
    if (state === "playing") update(dt);
    render(dt);
    window.requestAnimationFrame(loop);
  }

  /* ---------------- Input ---------------- */
  const KEY_MAP = {
    ArrowLeft: "left", KeyA: "left",
    ArrowRight: "right", KeyD: "right",
    Space: "jump", ArrowUp: "jump", KeyW: "jump"
  };

  window.addEventListener("keydown", (e) => {
    const active = state === "playing" || state === "paused";
    if (active && (e.key === "Escape" || e.key === "KeyP" || e.code === "Escape" || e.code === "KeyP")) {
      e.preventDefault();
      setPaused(state === "playing");
      return;
    }
    if (state !== "playing") return;
    const action = KEY_MAP[e.code] || KEY_MAP[e.key];
    if (!action) return;
    e.preventDefault();
    if (action === "jump") {
      if (!input.jump) input.jumpPressed = true;
      input.jump = true;
    } else {
      input[action] = true;
    }
  });

  window.addEventListener("keyup", (e) => {
    const action = KEY_MAP[e.code] || KEY_MAP[e.key];
    if (!action) return;
    if (action === "jump") {
      if (input.jump) input.jumpReleased = true;
      input.jump = false;
    } else {
      input[action] = false;
    }
  });

  function bindTouch(btn, action) {
    if (!btn) return;
    const down = (e) => {
      e.preventDefault();
      btn.classList.add("is-pressed");
      if (action === "jump" && state === "playing" && !input.jump) input.jumpPressed = true;
      if (action === "jump") input.jump = true; else input[action] = true;
    };
    const up = (e) => {
      e.preventDefault();
      btn.classList.remove("is-pressed");
      if (action === "jump") { if (input.jump) input.jumpReleased = true; input.jump = false; }
      else input[action] = false;
    };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("pointerleave", up);
  }
  bindTouch(el.touchLeft, "left");
  bindTouch(el.touchRight, "right");
  bindTouch(el.touchJump, "jump");

  window.addEventListener("blur", () => { if (state === "playing") setPaused(true); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && state === "playing") setPaused(true); });

  /* Pause automatically when the game section leaves the viewport */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting && state === "playing") setPaused(true);
    }, { threshold: 0.05 }).observe(el.section);
  }

  /* ---------------- UI events ---------------- */
  el.playBtn.addEventListener("click", () => {
    audio.sfx("menu");
    startLevel(Math.min(save.unlocked, 1)); // always start from Level 1 via Play
  });
  el.levelsBtn.addEventListener("click", () => {
    audio.sfx("menu");
    buildLevelSelect();
    showOverlay(el.levelsOverlay);
  });
  el.levelsBack.addEventListener("click", () => { audio.sfx("menu"); showOverlay(el.menu); });
  el.sfxToggle.addEventListener("click", () => {
    save.sfx = !save.sfx; persist(); refreshMenuStats(); if (save.sfx) audio.sfx("menu");
  });
  el.musicToggle.addEventListener("click", () => {
    save.music = !save.music; persist(); refreshMenuStats();
    if (save.music) { audio.ensure(); audio.sfx("menu"); audio.sync(); } else audio.stopMusic();
  });
  el.pauseBtn.addEventListener("click", () => setPaused(true));
  el.resumeBtn.addEventListener("click", () => setPaused(false));
  el.pauseRestart.addEventListener("click", () => startLevel(run.level.id));
  el.pauseMenu.addEventListener("click", goToMenu);
  el.nextBtn.addEventListener("click", () => {
    const next = Math.min(LEVELS.length, run.level.id + 1);
    if (next <= save.unlocked) startLevel(next); else goToMenu();
  });
  el.resultsReplay.addEventListener("click", () => startLevel(run.level.id));
  el.resultsMenu.addEventListener("click", goToMenu);
  el.retryBtn.addEventListener("click", () => startLevel(run.level.id));
  el.gameoverMenu.addEventListener("click", goToMenu);
  el.endingMenu.addEventListener("click", goToMenu);

  /* Language changes: refresh all dynamic game text without interrupting play */
  i18n.onChange(() => {
    refreshMenuStats();
    buildLevelSelect();
    if (run) {
      el.bannerKicker.textContent = t("game.levelBanner", { n: run.level.id });
      el.bannerTitle.textContent = t("game.level" + run.level.id + "Name");
      if (state === "results") {
        el.resultsLevel.textContent = t("game.level" + run.level.id + "Name");
      }
      refreshHUD();
    }
  });

  /* ---------------- Init ---------------- */
  resizeCanvas();
  refreshMenuStats();
  buildLevelSelect();
  showOverlay(el.menu);
  window.requestAnimationFrame(loop);

  /* Read-only test/inspection hook */
  window.AURORA_CATCHER = {
    getState: () => ({
      state, level: run ? run.level.id : null, score: run ? run.score : 0,
      lives: run ? run.lives : 0, orbs: run ? run.orbs : 0,
      player: run ? { x: run.player.x, y: run.player.y, vx: run.player.vx, vy: run.player.vy, onGround: run.player.onGround, shield: run.player.shield } : null,
      checkpointX: run ? run.checkpointX : null,
      goalX: run ? run.level.goalX : null,
      hazards: run ? run.level.hazards.map((h) => ({ type: h.type, x: h.x, y: h.y, r: h.r || 0, w: h.w || 0 })) : [],
      save: Object.assign({}, save)
    }),
    step: (dt, override) => update(dt, override)
  };
})();
