# Reference design notes

## Source and capture

- Reference page: [Design House Explore](https://www.designhouse.co.kr/explore)
- Capture date: 2 December 2026
- Evidence used: the user's pasted CSS and a live Firecrawl scrape of the page's HTML, text, image links, and branding metadata.
- Capture limitation: the screenshot endpoint returned a remote image URL, but the browser preview could not be inspected in this session. Pixel-level spacing and hover behavior are therefore not claimed as observed. Chapter labels, ordering, header structure, and the source tokens below are backed by the supplied stylesheet and scraped page content.

## Extracted reference system

The Explore page is organized as six large horizontal chapters. Each chapter pairs a giant initial with a short verb, a heading, a compact description, story links, and a `01 of 06` style counter. Scraped text also exposes previous/next chapter navigation and a prompt to move sideways or click to open. The user-supplied CSS shows a fixed three-zone header, a difference blend mode, and a fluid type scale built around the viewport.

Values visible in the supplied reference stylesheet:

| Role | Reference value |
| --- | --- |
| Background / foreground | `#000` / `#fff` |
| Body text / muted | `#ccc` / `#8a8a82` |
| Accent | `#fee100` |
| Display stack | `Ohmin`, ABC Arizona Mix Condensed, Georgia, serif |
| Body stack | ABC Arizona Sans, Pretendard, Helvetica Neue, Arial, sans-serif |
| Header | fixed, three columns, difference blend mode |
| Layout | eight columns desktop; six at narrow widths |
| Fluid type | viewport-derived site font unit |

The scraped branding result reports the same black base, white text, and yellow accent, with `ABC Arizona Sans` for body copy and `Ohmin` for headings. Exact type sizes vary with the fluid viewport unit.

## Adaptation in this prototype

The structure and motion are adapted to a university broadsheet rather than copied pixel-for-pixel:

- **Paper and ink:** cream `#f1e8d4`, darker stock `#e6d9bc`, carbon ink `#1c1a17`, and letterpress red `#a4271b` replace the black/yellow palette.
- **Typography:** Unifraktur Maguntia is used only for the newspaper name; Playfair Display carries large chapter and article headlines; Source Serif 4 carries reading text; IBM Plex Mono is used for issue labels, dates, bylines, and counters.
- **Layout:** the front page and editorial grid use eight columns on desktop and collapse for smaller screens. Thin rules, double rules, dotted leaders, a staff box, folded issue covers, and paper grain carry the print language through the page.
- **Explore:** six swipeable panels spell C-A-M-P-U-S. Arrows, dots, keyboard keys, and touch swipes change the active panel. The chapter control unfolds a small editor's note with a weighted paper-like transition.
- **Motion:** the masthead prints in, story blocks rise behind a soft mask, the issue covers lift and tilt, and the chapter track moves horizontally. A reading line follows the page and article sheet. Reduced-motion preferences disable the longer transitions and reveal content immediately.
- **Usability:** visible focus rings, a skip link, mobile navigation, dialog close controls, and a reduced-motion mode are included.

## Implementation notes

This is a self-contained static prototype in `index.html`, `styles.css`, and `app.js`; no framework or build step is required. Editorial names, article copy, and the university identity are sample content because no real institution or contributors were supplied. Images are loaded from Unsplash image URLs and receive grayscale, contrast, sepia, and halftone treatment in CSS. Replace the sample team, issue date, contact address, stories, and image credits before treating this as a live publication.

