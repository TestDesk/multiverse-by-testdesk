# Changelog

All notable changes to this project are documented here. Versioning follows [Semantic Versioning](https://semver.org/).
Alle wichtigen Änderungen an diesem Projekt stehen hier. Die Versionsnummern folgen [Semantic Versioning](https://semver.org/lang/de/).

---

## [1.0.0] – 2026-12-25

**EN:** First public release. Based on "Multiverse" by HTML5 UP (CC BY 3.0).
**DE:** Erste Veröffentlichung. Basiert auf „Multiverse“ von HTML5 UP (CC BY 3.0).

### Added / Neu

- **EN:** `settings.js` – one file for all settings and the image list, commented in German and English.
  **DE:** `settings.js` – eine Datei für alle Einstellungen und die Bilderliste, kommentiert auf Deutsch und Englisch.
- **EN:** Builder (`builder.html`) – graphical editor for all settings, offline, German/English, light/dark. Reads the `images` folder (drag & drop or "Choose folder"), keeps texts and order, adds new images at the top, reports missing thumbnails and wrong extensions. Saves via download of a commented `settings.js`.
  **DE:** Builder (`builder.html`) – grafischer Editor für alle Einstellungen, offline, Deutsch/Englisch, hell/dunkel. Liest den Ordner `images` (hineinziehen oder „Ordner wählen“), behält Texte und Reihenfolge, setzt neue Bilder oben ein, meldet fehlende Vorschaubilder und falsche Endungen. Speichert per Download einer kommentierten `settings.js`.
- **EN:** Three layouts: grid, Flickr style, Pinterest style; dedicated phone view (one column, every image fully visible).
  **DE:** Drei Darstellungen: Raster, Flickr-Art, Pinterest-Art; eigene Handy-Ansicht (eine Spalte, jedes Bild ganz sichtbar).
- **EN:** Gear menu for visitors: layout, 4 size steps per layout, tile shape in the grid (original, 1:1, 4:3, 3:2, 16:9, 3:4, 2:3, 9:16), date format, text on tiles and in the large view on/off, shuffle, fullscreen. Stored in localStorage.
  **DE:** Zahnrad-Menü für Besucher: Darstellung, 4 Größenstufen pro Darstellung, Kachelform im Raster (Original, 1:1, 4:3, 3:2, 16:9, 3:4, 2:3, 9:16), Datumsformat, Text auf Kacheln und in der großen Ansicht an/aus, Mischen, Vollbild. Gespeichert im localStorage.
- **EN:** Image texts: `title`, `title2`, `date`, `description` (all optional, empty fields hidden). Date as `2026-12-13` or `13.12.2026`. Text strip below the large image only for images with text.
  **DE:** Bildtexte: `title`, `title2`, `date`, `description` (alle freiwillig, leere Felder ausgeblendet). Datum als `2026-12-13` oder `13.12.2026`. Textstreifen unter dem großen Bild nur bei Bildern mit Text.
- **EN:** Sorting by date (newest first) on/off; shuffle.
  **DE:** Sortieren nach Datum (neuestes zuerst) an/aus; Mischen.
- **EN:** Look via `settings.js`: border (width, style, colour, same width everywhere, no frame around empty areas), blur until hover, colour layer and hover colour (colour + opacity), zoom, animation duration. Default: no border (`0px`).
  **DE:** Aussehen über `settings.js`: Rahmen (Dicke, Art, Farbe, überall gleich dick, kein Rahmen um leere Flächen), Unschärfe bis zum Überfahren, Farbschicht und Hover-Farbe (Farbe + Deckkraft), Zoom, Dauer der Animation. Standard: kein Rahmen (`0px`).
- **EN:** Menu: any number of panels; text, icon or both; icon picker with all bundled Font Awesome icons; social icons, contact form and footer text per panel; visibility on phones per item.
  **DE:** Menü: beliebig viele Fenster; Text, Icon oder beides; Icon-Auswahl mit allen mitgelieferten Font-Awesome-Icons; Social-Icons, Kontaktformular und Footer-Text pro Fenster; Sichtbarkeit auf dem Handy pro Eintrag.
- **EN:** Open panels (About, Info …) stand out: thin light line at the top edge, the gallery behind is dimmed while a panel is open.
  **DE:** Offene Fenster (About, Info …) heben sich ab: feine helle Linie an der Oberkante, die Galerie dahinter wird abgedunkelt, solange ein Fenster offen ist.
- **EN:** Note in German and English when JavaScript is blocked in the browser (gallery and Builder), instead of an empty page.
  **DE:** Hinweis auf Deutsch und Englisch, wenn JavaScript im Browser blockiert ist (Galerie und Builder), statt einer leeren Seite.
- **EN:** Swipe navigation in the large view on touch devices.
  **DE:** Wischen in der großen Ansicht auf Touch-Geräten.
- **EN:** Favicons for gallery (blue) and Builder (green), made from the Font Awesome icon "th-large".
  **DE:** Favicons für Galerie (blau) und Builder (grün), aus dem Font-Awesome-Icon „th-large“.
- **EN:** 12 sample images in mixed formats.
  **DE:** 12 Beispielbilder in gemischten Formaten.

### Changed / Geändert (compared with the original / gegenüber dem Original)

- **EN:** Font Source Sans Pro bundled locally instead of Google Fonts – works fully offline.
  **DE:** Schrift Source Sans Pro lokal eingebunden statt von Google Fonts – läuft vollständig offline.
- **EN:** Phone breakpoint for hidden menu items changed from 980 px to 736 px (tablets keep the gear menu).
  **DE:** Handy-Grenze für ausgeblendete Menüpunkte von 980 px auf 736 px geändert (Tablets behalten das Zahnrad).
- **EN:** The empty "(untitled)" caption of the lightbox is hidden.
  **DE:** Die leere Bildunterschrift „(untitled)“ der Lightbox wird ausgeblendet.
