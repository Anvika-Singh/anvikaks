# Anvika Singh — Personal Archive
A static multi-page website inspired by the supplied editorial mockup. No frameworks, npm, or build step required.

## Run
Unzip the folder and open `index.html` in a browser. Or use a local server:

```sh
cd anvika-website
python3 -m http.server 8000
```
Visit http://localhost:8000.

## Customize
- `index.html`: homepage hero, bio, featured categories.
- `style.css`: layout, responsive breakpoints, animation and colors (the five requested palette values are CSS variables at the top).
- `content.js`: edit the currently list, updates, projects, art, writing and social links. Entries are intentionally samples, not confirmed personal facts. Social links are inactive until you fill in the URLs.
- `script.js`: shared navigation, filters, detail pages, scrolling fade, and playable two-person tic-tac-toe demo.
- `assets/images/`: replace the WebP photographs with your own. Keep their names or update the relevant paths in HTML/content.js. Images are cropped from the generated visual reference, not independently sourced photographs. The paper texture is procedurally generated. All image assets are local.
- `entry.html`: reusable detail template; each item has a unique ID within its content category. Add paragraphs to the `body` array; links may contain `label` and `url`.
- `about.html` and `updates.html`: rendered by script.js, like other inner pages.

## Fonts
Google Fonts (Bodoni Moda and EB Garamond) are optional remote resources. If offline, the site uses Times New Roman and Georgia. For fully offline typography, download appropriately licensed font files yourself and configure @font-face.

## Deployment
Upload the folder contents to a static host (e.g. GitHub Pages). No backend is included. All navigation uses relative URLs. The site contains a sample game; additional games can be added to games.html or script.js.

## Burgundy revision
The shared navigation is sticky and burgundy; the star decorations have been removed. The hero statue and cathedral are clean background images, with independent transparent `flowers.webp` and `lilies.webp` overlays. Change the overlay position, size, or visibility in the final section of `style.css`. The navigation corner ornaments are CSS pseudo-elements, so they never intercept clicks. `art.webp` remains a floral still-life artwork intentionally.
