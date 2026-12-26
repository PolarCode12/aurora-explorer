/* =========================================================
   Aurora Explorer — Translation system (DE / EN / FI)
   Add a language by adding a top-level object in `translations`.
   ========================================================= */
window.AURORA_I18N = (function () {
  "use strict";

  const STORAGE_KEY = "aurora-explorer-lang";
  const supported = ["de", "en", "fi"];
  const fallback = "en";

  const translations = {
    /* ------------------------------- ENGLISH ------------------------------- */
    en: {
      meta: {
        title: "Aurora Explorer — Discover the Northern Lights of Finland",
        description: "Aurora Explorer — discover the northern lights of Finnish Lapland, explore Äkäslompolo, Rovaniemi and Levi, learn the science, and test your knowledge.",
        ogTitle: "Aurora Explorer — Discover the Northern Lights of Finland",
        ogDescription: "Explore the best northern lights viewing spots in Finnish Lapland, compare Kp conditions on an interactive map, learn the science and take the aurora quiz.",
        ogLocale: "en_US"
      },
      ui: {
        skip: "Skip to content",
        navLabel: "Primary navigation",
        navHome: "Home",
        navMap: "Aurora Map",
        navScience: "Science",
        navGallery: "Gallery",
        navQuiz: "Aurora Quiz",
        navGame: "Aurora Catcher",
        navOpen: "Open navigation menu",
        navClose: "Close navigation menu",
        langLabel: "Language",
        backToTop: "Back to top",
        footerTagline: "Your guide to the northern lights of Finnish Lapland.",
        footerRights: "© 2026 Aurora Explorer · Lapland, Finland",
        footerSeason: "Best aurora season: September – March",
        creditsSummary: "Image credits (Wikimedia Commons)",
        brandAria: "Aurora Explorer — Home",
        heroFactsAria: "Aurora facts",
        scrollAria: "Scroll to Aurora Map",
        galleryFiltersAria: "Filter gallery images",
        footerNavAria: "Footer navigation",
        scienceStepsAria: "Aurora formation steps",
        quizOptionsAria: "Answer options",
        resetShort: "Reset",
        showImage: "Show {{title}}"
      },
      hero: {
        eyebrow: "Finland · Lapland · 66°–70° N",
        title: 'Discover the <span class="gradient-text">Aurora</span>',
        lead: "Beneath the darkest skies of Europe, the northern lights paint the Arctic in emerald, turquoise and violet. Explore the finest viewing spots in Finnish Lapland and learn what makes this spectacle happen.",
        ctaMap: "Explore the Map",
        ctaScience: "How Aurora Works",
        stat1: "clear nights / year",
        stat2: "typical activity",
        stat3: "aurora season",
        stat3Value: "Sep – Mar",
        scroll: "Scroll to explore"
      },
      map: {
        eyebrow: "01 · Find your sky",
        title: 'Aurora <span class="gradient-text">Map</span>',
        lead: "Finnish Lapland sits directly beneath the auroral oval. Select a destination to compare viewing conditions, then adjust geomagnetic activity to see how far south the lights reach.",
        mapTitle: "Lapland, Finland",
        mapSubtitle: "Stylized regional map · drag to pan",
        zoomGroup: "Map zoom controls",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        reset: "Reset view",
        regionSweden: "SWEDEN",
        regionRussia: "RUSSIA",
        regionGulf: "GULF OF BOTHNIA",
        regionOval: "AURORAL OVAL",
        regionFinland: "FINLAND",
        pinAria: "{{name}} — select viewing spot",
        kpLabel: "Geomagnetic activity",
        kpHint: "A higher Kp pushes the auroral oval farther south and makes the lights brighter.",
        kpScale0: "0 Quiet",
        kpScale3: "3 Active",
        kpScale5: "5 Storm",
        kpScale9: "9 Extreme",
        kpQuiet: "Quiet sky",
        kpActive: "Active",
        kpStrong: "Strong",
        kpStorm: "Geomagnetic storm",
        visibilityAt: "Visibility at",
        quickpickLabel: "Choose a Lapland destination",
        badgeOval: "Aurora Oval",
        badgeArctic: "Arctic Circle",
        factSeason: "Best season",
        factClear: "Clear-sky nights",
        factLight: "Light pollution",
        factSpot: "Top viewpoint",
        seasonValue: "Sep – Mar",
        tipLabel: "Local tip",
        excellent: "Excellent",
        good: "Good",
        fair: "Fair",
        rare: "Rare",
        lightVeryLow: "Very low",
        lightLow: "Low",
        lightModerate: "Moderate",
        spotAkaslompolo: "Frozen Ylläsjärvi",
        spotLevi: "Levi Fell summit",
        spotRovaniemi: "Ounasjoki riverbanks",
        mapAria: "Interactive stylized map of Finnish Lapland with Äkäslompolo, Levi and Rovaniemi",
        clearAkaslompolo: "~200 / year",
        clearLevi: "~190 / year",
        clearRovaniemi: "~180 / year"
      },
      locations: {
        akaslompolo: {
          name: "Äkäslompolo",
          region: "Western Lapland · Ylläs area",
          alt: "Illustrative photo: northern lights above a traditional grillkota cabin in Pello, western Finnish Lapland",
          description: "A peaceful lakeside village nestled beside Lake Ylläsjärvi and the Ylläs fell. With very little artificial light and an open northern horizon, it is one of Finland's most reliable aurora bases.",
          tip: "Step onto the frozen lake away from the village lights between 21:00 and 01:00 — the dark fell horizon makes even a modest Kp 2 display stand out."
        },
        levi: {
          name: "Levi",
          region: "Kittilä · Western Lapland",
          alt: "Wide green aurora display above the snowy fell of Levi in Kittilä, Lapland",
          description: "A high fell and ski resort near the village of Sirkka. Its elevation gives wide, unobstructed views of the sky, while the surrounding wilderness stays wonderfully dark.",
          tip: "Move beyond the resort floodlights — the upper slopes and trails toward Sirkka offer a much darker northern sky for photography."
        },
        rovaniemi: {
          name: "Rovaniemi",
          region: "Arctic Circle · Lapland capital",
          alt: "Illustrative photo: aurora borealis glowing above snowy fells and forest in Ruka, Finnish Lapland",
          description: "The capital of Finnish Lapland, sitting right on the Arctic Circle where the Kemijoki and Ounasjoki rivers meet. Easy to reach, with the aurora oval just to the north.",
          tip: "Drive 20–30 minutes north or east of town to escape city glow. From Kp 4 upwards, the lights can appear directly over Rovaniemi."
        }
      },
      science: {
        eyebrow: "02 · The physics of light",
        title: 'The <span class="gradient-text">Science</span> Behind the Glow',
        lead: "Auroras happen when charged particles from the Sun collide with gases high in Earth's atmosphere. Step through the process below to see how solar energy becomes light.",
        diagramLabel: "Diagram: solar wind interacting with Earth's magnetosphere to create auroras",
        step0Title: "Solar wind",
        step0Html: "<p>The Sun constantly streams electrons and protons into space at 300–800 km/s. When a flare or coronal mass ejection sends a faster, denser wave toward Earth, it can trigger a geomagnetic storm.</p>",
        step1Title: "Magnetic shield",
        step1Html: "<p>Earth's magnetic field deflects most of this plasma and forms a stretched magnetosphere. Magnetic reconnection in its tail accelerates particles along field lines down toward the polar regions.</p>",
        step2Title: "Atmospheric collision",
        step2Html: "<p>Between roughly 80 and 300 km above the surface, energetic electrons collide with oxygen and nitrogen atoms, transferring energy and leaving them in an excited state.</p>",
        step3Title: "Photons & curtains",
        step3Html: "<p>As the excited gases relax, they release photons — green, red, blue or violet depending on the gas and altitude. Aligned with magnetic field lines, the glow forms drifting curtains and rays.</p>",
        step0Sub: "The Sun releases charged particles",
        step1Sub: "Earth's field guides them poleward",
        step2Sub: "Particles excite oxygen and nitrogen",
        step3Sub: "Excited gases release coloured light",
        colorsHead: 'Why so many <span class="gradient-text">colours</span>?',
        colorsLead: "The colour depends on which gas is hit and how high in the atmosphere the collision happens.",
        greenName: "Emerald Green",
        greenMeta: "Atomic oxygen · 557.7 nm",
        greenAltitude: "100 – 300 km",
        greenText: "The most common aurora colour. Produced when excited oxygen releases energy about 100–300 km above Earth.",
        redName: "Crimson Red",
        redMeta: "Atomic oxygen · 630.0 nm",
        redAltitude: "Above 300 km",
        redText: "A rarer, high-altitude glow seen at the top of tall rays and during strong geomagnetic storms.",
        violetName: "Violet & Blue",
        violetMeta: "Molecular nitrogen · 391–428 nm",
        violetAltitude: "80 – 120 km",
        violetText: "Nitrogen at the lower edge of the curtains paints delicate purple and blue fringes.",
        kpTitle: "Why Lapland is special",
        kpHtml: "The <strong>Kp index</strong> (0–9) measures geomagnetic activity. Finnish Lapland lies under the <strong>auroral oval</strong>, a ring around the magnetic pole where auroras occur frequently — so even modest Kp 2–3 can produce a spectacular display on a clear, dark night."
      },
      gallery: {
        eyebrow: "03 · Moments from the Arctic",
        title: 'Aurora <span class="gradient-text">Gallery</span>',
        lead: "A collection of northern lights scenes across Finnish Lapland. Click any image to enlarge it and browse the full-screen viewer.",
        filterAll: "All scenes",
        filterFells: "Fells & Lakes",
        filterVillages: "Villages",
        filterCloseups: "Light Shows",
        enlarge: "Enlarge: {{title}}",
        label: "Image viewer",
        zoomGroup: "Zoom controls",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        zoomReset: "Reset zoom",
        close: "Close viewer",
        prev: "Previous image",
        next: "Next image",
        thumbs: "Image thumbnails",
        items: {
          g1: {
            title: "Aurora over Lapland",
            desc: "Starry Arctic night with sweeping green light — Finnish Lapland",
            alt: "Vivid green aurora borealis over a snowy Lapland landscape under stars"
          },
          g2: {
            title: "Grillkota under the lights",
            desc: "Traditional wilderness shelter in Pello, western Lapland",
            alt: "Northern lights above a wooden grillkota cabin in Pello, western Finnish Lapland"
          },
          g3: {
            title: "Green arc above Levi",
            desc: "A gentle but wide display over Levi fell, Kittilä",
            alt: "Wide green aurora arc over the snowy fell of Levi in Kittilä, Lapland"
          },
          g4: {
            title: "Reflections on Inarijärvi",
            desc: "Aurora mirrored on one of Finland's largest lakes",
            alt: "Aurora borealis reflected in the dark waters of Lake Inarijärvi in Finland"
          },
          g5: {
            title: "Snowy taiga & northern lights",
            desc: "Aurora above the winter forest at Juoksenki, Enontekiö",
            alt: "Northern lights glowing over a snow-covered forest in Juoksenki, Enontekiö"
          },
          g6: {
            title: "Swirling ribbons over Inari",
            desc: "Dancing aurora bands above Vuopajanniemi, March 2018",
            alt: "Swirling northern lights bands above Vuopajanniemi in Inari, Lapland"
          },
          g7: {
            title: "Lapland winter glow",
            desc: "Aurora borealis in Ruka, Kuusamo",
            alt: "Aurora borealis over snowy terrain in Ruka, Finland"
          }
        }
      },
      quiz: {
        eyebrow: "04 · Test your Arctic knowledge",
        title: 'Aurora <span class="gradient-text">Quiz</span>',
        lead: "Twelve questions about the northern lights, Finnish Lapland and the science behind the sky.",
        kicker: "Ready to chase the lights?",
        introTitle: "How much do you know about the Aurora?",
        introText: "Answer 12 multiple-choice questions, get instant explanations, and find out your Aurora rank.",
        meta1: "12 questions",
        meta2: "Instant feedback",
        meta3: "Score & rank",
        start: "Start the Quiz",
        counter: "Question {{current}} / {{total}}",
        score: "Score: {{score}}",
        progressLabel: "Quiz progress",
        chooseHint: "Choose one answer to continue",
        correct: "Correct!",
        wrong: "Not quite — the right answer was {{letter}}",
        next: "Next question",
        seeResults: "See results",
        percent: "{{percent}}% accuracy",
        scoreOutOf: "/ {{total}} correct",
        reviewTitle: "Answer review",
        reviewYour: "Your answer: {{letter}} ({{verdict}})",
        verdictCorrect: "correct",
        verdictWrong: "incorrect",
        restart: "Try Again",
        exploreMap: "Explore the Map",
        ranks: {
          master: { title: "Northern Lights Master", message: "Exceptional! You know the sky, the science and the best spots in Lapland. Pack a camera and head north." },
          expert: { title: "Aurora Expert", message: "Impressive knowledge — you're ready to read the Kp forecast and pick the perfect dark viewpoint." },
          explorer: { title: "Lapland Explorer", message: "A solid start! Brush up on the science and you'll be chasing curtains like a local." },
          novice: { title: "Aurora Novice", message: "Every aurora hunter starts somewhere. Explore the Science and Map sections, then try again!" }
        },
        q1: {
          q: "Which charged particles mainly cause the aurora borealis?",
          o0: "Electrons carried by the solar wind from the Sun",
          o1: "Dust particles from the Moon",
          o2: "Protons escaping from Earth's core",
          o3: "Radio waves from distant galaxies",
          e: "Electrons (and some protons) accelerated in Earth's magnetosphere by the solar wind collide with atmospheric gases and make them glow."
        },
        q2: {
          q: "Which gas produces the most common green aurora colour?",
          o0: "Nitrogen",
          o1: "Oxygen",
          o2: "Helium",
          o3: "Carbon dioxide",
          e: "Atomic oxygen emits the familiar green light at a wavelength of 557.7 nm, roughly 100–300 km above the ground."
        },
        q3: {
          q: "Roughly how high above Earth do most visible auroras form?",
          o0: "5 – 10 km",
          o1: "30 – 50 km",
          o2: "100 – 300 km",
          o3: "1,000 – 2,000 km",
          e: "The glowing layers sit in the thermosphere, typically between 80 and 300 km altitude — far above clouds and aircraft."
        },
        q4: {
          q: "What does the Kp index measure?",
          o0: "Cloud cover in Lapland",
          o1: "Geomagnetic activity",
          o2: "Arctic air temperature",
          o3: "Snow depth",
          e: "The planetary K-index (0–9) rates geomagnetic disturbance. A higher Kp means a stronger, more widespread aurora oval."
        },
        q5: {
          q: "Which Finnish town is located directly on the Arctic Circle?",
          o0: "Helsinki",
          o1: "Tampere",
          o2: "Rovaniemi",
          o3: "Turku",
          e: "Rovaniemi, the capital of Finnish Lapland, lies on the Arctic Circle at about 66.5° N."
        },
        q6: {
          q: "When is the best season to see the northern lights in Finnish Lapland?",
          o0: "May to August",
          o1: "September to March",
          o2: "Only in July",
          o3: "Equally all year round",
          e: "Dark nights and frequent clear skies make September through March the prime season; summer is too bright in the north."
        },
        q7: {
          q: "Why is Finnish Lapland such a good aurora destination?",
          o0: "It lies beneath the auroral oval around the magnetic pole",
          o1: "It has the world's highest mountains",
          o2: "Warm ocean currents create the glow",
          o3: "Volcanic activity lights up the sky",
          e: "The auroral oval encircles the magnetic pole, so northern Lapland sits under the region where auroras occur most often."
        },
        q8: {
          q: "Which colour can high-altitude oxygen (above ~300 km) produce?",
          o0: "Bright yellow",
          o1: "Red",
          o2: "Pure white",
          o3: "Orange",
          e: "At very high altitudes, oxygen emits red light at 630.0 nm, often seen as the reddish top of strong auroral rays."
        },
        q9: {
          q: "What does Earth's magnetic field do to the solar wind?",
          o0: "It turns sunlight into rain",
          o1: "It channels charged particles toward the polar regions",
          o2: "It stops all solar radiation",
          o3: "It creates the phases of the Moon",
          e: "The magnetosphere deflects most solar wind but guides energetic particles along field lines into the polar upper atmosphere."
        },
        q10: {
          q: "Even during a strong geomagnetic storm, what can hide the aurora?",
          o0: "Snow on the ground",
          o1: "Cloudy skies and bright light pollution",
          o2: "Temperatures below −20 °C",
          o3: "A calm wind",
          e: "You need a clear view of the sky and darkness. Clouds block the light, and artificial glow washes out faint displays."
        },
        q11: {
          q: "Which Lapland village sits by the shore of Lake Ylläsjärvi?",
          o0: "Äkäslompolo",
          o1: "Inari",
          o2: "Sodankylä",
          o3: "Kemi",
          e: "Äkäslompolo is a lakeside village in western Lapland next to Lake Ylläsjärvi and the Ylläs fell — a classic aurora spot."
        },
        q12: {
          q: "What is the aurora in the Southern Hemisphere called?",
          o0: "Aurora Borealis",
          o1: "Aurora Australis",
          o2: "Polar Halo",
          o3: "Solar Corona",
          e: "Aurora Australis is the southern counterpart; Aurora Borealis refers to the northern lights."
        }
      },
      game: {
        eyebrow: "05 · Lapland arcade",
        title: 'Aurora <span class="gradient-text">Catcher</span>',
        lead: "Help a little Lapland reindeer collect glowing northern-light energy across six winter levels. Leap over ice spikes, ride moving snow platforms and chase the aurora to the finish gate.",
        canvasAria: "Aurora Catcher game canvas — side-scrolling reindeer platformer",
        deerAria: "Cartoon Lapland reindeer with antlers and a red Nordic scarf",
        logo: "Aurora Catcher",
        tagline: "Six arctic levels · One brave reindeer · Endless northern lights",
        highscore: "Highscore",
        progress: "Unlocked",
        play: "Play",
        levelSelect: "Select level",
        keyMove: "← → / A D",
        controlsMove: "Move",
        keyJump: "Space / W",
        controlsJump: "Jump",
        controlsPause: "Pause",
        sound: "Sound effects",
        music: "Music",
        touchLeft: "Move left",
        touchRight: "Move right",
        touchJump: "Jump",
        touchJumpLabel: "JUMP",
        hudLevel: "Level",
        hudScore: "Score",
        pauseBtn: "Pause game",
        levelsTitle: "Choose a level",
        levelBest: "Best: {{score}}",
        levelBanner: "LEVEL {{n}}",
        level1Name: "First Lights",
        level1Desc: "A calm winter landscape — learn to run and jump.",
        level2Name: "Dancing Lights",
        level2Desc: "More obstacles and the first moving snow platforms.",
        level3Name: "Arctic Storm",
        level3Desc: "Blizzard winds, rolling snowballs and drifting wisps.",
        level4Name: "Solar Wind",
        level4Desc: "Faster pace, glowing solar wisps and rarer bonuses.",
        level5Name: "Magnetic Storm",
        level5Desc: "Complex platform chains and special shield stars.",
        level6Name: "Aurora Master",
        level6Desc: "The grand finale beneath the brightest aurora of all.",
        checkpoint: "CHECKPOINT!",
        shieldBreak: "SHIELD BLOCKED!",
        tutorial1: "Use ← → or A / D to run, Space or W to jump.",
        tutorial2: "Collect glowing green energy orbs for points.",
        tutorial3: "Golden stars grant +500 points and a protective shield!",
        pauseTitle: "Paused",
        pauseText: "Take a breath under the northern lights. Your progress is saved.",
        resume: "Resume",
        restart: "Restart",
        quitToMenu: "Main menu",
        back: "Back",
        resultsTitle: "Level complete",
        resultsScore: "Points",
        resultsOrbs: "Energy orbs",
        resultsBest: "Personal best",
        resultsNewRecord: "New personal record!",
        nextLevel: "Next level",
        gameoverTitle: "Game over",
        gameoverText: "The aurora will wait for you. Try this level again and reach the finish gate!",
        tryAgain: "Try again",
        endingBadge: "Aurora Master",
        endingTitle: "You caught the northern lights!",
        endingText: "All six Lapland levels conquered. The sky belongs to you, brave reindeer."
      },
      errors: {
        imageLoad: "The image could not be loaded.",
        storage: "Your language preference could not be saved in this browser."
      }
    },

    /* ------------------------------- DEUTSCH ------------------------------- */
    de: {
      meta: {
        title: "Aurora Explorer – Die Nordlichter Finnlands entdecken",
        description: "Aurora Explorer: Entdecke die Nordlichter in Finnisch-Lappland, erkunde Äkäslompolo, Rovaniemi und Levi, verstehe die Wissenschaft und teste dein Wissen.",
        ogTitle: "Aurora Explorer – Die Nordlichter Finnlands entdecken",
        ogDescription: "Entdecke die besten Nordlichter-Orte in Finnisch-Lappland, vergleiche Kp-Bedingungen auf einer interaktiven Karte, erfahre die Wissenschaft und starte das Quiz.",
        ogLocale: "de_DE"
      },
      ui: {
        skip: "Zum Inhalt springen",
        navLabel: "Hauptnavigation",
        navHome: "Startseite",
        navMap: "Nordlichter-Karte",
        navScience: "Wissenschaft",
        navGallery: "Galerie",
        navQuiz: "Nordlichter-Quiz",
        navGame: "Aurora Catcher",
        navOpen: "Navigationsmenü öffnen",
        navClose: "Navigationsmenü schließen",
        langLabel: "Sprache wählen",
        backToTop: "Nach oben",
        footerTagline: "Dein Guide zu den Nordlichtern in Finnisch-Lappland.",
        footerRights: "© 2026 Aurora Explorer · Lappland, Finnland",
        footerSeason: "Beste Nordlichter-Saison: September – März",
        creditsSummary: "Bildnachweise (Wikimedia Commons)",
        brandAria: "Aurora Explorer – Startseite",
        heroFactsAria: "Fakten zu den Nordlichtern",
        scrollAria: "Zur Nordlichter-Karte scrollen",
        galleryFiltersAria: "Galeriebilder filtern",
        footerNavAria: "Footer-Navigation",
        scienceStepsAria: "Schritte der Nordlichter-Entstehung",
        quizOptionsAria: "Antwortmöglichkeiten",
        resetShort: "Zurück",
        showImage: "{{title}} anzeigen"
      },
      hero: {
        eyebrow: "Finnland · Lappland · 66°–70° N",
        title: 'Entdecke die <span class="gradient-text">Nordlichter</span>',
        lead: "Unter dem dunkelsten Himmel Europas malen die Nordlichter die Arktis in Smaragdgrün, Türkis und Violett. Entdecke die schönsten Beobachtungsorte in Finnisch-Lappland und erfahre, wie dieses Schauspiel entsteht.",
        ctaMap: "Karte erkunden",
        ctaScience: "So funktioniert's",
        stat1: "klare Nächte / Jahr",
        stat2: "typische Aktivität",
        stat3: "Nordlichter-Saison",
        stat3Value: "Sept – März",
        scroll: "Scrollen zum Entdecken"
      },
      map: {
        eyebrow: "01 · Finde deinen Himmel",
        title: 'Nordlichter-<span class="gradient-text">Karte</span>',
        lead: "Finnisch-Lappland liegt direkt unter dem Aurora-Oval. Wähle einen Ort, um Beobachtungsbedingungen zu vergleichen, und verändere die geomagnetische Aktivität, um zu sehen, wie weit die Lichter nach Süden reichen.",
        mapTitle: "Lappland, Finnland",
        mapSubtitle: "Stilisierte Regionalkarte · Ziehen zum Verschieben",
        zoomGroup: "Karten-Zoomsteuerung",
        zoomIn: "Vergrößern",
        zoomOut: "Verkleinern",
        reset: "Ansicht zurücksetzen",
        regionSweden: "SCHWEDEN",
        regionRussia: "RUSSLAND",
        regionGulf: "BOTNISCHER MEERBUSEN",
        regionOval: "AURORA-OVAL",
        regionFinland: "FINNLAND",
        pinAria: "{{name}} – Beobachtungsort auswählen",
        kpLabel: "Geomagnetische Aktivität",
        kpHint: "Ein höherer Kp-Wert verschiebt das Aurora-Oval nach Süden und lässt die Lichter heller erscheinen.",
        kpScale0: "0 Ruhig",
        kpScale3: "3 Aktiv",
        kpScale5: "5 Sturm",
        kpScale9: "9 Extrem",
        kpQuiet: "Ruhiger Himmel",
        kpActive: "Aktiv",
        kpStrong: "Stark",
        kpStorm: "Geomagnetischer Sturm",
        visibilityAt: "Sichtbarkeit bei",
        quickpickLabel: "Reiseziel in Lappland wählen",
        badgeOval: "Aurora-Oval",
        badgeArctic: "Polarkreis",
        factSeason: "Beste Saison",
        factClear: "Klare Nächte",
        factLight: "Lichtverschmutzung",
        factSpot: "Bester Aussichtspunkt",
        seasonValue: "Sept – März",
        tipLabel: "Tipp vor Ort",
        excellent: "Hervorragend",
        good: "Gut",
        fair: "Mäßig",
        rare: "Selten",
        lightVeryLow: "Sehr gering",
        lightLow: "Gering",
        lightModerate: "Mäßig",
        spotAkaslompolo: "Gefrorener Ylläsjärvi",
        spotLevi: "Gipfel des Levi Fell",
        spotRovaniemi: "Ufer des Ounasjoki",
        mapAria: "Interaktive stilisierte Karte von Finnisch-Lappland mit Äkäslompolo, Levi und Rovaniemi",
        clearAkaslompolo: "~200 / Jahr",
        clearLevi: "~190 / Jahr",
        clearRovaniemi: "~180 / Jahr"
      },
      locations: {
        akaslompolo: {
          name: "Äkäslompolo",
          region: "Westlappland · Ylläs-Gebiet",
          alt: "Beispielbild: Nordlichter über einer traditionellen Grillkota-Hütte in Pello, westliches Finnisch-Lappland",
          description: "Ein ruhiges Dorf am Ufer des Ylläsjärvi, umgeben vom Ylläs-Fell. Mit kaum künstlichem Licht und freiem Blick nach Norden gehört es zu den zuverlässigsten Nordlichter-Stützpunkten Finnlands.",
          tip: "Geh zwischen 21 und 1 Uhr auf das zugefrorene Seeufer, weg vom Dorflicht – der dunkle Fellhorizont lässt schon Kp 2 deutlich zur Geltung kommen."
        },
        levi: {
          name: "Levi",
          region: "Kittilä · Westlappland",
          alt: "Breites grünes Nordlicht über dem verschneiten Levi-Fell in Kittilä, Lappland",
          description: "Ein hohes Fell und Skiresort nahe dem Dorf Sirkka. Die Höhe bietet weite, ungehinderte Blicke in den Himmel, während die umliegende Wildnis angenehm dunkel bleibt.",
          tip: "Verlasse die Flutlichter des Resorts: Die oberen Hänge und Wege Richtung Sirkka bieten einen deutlich dunkleren Nordhimmel für Fotos."
        },
        rovaniemi: {
          name: "Rovaniemi",
          region: "Polarkreis · Hauptstadt Lapplands",
          alt: "Beispielbild: Nordlichter über verschneiten Fellen und Wäldern in Ruka, Finnisch-Lappland",
          description: "Die Hauptstadt Finnisch-Lapplands direkt auf dem Polarkreis, wo Kemijoki und Ounasjoki zusammenfließen. Gut erreichbar, mit dem Aurora-Oval direkt im Norden.",
          tip: "Fahre 20–30 Minuten nördlich oder östlich aus der Stadt hinaus, um das Stadtlicht hinter dir zu lassen. Ab Kp 4 können die Lichter direkt über Rovaniemi erscheinen."
        }
      },
      science: {
        eyebrow: "02 · Die Physik des Lichts",
        title: 'Die <span class="gradient-text">Wissenschaft</span> hinter dem Leuchten',
        lead: "Nordlichter entstehen, wenn geladene Teilchen der Sonne auf Gase in der oberen Atmosphäre der Erde treffen. Gehe die Schritte durch und erfahre, wie solare Energie zu Licht wird.",
        diagramLabel: "Schema: Sonnenwind wirkt auf die Magnetosphäre der Erde und erzeugt Nordlichter",
        step0Title: "Sonnenwind",
        step0Html: "<p>Die Sonne schleudert ständig Elektronen und Protonen mit 300–800 km/s ins All. Wenn ein Sonnenausbruch oder ein koronaler Massenauswurf eine schnellere, dichtere Welle zur Erde sendet, kann ein geomagnetischer Sturm ausgelöst werden.</p>",
        step1Title: "Magnetischer Schild",
        step1Html: "<p>Das Erdmagnetfeld lenkt den Großteil dieses Plasmas ab und formt eine langgezogene Magnetosphäre. Magnetische Rekonnexion im Schweif beschleunigt Teilchen entlang der Feldlinien Richtung Polargebiete.</p>",
        step2Title: "Kollision in der Atmosphäre",
        step2Html: "<p>Zwischen etwa 80 und 300 km Höhe stoßen energetische Elektronen mit Sauerstoff- und Stickstoffatomen zusammen und versetzen sie in einen angeregten Zustand.</p>",
        step3Title: "Photonen & Vorhänge",
        step3Html: "<p>Beim Rückfall in den Grundzustand geben die Gase Photonen ab – je nach Gas und Höhe grün, rot, blau oder violett. Entlang der Magnetfeldlinien entstehen die typischen schwebenden Lichtvorhänge.</p>",
        step0Sub: "Die Sonne sendet geladene Teilchen aus",
        step1Sub: "Das Erdmagnetfeld lenkt sie zu den Polen",
        step2Sub: "Teilchen regen Sauerstoff und Stickstoff an",
        step3Sub: "Angeregte Gase strahlen farbiges Licht ab",
        colorsHead: 'Warum so viele <span class="gradient-text">Farben</span>?',
        colorsLead: "Die Farbe hängt davon ab, welches Gas getroffen wird und in welcher Höhe die Kollision stattfindet.",
        greenName: "Smaragdgrün",
        greenMeta: "Atomarer Sauerstoff · 557,7 nm",
        greenAltitude: "100 – 300 km",
        greenText: "Die häufigste Nordlichterfarbe: angeregter Sauerstoff gibt etwa 100–300 km über der Erde grünes Licht ab.",
        redName: "Karmesinrot",
        redMeta: "Atomarer Sauerstoff · 630,0 nm",
        redAltitude: "Über 300 km",
        redText: "Ein selteneres Leuchten in großer Höhe, oft an der Spitze hoher Lichtstrahlen bei starken geomagnetischen Stürmen.",
        violetName: "Violett & Blau",
        violetMeta: "Molekularer Stickstoff · 391–428 nm",
        violetAltitude: "80 – 120 km",
        violetText: "Stickstoff am unteren Rand der Vorhänge erzeugt zarte violette und blaue Säume.",
        kpTitle: "Warum Lappland so besonders ist",
        kpHtml: "Der <strong>Kp-Index</strong> (0–9) misst die geomagnetische Aktivität. Finnisch-Lappland liegt unter dem <strong>Aurora-Oval</strong>, einem Ring um den magnetischen Pol, in dem Nordlichter häufig auftreten – schon bei Kp 2–3 kann es bei klarem, dunklem Himmel spektakulär leuchten."
      },
      gallery: {
        eyebrow: "03 · Momente aus der Arktis",
        title: 'Nordlichter-<span class="gradient-text">Galerie</span>',
        lead: "Eine Sammlung von Nordlichter-Motiven aus Finnisch-Lappland. Klicke auf ein Bild, um es zu vergrößern und in der Vollbildansicht zu blättern.",
        filterAll: "Alle Motive",
        filterFells: "Felle & Seen",
        filterVillages: "Dörfer & Hütten",
        filterCloseups: "Lichtspiele",
        enlarge: "Vergrößern: {{title}}",
        label: "Bildbetrachter",
        zoomGroup: "Zoomsteuerung",
        zoomIn: "Vergrößern",
        zoomOut: "Verkleinern",
        zoomReset: "Zoom zurücksetzen",
        close: "Betrachter schließen",
        prev: "Vorheriges Bild",
        next: "Nächstes Bild",
        thumbs: "Bildvorschauen",
        items: {
          g1: {
            title: "Nordlichter über Lappland",
            desc: "Sternenklare Arktisnacht mit schwebenden grünen Lichtbändern – Finnisch-Lappland",
            alt: "Lebhafte grüne Nordlichter über einer verschneiten Lappland-Landschaft unter Sternen"
          },
          g2: {
            title: "Grillkota unter den Lichtern",
            desc: "Traditionelle Waldhütte in Pello, westliches Lappland",
            alt: "Nordlichter über einer traditionellen Grillkota-Hütte in Pello, Westlappland"
          },
          g3: {
            title: "Grüner Bogen über Levi",
            desc: "Sanfte, weit gespannte Lichterscheinung über dem Levi-Fell",
            alt: "Breiter grüner Nordlichterbogen über dem verschneiten Levi-Fell in Kittilä"
          },
          g4: {
            title: "Spiegelung auf dem Inarijärvi",
            desc: "Nordlichter gespiegelt in einem von Finnlands größten Seen",
            alt: "Nordlichter gespiegelt im dunklen Wasser des Inarijärvi in Finnland"
          },
          g5: {
            title: "Schneetaiga & Nordlichter",
            desc: "Nordlichter über dem Winterwald bei Juoksenki, Enontekiö",
            alt: "Nordlichter über einem schneebedeckten Wald in Juoksenki, Enontekiö"
          },
          g6: {
            title: "Wirbelnde Bänder über Inari",
            desc: "Tanzende Lichtbänder über Vuopajanniemi, März 2018",
            alt: "Wirbelnde Nordlichterbänder über Vuopajanniemi in Inari, Lappland"
          },
          g7: {
            title: "Lapplands Winterleuchten",
            desc: "Nordlichter in Ruka, Kuusamo",
            alt: "Nordlichter über verschneiter Landschaft in Ruka, Finnland"
          }
        }
      },
      quiz: {
        eyebrow: "04 · Teste dein Arktis-Wissen",
        title: 'Nordlichter-<span class="gradient-text">Quiz</span>',
        lead: "Zwölf Fragen zu Nordlichtern, Finnisch-Lappland und der Wissenschaft dahinter.",
        kicker: "Bereit, die Lichter zu jagen?",
        introTitle: "Wie viel weißt du über die Nordlichter?",
        introText: "Beantworte 12 Multiple-Choice-Fragen, erhalte sofort Erklärungen und erfahre deinen Nordlichter-Rang.",
        meta1: "12 Fragen",
        meta2: "Sofortiges Feedback",
        meta3: "Punkte & Rang",
        start: "Quiz starten",
        counter: "Frage {{current}} / {{total}}",
        score: "Punkte: {{score}}",
        progressLabel: "Quiz-Fortschritt",
        chooseHint: "Wähle eine Antwort, um fortzufahren",
        correct: "Richtig!",
        wrong: "Nicht ganz – die richtige Antwort ist {{letter}}",
        next: "Nächste Frage",
        seeResults: "Ergebnisse anzeigen",
        percent: "{{percent}} % Genauigkeit",
        scoreOutOf: "/ {{total}} richtig",
        reviewTitle: "Antworten im Überblick",
        reviewYour: "Deine Antwort: {{letter}} ({{verdict}})",
        verdictCorrect: "richtig",
        verdictWrong: "falsch",
        restart: "Erneut versuchen",
        exploreMap: "Karte erkunden",
        ranks: {
          master: { title: "Nordlichter-Meister", message: "Hervorragend! Du kennst den Himmel, die Physik und die besten Orte in Lappland. Pack die Kamera ein und geh nach Norden." },
          expert: { title: "Nordlichter-Experte", message: "Beeindruckendes Wissen – du kannst die Kp-Vorhersage lesen und den perfekten dunklen Aussichtspunkt wählen." },
          explorer: { title: "Lappland-Entdecker", message: "Ein guter Anfang! Vertiefe die Wissenschaft und die Karte, dann klappt es mit der Lichtjagd." },
          novice: { title: "Nordlichter-Neuling", message: "Jeder beginnt einmal. Schau dir Wissenschaft und Karte an und versuche es noch einmal!" }
        },
        q1: {
          q: "Welche geladenen Teilchen verursachen die Nordlichter hauptsächlich?",
          o0: "Elektronen aus dem Sonnenwind der Sonne",
          o1: "Staubteilchen vom Mond",
          o2: "Protonen aus dem Erdkern",
          o3: "Radiowellen aus fernen Galaxien",
          e: "Elektronen (und einige Protonen), die im Erdmagnetfeld durch den Sonnenwind beschleunigt werden, treffen auf Atmospherengase und bringen sie zum Leuchten."
        },
        q2: {
          q: "Welches Gas erzeugt die häufigste grüne Nordlichterfarbe?",
          o0: "Stickstoff",
          o1: "Sauerstoff",
          o2: "Helium",
          o3: "Kohlenstoffdioxid",
          e: "Atomarer Sauerstoff strahlt das vertraute Grün bei 557,7 nm ab – etwa 100–300 km über der Erde."
        },
        q3: {
          q: "In welcher Höhe entstehen die meisten sichtbaren Nordlichter?",
          o0: "5 – 10 km",
          o1: "30 – 50 km",
          o2: "100 – 300 km",
          o3: "1.000 – 2.000 km",
          e: "Die leuchtenden Schichten liegen in der Thermosphäre, typischerweise zwischen 80 und 300 km Höhe – weit über Wolken und Flugzeugen."
        },
        q4: {
          q: "Was misst der Kp-Index?",
          o0: "Die Bewölkung in Lappland",
          o1: "Die geomagnetische Aktivität",
          o2: "Die arktische Lufttemperatur",
          o3: "Die Schneehöhe",
          e: "Der planetare K-Index (0–9) beschreibt geomagnetische Störungen. Ein höherer Kp bedeutet ein stärkeres, weiter nach Süden reichendes Aurora-Oval."
        },
        q5: {
          q: "Welche finnische Stadt liegt direkt auf dem Polarkreis?",
          o0: "Helsinki",
          o1: "Tampere",
          o2: "Rovaniemi",
          o3: "Turku",
          e: "Rovaniemi, die Hauptstadt Finnisch-Lapplands, liegt auf dem Polarkreis bei etwa 66,5° nördlicher Breite."
        },
        q6: {
          q: "Wann ist die beste Saison für Nordlichter in Finnisch-Lappland?",
          o0: "Mai bis August",
          o1: "September bis März",
          o2: "Nur im Juli",
          o3: "Gleichmäßig das ganze Jahr",
          e: "Dunkle Nächte und häufig klarer Himmel machen September bis März zur besten Zeit; im Sommer ist es im Norden zu hell."
        },
        q7: {
          q: "Warum ist Finnisch-Lappland ein so gutes Nordlichter-Reiseziel?",
          o0: "Es liegt unter dem Aurora-Oval rund um den magnetischen Pol",
          o1: "Weil es die höchsten Berge der Welt gibt",
          o2: "Warme Meeresströmungen erzeugen das Leuchten",
          o3: "Vulkanische Aktivität erhellt den Himmel",
          e: "Das Aurora-Oval umschließt den magnetischen Pol – deshalb treten Nordlichter im nördlichen Lappland besonders häufig auf."
        },
        q8: {
          q: "Welche Farbe kann Sauerstoff in großer Höhe (über ~300 km) erzeugen?",
          o0: "Leuchtgelb",
          o1: "Rot",
          o2: "Reinweiß",
          o3: "Orange",
          e: "In sehr großen Höhen strahlt Sauerstoff rotes Licht bei 630,0 nm ab, oft am oberen Rand hoher Lichtstrahlen."
        },
        q9: {
          q: "Was bewirkt das Erdmagnetfeld gegenüber dem Sonnenwind?",
          o0: "Es verwandelt Sonnenlicht in Regen",
          o1: "Es lenkt geladene Teilchen in die Polargebiete",
          o2: "Es blockiert sämtliche Sonnenstrahlung",
          o3: "Es verursacht die Mondphasen",
          e: "Die Magnetosphäre lenkt den Großteil des Sonnenwinds ab, führt energetische Teilchen aber entlang der Feldlinien in die polare obere Atmosphäre."
        },
        q10: {
          q: "Was kann die Nordlichter selbst bei einem starken Sturm unsichtbar machen?",
          o0: "Schnee am Boden",
          o1: "Bewölkung und helle Lichtverschmutzung",
          o2: "Temperaturen unter −20 °C",
          o3: "Windstille",
          e: "Du brauchst freien Blick und Dunkelheit: Wolken verdecken das Licht, künstliches Licht wäscht schwache Displays aus."
        },
        q11: {
          q: "Welches lappländische Dorf liegt am Ufer des Ylläsjärvi?",
          o0: "Äkäslompolo",
          o1: "Inari",
          o2: "Sodankylä",
          o3: "Kemi",
          e: "Äkäslompolo ist ein Dorf im westlichen Lappland am Ylläsjärvi, direkt am Ylläs-Fell – ein klassischer Nordlichterort."
        },
        q12: {
          q: "Wie heißt das Nordlicht auf der Südhalbkugel?",
          o0: "Aurora Borealis",
          o1: "Aurora Australis",
          o2: "Polarschein",
          o3: "Sonnenkorona",
          e: "Aurora Australis ist das Gegenstück auf der Südhalbkugel; Aurora Borealis bezeichnet die Nordlichter."
        }
      },
      game: {
        eyebrow: "05 · Lappland-Arcade",
        title: 'Aurora <span class="gradient-text">Catcher</span>',
        lead: "Hilf einem kleinen lappländischen Rentier, in sechs Winterleveln leuchtende Nordlicht-Energie zu sammeln. Springe über Eiszacken, nutze bewegliche Schneeplattformen und folge den Nordlichtern bis zum Ziel.",
        canvasAria: "Aurora-Catcher-Spielfläche — seitlich scrollingendes Rentier-Plattformspiel",
        deerAria: "Cartoon-Rentier aus Lappland mit Geweih und rotem nordischem Schal",
        logo: "Aurora Catcher",
        tagline: "Sechs arktische Level · Ein mutiges Rentier · Endlose Nordlichter",
        highscore: "Highscore",
        progress: "Freigeschaltet",
        play: "Spielen",
        levelSelect: "Level wählen",
        keyMove: "← → / A D",
        controlsMove: "Laufen",
        keyJump: "Leertaste / W",
        controlsJump: "Springen",
        controlsPause: "Pause",
        sound: "Soundeffekte",
        music: "Musik",
        touchLeft: "Nach links laufen",
        touchRight: "Nach rechts laufen",
        touchJump: "Springen",
        touchJumpLabel: "SPRUNG",
        hudLevel: "Level",
        hudScore: "Punkte",
        pauseBtn: "Spiel pausieren",
        levelsTitle: "Wähle ein Level",
        levelBest: "Rekord: {{score}}",
        levelBanner: "LEVEL {{n}}",
        level1Name: "Erste Lichter",
        level1Desc: "Ruhige Winterlandschaft — Laufen und Springen einüben.",
        level2Name: "Tanzende Lichter",
        level2Desc: "Mehr Hindernisse und erste bewegliche Schneeplattformen.",
        level3Name: "Arktischer Sturm",
        level3Desc: "Schneesturm, rollende Schneebälle und schwebende Lichtwesen.",
        level4Name: "Sonnenwind",
        level4Desc: "Höheres Tempo, glühende Sonnenwesen und seltene Boni.",
        level5Name: "Magnetsturm",
        level5Desc: "Anspruchsvolle Plattformketten und besondere Schildsterne.",
        level6Name: "Nordlicht-Meister",
        level6Desc: "Das grosse Finale unter dem prächtigsten Nordlicht aller Level.",
        checkpoint: "CHECKPOINT!",
        shieldBreak: "SCHILD GEHALTEN!",
        tutorial1: "Mit ← → oder A / D laufen, mit Leertaste oder W springen.",
        tutorial2: "Sammle grün leuchtende Energie-Orbs für Punkte.",
        tutorial3: "Goldene Sterne bringen +500 Punkte und einen schützenden Schild!",
        pauseTitle: "Pausiert",
        pauseText: "Atme kurz unter den Nordlichtern durch. Dein Fortschritt ist gespeichert.",
        resume: "Fortsetzen",
        restart: "Neu starten",
        quitToMenu: "Hauptmenü",
        back: "Zurück",
        resultsTitle: "Level geschafft",
        resultsScore: "Punkte",
        resultsOrbs: "Energie-Orbs",
        resultsBest: "Persönlicher Rekord",
        resultsNewRecord: "Neuer persönlicher Rekord!",
        nextLevel: "Nächstes Level",
        gameoverTitle: "Game over",
        gameoverText: "Die Nordlichter warten auf dich. Versuche dieses Level noch einmal und erreiche das Ziel!",
        tryAgain: "Erneut versuchen",
        endingBadge: "Nordlicht-Meister",
        endingTitle: "Du hast die Nordlichter gefangen!",
        endingText: "Alle sechs Lappland-Level gemeistert. Der Himmel gehört dir, tapferes Rentier."
      },
      errors: {
        imageLoad: "Das Bild konnte nicht geladen werden.",
        storage: "Deine Spracheinstellung konnte in diesem Browser nicht gespeichert werden."
      }
    },

    /* ------------------------------- SUOMI ------------------------------- */
    fi: {
      meta: {
        title: "Aurora Explorer – Löydä Suomen revontulet",
        description: "Aurora Explorer: Tutki revontulia Suomen Lapissa, vertaa Äkäslompoloa, Rovaniemeä ja Leviä, opi revontulien syntyä ja testaa tietosi.",
        ogTitle: "Aurora Explorer – Löydä Suomen revontulet",
        ogDescription: "Tutki Suomen Lapin parhaita revontulipaikkoja, vertaa Kp-olosuhteita vuorovaikutteisella kartalla, opi revontulien tiedettä ja tee tietovisaus.",
        ogLocale: "fi_FI"
      },
      ui: {
        skip: "Siirry sisältöön",
        navLabel: "Päävalikko",
        navHome: "Etusivu",
        navMap: "Revontulikartta",
        navScience: "Tiede",
        navGallery: "Galleria",
        navQuiz: "Revontulitietovisaus",
        navGame: "Aurora Catcher",
        navOpen: "Avaa valikko",
        navClose: "Sulje valikko",
        langLabel: "Valitse kieli",
        backToTop: "Takaisin ylös",
        footerTagline: "Opaasi Suomen Lapin revontuliin.",
        footerRights: "© 2026 Aurora Explorer · Lappi, Suomi",
        footerSeason: "Paras revontuliaika: syyskuu – maaliskuu",
        creditsSummary: "Kuvien lähteet (Wikimedia Commons)",
        brandAria: "Aurora Explorer – Etusivu",
        heroFactsAria: "Revontulifaktoja",
        scrollAria: "Vieritä revontulikarttaan",
        galleryFiltersAria: "Suodata gallerian kuvia",
        footerNavAria: "Alatunnisteen valikko",
        scienceStepsAria: "Revontulien syntyvaiheet",
        quizOptionsAria: "Vastausvaihtoehdot",
        resetShort: "Palauta",
        showImage: "Näytä {{title}}"
      },
      hero: {
        eyebrow: "Suomi · Lappi · 66°–70° N",
        title: 'Löydä <span class="gradient-text">revontulet</span>',
        lead: "Euroopan pimeimmän taivaan alla revontulet maalaavat arktisen maiseman smaragdinvihreäksi, turkoosiksi ja violetiksi. Tutki Suomen Lapin parhaita katselupaikkoja ja selvitä, miten tämä valoilmiö syntyy.",
        ctaMap: "Tutki karttaa",
        ctaScience: "Miten se toimii",
        stat1: "selkeää yötä / vuosi",
        stat2: "tyypillinen aktiivisuus",
        stat3: "revontuliaika",
        stat3Value: "Syys – Maalis",
        scroll: "Vieritä tutkiaksesi"
      },
      map: {
        eyebrow: "01 · Löydä oma taivaasi",
        title: '<span class="gradient-text">Revontulikartta</span>',
        lead: "Suomen Lappi sijaitsee suoraan revontulivyöhykkeen alla. Valitse kohde vertaillaksesi katseluosuhteita ja säädä maamagneettista aktiivisuutta nähdäksesi, kuinka etelään valot ulottuvat.",
        mapTitle: "Lappi, Suomi",
        mapSubtitle: "Tyylitelty aluekartta · vedä siirtääksesi",
        zoomGroup: "Kartan zoomaus",
        zoomIn: "Lähennä",
        zoomOut: "Loitonna",
        reset: "Palauta näkymä",
        regionSweden: "RUOTSI",
        regionRussia: "VENÄJÄ",
        regionGulf: "PERÄMERI",
        regionOval: "REVONTULIVYÖHYKE",
        regionFinland: "SUOMI",
        pinAria: "{{name}} – valitse katselupaikka",
        kpLabel: "Maamagneettinen aktiivisuus",
        kpHint: "Korkeampi Kp siirtää revontulivyöhykettä etelään ja tekee valoista kirkkaampia.",
        kpScale0: "0 Hiljainen",
        kpScale3: "3 Aktiivinen",
        kpScale5: "5 Myrsky",
        kpScale9: "9 Äärimmäinen",
        kpQuiet: "Hiljainen taivas",
        kpActive: "Aktiivinen",
        kpStrong: "Voimakas",
        kpStorm: "Magneettinen myrsky",
        visibilityAt: "Näkyvyys tasolla",
        quickpickLabel: "Valitse kohde Lapista",
        badgeOval: "Revontulivyöhyke",
        badgeArctic: "Napapiiri",
        factSeason: "Paras aika",
        factClear: "Selkeät yöt",
        factLight: "Valosaaste",
        factSpot: "Paras katselupaikka",
        seasonValue: "Syys – Maalis",
        tipLabel: "Paikallinen vinkki",
        excellent: "Erinomainen",
        good: "Hyvä",
        fair: "Kohtalainen",
        rare: "Harvinainen",
        lightVeryLow: "Erittäin vähäinen",
        lightLow: "Vähäinen",
        lightModerate: "Kohtalainen",
        spotAkaslompolo: "Jäätyneen Ylläsjärven ranta",
        spotLevi: "Levin tunturin huippu",
        spotRovaniemi: "Ounasjoen rannat",
        mapAria: "Vuorovaikutteinen tyylitelty kartta Suomen Lapista: Äkäslompolo, Levi ja Rovaniemi",
        clearAkaslompolo: "~200 / vuosi",
        clearLevi: "~190 / vuosi",
        clearRovaniemi: "~180 / vuosi"
      },
      locations: {
        akaslompolo: {
          name: "Äkäslompolo",
          region: "Länsi-Lappi · Ylläksen alue",
          alt: "Esimerkkikuva: revontulet perinteisen grillkodan yllä Pellossa, Länsi-Lapissa",
          description: "Rauhallinen järvikylä Ylläsjärven ja Ylläs-tunturin vieressä. Vähäinen valosaaste ja avoin pohjoinen taivas tekevät siitä yhden Suomen luotettavimmista revontulipaikoista.",
          tip: "Käy iltakävelyllä jäätyneen järven rannalla kello 21–01, kauempana kylän valoista – pimeä tunturinhorisontti korostaa jo Kp 2:n valoja."
        },
        levi: {
          name: "Levi",
          region: "Kittilä · Länsi-Lappi",
          alt: "Laaja vihreä revontulikaari lumisen Levin tunturin yllä Kittilässä, Lapissa",
          description: "Korkea tunturi ja hiihtokeskus Sirkkan kylän lähellä. Korkeus antaa avarat näkymät taivaalle, ja ympäröivä erämaa pysyy yhä pimeänä.",
          tip: "Poistu keskuksen valoista: tunturin yläosat ja Sirkkaan johtavat polut tarjoavat huomattavasti pimeämmän pohjoistaivaan valokuvaukseen."
        },
        rovaniemi: {
          name: "Rovaniemi",
          region: "Napapiiri · Lapin pääkaupunki",
          alt: "Esimerkkikuva: revontulet lumisten tuntureiden ja metsän yllä Rukassa, Suomen Lapissa",
          description: "Suomen Lapin pääkaupunki suoraan napapiirillä, Kemijoen ja Ounasjoen yhtymäkohdassa. Helposti saavutettava, ja revontulivyöhyke ulottuu aivan sen pohjoispuolelle.",
          tip: "Aja 20–30 minuuttia kaupungista pohjoiseen tai itään valosaasteen taakse. Kp 4:n yläpuolella valot voivat näkyä suoraan Rovaniemen yllä."
        }
      },
      science: {
        eyebrow: "02 · Valon fysiikka",
        title: 'Miten <span class="gradient-text">revontulet</span> syntyvät',
        lead: "Revontulet syntyvät, kun Auringosta tulevat varatut hiukkaset törmäävät Maan yläilmakehän kaasuihin. Seuraa vaiheita ja näe, miten aurinkoenergia muuttuu valoksi.",
        diagramLabel: "Kaavio: Aurinkotuuli vuorovaikuttaa Maan magnetosfäärin kanssa ja synnyttää revontulia",
        step0Title: "Aurinkotuuli",
        step0Html: "<p>Aurinko virtaa jatkuvasti avaruuteen elektroneja ja protoneja nopeudella 300–800 km/s. Kun aurinkopurkaus tai koronamassapurkaus lähettää nopeamman ja tiheämmän aallon Maata kohti, se voi laukaista magneettisen myrskyn.</p>",
        step1Title: "Magneettinen kilpi",
        step1Html: "<p>Maan magneettikenttä ohjaa suurimman osan plasmasta ja muodostaa pitkän magnetosfäärin. Magneettinen uudelleenkytkeytyminen kentän perässä kiihdyttää hiukkasia kenttäviivoja pitkin napoille.</p>",
        step2Title: "Törmäys ilmakehässä",
        step2Html: "<p>Noin 80–300 km korkeudella energiset elektronit törmäävät happeen ja typpeen ja siirtävät niille energiaa, jolloin atomit virittyvät.</p>",
        step3Title: "Fotonit ja verhot",
        step3Html: "<p>Virittyneet kaasut palautuvat perustilaan ja luovuttavat fotoneja – väri riippuu kaasusta ja korkeudesta. Magneettikenttäviivojen suuntautuneena valo muodostaa leijuvia verhoja ja säteitä.</p>",
        step0Sub: "Aurinko vapauttaa varattuja hiukkasia",
        step1Sub: "Maan kenttä ohjaa ne napoille",
        step2Sub: "Hiukkaset virittävät happea ja typpeä",
        step3Sub: "Virittyneet kaasut säteilevät väristä valoa",
        colorsHead: 'Miksi niin monta <span class="gradient-text">väriä</span>?',
        colorsLead: "Väri riippuu siitä, mikä kaasu törmäyksessä virittyy ja missä korkeudessa se tapahtuu.",
        greenName: "Smaragdinvihreä",
        greenMeta: "Atomihappi · 557,7 nm",
        greenAltitude: "100 – 300 km",
        greenText: "Yleisin revontulien väri: virittynyt atomihappi säteilee vihreää valoa 557,7 nm:n aallonpituudella.",
        redName: "Punainen",
        redMeta: "Atomihappi · 630,0 nm",
        redAltitude: "Yli 300 km",
        redText: "Harvinaisempi korkealla syntyvä hehku, joka näkyy usein korkeiden valosäteiden yläosissa voimakkaissa myrskyissä.",
        violetName: "Violetti ja sininen",
        violetMeta: "Molekyylityppi · 391–428 nm",
        violetAltitude: "80 – 120 km",
        violetText: "Verhojen alareunassa oleva typpi maalaa herkkiä violetteja ja sinisiä reunoja.",
        kpTitle: "Miksi Lappi on erityinen",
        kpHtml: "<strong>Kp-indeksi</strong> (0–9) mittaa maamagneettista aktiivisuutta. Suomen Lappi sijaitsee <strong>revontulivyöhykkeen</strong> alla, magneettisen navan ympärillä olevassa renkaassa, jossa revontulia esiintyy usein – jo Kp 2–3 riittää kirkkaaseen näkymään selkeänä, pimeänä yönä."
      },
      gallery: {
        eyebrow: "03 · Hetkiä arktisesta luonnosta",
        title: '<span class="gradient-text">Revontuligalleria</span>',
        lead: "Kokoelma revontulikuvia Suomen Lapista. Klikkaa kuvaa suurentaaksesi ja selataksesi koko näytön katselijassa.",
        filterAll: "Kaikki kuvat",
        filterFells: "Tunturit & järvet",
        filterVillages: "Kylät & mökit",
        filterCloseups: "Valonäytökset",
        enlarge: "Suurenna: {{title}}",
        label: "Kuvankatselija",
        zoomGroup: "Zoomaus",
        zoomIn: "Suurenna",
        zoomOut: "Pienennä",
        zoomReset: "Palauta zoomaus",
        close: "Sulje katselija",
        prev: "Edellinen kuva",
        next: "Seuraava kuva",
        thumbs: "Pikkukuvat",
        items: {
          g1: {
            title: "Revontulet Lapissa",
            desc: "Tähtinen arktinen yö ja leijuvia vihreitä valoverhoja – Suomen Lappi",
            alt: "Voimakkaat vihreät revontulet lumisen Lapin maiseman yllä tähtitaivaalla"
          },
          g2: {
            title: "Grillkota valojen alla",
            desc: "Perinteinen erämökki Pellossa, Länsi-Lapissa",
            alt: "Revontulet perinteisen grillkodan yllä Pellossa, Länsi-Lapissa"
          },
          g3: {
            title: "Vihreä kaari Levin yllä",
            desc: "Hellävarainen, laaja valonäytös Levi-tunturin yllä",
            alt: "Laaja vihreä revontulikaari lumisen Levin tunturin yllä Kittilässä"
          },
          g4: {
            title: "Heijastus Inarijärvessä",
            desc: "Revontulet heijastuvat yhteen Suomen suurimmista järvistä",
            alt: "Revontulet heijastuvat Inarijärven tummaan veteen Suomessa"
          },
          g5: {
            title: "Luminen taiga ja revontulet",
            desc: "Revontulet talvimetsän yllä Juoksenkissa, Enontekiöllä",
            alt: "Revontulet lumisen metsän yllä Juoksenkissa, Enontekiöllä"
          },
          g6: {
            title: "Pyörteilevät valonauhat Inarissa",
            desc: "Tanssivat valonauhat Vuopajanniemen yllä, maaliskuu 2018",
            alt: "Pyörteilevät revontulinauhot Vuopajanniemen yllä Inarissa, Lapissa"
          },
          g7: {
            title: "Lapin talvihehku",
            desc: "Revontulet Rukassa, Kuusamossa",
            alt: "Revontulet lumisen maaston yllä Rukassa, Suomessa"
          }
        }
      },
      quiz: {
        eyebrow: "04 · Testaa arktinen tietosi",
        title: '<span class="gradient-text">Revontulitietovisaus</span>',
        lead: "Kaksitoista kysymystä revontulista, Suomen Lapista ja niiden takana olevasta tieteestä.",
        kicker: "Valmiina metsästämään valoja?",
        introTitle: "Kuinka paljon tiedät revontulista?",
        introText: "Vastaa 12 monivalintakysymykseen, saa heti selitykset ja selvitä oma revontulitasosi.",
        meta1: "12 kysymystä",
        meta2: "Välitön palaute",
        meta3: "Pisteet & taso",
        start: "Aloita visaus",
        counter: "Kysymys {{current}} / {{total}}",
        score: "Pisteet: {{score}}",
        progressLabel: "Visauksen eteneminen",
        chooseHint: "Valitse yksi vastaus jatkaaksesi",
        correct: "Oikein!",
        wrong: "Ei ihan – oikea vastaus on {{letter}}",
        next: "Seuraava kysymys",
        seeResults: "Katso tulokset",
        percent: "{{percent}} % oikein",
        scoreOutOf: "/ {{total}} oikein",
        reviewTitle: "Vastausten tarkistus",
        reviewYour: "Oma vastauksesi: {{letter}} ({{verdict}})",
        verdictCorrect: "oikein",
        verdictWrong: "väärin",
        restart: "Yritä uudelleen",
        exploreMap: "Tutki karttaa",
        ranks: {
          master: { title: "Revontulimestari", message: "Erinomaista! Tunnet taivaan, fysiikan ja Lapin parhaat paikat. Pakkaa kamera ja suuntaa pohjoiseen." },
          expert: { title: "Revontuliasiantuntija", message: "Vaikuttava tietämys – osat lukea Kp-ennustetta ja valita täydellinen pimeä katselupaikka." },
          explorer: { title: "Lapin tutkija", message: "Hyvä alku! Syvenny tieteeseen ja karttaan, niin valonmetsästys sujuu kuin paikalliselta." },
          novice: { title: "Revontulialoittelija", message: "Jokainen aloittaa joskus. Tutki tiede- ja karttaosioita ja yritä uudelleen!" }
        },
        q1: {
          q: "Mitkä varatut hiukkaset aiheuttavat revontulet pääasiassa?",
          o0: "Auringosta tulevan aurinkotuulen elektronit",
          o1: "Kuun pölyhiukkaset",
          o2: "Maan ytimestä karkaavat protonit",
          o3: "Kaukaisista galakseista tulevat radiokohinat",
          e: "Elektronit (ja osittain protonit), joita aurinkotuuli kiihdyttää Maan magneettikentässä, törmäävät ilmakehän kaasuihin ja saavat ne hehkumaan."
        },
        q2: {
          q: "Mikä kaasu tuottaa yleisimmän vihreän revontulivärin?",
          o0: "Typpi",
          o1: "Happi",
          o2: "Helium",
          o3: "Hiilidioksidi",
          e: "Atomihappi säteilee tuttua vihreää valoa 557,7 nm:n aallonpituudella noin 100–300 km korkeudella."
        },
        q3: {
          q: "Noin millä korkeudella useimmat näkyvät revontulet syntyvät?",
          o0: "5 – 10 km",
          o1: "30 – 50 km",
          o2: "100 – 300 km",
          o3: "1 000 – 2 000 km",
          e: "Hehkuvat kerrokset sijaitsevat termosfäärissä, tyypillisesti 80–300 km korkeudella – kaukana pilvien ja lentokoneiden yläpuolella."
        },
        q4: {
          q: "Mitä Kp-indeksi mittaa?",
          o0: "Lapin pilvisyyttä",
          o1: "Maan magneettista aktiivisuutta",
          o2: "Arktista lämpötilaa",
          o3: "Lumensyvyyttä",
          e: "Planeettaindeksi Kp (0–9) kuvaa magneettista häiriötä. Korkeampi Kp tarkoittaa voimakkaampaa ja etelämmäs ulottuvaa revontulivyöhykettä."
        },
        q5: {
          q: "Mikä suomalainen kaupunki sijaitsee suoraan napapiirillä?",
          o0: "Helsinki",
          o1: "Tampere",
          o2: "Rovaniemi",
          o3: "Turku",
          e: "Rovaniemi, Suomen Lapin pääkaupunki, sijaitsee napapiirillä noin 66,5° pohjoista leveyttä."
        },
        q6: {
          q: "Milloin on paras aika nähdä revontulia Suomen Lapissa?",
          o0: "Toukokuu – elokuu",
          o1: "Syyskuu – maaliskuu",
          o2: "Vain heinäkuu",
          o3: "Ympäri vuoden yhtä hyvin",
          e: "Pimeät yöt ja usein selkeä taivas tekevät syyskuusta maaliskuuhun parhaan ajan; kesällä pohjoisessa on liian valoista."
        },
        q7: {
          q: "Miksi Suomen Lappi on niin hyvä revontulikohde?",
          o0: "Se sijaitsee revontulivyöhykkeen alla magneettisen navon ympärillä",
          o1: "Koska siellä on maailman korkeimmat vuoret",
          o2: "Lämpimät merivirrat synnyttävät hehkun",
          o3: "Tulivuoritoiminta valaisee taivaan",
          e: "Revontulivyöhyke kiertää magneettista napoa, joten Pohjois-Lappi sijaitsee alueella, jossa revontulia esiintyy useimmiten."
        },
        q8: {
          q: "Minkä värin korkealla sijaitseva happi (yli ~300 km) voi tuottaa?",
          o0: "Kirkkaan keltaisen",
          o1: "Punaisen",
          o2: "Puhtaan valkoisen",
          o3: "Oranssin",
          e: "Erittäin korkealla happi säteilee punaista valoa 630,0 nm:n aallonpituudella, usein korkeiden valosäteiden yläosassa."
        },
        q9: {
          q: "Mitä Maan magneettikenttä tekee aurinkotuulle?",
          o0: "Se muuttaa auringonvalon sateeksi",
          o1: "Se ohjaa varatut hiukkaset napoille",
          o2: "Se estää kaiken Auringon säteilyn",
          o3: "Se aiheuttaa Kuun vaiheet",
          e: "Magnetosfääri ohjaa suurimman osan aurinkotuulesta, mutta johtaa energisiä hiukkasia kenttäviivoja pitkin napojen yläilmakehään."
        },
        q10: {
          q: "Mikä voi piilottaa revontulet jopa voimakkaan myrskyn aikana?",
          o0: "Lumi maassa",
          o1: "Pilvinen taivas ja valosaaste",
          o2: "Yli −20 °C:n pakkaset",
          o3: "Tyyni tuuli",
          e: "Tarvitset selkeän näkymän ja pimeyden: pilvet peittävät valon ja keinovalot huuhtovat heikot valoilmiöt pois."
        },
        q11: {
          q: "Mikä Lapin kylä sijaitsee Ylläsjärven rannalla?",
          o0: "Äkäslompolo",
          o1: "Inari",
          o2: "Sodankylä",
          o3: "Kemi",
          e: "Äkäslompolo on Länsi-Lapin järvikylä Ylläsjärven ja Ylläs-tunturin vieressä – klassinen revontulipaikka."
        },
        q12: {
          q: "Mitä revontulet sanotaan eteläisellä pallonpuoliskolla?",
          o0: "Aurora Borealis",
          o1: "Aurora Australis",
          o2: "Napohalo",
          o3: "Aurinkokorona",
          e: "Aurora Australis on eteläinen vastine; Aurora Borealis tarkoittaa pohjoisia valoja."
        }
      },
      game: {
        eyebrow: "05 · Lapin arcade",
        title: 'Aurora <span class="gradient-text">Catcher</span>',
        lead: "Auta pientä lapinporoa keräämään hohtavaa revontulienergiaa kuudessa talvitasossa. Hyppää jääpiikkien yli, ratsasta liikkuvilla lumilavoilla ja seuraa revontulia maaliportille.",
        canvasAria: "Aurora Catcher -pelialue — sivuttaisvierivä porohyppypeli",
        deerAria: "Sarvinen lapinporo animaatiotyylissä ja punainen pohjoismainen huopahuivi",
        logo: "Aurora Catcher",
        tagline: "Kuusi arktista tasoa · Yksi rohkea poro · Loputtomat revontulet",
        highscore: "Ennätys",
        progress: "Avattu",
        play: "Pelaa",
        levelSelect: "Valitse taso",
        keyMove: "← → / A D",
        controlsMove: "Juokse",
        keyJump: "Välilyönti / W",
        controlsJump: "Hyppää",
        controlsPause: "Tauko",
        sound: "Äänitehosteet",
        music: "Musiikki",
        touchLeft: "Liiku vasemmalle",
        touchRight: "Liiku oikealle",
        touchJump: "Hyppää",
        touchJumpLabel: "HYPPY",
        hudLevel: "Taso",
        hudScore: "Pisteet",
        pauseBtn: "Pysäytä peli",
        levelsTitle: "Valitse taso",
        levelBest: "Ennätys: {{score}}",
        levelBanner: "TASO {{n}}",
        level1Name: "Ensimmäiset valot",
        level1Desc: "Rauhallinen talvimaisema — harjoittele juoksemista ja hyppäämistä.",
        level2Name: "Tanssivat valot",
        level2Desc: "Lisää esteitä ja ensimmäiset liikkuvat lumilavat.",
        level3Name: "Arktinen myrsky",
        level3Desc: "Lumituisku, vierivät lumipallot ja leijuvat valohenget.",
        level4Name: "Aurinkotuuli",
        level4Desc: "Kovempi vauhti, hehkuvat aurinkohenget ja harvinaisemmat bonukset.",
        level5Name: "Magneettinen myrsky",
        level5Desc: "Vaativat lavan yhdistelmät ja erityiset kilpitähtien bonukset.",
        level6Name: "Revontulimestari",
        level6Desc: "Suuri finaali kaikkein kirkkaimpien revontulien alla.",
        checkpoint: "TARKISTUSPISTE!",
        shieldBreak: "KILPI PIDÄTTI!",
        tutorial1: "Juokse nuolilla ← → tai A / D, hyppää välilyönnillä tai W:llä.",
        tutorial2: "Kerää vihreästi hohtavia energiapalloja pisteiksi.",
        tutorial3: "Kultaiset tähdet antavat +500 pistettä ja suojaavan kilven!",
        pauseTitle: "Tauko",
        pauseText: "Hengähdä revontulien alla. Edistymisesi on tallennettu.",
        resume: "Jatka",
        restart: "Aloita alusta",
        quitToMenu: "Päävalikko",
        back: "Takaisin",
        resultsTitle: "Taso läpäisty",
        resultsScore: "Pisteet",
        resultsOrbs: "Energiapallot",
        resultsBest: "Oma ennätys",
        resultsNewRecord: "Uusi oma ennätys!",
        nextLevel: "Seuraava taso",
        gameoverTitle: "Peli ohi",
        gameoverText: "Revontulet odottavat sinua. Yritä taso uudelleen ja saavuta maaliportti!",
        tryAgain: "Yritä uudelleen",
        endingBadge: "Revontulimestari",
        endingTitle: "Sait revontulet kiinni!",
        endingText: "Kaikki kuusi Lapin tasoa valloitettu. Taivas kuuluu sinulle, rohkea poro."
      },
      errors: {
        imageLoad: "Kuvaa ei voitu ladata.",
        storage: "Kieliasetustasi ei voitu tallentaa tähän selaimeen."
      }
    }
  };

  let current = fallback;
  const listeners = [];

  function resolve(lang, key) {
    const parts = key.split(".");
    let node = translations[lang] || translations[fallback];
    for (let i = 0; i < parts.length; i++) {
      if (node && typeof node === "object" && Object.prototype.hasOwnProperty.call(node, parts[i])) {
        node = node[parts[i]];
      } else {
        return null;
      }
    }
    return node !== undefined && node !== null ? node : null;
  }

  function t(key, vars) {
    let value = resolve(current, key);
    if (value === null) value = resolve(fallback, key);
    if (value === null) return key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        value = value.replace(new RegExp("\\{\\{" + k + "\\}\\}", "g"), String(vars[k]));
      });
    }
    return value;
  }

  function detectLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (supported.includes(saved)) return saved;
    } catch (e) { /* storage unavailable — fall back to browser language */ }
    const candidates = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ""];
    for (const candidate of candidates) {
      const prefix = String(candidate).toLowerCase().slice(0, 2);
      if (supported.includes(prefix)) return prefix;
    }
    return fallback;
  }

  function applyStatic() {
    document.documentElement.lang = current;
    document.title = t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.dataset.i18nAlt));
    });
    document.querySelectorAll("[data-i18n-meta]").forEach((el) => {
      el.setAttribute("content", t(el.dataset.i18nMeta));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === current;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    listeners.forEach((cb) => { try { cb(current); } catch (e) { console.error(e); } });
    document.dispatchEvent(new CustomEvent("aurora:langchange", { detail: { lang: current } }));
  }

  function setLang(lang, persist = true) {
    if (!supported.includes(lang)) return false;
    current = lang;
    if (persist) {
      try { window.localStorage.setItem(STORAGE_KEY, lang); }
      catch (e) { console.warn(t("errors.storage")); }
    }
    applyStatic();
    return true;
  }

  function onChange(cb) {
    listeners.push(cb);
    return () => {
      const i = listeners.indexOf(cb);
      if (i > -1) listeners.splice(i, 1);
    };
  }

  /* Merge additional translation groups into existing languages (extensions). */
  function addTranslations(groups) {
    Object.keys(groups).forEach((lang) => {
      if (!translations[lang]) return;
      const incoming = groups[lang] || {};
      Object.keys(incoming).forEach((section) => {
        const target = translations[lang][section];
        const value = incoming[section];
        if (target && value && typeof target === "object" && typeof value === "object" &&
            !Array.isArray(target) && !Array.isArray(value)) {
          translations[lang][section] = Object.assign(target, value);
        } else {
          translations[lang][section] = value;
        }
      });
    });
  }

  function init() {
    current = detectLang();
    applyStatic();
  }

  return { supported, fallback, t, getLang: () => current, setLang, detectLang, onChange, addTranslations, init };
})();
