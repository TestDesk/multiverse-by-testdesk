# Multiverse by TestDesk

Version 1.0.0 · [Deutsch](README_de.md)

A photo gallery that runs without a server: copy the folder to a USB stick and open `index.html` in a browser. Everything is set in **one** file (`settings.js`), or comfortably in the graphical **Builder** without touching any code.

Based on ["Multiverse" by HTML5 UP](https://html5up.net/multiverse). Not an official version of HTML5 UP.

![Gallery in grid view](screenshots/gallery-grid.png)

---

## Features

- **Works offline** – from a USB stick or hard drive (`file://`), no server, no internet. Font and icons are bundled locally.
- **Three layouts** – grid, Flickr style (rows of equal height, whole images) and Pinterest style (columns of equal width, whole images). On phones a single column with every image fully visible.
- **Gear menu for visitors** – layout, size (4 steps per layout), tile shape in the grid (original, 1:1, 4:3, 3:2, 16:9, 3:4, 2:3, 9:16), date format, text on/off, shuffle, fullscreen. The choice is stored in the browser (localStorage, no cookie).
- **Image texts** – title, second line, date and description per image, all optional. Empty fields are not shown. Date as `2026-12-13` or `13.12.2026`.
- **Sorting** – images with a date can be sorted by date (newest first), otherwise in list order. Shuffle at the push of a button.
- **Look** – border (width, style, colour), blur until mouse hover, colour layer and hover colour (each colour and opacity), zoom and animation duration.
- **Menu and panels** – any number of panels (e.g. About, Info), each shown as text, icon or both. Social icons, contact form and footer text can be switched on and off per panel.
- **Swipe** – swipe to the next image in the large view on touch devices.
- **Builder** (`builder.html`) – graphical editor for all settings, in German and English, light or dark. Reads the image folder and builds the image list from it.

| | |
|---|---|
| ![Flickr style](screenshots/gallery-flickr.png) | ![Pinterest style](screenshots/gallery-pinterest.png) |
| Flickr style | Pinterest style |
| ![Gear menu](screenshots/gallery-settings.png) | ![Builder](screenshots/builder.png) |
| Gear menu | Builder |

---

## Quick start

1. Download the release ZIP and unpack it.
2. Open `index.html` in a browser – the gallery shows 12 sample images.
3. Open `builder.html` to set title, menu, texts and look.

---

## Folders and files

```
multiverse-by-testdesk/
├── index.html          gallery (do not edit)
├── builder.html        Builder: change settings graphically
├── settings.js         ALL settings and the image list
├── images/
│   ├── fulls/          full images, e.g. photo-01.jpeg
│   └── thumbs/         thumbnails, e.g. photo-01_t.jpeg
├── assets/             CSS, JavaScript, fonts, icons
└── favicon/            icons for browser tab and home screen
```

---

## Preparing images

1. Put the full images into `images/fulls/`.
2. For every image put a smaller thumbnail into `images/thumbs/`, with `_t` at the end of the name:
   `photo-01.jpeg` → `photo-01_t.jpeg`. About 480 px on the long side is enough.
3. **All images need the same extension.** It is set in one single place in `settings.js` (`gallery.extension`, default `.jpeg`). Upper and lower case matter: `.jpg`, `.jpeg` and `.JPG` are different extensions for the gallery.
4. Create the image list – easiest in the Builder (see below), or by hand in `settings.js`.

---

## The Builder

Open `builder.html`. It loads the `settings.js` from the same folder and shows all settings with explanations.

- **Images:** Drag the `images` folder into the field or select it with "Choose folder". The Builder matches the list with the folder: texts and order are kept, new images are added at the top, deleted ones are removed. Missing thumbnails and wrong extensions are reported.
- **Saving:** Click "Download settings.js" and replace the old `settings.js` in the gallery folder with the new one. Then reload the gallery.

> **Note:** If your downloads folder already contains a `settings.js`, the browser often names the new one `settings (1).js`. In the gallery folder the file must be called exactly `settings.js`.

The Builder only reads. It does not change, delete or rename any files on your disk.

---

## Settings by hand

Everything is in `settings.js`, with explanations in German and English right in the code. A typo (e.g. a missing comma) leaves the gallery empty – the browser console (F12) shows the line.

One image in the list:

```js
{ file: "photo-01", title: "Title", title2: "Second line", date: "2026-12-13", description: "Description" }
```

Only `file` (file name without extension) is required.

---

## Uploading to a server

Upload the whole folder as it is. Nothing else is needed – no PHP, no database.

---

## Known limitations

- **The contact form does not send anything.** The gallery is a plain HTML page. Sending requires a script on a server or a form service. The form can be switched off per panel.
- **Gallery and Builder need JavaScript.** If it is blocked in the browser (e.g. in Brave with "Block JavaScript"), a note in German and English is shown instead of the gallery.
- A browser cannot read folders by itself. That is why the image list lives in `settings.js` and is created with the Builder.
- All thumbnails are loaded at once when the page opens. With very many images this takes accordingly longer.
- Tested with: Chrome/Chromium (desktop).

---

## Compared with the original

| | Multiverse (HTML5 UP) | Multiverse by TestDesk 1.0 |
|---|---|---|
| Settings | directly in the HTML code | one file `settings.js`, plus the graphical Builder |
| Image list | one HTML block per image | one entry per image, list created by the Builder from the folder |
| Layouts | one (grid) | three: grid, Flickr style, Pinterest style, plus a dedicated phone view |
| Thumbnail size | fixed | 4 steps per layout, selectable by visitors |
| Tile shape | fixed | original or 7 aspect ratios |
| Settings for visitors | none | gear menu, stored in the browser |
| Image texts | title and text in the HTML | title, second line, date, description; empty fields are hidden |
| Sorting | order in the HTML | by date or by list, shuffle |
| Look | fixed in the CSS | border, blur, colour layer, hover colour, zoom, duration via `settings.js` |
| Menu | fixed menu | any number of panels, text/icon/both, icon picker |
| Font | from Google Fonts (internet needed) | bundled locally |
| Offline from a USB stick | only without the font | fully |
| Swipe in the large view | – | yes |
| Code comments | English | German and English |

---

## License

CC BY 3.0 – see [LICENSE.md](LICENSE.md). Third-party parts (Font Awesome, Source Sans Pro, jQuery, Poptrox and others) keep their own licenses – see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Based on "Multiverse" by HTML5 UP (html5up.net, @ajlkn), CC BY 3.0. Changes are marked in the code with `EDIT BY TESTDESK`.

## Note

This project was developed with the help of Claude (Anthropic).
