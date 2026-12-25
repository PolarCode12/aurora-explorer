/* =========================================================
   Aurora Explorer — Structural content data
   All translated text lives in js/i18n.js; this file keeps
   asset paths, coordinates, categories and answer keys.
   ========================================================= */
window.AURORA_DATA = {
  /* Serve WebP where supported; original JPEGs remain as universal fallback. */
  webp: (function () {
    try {
      return document.createElement("canvas").toDataURL("image/webp").indexOf("data:image/webp") === 0;
    } catch (e) { return false; }
  })(),

  asset: function (path) {
    return this.webp ? path.replace(/\.jpg$/i, ".webp") : path;
  },

  locations: {
    akaslompolo: {
      coords: "67.62° N, 24.55° E",
      image: "assets/images/lapland-cabin.jpg",
      minKp: 1,
      factKeys: [
        ["factSeason", "seasonValue"],
        ["factClear", "clearAkaslompolo"],
        ["factLight", "lightVeryLow"],
        ["factSpot", "spotAkaslompolo"]
      ]
    },
    levi: {
      coords: "67.80° N, 24.81° E",
      image: "assets/images/levi-aurora.jpg",
      minKp: 1,
      factKeys: [
        ["factSeason", "seasonValue"],
        ["factClear", "clearLevi"],
        ["factLight", "lightLow"],
        ["factSpot", "spotLevi"]
      ]
    },
    rovaniemi: {
      coords: "66.50° N, 25.73° E",
      image: "assets/images/ruka-aurora.jpg",
      minKp: 3,
      factKeys: [
        ["factSeason", "seasonValue"],
        ["factClear", "clearRovaniemi"],
        ["factLight", "lightModerate"],
        ["factSpot", "spotRovaniemi"]
      ]
    }
  },

  colors: [
    { key: "green", swatch: "#4ef0a5" },
    { key: "red", swatch: "#ff6f8d" },
    { key: "violet", swatch: "#9b6bff" }
  ],

  gallery: [
    { key: "g1", src: "assets/images/hero-aurora.jpg", category: "fells" },
    { key: "g2", src: "assets/images/lapland-cabin.jpg", category: "villages" },
    { key: "g3", src: "assets/images/levi-aurora.jpg", category: "fells" },
    { key: "g4", src: "assets/images/inari-lake.jpg", category: "fells" },
    { key: "g5", src: "assets/images/juoksenki-forest.jpg", category: "closeups" },
    { key: "g6", src: "assets/images/vuopajanniemi-ribbons.jpg", category: "closeups" },
    { key: "g7", src: "assets/images/ruka-aurora.jpg", category: "villages" }
  ],

  quiz: [
    { answer: 0 }, { answer: 1 }, { answer: 2 }, { answer: 1 },
    { answer: 2 }, { answer: 1 }, { answer: 0 }, { answer: 1 },
    { answer: 1 }, { answer: 1 }, { answer: 0 }, { answer: 1 }
  ],

  ranks: [
    { min: 11, key: "master" },
    { min: 8, key: "expert" },
    { min: 5, key: "explorer" },
    { min: 0, key: "novice" }
  ],

  credits: [
    ["Aurora borealis over Lapland", "Vincent Guth", "CC0", "https://commons.wikimedia.org/wiki/File:Aurora_borealis_over_Lapland_(Unsplash).jpg"],
    ["Aurora borealis over grillkota, Naamijoki, Pello", "YosemiteYamper", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Aurora_borealis_over_grillkota,_Naamijoki,_Pello.jpg"],
    ["Gentle but wide green aurora display over Levi", "Ximonic (Simo Räsänen)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Gentle_but_wide_green_aurora_display_over_Levi,_Kittil%C3%A4,_Lapland,_Finland,_2023_September_-_2.jpg"],
    ["Aurora borealis in Ruka, Finland", "Timo Newton-Syms", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Aurora_borealis_in_Ruka,_Finland.jpg"],
    ["Aurora borealis, Juoksenki", "YosemiteYamper", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Aurora_borealis,_Juoksenki.jpg"],
    ["Aurora borealis – Inarijärvi Finland", "Manfred Werner - Tsui", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Aurora_borealis_-_Inarij%C3%A4rvi_Finland_2013.03.10-11_031.jpg"],
    ["Swirly northern lights bands above Vuopajanniemi, Inari", "Ximonic (Simo Räsänen)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Slightly_swirly_northern_lights_bands_above_Vuopajanniemi,_Inari,_Lapland,_Finland,_2018_March.jpg"]
  ]
};
