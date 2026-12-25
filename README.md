# Aurora Explorer

Eine statische, dreisprachige (DE / EN / FI) Web-App über die Nordlichter in Finnisch-Lappland — ohne Build-Schritt direkt für **GitHub Pages** geeignet.

## Inhalt

- **Startseite** mit Hero-Bild und Fakten
- **Aurora Map**: interaktive stilisierte Karte mit drei Orten (Äkäslompolo, Levi, Rovaniemi), Zoom/Pan und Kp-Slider für die Sichtbarkeit
- **Science**: 4 interaktive Schritte zur Entstehung von Nordlichtern, Farben und Kp-Index
- **Gallery**: 7 Fotos mit Kategoriefiltern und Vollbild-Betrachter (Zoom, Pan, Tastatursteuerung)
- **Aurora Quiz**: 12 Multiple-Choice-Fragen mit sofortiger Erklärung, Punkten, Rang und Antwortübersicht
- **Aurora Catcher**: spielbares 2D-Jump'n'Run mit Rentier, sechs winterlichen Leveln, Energiepunkten, Bonussternen, Checkpoints, Highscore, Touch- und Tastatursteuerung sowie optionalem Sound

## Struktur

```
index.html              Hauptseite (alle Sektionen)
404.html                Gestaltete Fehlerseite (DE/EN/FI)
favicon.ico             Favicon-Fallback
assets/
  fonts/                Plus Jakarta Sans & Space Grotesk (WOFF2, Latin + Latin-Ext)
  images/               Fotos (JPG + WebP), Favicon (SVG), Apple-Touch-Icon (PNG)
css/styles.css          Design, Layout, Responsive, Reduced Motion
css/game.css            Spiel-UI, Overlays, Touch-Steuerung, Responsive
js/
  data.js               Orte, Bilder, Quiz-Antworten, Bildnachweise, WebP-Erkennung
  i18n.js               Übersetzungen (DE/EN/FI) + Sprachumschaltung
  main.js               Navigation, Scroll-Reveals, Science-Tabs, Bildnachweise
  map.js                Karte, Kp-Slider, Zoom & Pan
  gallery.js            Galerie, Filter, Lightbox
  quiz.js               Quiz-Logik und Auswertung
  game-levels.js        Sechs Level-Definitionen (Terrain, Plattformen, Hindernisse, Orbs)
  game.js               Aurora-Catcher-Engine: Canvas-Grafik, Physik, Audio, UI, Speicherung
```

## Lokal testen

```bash
python -m http.server 8000
# danach http://localhost:8000 öffnen
```

## GitHub Pages

1. Alle Dateien inklusive der Ordner `assets`, `css` und `js` in das Repository (Root oder `docs/`) legen.
2. In **Settings → Pages → Build and deployment**: Source „Deploy from a branch“, Branch `main` / `(root)` wählen.
3. Keine Build-Konfiguration, kein `.nojekyll` und keine externen Abhängigkeiten nötig. Alle Pfade sind relativ und funktionieren auch unter einem Projekt-Unterpfad (`username.github.io/repo/`).

## Performance & Barrierefreiheit

- WebP-Varianten der Fotos mit automatischer JPEG-Fallback-Erkennung; Original-JPEGs bleiben unverändert erhalten
- Preload für Hero-Bild und die beiden Latin-Schriften, Lazy Loading und `decoding="async"` für Inhaltsbilder
- Skip-Link, ARIA-Labels, Tastaturnavigation für Karten-Pins, Science-Tabs und Lightbox (inkl. Fokus-Falle), `prefers-reduced-motion`

## Bildnachweise

Die Bildnachweise (Wikimedia Commons, CC0 / CC BY-SA) sind im Footer der Website unter „Bildnachweise“ einsehbar. Die Kartenansicht für Äkäslompolo (Grillkota in Pello) und Rovaniemi (Ruka) verwendet bewusst illustrativ zugeordnete Fotos aus derselben Region; die Alt-Texte weisen darauf hin.
