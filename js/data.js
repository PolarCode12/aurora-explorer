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
    ["Swirly northern lights bands above Vuopajanniemi, Inari", "Ximonic (Simo Räsänen)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Slightly_swirly_northern_lights_bands_above_Vuopajanniemi,_Inari,_Lapland,_Finland,_2018_March.jpg"],
    ["Reindeer buck on fresh pasture (Norway)", "Are G Nilsen", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Reinbukken_p%C3%A5_frisk_gr%C3%B8nt_beite._-_panoramio.jpg"],
    ["Arctic fox in winter coat, Iceland", "Jonatan Pie", "CC0", "https://commons.wikimedia.org/wiki/File:Vulpes_lagopus_in_Iceland_(cropped_3).jpg"],
    ["Mountain hare, Kamchatka", "Евгений Егорейченков", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Lepus_timidus_-_%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%95%D0%B3%D0%BE%D1%80%D0%B5%D0%B9%D1%87%D0%B5%D0%BD%D0%BA%D0%BE%D0%B2_-_96446302.jpeg"],
    ["Bull moose, Eagle River, Alaska", "Paxson Woelber", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Alaska_moose.jpg"],
    ["Eurasian lynx, Bavarian Forest National Park", "Aconcagua", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Lynx_Nationalpark_Bayerischer_Wald_01.jpg"],
    ["Kodiak brown bear, Alaska", "Yathin S Krishnappa", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:2010-kodiak-bear-1.jpg"],
    ["Wolverine, Skansen, Stockholm", "Johan Fredriksson (Esquilo)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:J%C3%A4rv1.jpg"],
    ["Snowy owl carrying prey, Maine", "Chuck Homler / FocusOnWildlife.Me", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:SnowyOwlAmericanBlackDuck.jpg"]
  ],

  /* Seven destinations of the Arctic Explorer Map (stylized SVG coordinates). */
  explorer: [
    {
      key: "akaslompolo", x: 355, y: 275, minKp: 1,
      coords: "67.62° N, 24.55° E",
      image: "assets/images/lapland-cabin.jpg",
      label: { dx: -16, dy: -8, anchor: "end" }
    },
    {
      key: "yllas", x: 395, y: 320, minKp: 1,
      coords: "67.55° N, 24.45° E",
      image: "assets/images/hero-aurora.jpg",
      label: { dx: -16, dy: 12, anchor: "end" }
    },
    {
      key: "levi", x: 455, y: 235, minKp: 1,
      coords: "67.80° N, 24.81° E",
      image: "assets/images/levi-aurora.jpg",
      label: { dx: 16, dy: -8, anchor: "start" }
    },
    {
      key: "rovaniemi", x: 475, y: 400, minKp: 3,
      coords: "66.50° N, 25.73° E",
      image: "assets/images/ruka-aurora.jpg",
      label: { dx: 16, dy: 4, anchor: "start" }
    },
    {
      key: "inari", x: 575, y: 145, minKp: 1,
      coords: "68.91° N, 27.03° E",
      image: "assets/images/inari-lake.jpg",
      label: { dx: 16, dy: -10, anchor: "start" }
    },
    {
      key: "saariselka", x: 605, y: 215, minKp: 1,
      coords: "68.45° N, 27.43° E",
      image: "assets/images/vuopajanniemi-ribbons.jpg",
      label: { dx: 16, dy: 6, anchor: "start" }
    },
    {
      key: "kilpisjarvi", x: 135, y: 95, minKp: 1,
      coords: "69.06° N, 20.98° E",
      image: "assets/images/juoksenki-forest.jpg",
      label: { dx: 16, dy: 4, anchor: "start" }
    }
  ],

  /* Local Wikimedia Commons wildlife portraits with full attribution. */
  wildlife: [
    {
      key: "reindeer", latin: "Rangifer tarandus",
      image: "assets/images/wildlife/reindeer.jpg",
      artist: "Are G Nilsen", license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      commons: "https://commons.wikimedia.org/wiki/File:Reinbukken_p%C3%A5_frisk_gr%C3%B8nt_beite._-_panoramio.jpg"
    },
    {
      key: "arctic-fox", latin: "Vulpes lagopus",
      image: "assets/images/wildlife/arctic-fox.jpg",
      artist: "Jonatan Pie", license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      commons: "https://commons.wikimedia.org/wiki/File:Vulpes_lagopus_in_Iceland_(cropped_3).jpg"
    },
    {
      key: "mountain-hare", latin: "Lepus timidus",
      image: "assets/images/wildlife/mountain-hare.jpg",
      artist: "Евгений Егорейченков", license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      commons: "https://commons.wikimedia.org/wiki/File:Lepus_timidus_-_%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%95%D0%B3%D0%BE%D1%80%D0%B5%D0%B9%D1%87%D0%B5%D0%BD%D0%BA%D0%BE%D0%B2_-_96446302.jpeg"
    },
    {
      key: "moose", latin: "Alces alces",
      image: "assets/images/wildlife/moose.jpg",
      artist: "Paxson Woelber", license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      commons: "https://commons.wikimedia.org/wiki/File:Alaska_moose.jpg"
    },
    {
      key: "lynx", latin: "Lynx lynx",
      image: "assets/images/wildlife/lynx.jpg",
      artist: "Aconcagua", license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      commons: "https://commons.wikimedia.org/wiki/File:Lynx_Nationalpark_Bayerischer_Wald_01.jpg"
    },
    {
      key: "brown-bear", latin: "Ursus arctos",
      image: "assets/images/wildlife/brown-bear.jpg",
      artist: "Yathin S Krishnappa", license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      commons: "https://commons.wikimedia.org/wiki/File:2010-kodiak-bear-1.jpg"
    },
    {
      key: "wolverine", latin: "Gulo gulo",
      image: "assets/images/wildlife/wolverine.jpg",
      artist: "Johan Fredriksson (Esquilo)", license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      commons: "https://commons.wikimedia.org/wiki/File:J%C3%A4rv1.jpg"
    },
    {
      key: "snowy-owl", latin: "Bubo scandiacus",
      image: "assets/images/wildlife/snowy-owl.jpg",
      artist: "Chuck Homler / FocusOnWildlife.Me", license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      commons: "https://commons.wikimedia.org/wiki/File:SnowyOwlAmericanBlackDuck.jpg"
    }
  ],

  /* Aurora simulator colour palettes (three stop colours per curtain). */
  simPalettes: [
    { key: "classic", swatch: "#4ef0a5", stops: ["#2ce6d0", "#4ef0a5", "#9b6bff"] },
    { key: "emerald", swatch: "#7dff9b", stops: ["#25d387", "#7dff9b", "#2ce6d0"] },
    { key: "violet", swatch: "#b48cff", stops: ["#6f7dff", "#b48cff", "#ff7bd5"] },
    { key: "crimson", swatch: "#ff6f8d", stops: ["#4ef0a5", "#ff9b6b", "#ff5f87"] },
    { key: "ice", swatch: "#8fe8ff", stops: ["#3ba8ff", "#8fe8ff", "#d4f8ff"] }
  ],

  /* Shared achievement definitions (labels live in i18n under achievements.defs.<key>). */
  achievements: [
    { key: "quizFirst", icon: "✦", stat: "quizCompleted", target: 1, area: "quiz" },
    { key: "quizMaster", icon: "★", stat: "bestQuizScore", target: 10, area: "quiz" },
    { key: "quizPerfect", icon: "♛", stat: "bestQuizScore", target: 12, area: "quiz" },
    { key: "gameFirst", icon: "▶", stat: "levelsCompleted", target: 1, area: "game" },
    { key: "gameHalf", icon: "❄", stat: "levelsCompleted", target: 3, area: "game" },
    { key: "gameComplete", icon: "♜", stat: "finishedGame", target: 1, area: "game" },
    { key: "mapFirst", icon: "◉", stat: "visitedPlaces", target: 1, area: "map" },
    { key: "mapHalf", icon: "◈", stat: "visitedPlaces", target: 4, area: "map" },
    { key: "mapAll", icon: "✧", stat: "visitedPlaces", target: 7, area: "map" },
    { key: "simCreative", icon: "≋", stat: "simAdjustments", target: 5, area: "sim" },
    { key: "simRandom", icon: "⚄", stat: "simRandom", target: 1, area: "sim" },
    { key: "wildlifeCurious", icon: "❖", stat: "viewedAnimals", target: 3, area: "wildlife" },
    { key: "wildlifeAll", icon: "✺", stat: "viewedAnimals", target: 8, area: "wildlife" },
    { key: "forecastCheck", icon: "☁", stat: "forecastLoaded", target: 1, area: "site" },
    { key: "polyglot", icon: "文", stat: "languagesUsed", target: 3, area: "site" }
  ]
};
