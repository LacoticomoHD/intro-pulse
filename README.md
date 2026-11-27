# intro-pulse

Live-App: https://lacoticomohd.github.io/intro-pulse/

`index.html` ist die fertige, veröffentlichte Datei – **nicht direkt bearbeiten**.
Änderungen gehören in den Ordner `quelle/`:

- `quelle/app.js` – die App-Logik (Auswertung, Dashboard, Aircall, Trichter, KI-Anbindung)
- `quelle/seite.html` – HTML-Gerüst und Styles
- `quelle/vendor.js` – eingebundene Excel-Bibliothek (nicht anfassen)

Danach `python3 quelle/build.py` ausführen; das erzeugt `index.html` neu (mit Versionsstempel unten auf der Seite).

Serverseitige Funktionen (Supabase, Projekt `coydygpnumqxxealikqb`): `pulse-analyze` (KI-Analyse) und `pulse-aircall` (Aircall-Anrufe).
