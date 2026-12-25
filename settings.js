/*
=============================================================================
=============================================================================
  EDIT BY TESTDESK - Multiverse by TestDesk v1.0.0
  EINSTELLUNGEN / SETTINGS  (settings.js)
=============================================================================
=============================================================================

  DE: Dies ist die EINZIGE Datei, die du für Anpassungen öffnen musst:
      Titel, Menü, Texte, Voreinstellungen, Rahmen, Unschärfe, Farben,
      Zoom, Bilderliste.
      index.html und main.css musst du nicht anfassen.
      Texte stehen in "Anführungszeichen", nach jedem Eintrag folgt ein
      Komma (außer nach dem letzten in einer Liste). true = an, false = aus.
      Bei einem Tippfehler bleibt die Seite leer -> Browser-Konsole (F12)
      zeigt die Zeile.
      TIPP: Am einfachsten änderst du alles mit dem Builder (builder.html).
  EN: This is the ONLY file you need to open for customising:
      title, menu, texts, defaults, border, blur, colours, zoom,
      image list.
      You do not need to touch index.html and main.css.
      Texts go in "quotes", every entry is followed by a comma (except
      the last one in a list). true = on, false = off.
      A typo leaves the page empty -> the browser console (F12) shows
      the line.
      TIP: The easiest way to change everything is the builder (builder.html).

  -----------------------------------------------------------------------
  ORIGINAL / ORIGINAL WORK
  -----------------------------------------------------------------------
  DE: Basiert auf "Multiverse" von HTML5 UP (html5up.net | @ajlkn),
      lizenziert unter Creative Commons Attribution 3.0 (CC BY 3.0),
      html5up.net/license. Dies ist eine geänderte Version und keine
      offizielle Version von HTML5 UP.
  EN: Based on "Multiverse" by HTML5 UP (html5up.net | @ajlkn),
      licensed under Creative Commons Attribution 3.0 (CC BY 3.0),
      html5up.net/license. This is a modified version and not an
      official HTML5 UP release.

  DE: Schrift "Source Sans Pro" (Adobe), SIL Open Font License 1.1,
      lokal eingebunden über das Paket @fontsource/source-sans-pro.
      Icons: Font Awesome Free 5.15.4 (Icons CC BY 4.0, Schrift
      SIL OFL 1.1, Code MIT).
  EN: Font "Source Sans Pro" (Adobe), SIL Open Font License 1.1,
      bundled locally via the @fontsource/source-sans-pro package.
      Icons: Font Awesome Free 5.15.4 (icons CC BY 4.0, font
      SIL OFL 1.1, code MIT).

  DE: Lizenz: CC BY 3.0 (LICENSE.md). Fremdteile: THIRD-PARTY-NOTICES.md.
      Anleitung: README_de.md. Änderungen: CHANGELOG.md
  EN: License: CC BY 3.0 (LICENSE.md). Third-party parts:
      THIRD-PARTY-NOTICES.md. Guide: README.md. Changes: CHANGELOG.md
=============================================================================
*/

