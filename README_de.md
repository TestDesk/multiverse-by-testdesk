# Multiverse by TestDesk

Version 1.0.0 · [English](README.md)

Eine Foto-Galerie, die ohne Server läuft: einfach den Ordner auf einen USB-Stick kopieren und `index.html` in einem Browser öffnen. Alles wird in **einer** Datei eingestellt (`settings.js`), auf Wunsch bequem im grafischen **Builder**, ohne Code anzufassen.

Basiert auf [„Multiverse“ von HTML5 UP](https://html5up.net/multiverse). Keine offizielle Version von HTML5 UP.

![Galerie im Raster](screenshots/gallery-grid.png)

---

## Funktionen

- **Läuft offline** – vom USB-Stick oder der Festplatte (`file://`), ohne Server, ohne Internet. Schrift und Icons sind lokal eingebunden.
- **Drei Darstellungen** – Raster, Flickr-Art (gleich hohe Reihen, ganze Bilder) und Pinterest-Art (gleich breite Spalten, ganze Bilder). Auf dem Handy eine Spalte, jedes Bild ganz sichtbar.
- **Zahnrad-Menü für Besucher** – Darstellung, Größe (4 Stufen pro Darstellung), Kachelform im Raster (Original, 1:1, 4:3, 3:2, 16:9, 3:4, 2:3, 9:16), Datumsformat, Text an/aus, Mischen, Vollbild. Die Wahl wird im Browser gespeichert (localStorage, kein Cookie).
- **Bildtexte** – pro Bild Titel, zweite Zeile, Datum und Beschreibung, alles freiwillig. Leere Felder werden nicht angezeigt. Datum als `2026-12-13` oder `13.12.2026`.
- **Sortierung** – Bilder mit Datum auf Wunsch nach Datum (neuestes zuerst), sonst in der Reihenfolge der Liste. Mischen auf Knopfdruck.
- **Aussehen** – Rahmen (Dicke, Art, Farbe), Unschärfe bis zum Überfahren mit der Maus, Farbschicht und Hover-Farbe (je Farbe und Deckkraft), Zoom und Dauer der Animation.
- **Menü und Fenster** – beliebig viele Fenster (z. B. About, Info), jeweils mit Text, Icon oder beidem. Pro Fenster Social-Icons, Kontaktformular und Footer-Text ein- und ausschaltbar.
- **Wischen** – in der großen Ansicht auf Touch-Geräten zum nächsten Bild wischen.
- **Builder** (`builder.html`) – grafischer Editor für alle Einstellungen, auf Deutsch und Englisch, hell oder dunkel. Liest den Bilderordner aus und baut daraus die Bilderliste.

| | |
|---|---|
| ![Flickr-Art](screenshots/gallery-flickr.png) | ![Pinterest-Art](screenshots/gallery-pinterest.png) |
| Flickr-Art | Pinterest-Art |
| ![Zahnrad-Menü](screenshots/gallery-settings.png) | ![Builder](screenshots/builder.png) |
| Zahnrad-Menü | Builder |

---

## Schnellstart

1. Release-ZIP herunterladen und entpacken.
2. `index.html` im Browser öffnen – die Galerie zeigt 12 Beispielbilder.
3. `builder.html` öffnen, um Titel, Menü, Texte und Aussehen einzustellen.

---

## Ordner und Dateien

```
multiverse-by-testdesk/
├── index.html          Galerie (nicht anfassen)
├── builder.html        Builder: Einstellungen grafisch ändern
├── settings.js         ALLE Einstellungen und die Bilderliste
├── images/
│   ├── fulls/          große Bilder, z. B. foto-01.jpeg
│   └── thumbs/         Vorschaubilder, z. B. foto-01_t.jpeg
├── assets/             CSS, JavaScript, Schriften, Icons
└── favicon/            Icons für Browser-Tab und Homescreen
```

---

## Bilder vorbereiten

1. Große Bilder in `images/fulls/` legen.
2. Für jedes Bild ein verkleinertes Vorschaubild in `images/thumbs/` legen, mit `_t` am Ende des Namens:
   `foto-01.jpeg` → `foto-01_t.jpeg`. Etwa 480 px an der langen Seite reichen.
3. **Alle Bilder brauchen dieselbe Endung.** Sie steht an einer einzigen Stelle in `settings.js` (`gallery.extension`, Standard `.jpeg`). Groß- und Kleinschreibung zählt: `.jpg`, `.jpeg` und `.JPG` sind für die Galerie verschiedene Endungen.
4. Bilderliste erzeugen – am einfachsten im Builder (siehe unten), oder von Hand in `settings.js`.

---

## Der Builder

`builder.html` öffnen. Er lädt die `settings.js` aus demselben Ordner und zeigt alle Einstellungen mit Erklärungen.

- **Bilder:** Den Ordner `images` in das Feld ziehen oder über „Ordner wählen“ auswählen. Der Builder gleicht die Liste mit dem Ordner ab: Texte und Reihenfolge bleiben, neue Bilder kommen oben dazu, gelöschte fallen raus. Fehlende Vorschaubilder und falsche Endungen werden gemeldet.
- **Speichern:** Auf „settings.js herunterladen“ klicken und die alte `settings.js` im Galerie-Ordner durch die neue ersetzen. Dann die Galerie neu laden.

> **Achtung:** Liegt im Download-Ordner schon eine `settings.js`, nennt der Browser die neue oft `settings (1).js`. Die Datei muss im Galerie-Ordner genau `settings.js` heißen.

Der Builder liest nur. Er verändert, löscht oder benennt keine Dateien auf deiner Festplatte.

---

## Einstellungen von Hand

Alles steht in `settings.js`, mit Erklärungen auf Deutsch und Englisch direkt im Code. Bei einem Tippfehler (z. B. fehlendes Komma) bleibt die Galerie leer – die Browser-Konsole (F12) zeigt die Zeile.

Ein Bild in der Liste:

```js
{ file: "foto-01", title: "Titel", title2: "Zweite Zeile", date: "2026-12-13", description: "Beschreibung" }
```

Nur `file` (Dateiname ohne Endung) ist Pflicht.

---

## Auf einen Server hochladen

Den ganzen Ordner 1:1 hochladen. Es wird nichts weiter gebraucht – kein PHP, keine Datenbank.

---

## Bekannte Grenzen

- **Das Kontaktformular verschickt nichts.** Die Galerie ist eine reine HTML-Seite. Zum Versenden braucht es ein Skript auf einem Server oder einen Formular-Dienst. Das Formular lässt sich pro Fenster abschalten.
- **Galerie und Builder brauchen JavaScript.** Ist es im Browser blockiert (z. B. in Brave mit „JavaScript blockieren“), erscheint statt der Galerie ein Hinweis auf Deutsch und Englisch.
- Ein Browser kann Ordner nicht selbst auslesen. Darum steht die Bilderliste in `settings.js` und wird mit dem Builder erzeugt.
- Alle Vorschaubilder werden beim Öffnen auf einmal geladen. Bei sehr vielen Bildern dauert das entsprechend.
- Getestet mit: Chrome/Chromium (Desktop).

---

## Vergleich mit dem Original

| | Multiverse (HTML5 UP) | Multiverse by TestDesk 1.0 |
|---|---|---|
| Einstellungen | direkt im HTML-Code | eine Datei `settings.js`, dazu der grafische Builder |
| Bilderliste | pro Bild einen HTML-Block schreiben | ein Eintrag pro Bild, Liste wird vom Builder aus dem Ordner erzeugt |
| Darstellungen | eine (Raster) | drei: Raster, Flickr-Art, Pinterest-Art, dazu eine eigene Handy-Ansicht |
| Größe der Vorschaubilder | fest | 4 Stufen pro Darstellung, für Besucher wählbar |
| Kachelform | fest | Original oder 7 Seitenverhältnisse |
| Einstellungen für Besucher | keine | Zahnrad-Menü, im Browser gespeichert |
| Bildtexte | Titel und Text im HTML | Titel, zweite Zeile, Datum, Beschreibung; leere Felder werden ausgeblendet |
| Sortierung | Reihenfolge im HTML | nach Datum oder nach Liste, Mischen |
| Aussehen | fest im CSS | Rahmen, Unschärfe, Farbschicht, Hover-Farbe, Zoom, Dauer über `settings.js` |
| Menü | festes Menü | beliebig viele Fenster, Text/Icon/beides, Icon-Auswahl |
| Schrift | von Google Fonts (Internet nötig) | lokal eingebunden |
| Offline vom USB-Stick | nur ohne Schrift | vollständig |
| Wischen in der großen Ansicht | – | ja |
| Kommentare im Code | Englisch | Deutsch und Englisch |

---

## Lizenz

CC BY 3.0 – siehe [LICENSE.md](LICENSE.md). Fremdteile (Font Awesome, Source Sans Pro, jQuery, Poptrox u. a.) behalten ihre eigenen Lizenzen – siehe [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Basiert auf „Multiverse“ von HTML5 UP (html5up.net, @ajlkn), CC BY 3.0. Änderungen sind im Code mit `EDIT BY TESTDESK` markiert.

## Hinweis

Dieses Projekt wurde mit Unterstützung von Claude (Anthropic) entwickelt.
