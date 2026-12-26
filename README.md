# Aurora Explorer

Eine statische, dreisprachige (DE / EN / FI) Web-App über die Nordlichter in Finnisch-Lappland — ohne Build-Schritt direkt für **GitHub Pages** geeignet.

## Inhalt

- **Startseite** mit Hero-Bild und Fakten
- **Aurora Map**: interaktive stilisierte Karte mit drei Orten (Äkäslompolo, Levi, Rovaniemi), Zoom/Pan und Kp-Slider für die Sichtbarkeit
- **Science**: 4 interaktive Schritte zur Entstehung von Nordlichtern, Farben und Kp-Index
- **Gallery**: 7 Fotos mit Kategoriefiltern und Vollbild-Betrachter (Zoom, Pan, Tastatursteuerung)
- **Aurora Quiz**: 12 Multiple-Choice-Fragen mit sofortiger Erklärung, Punkten, Rang und Antwortübersicht
- **Aurora Catcher**: spielbares 2D-Jump'n'Run mit Rentier, sechs winterlichen Leveln, Energiepunkten, Bonussternen, Checkpoints, Highscore, Touch- und Tastatursteuerung sowie optionalem Sound
- **Live Aurora Forecast**: aktueller Kp-Index von NOAA SWPC plus Wolkenbedeckung, Temperatur und Wind von Open-Meteo (Rovaniemi), Aktivitätsdiagramm, Beobachtungsindex, Aktualisierungszeit und klare Fehlermeldungen ohne Ersatzwerte
- **Arctic Explorer Map**: interaktive stilisierte Finnland-/Lappland-Karte mit sieben Orten (Äkäslompolo, Ylläs, Levi, Rovaniemi, Inari, Saariselkä, Kilpisjärvi), Zoom/Verschieben/Touch, Informationskarten und gespeicherten besuchten Orten
- **Aurora Simulator**: animierte Canvas-Polarlichter mit Intensität, Geschwindigkeit, Vorhängen, Sternen, fünf Farbpaletten, Vollbild, Zurücksetzen und Zufallsfunktion
- **Arctic Wildlife**: acht heimische Tiere mit lokalen Wikimedia-Commons-Bildern, vollständigen Urheber- und Lizenzangaben sowie Profilen zu Lebensraum, Nahrung, Eigenschaften und Fakten
- **Achievements & Rewards**: 15 gemeinsame Abzeichen für Quiz, Spiel, Karte, Simulator, Tierwelt, Wetter und Sprachwechsel, mit Fortschritt und Statistiken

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
css/extensions.css      Design der Erweiterungen (Forecast, Explorer, Simulator, Wildlife, Achievements)
js/
  data.js               Orte, Bilder, Quiz-Antworten, Bildnachweise, WebP-Erkennung, Erweiterungsdaten
  i18n.js               Übersetzungen (DE/EN/FI) + Sprachumschaltung + addTranslations()
  extensions-i18n.js    Übersetzungen aller neuen Inhalte (DE/EN/FI)
  main.js               Navigation, Scroll-Reveals, Science-Tabs, Bildnachweise
  map.js                Karte, Kp-Slider, Zoom & Pan
  gallery.js            Galerie, Filter, Lightbox
  quiz.js               Quiz-Logik und Auswertung
  game-levels.js        Sechs Level-Definitionen (Terrain, Plattformen, Hindernisse, Orbs)
  game.js               Aurora-Catcher-Engine: Canvas-Grafik, Physik, Audio, UI, Speicherung
  achievements.js       Gemeinsames Erfolgssystem (eigener localStorage-Schlüssel)
  extensions.js         Discover-Menü und Section-Tracking
  forecast.js           Live-Daten (NOAA + Open-Meteo), Diagramm, Fehlerbehandlung
  explorer.js           Sieben-Orte-Karte, Zoom/Pan/Touch, besuchte Orte
  simulator.js          Canvas-Polarlichtsimulation
  wildlife.js           Tierprofile und Modal mit Bildnachweisen
```

## Lokal testen

```bash
python -m http.server 8000
# danach http://localhost:8000 öffnen
```

## Live-Daten & lokale Speicherung

- Live-Vorhersage: `services.swpc.noaa.gov/products/noaa-planetary-k-index.json` (Kp) und `api.open-meteo.com/v1/forecast` (Wetter) — beide kostenlos, ohne API-Schlüssel und mit CORS für GitHub Pages. Bei einem Ausfall werden keine Ersatzwerte erfunden, sondern verständliche Fehlermeldungen angezeigt.
- Gespeichert wird ausschließlich lokal im Browser: `aurora-catcher-save-v1` (unverändert für das Spiel), `aurora-explorer-achievements-v1`, `aurora-explorer-visited-v1` und `aurora-explorer-lang`. Das Erfolgssystem liest den Spielstand nur lesend, um bereits erreichte Level zu berücksichtigen.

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