var SITE = {

	// =================================================================
	// PROJEKT / PROJECT
	// DE: Name und Version (nur im Code sichtbar). Die Version prüft der
	//     Builder beim Öffnen.
	// EN: Name and version (visible in the code only). The builder checks
	//     the version when opening.
	// =================================================================
	project: {
		name:    "Multiverse by TestDesk",
		version: "1.0.0",
		date:    "2026-12-25"
	},

	// =================================================================
	// AUSSEHEN / LOOK
	// DE: Rahmen, Unschärfe, Farbschicht und Zoom der Kacheln.
	//     Gilt für alle Besucher.
	//     borderWidth: Dicke JEDER Linie (zwischen den Kacheln und am Rand
	//                  gleich), z. B. "2px". "0px" = kein Rahmen.
	//                  Eine reine Zahl wie 2 geht auch.
	//     borderStyle: "solid" (durchgezogen), "dashed" (gestrichelt),
	//                  "dotted" (gepunktet), "double" (doppelt, ab 6px)
	//     borderColor: z. B. "#ffffff" (weiß), "rgba(255,255,255,0.5)"
	//     blur:        Unschärfe als Zahl. 0 = aus, 2 leicht, 4 mittel,
	//                  8 stark. Beim Überfahren mit der Maus scharf.
	//                  Nur auf Geräten mit Maus.
	//     overlayColor:   Farbe der Schicht über jedem Vorschaubild,
	//                     z. B. "#4a4848" (dunkelgrau)
	//     overlayOpacity: Deckkraft dieser Schicht in Prozent,
	//                     0 = unsichtbar, 100 = deckend
	//     hoverColor:     Farbe der Schicht, wenn die Maus darüber ist,
	//                     z. B. "#5190dd" (blau)
	//     hoverOpacity:   Deckkraft dabei in Prozent (0 - 100)
	//     zoom:           Vergrößerung beim Überfahren mit der Maus.
	//                     1 = aus, 1.05 leicht, 1.15 mittel, 1.2 stark
	//     duration:       Dauer in Sekunden für Zoom, Scharfwerden und
	//                     Farbwechsel (alles gleichzeitig), z. B. 0.4
	// EN: Border, blur, colour layer and zoom of the tiles.
	//     Applies to all visitors.
	//     borderWidth: width of EVERY line (same between tiles and at the
	//                  edge), e.g. "2px". "0px" = no border.
	//                  A plain number like 2 works too.
	//     borderStyle: "solid", "dashed", "dotted", "double" (from 6px)
	//     borderColor: e.g. "#ffffff" (white), "rgba(255,255,255,0.5)"
	//     blur:        blur as a number. 0 = off, 2 light, 4 medium,
	//                  8 strong. Sharp on mouse hover. Only on devices
	//                  with a mouse.
	//     overlayColor:   colour of the layer above every thumbnail,
	//                     e.g. "#4a4848" (dark grey)
	//     overlayOpacity: opacity of that layer in percent,
	//                     0 = invisible, 100 = solid
	//     hoverColor:     colour of the layer while the mouse is over it,
	//                     e.g. "#5190dd" (blue)
	//     hoverOpacity:   its opacity in percent (0 - 100)
	//     zoom:           enlargement on mouse hover.
	//                     1 = off, 1.05 light, 1.15 medium, 1.2 strong
	//     duration:       duration in seconds of zoom, sharpening and
	//                     colour change (all at once), e.g. 0.4
	// =================================================================
	style: {
		borderWidth: "0px",
		borderStyle: "solid",
		borderColor: "#ffffff",
		blur:        4,
		overlayColor:   "#4a4848",
		overlayOpacity: 65,
		hoverColor:     "#5190dd",
		hoverOpacity:   31,
		zoom:           1.15,
		duration:       0.4
	},

	// =================================================================
	// TITEL / TITLES
	// =================================================================
	// DE: Titel im Browser-Tab
	// EN: Title in the browser tab
	pageTitle: "Multiverse by TestDesk",

	// DE: Titel in der Leiste: fetter Teil + normaler Teil
	// EN: Title in the bar: bold part + normal part
	logo: {
		bold:   "Multiverse",
		normal: "by TestDesk",
		link:   "index.html"
	},

	// DE: Text unten in den Fenstern (About, Info, ...). Pro Fenster
	//     ein-/ausschaltbar (footer: true/false im Menü).
	// EN: Text at the bottom of the panels (About, Info, ...). Can be
	//     switched on/off per panel (footer: true/false in the menu).
	footerName: "Dein Name",

	// =================================================================
	// MENÜ / MENU
	// DE: Reihenfolge hier = Reihenfolge im Menü.
	//     type:    "panel" = Fenster mit Überschrift + Text,
	//              "settings" = Zahnrad (auf dem Handy immer ausgeblendet)
	//     enabled: true/false  -> Punkt an/aus
	//     mobile:  true/false  -> auf dem Handy (bis 736 px) anzeigen
	//     display: "both" = Text + Icon, "text" = nur Text, "icon" = nur Icon
	//     icon:    Font-Awesome-Name, z. B. "fa-info-circle".
	//              Andere Stile mit Vorsilbe: "regular fa-star", "brands fa-github"
	//     footer:  true/false  -> Text "footerName" unten im Fenster zeigen
	//     social:  true/false  -> Social-Icons im Fenster zeigen
	//     contactForm: true/false -> Kontaktformular im Fenster zeigen
	//     text:    HTML erlaubt, z. B. <br /> oder <a href="...">Link</a>
	// EN: Order here = order in the menu.
	//     type:    "panel" = panel with heading + text,
	//              "settings" = gear (always hidden on phones)
	//     enabled: true/false  -> item on/off
	//     mobile:  true/false  -> show on phones (up to 736 px)
	//     display: "both" = text + icon, "text" = text only, "icon" = icon only
	//     icon:    Font Awesome name, e.g. "fa-info-circle".
	//              Other styles with prefix: "regular fa-star", "brands fa-github"
	//     footer:  true/false  -> show the "footerName" text in the panel
	//     social:  true/false  -> show social icons in the panel
	//     contactForm: true/false -> show the contact form in the panel
	//     text:    HTML allowed, e.g. <br /> or <a href="...">link</a>
	// =================================================================
	menu: [
		{
			type:        "panel",
			enabled:     true,
			mobile:      true,
			display:     "both",
			label:       "About",
			icon:        "fa-info-circle",
			title:       "Lorem ipsum dolor",
			text:        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
			footer:      true,
			social:      true,
			contactForm: true
		},
		{
			type:        "panel",
			enabled:     true,
			mobile:      false,
			display:     "both",
			label:       "Info",
			icon:        "fa-lightbulb",
			title:       "Sit amet consectetur",
			text:        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
			footer:      true,
			social:      false,
			contactForm: false
		},
		{
			type:    "settings",
			enabled: true,
			icon:    "fa-cog"
		}
	],

	// =================================================================
	// ZAHNRAD-FENSTER / GEAR PANEL
	// DE: defaults = Voreinstellungen. Gelten beim ersten Besuch und auf
	//     dem Handy immer. Die Wahl der Besucher speichert ihr Browser.
	//     layout:     "tiles" = Raster, "flickr" = Flickr-Art,
	//                 "pinterest" = Pinterest-Art
	//     size:       Größenstufe 1 (klein) bis 4 (groß), PRO Darstellung
	//     shape:      Form der Kacheln im Raster: "original", "1:1",
	//                 "4:3", "3:2", "16:9", "3:4", "2:3", "9:16"
	//     dateFormat: "dash" = 2026-12-13, "dot" = 13.12.2026
	//     tileText / popupText: Text auf Kacheln / in großer Ansicht
	//     shuffle:    true = zufällige Reihenfolge, bei jedem Laden neu
	// EN: defaults = initial settings. Apply on the first visit and
	//     always on phones. The visitor's choice is stored in their browser.
	//     layout:     "tiles" = grid, "flickr" = Flickr style,
	//                 "pinterest" = Pinterest style
	//     size:       size step 1 (small) to 4 (large), PER layout
	//     shape:      tile shape in the grid: "original", "1:1",
	//                 "4:3", "3:2", "16:9", "3:4", "2:3", "9:16"
	//     dateFormat: "dash" = 2026-12-13, "dot" = 13.12.2026
	//     tileText / popupText: text on tiles / in large view
	//     shuffle:    true = random order, new on every load
	// =================================================================
	settings: {
		defaults: {
			layout:     "tiles",
			size:       { tiles: 4, flickr: 3, pinterest: 4 },
			shape:      "original",
			dateFormat: "dash",
			tileText:   true,
			popupText:  true,
			shuffle:    false
		},

		// DE: Vollbild-Knopf im Zahnrad (automatisch aus, wenn das Gerät es nicht kann)
		// EN: Fullscreen button in the gear (automatically off if the device cannot)
		fullscreen: true,

		// DE: Beschriftungen im Zahnrad-Fenster
		// EN: Labels in the gear panel
		labels: {
			title:      "Einstellungen",
			layout:     "Darstellung",
			tiles:      "Raster",
			flickr:     "Flickr-Art",
			pinterest:  "Pinterest-Art",
			size:       "Größe",
			small:      "Klein",
			large:      "Groß",
			shape:      "Form",
			original:   "Original",
			date:       "Datum",
			dash:       "2026-12-13",
			dot:        "13.12.2026",
			tileText:   "Text auf Kacheln",
			popupText:  "Text in großer Ansicht",
			on:         "An",
			off:        "Aus",
			shuffle:    "Mischen",
			reshuffle:  "Neu mischen",
			fullscreen: "Vollbild"
		}
	},

	// =================================================================
	// DARSTELLUNGEN / LAYOUTS
	// DE: sizes: Pixelwert der 4 Größenstufen (Klein -> Groß). Bedeutet:
	//            Raster = ungefähre Breite einer Kachel,
	//            Flickr-Art = ungefähre Höhe einer Reihe,
	//            Pinterest-Art = ungefähre Breite einer Spalte.
	//            Wie viele nebeneinander passen, rechnet die Seite selbst.
	//            Normalerweise nicht ändern.
	//     captionSpace: Platz in Pixeln unter dem großen Bild für den Text
	//            (nur bei Bildern mit Text).
	// EN: sizes: pixel value of the 4 size steps (small -> large). Means:
	//            grid = approx. width of a tile,
	//            Flickr style = approx. height of a row,
	//            Pinterest style = approx. width of a column.
	//            How many fit side by side is calculated by the page.
	//            Usually leave unchanged.
	//     captionSpace: room in pixels below the large image for the text
	//            (only for images with text).
	// =================================================================
	layouts: {
		sizes:        [160, 240, 320, 420],
		captionSpace: 140
	},

	// =================================================================
	// SOCIAL-ICONS / SOCIAL ICONS
	// DE: Liste einmal für die ganze Seite. Erscheint in jedem Fenster mit
	//     "social: true". url: dein Link ("#" = führt nirgendwo hin).
	// EN: One list for the whole site. Shown in every panel with
	//     "social: true". url: your link ("#" = goes nowhere).
	// =================================================================
	socialTitle: "Follow me on ...",
	social: [
		{ enabled: true, label: "Twitter",   icon: "fa-twitter",     url: "#" },
		{ enabled: true, label: "Facebook",  icon: "fa-facebook-f",  url: "#" },
		{ enabled: true, label: "Instagram", icon: "fa-instagram",   url: "#" },
		{ enabled: true, label: "GitHub",    icon: "fa-github",      url: "#" },
		{ enabled: true, label: "Dribbble",  icon: "fa-dribbble",    url: "#" },
		{ enabled: true, label: "LinkedIn",  icon: "fa-linkedin-in", url: "#" }
	],

	// =================================================================
	// KONTAKTFORMULAR / CONTACT FORM
	// DE: Nur Beschriftungen - das Formular verschickt nichts (kein Server).
	// EN: Labels only - the form does not send anything (no server).
	// =================================================================
	contactForm: {
		title:       "Get in touch",
		name:        "Name",
		email:       "Email",
		message:     "Message",
		sendButton:  "Send",
		resetButton: "Reset"
	},

	// =================================================================
	// BILDER: ORDNER UND DATEINAMEN / IMAGES: FOLDERS AND FILE NAMES
	// DE: file: "strand" -> großes Bild images/fulls/strand.jpeg,
	//     Vorschaubild images/thumbs/strand_t.jpeg (gleiches Seitenverhältnis).
	//     sortByDate: true = Bilder mit Datum nach Datum sortieren (neuestes
	//     zuerst), Bilder ohne Datum bleiben an ihrem Platz.
	//     false = genau die Reihenfolge der Bilderliste.
	// EN: file: "strand" -> full image images/fulls/strand.jpeg,
	//     thumbnail images/thumbs/strand_t.jpeg (same aspect ratio).
	//     sortByDate: true = sort images with a date by date (newest
	//     first), images without a date keep their place.
	//     false = exactly the order of the image list.
	// =================================================================
	gallery: {
		fullsFolder:  "images/fulls/",
		thumbsFolder: "images/thumbs/",
		thumbSuffix:  "_t",
		extension:    ".jpeg",
		sortByDate:   true
	},

	// =================================================================
	// BILDERLISTE / IMAGE LIST
	// DE: Eine Zeile pro Bild. Nur "file" ist Pflicht, alles andere darf
	//     fehlen - was fehlt, wird nicht angezeigt.
	//     title / title2: Zeile 1 / 2 auf der Kachel und in großer Ansicht
	//     date:  "2026-12-13" oder "13.12.2026" - sortiert, und erscheint als
	//            Zeile 2, wenn title2 fehlt
	//     description: nur in der großen Ansicht (nicht auf dem Handy)
	// EN: One line per image. Only "file" is required, everything else may
	//     be missing - whatever is missing is not shown.
	//     title / title2: line 1 / 2 on the tile and in the large view
	//     date:  "2026-12-13" or "13.12.2026" - sorts, and is shown as
	//            line 2 if title2 is missing
	//     description: large view only (not on phones)
	// =================================================================
	images: [
		{ file: "dummy-01", title: "Querformat", date: "2026-12-12", description: "Beispiel: Titel, Datum und Beschreibung." },
		{ file: "dummy-02", title: "Hochformat", title2: "title2 statt Datum", date: "10.12.2026" },
		{ file: "dummy-03" },
		{ file: "dummy-04", title: "Nur Titel und Datum", date: "2026-11-28" },
		{ file: "dummy-05", title: "Ohne Datum", description: "Dieses Bild hat kein Datum und bleibt deshalb an seiner Stelle in der Liste." },
		{ file: "dummy-06", title: "Panorama", date: "05.12.2026", description: "Datum mit Punkten eingetragen - wird trotzdem richtig sortiert." },
		{ file: "dummy-07", date: "2026-11-30" },
		{ file: "dummy-08", title: "Nur Titel" },
		{ file: "dummy-09", title2: "Nur zweite Zeile", date: "2026-12-07" },
		{ file: "dummy-10", title: "Quer 3:2", date: "2026-11-20", description: "Kurze Beschreibung." },
		{ file: "dummy-11", title: "Sehr hohes Hochformat", date: "17.11.2026" },
		{ file: "dummy-12", title: "Quer 4:3", date: "2026-12-03" }
	]

};
