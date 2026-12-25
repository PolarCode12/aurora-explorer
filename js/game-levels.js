/* =========================================================
   Aurora Explorer — Aurora Catcher: Level definitions
   Logical viewport: 960 x 540, default ground surface y = 470.
   Jump ceiling ~145 px above a surface; safe gap ~160 px.
   ========================================================= */
(function () {
  "use strict";

  const VIEW_W = 960;
  const VIEW_H = 540;
  const GROUND_Y = 470;
  const PLATFORM_H = 18;

  /* Expand compact orb path descriptors into {x, y} collections. */
  function expandOrbs(paths) {
    const out = [];
    paths.forEach((p) => {
      const [kind, x, y, count, step, peak] = p;
      for (let i = 0; i < count; i++) {
        if (kind === "arc") {
          const t = count === 1 ? 0.5 : i / (count - 1);
          out.push({ x: x + i * step, y: y - peak * Math.sin(t * Math.PI) });
        } else if (kind === "row") {
          out.push({ x: x + i * step, y });
        } else if (kind === "rise") {
          out.push({ x: x + i * step, y: y - i * Math.abs(peak) });
        }
      }
    });
    return out;
  }

  const levels = [
    /* ---------------- 1. FIRST LIGHTS ---------------- */
    {
      id: 1,
      width: 2800,
      goalX: 2620,
      pace: 1.0,
      theme: {
        skyTop: "#050b1c", skyMid: "#0c1d3a", skyBottom: "#16324e",
        aurora: ["#2ce6d0", "#4ef0a5", "#7ad7ff"], auroraAlpha: 0.55, auroraSpeed: 0.55, auroraBands: 2,
        mountainFar: "#10233d", mountainNear: "#0b1b31", snowCap: "#cfe8f8",
        tree: "#0a1a2c", treeSnow: "#dceeff",
        cabin: "#3a271d", cabinRoof: "#dceeff", window: "#ffd27a",
        lake: "#0d243f", groundTop: "#e8f5ff", groundBody: "#1a3554", iceEdge: "#7fd9f0",
        snowCount: 70, snowSpeed: 42, wind: -12, starAlpha: 0.7, mood: "calm"
      },
      ground: [[0, 1150, GROUND_Y], [1290, 820, GROUND_Y], [2330, 470, GROUND_Y]],
      platforms: [
        { x: 420, y: 380, w: 140 }, { x: 760, y: 340, w: 120 },
        { x: 1480, y: 375, w: 150 }, { x: 1780, y: 335, w: 130 }, { x: 2150, y: 425, w: 150 }
      ],
      hazards: [
        { type: "spikes", x: 600, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 1620, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2450, y: GROUND_Y, w: 54 }
      ],
      orbs: expandOrbs([
        ["arc", 200, 430, 4, 46, 70], ["arc", 435, 345, 3, 46, 40],
        ["arc", 1080, 430, 4, 44, 75], ["arc", 1500, 340, 3, 50, 40],
        ["arc", 1800, 300, 3, 46, 40], ["arc", 2170, 390, 4, 40, 40],
        ["row", 2520, 400, 3, 44]
      ]),
      stars: [{ x: 1845, y: 252 }],
      checkpoints: [],
      hintLevel: 1
    },

    /* ---------------- 2. DANCING LIGHTS ---------------- */
    {
      id: 2,
      width: 3400,
      goalX: 3220,
      pace: 1.06,
      theme: {
        skyTop: "#050b1c", skyMid: "#0b203e", skyBottom: "#123955",
        aurora: ["#2ce6d0", "#4ef0a5", "#9b6bff"], auroraAlpha: 0.68, auroraSpeed: 0.85, auroraBands: 3,
        mountainFar: "#102642", mountainNear: "#0b1c34", snowCap: "#d4ecfc",
        tree: "#091a2e", treeSnow: "#dceeff",
        cabin: "#3a271d", cabinRoof: "#dceeff", window: "#ffcf72",
        lake: "#0d2745", groundTop: "#e8f5ff", groundBody: "#193552", iceEdge: "#7fd9f0",
        snowCount: 95, snowSpeed: 58, wind: -18, starAlpha: 0.75, mood: "dance"
      },
      ground: [[0, 900, GROUND_Y], [1050, 700, GROUND_Y], [1910, 640, GROUND_Y], [2710, 690, GROUND_Y]],
      platforms: [
        { x: 340, y: 380, w: 130 }, { x: 1250, y: 365, w: 140 },
        { x: 920, y: 400, w: 110, moveX: 1, range: 75, speed: 1.1 },
        { x: 1780, y: 395, w: 120, moveX: 1, range: 90, speed: 1.2, phase: 1.2 },
        { x: 2020, y: 375, w: 150 },
        { x: 2580, y: 400, w: 110, moveX: 1, range: 75, speed: 1.3, phase: 2.4 },
        { x: 2850, y: 365, w: 140 }
      ],
      hazards: [
        { type: "spikes", x: 560, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 1370, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2150, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 3000, y: GROUND_Y, w: 54 },
        { type: "snowball", x: 1500, y: GROUND_Y, minX: 1120, maxX: 1700, speed: 70, r: 18 },
        { type: "snowball", x: 2400, y: GROUND_Y, minX: 2040, maxX: 2500, speed: 80, r: 18 }
      ],
      orbs: expandOrbs([
        ["arc", 180, 430, 4, 46, 70], ["arc", 360, 345, 3, 46, 40],
        ["arc", 880, 420, 4, 42, 80], ["arc", 1260, 330, 3, 50, 40],
        ["arc", 1740, 360, 4, 42, 55], ["arc", 2030, 340, 3, 48, 40],
        ["arc", 2540, 360, 4, 44, 60], ["arc", 2870, 330, 3, 46, 40],
        ["row", 3100, 400, 3, 42]
      ]),
      stars: [{ x: 1310, y: 272 }],
      checkpoints: [2000],
      hintLevel: 0
    },

    /* ---------------- 3. ARCTIC STORM ---------------- */
    {
      id: 3,
      width: 3800,
      goalX: 3600,
      pace: 1.12,
      theme: {
        skyTop: "#040915", skyMid: "#0b1930", skyBottom: "#173248",
        aurora: ["#4ee5d8", "#79f0b4", "#a47bff"], auroraAlpha: 0.62, auroraSpeed: 1.15, auroraBands: 3,
        mountainFar: "#12253d", mountainNear: "#0d1d32", snowCap: "#dceefa",
        tree: "#0a192b", treeSnow: "#e6f4ff",
        cabin: "#38261d", cabinRoof: "#e6f4ff", window: "#ffc96b",
        lake: "#0e2540", groundTop: "#f0f9ff", groundBody: "#1a3550", iceEdge: "#8be0f5",
        snowCount: 175, snowSpeed: 130, wind: -85, starAlpha: 0.35, mood: "storm"
      },
      ground: [[0, 760, GROUND_Y], [900, 560, GROUND_Y], [1620, 520, GROUND_Y], [2300, 540, GROUND_Y], [2980, 820, GROUND_Y]],
      platforms: [
        { x: 420, y: 370, w: 120 },
        { x: 1120, y: 355, w: 110, moveY: 1, range: 45, speed: 1.6 },
        { x: 1680, y: 370, w: 140 },
        { x: 2050, y: 330, w: 100, moveX: 1, range: 70, speed: 1.4 },
        { x: 2380, y: 375, w: 120 },
        { x: 2860, y: 400, w: 120, moveX: 1, range: 70, speed: 1.5, phase: 1.5 },
        { x: 3180, y: 360, w: 130 }
      ],
      hazards: [
        { type: "spikes", x: 550, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 1750, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2460, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 3300, y: GROUND_Y, w: 54 },
        { type: "snowball", x: 1200, y: GROUND_Y, minX: 990, maxX: 1380, speed: 95, r: 19 },
        { type: "snowball", x: 2500, y: GROUND_Y, minX: 2320, maxX: 2740, speed: 105, r: 19 },
        { type: "wisp", x: 1320, y: 300, rangeY: 55, speed: 1.8, r: 15 },
        { type: "wisp", x: 2640, y: 290, rangeX: 70, speed: 1.5, phase: 0.8, r: 15 }
      ],
      orbs: expandOrbs([
        ["arc", 200, 430, 4, 46, 70], ["arc", 760, 415, 4, 42, 80],
        ["arc", 1120, 330, 3, 44, 40], ["arc", 1680, 335, 3, 48, 40],
        ["arc", 2040, 300, 3, 42, 40], ["arc", 2380, 340, 3, 44, 40],
        ["arc", 2860, 365, 4, 42, 50], ["arc", 3190, 325, 3, 46, 40],
        ["row", 3420, 400, 3, 44]
      ]),
      stars: [{ x: 2100, y: 245 }],
      checkpoints: [1900],
      hintLevel: 0
    },

    /* ---------------- 4. SOLAR WIND ---------------- */
    {
      id: 4,
      width: 4200,
      goalX: 4000,
      pace: 1.2,
      theme: {
        skyTop: "#080817", skyMid: "#1a1230", skyBottom: "#2d1c3d",
        aurora: ["#ff9f6e", "#4ef0a5", "#b46bff"], auroraAlpha: 0.78, auroraSpeed: 1.35, auroraBands: 4,
        mountainFar: "#211b3a", mountainNear: "#15142a", snowCap: "#f2dff0",
        tree: "#100f24", treeSnow: "#e8dcf2",
        cabin: "#3d2722", cabinRoof: "#e8dcf2", window: "#ffbd6b",
        lake: "#1a1836", groundTop: "#f4eaff", groundBody: "#26203f", iceEdge: "#c79bff",
        snowCount: 105, snowSpeed: 75, wind: -35, starAlpha: 0.8, mood: "solar"
      },
      ground: [[0, 680, GROUND_Y], [830, 520, GROUND_Y], [1520, 560, GROUND_Y], [2220, 480, GROUND_Y], [2860, 520, GROUND_Y], [3540, 660, GROUND_Y]],
      platforms: [
        { x: 380, y: 360, w: 110 },
        { x: 960, y: 355, w: 120, moveY: 1, range: 50, speed: 1.9 },
        { x: 1660, y: 340, w: 120 },
        { x: 2020, y: 390, w: 110, moveX: 1, range: 75, speed: 1.8, phase: 1.0 },
        { x: 2360, y: 345, w: 120 },
        { x: 2960, y: 355, w: 110, moveY: 1, range: 55, speed: 2.0, phase: 0.6 },
        { x: 3260, y: 380, w: 120 },
        { x: 3720, y: 350, w: 120 }
      ],
      hazards: [
        { type: "spikes", x: 410, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 1750, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2450, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 3100, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 3800, y: GROUND_Y, w: 54 },
        { type: "snowball", x: 1000, y: GROUND_Y, minX: 930, maxX: 1270, speed: 120, r: 19 },
        { type: "snowball", x: 3000, y: GROUND_Y, minX: 2870, maxX: 3290, speed: 125, r: 19 },
        { type: "wisp", x: 1400, y: 310, rangeY: 70, speed: 2.4, r: 16, hot: true },
        { type: "wisp", x: 2600, y: 280, rangeX: 90, speed: 2.2, r: 16, hot: true },
        { type: "wisp", x: 3450, y: 300, rangeY: 60, speed: 2.5, phase: 1.4, r: 16, hot: true }
      ],
      orbs: expandOrbs([
        ["arc", 220, 430, 3, 52, 75], ["arc", 870, 410, 3, 46, 80],
        ["arc", 1540, 410, 3, 48, 80], ["arc", 2320, 410, 3, 48, 75],
        ["arc", 2960, 410, 3, 46, 80], ["arc", 3640, 410, 3, 48, 80],
        ["row", 1680, 305, 2, 48]
      ]),
      stars: [{ x: 1720, y: 245 }, { x: 3780, y: 255 }],
      checkpoints: [1600, 2920],
      hintLevel: 0
    },

    /* ---------------- 5. MAGNETIC STORM ---------------- */
    {
      id: 5,
      width: 4600,
      goalX: 4400,
      pace: 1.24,
      theme: {
        skyTop: "#050816", skyMid: "#101938", skyBottom: "#1d2a50",
        aurora: ["#38e8d8", "#9b6bff", "#ff6f9c"], auroraAlpha: 0.85, auroraSpeed: 1.6, auroraBands: 4,
        mountainFar: "#131f3b", mountainNear: "#0d172e", snowCap: "#d8e6ff",
        tree: "#0a1326", treeSnow: "#e0ecff",
        cabin: "#3a271f", cabinRoof: "#e0ecff", window: "#ffd27a",
        lake: "#0d1e3c", groundTop: "#ecf5ff", groundBody: "#1b2c4b", iceEdge: "#9db8ff",
        snowCount: 120, snowSpeed: 90, wind: -55, starAlpha: 0.6, mood: "magnetic"
      },
      ground: [[0, 620, GROUND_Y], [780, 480, GROUND_Y], [1420, 520, GROUND_Y], [2100, 460, GROUND_Y], [2720, 520, GROUND_Y], [3400, 480, GROUND_Y], [4050, 550, GROUND_Y]],
      platforms: [
        { x: 320, y: 370, w: 100 },
        { x: 900, y: 350, w: 100, moveX: 1, range: 70, speed: 1.8 },
        { x: 1120, y: 390, w: 100 },
        { x: 1520, y: 340, w: 110, moveY: 1, range: 55, speed: 2.1 },
        { x: 1820, y: 380, w: 110 },
        { x: 2260, y: 345, w: 100, moveX: 1, range: 80, speed: 2.0, phase: 1.1 },
        { x: 2520, y: 390, w: 100 },
        { x: 2860, y: 335, w: 110, moveY: 1, range: 50, speed: 2.2, phase: 0.7 },
        { x: 3160, y: 380, w: 100 },
        { x: 3500, y: 345, w: 110, moveX: 1, range: 70, speed: 2.1, phase: 2.0 },
        { x: 3800, y: 385, w: 110 },
        { x: 4180, y: 355, w: 110 }
      ],
      hazards: [
        { type: "spikes", x: 370, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 1580, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2350, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2880, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 3550, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 4200, y: GROUND_Y, w: 54 },
        { type: "snowball", x: 1000, y: GROUND_Y, minX: 900, maxX: 1120, speed: 130, r: 19 },
        { type: "snowball", x: 3080, y: GROUND_Y, minX: 2980, maxX: 3180, speed: 135, r: 19 },
        { type: "wisp", x: 1300, y: 290, rangeY: 65, speed: 2.4, r: 16 },
        { type: "wisp", x: 2000, y: 275, rangeX: 80, speed: 2.2, phase: 0.9, r: 16 },
        { type: "wisp", x: 2200, y: 270, rangeY: 70, speed: 2.6, phase: 1.6, r: 16 },
        { type: "wisp", x: 3350, y: 280, rangeX: 90, speed: 2.5, phase: 0.4, r: 16 },
        { type: "wisp", x: 3750, y: 290, rangeY: 65, speed: 2.5, phase: 2.1, r: 16 }
      ],
      orbs: expandOrbs([
        ["arc", 180, 430, 3, 48, 75], ["arc", 780, 410, 3, 44, 80],
        ["arc", 1420, 410, 3, 48, 75], ["arc", 2100, 410, 3, 46, 80],
        ["arc", 2720, 410, 3, 48, 75], ["arc", 3400, 410, 3, 48, 80],
        ["arc", 4050, 410, 3, 46, 75], ["row", 3220, 345, 2, 46]
      ]),
      stars: [{ x: 1575, y: 245 }, { x: 2915, y: 240 }, { x: 3855, y: 290 }],
      checkpoints: [1500, 2800],
      hintLevel: 0
    },

    /* ---------------- 6. AURORA MASTER ---------------- */
    {
      id: 6,
      width: 5200,
      goalX: 5000,
      pace: 1.3,
      theme: {
        skyTop: "#040714", skyMid: "#0b1d3d", skyBottom: "#183c5a",
        aurora: ["#2ce6d0", "#4ef0a5", "#9b6bff", "#ff6f9c"], auroraAlpha: 1.0, auroraSpeed: 1.25, auroraBands: 5,
        mountainFar: "#122a48", mountainNear: "#0b1d35", snowCap: "#e6f7ff",
        tree: "#08192c", treeSnow: "#eaf8ff",
        cabin: "#3d281e", cabinRoof: "#eaf8ff", window: "#ffd680",
        lake: "#0c2747", groundTop: "#f2faff", groundBody: "#193652", iceEdge: "#6ef0dc",
        snowCount: 140, snowSpeed: 85, wind: -45, starAlpha: 0.9, mood: "master"
      },
      ground: [[0, 600, GROUND_Y], [770, 460, GROUND_Y], [1400, 480, GROUND_Y], [2050, 460, GROUND_Y], [2690, 480, GROUND_Y], [3340, 460, GROUND_Y], [3990, 480, GROUND_Y], [4660, 540, GROUND_Y]],
      platforms: [
        { x: 310, y: 365, w: 100 },
        { x: 780, y: 380, w: 110, moveX: 1, range: 65, speed: 1.9 },
        { x: 1010, y: 340, w: 100 },
        { x: 1480, y: 345, w: 110, moveY: 1, range: 55, speed: 2.2 },
        { x: 1760, y: 385, w: 110 },
        { x: 2130, y: 350, w: 100, moveX: 1, range: 75, speed: 2.1, phase: 0.8 },
        { x: 2400, y: 385, w: 100 },
        { x: 2760, y: 335, w: 110, moveY: 1, range: 55, speed: 2.3, phase: 1.2 },
        { x: 3050, y: 385, w: 110 },
        { x: 3410, y: 345, w: 100, moveX: 1, range: 75, speed: 2.2, phase: 2.0 },
        { x: 3700, y: 380, w: 110 },
        { x: 4060, y: 340, w: 110, moveY: 1, range: 55, speed: 2.4, phase: 0.5 },
        { x: 4340, y: 375, w: 110 },
        { x: 4720, y: 350, w: 120 }
      ],
      hazards: [
        { type: "spikes", x: 350, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 1520, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2220, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 2760, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 3500, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 4150, y: GROUND_Y, w: 54 },
        { type: "spikes", x: 4780, y: GROUND_Y, w: 54 },
        { type: "snowball", x: 1000, y: GROUND_Y, minX: 880, maxX: 1170, speed: 140, r: 20 },
        { type: "snowball", x: 3010, y: GROUND_Y, minX: 2920, maxX: 3060, speed: 150, r: 20 },
        { type: "snowball", x: 4300, y: GROUND_Y, minX: 4230, maxX: 4430, speed: 155, r: 20 },
        { type: "wisp", x: 1250, y: 285, rangeY: 70, speed: 2.5, r: 16, hot: true },
        { type: "wisp", x: 1950, y: 275, rangeX: 90, speed: 2.4, phase: 0.6, r: 16 },
        { type: "wisp", x: 2420, y: 270, rangeY: 75, speed: 2.7, phase: 1.4, r: 16, hot: true },
        { type: "wisp", x: 3250, y: 280, rangeX: 95, speed: 2.6, phase: 2.0, r: 16 },
        { type: "wisp", x: 3900, y: 275, rangeY: 70, speed: 2.7, phase: 0.9, r: 16, hot: true },
        { type: "wisp", x: 4600, y: 285, rangeX: 90, speed: 2.8, phase: 1.7, r: 16, hot: true }
      ],
      orbs: expandOrbs([
        ["arc", 180, 430, 3, 48, 75], ["arc", 780, 410, 3, 44, 80],
        ["arc", 1400, 410, 3, 46, 80], ["arc", 2050, 410, 3, 46, 80],
        ["arc", 2690, 410, 3, 46, 80], ["arc", 3340, 410, 3, 46, 80],
        ["arc", 3990, 410, 3, 46, 80], ["arc", 4660, 410, 3, 46, 80],
        ["row", 4740, 315, 3, 44]
      ]),
      stars: [{ x: 1060, y: 248 }, { x: 2815, y: 240 }, { x: 4115, y: 245 }, { x: 4780, y: 258 }],
      checkpoints: [1450, 2750, 4050],
      hintLevel: 0
    }
  ];

  window.AURORA_LEVELS = {
    VIEW_W, VIEW_H, GROUND_Y, PLATFORM_H,
    levels: levels.map((l) => Object.assign({}, l, {
      platforms: l.platforms.map((p) => Object.assign({ w: p.w, h: PLATFORM_H, moveX: 0, moveY: 0, range: 0, speed: 0, phase: 0 }, p)),
      hazards: l.hazards.map((h) => Object.assign({}, h)),
      orbs: l.orbs.map((o) => Object.assign({ taken: false }, o)),
      stars: l.stars.map((s) => Object.assign({ taken: false }, s)),
      checkpoints: l.checkpoints.map((x) => Object.assign({ x, active: false }))
    }))
  };
})();
