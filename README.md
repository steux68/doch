# DOCH! Deutsche Grammatik

Lern-App (PWA) zur deutschen Grammatik. Live: https://steux68.github.io/doch/

Die App ist eine einzige Datei `index.html` (dazu `common.js`, `sw.js`, Symbole, `img/`, `manifest.webmanifest`).
**index.html wird gebaut – nicht direkt ändern.**

## Aufbau
- `src/app/` – die Teile der App, nummeriert in der Reihenfolge, in der sie in index.html stehen
  (`NNNN_name.css` / `.js` / `.html`). Große Blöcke sind in mehrere Stücke geteilt.
- `src/teile.json` – Liste der Teile & ihre `<style>`/`<script>`-Klammern.
- `src/bauen.py` – baut index.html & version.txt.
- `tests/rundgang.py` – öffnet alle Ansichten, macht Bilder, meldet JS-Fehler.
- `.github/workflows/pruefen.yml` – bei jedem Push: Bau prüfen, Rundgang, Bilder vorher/nachher.

## Ändern
1. Teil in `src/app/` bearbeiten (neuer Teil: Datei mit Nummer zwischen den Nachbarn anlegen & in `teile.json` eintragen).
2. Bei sichtbaren Änderungen die Version in `src/app/0360_version.html` (`<meta name="app-version" …>`) hochzählen.
3. `python3 src/bauen.py` – bricht ab, wenn in einem CSS-Block `{ }` nicht aufgehen oder ein Teil fehlt.
   Schreibt auch `version.txt` & `common.js?v=…` (installierte Apps erkennen so die neue Version).
4. `python3 tests/rundgang.py --vergleich ALT.html` – Bild für Bild mit der alten Fassung vergleichen.

Die früheren Patch-Skripte (rund 230) sind gelöscht; sie stecken in der Git-Geschichte (bis Commit 25246d5).
