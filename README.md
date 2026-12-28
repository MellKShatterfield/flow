# FLOW – Version 12 · Technische Optimierung

Gleiche Oberfläche, Farbwelten und Funktionen wie in der eingesandten GitHub-Version.
Keine Änderung an den bestehenden lokalen Nutzerdaten oder ihrem Speicherformat.

## Update auf GitHub Pages
1. Auf dem Handy im bisherigen Browser über die FLOW-Einstellungen ein Backup exportieren. Privat aufbewahren.
2. ZIP vollständig entpacken.
3. Den Inhalt des entpackten Ordners in das bestehende Repository im Hauptverzeichnis (main / root) hochladen. Nicht die ZIP selbst! Insbesondere müssen die Unterordner assets/ und icons/ mit allen Dateien vorhanden sein.
4. Existierende gleichnamige Dateien ersetzen. Alte app.js und styles.css im Hauptverzeichnis sind nicht mehr eingebunden; sie können nach erfolgreichem Test entfernt werden, müssen aber nicht.
5. Die bisherige Pages-Adresse beibehalten. Nach erfolgreichem GitHub-Deployment einmal online neu öffnen. Die App nicht deinstallieren und keine Website-Daten löschen.
6. Beim ersten Online-Start werden die übrigen Hintergrundbilder verzögert für die Offline-Nutzung bereitgestellt. Mit Datensparmodus oder sehr langsamer Verbindung erfolgt keine automatische Vorabladung. Vorher ungenutzte Bilder können bis zum ersten Online-Laden offline fehlen.

## Struktur
- index.html: HTML-Grundstruktur plus Notfall-Backup bei Startfehlern.
- assets/v12/styles.css: bisherige CSS-Regeln in Originalreihenfolge.
- assets/v12/theme-data.js: Farbwelten und Bildpfade.
- assets/v12/foundation.js: Datenmodell, Speicherung, gemeinsame Hilfsfunktionen.
- assets/v12/features.js: App-Funktionen und Ansichten.
- assets/v12/app.js: Bedienung und Startlogik.
- assets/wallpapers/: 49 originale, unveränderte JPEG-Dateien für 52 Farbwelten.
- icons/: unveränderte App-Icons am bereits im Manifest vorgesehenen Pfad.
- sw.js: versionsgebundener Offline-Cache und separates Bilder-Caching.
- manifest.webmanifest: unveränderte PWA-Konfiguration.

Bei künftigen Updates die Release-Version im Service Worker, die HTML-Release-Kennung und die versionierten Kernpfade gemeinsam aktualisieren. Bilddateien bleiben über ihre Inhalts-Hashes wiederverwendbar. Kein Build-Schritt nötig.

## Datenschutz
Keine persönlichen JSON-Backups, Notizen, Fotos oder Zugangsdaten ins öffentliche GitHub-Repository hochladen. Daten liegen lokal im jeweiligen Browser. Ein Export ist eine wichtige private Sicherung.

## Tests und Grenzen
Siehe TECHNIK_TESTBERICHT.txt. Ein echter Android-/Opera-Gerätetest steht noch aus.
