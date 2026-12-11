# Freyja's portfolio: notes for Claude

This repo (`C:\dev\FreyjasPortfolio`) is the live, web-ready portfolio site. Work on the site here.
Original photos, videos, PDFs and other raw material live in the old working folder (see **Source assets** below).
Only web-ready exports belong in this repo. Raw sources stay outside it (see `.gitignore`).

## How the site works

- Static site, no build step. Open `index.html`.
- `data.js` holds all content (`window.SITE`). Most changes are data edits there.
- `site.js`: header, footer, lightbox, cursor, back trail, hidden-gem score.
- `pages.js`: one renderer per `body[data-page]`.
- `home.js`, `room.js`, `room.css`, `plants.js`: the interactive room on the front page.
- Cache busting: every HTML file loads css/js with `?v=<tag>`. Bump the tag in all HTML files after changing css/js.
- Media lives in `media/<section>/`. Images are webp (~1000–1400 px). Clips come as `.mp4`, `.webm` and a `.webp` poster with the same name.

### Performance rules (the front page used to lag on laptops)

- **Room picture and cutouts:**
  - These are webp files. Night versions are in `anim/`, day versions in `anim/day/`.
  - In `index.html` the room picture and cutouts have `data-src`. An inline script after the room loads either the day set or the night set, never both.
  - The head script preloads the matching room picture.
- **Animation canvases** (lava, record, steam, hand):
  - Each canvas is sized to how big it shows on screen, not to the picture's own size.
  - All loops skip their work while the room is scrolled away (`window.__roomOn`).
  - They share one clock, `window.__roomRAF(cb)` in `room.js` (lava, record, steam, hand, candle and sky): all draw on the same frames, ~30 a second, dropping to 20 if the laptop can't keep up. Don't start a new `requestAnimationFrame` loop that asks for every frame; register with `__roomRAF` instead. A loop that asks for every frame makes the browser update every layer of the room 60 times a second, even when nothing is drawn.
- **Notebook (desktop):**
  - While a page turns, the stage gets `.turning`, so the pages become layers of their own and each frame only moves and re-clips them.
  - The hover lift is worked out at most once a frame.
  - The pictures on the neighbouring spreads are fetched and decoded ahead (`warm`).
  - Notebook pictures in `media/notebook/` are sized at about 2× their width on the page. They aren't opened large anywhere; the full-size originals are in the raw assets.
- **Small copies of pictures:**
  - `media/sm/` holds smaller copies of pictures for walls, grids and case-study pages (same path after `media/`), sized at about 2× the largest size they're shown at (2.5× on phones). `SITE.small` (end of `data.js`) lists them.
  - `set()` in `pages.js` swaps any listed `src`/`poster` for its small copy (`UI.smallHTML`). Lightboxes still open the full file.
  - A new or replaced picture works without a small copy. If you replace a listed picture, also remake or delete its small copy (and remove it from the list).
- **Other pages:** nothing should run while the visitor just looks. The shooting star on Digital art is scheduled with a timer, not a frame loop.
- **CSS animations:** an infinite animation that can't be seen still costs a layer. Use `animation: none` when hidden (the stars only twinkle at night, only the sparkles twinkle, and the record notes only fly while music plays).
- **Clips:** use `data-auto preload="none"` instead of `autoplay`. `pages.js` plays them when they come on screen. An `autoplay` attribute downloads every clip as the page opens. Keep clips about 1.5× the size they're shown at (e.g. `drawing-together` is 360×640).
- **Plant leaves:**
  - Leaf images are files in `anim/plants/`, not embedded in `plants.js`.
  - They are fetched once the page is idle.
- **Full-window canvases** (e.g. the shooting stars on Digital art) only clear while something is drawn on them.
- **Half-size room pictures:**
  - Most screens show the room small, so the cutouts and plant leaves come in half-size versions: `anim/half/`, `anim/day/half/`, `anim/plants/half/` and `anim/day/plants/half/`.
  - The inline script in `index.html` picks half or full size (`window.__roomHalf`, `window.roomSrc`).
  - A new cutout needs all four versions: night, day, and a half-size copy of each.
- **No `mix-blend-mode` (anywhere) and no `backdrop-filter`.** Blending and live blur make the browser redo the whole area every frame; the header is a nearly solid bar instead.
- **Projects binder:** the sheets behind the front one are clipped to their top strip (`clip-path`), so only what shows gets painted.
  - Paper grain is a ready-made see-through tile: `--grain-dark`, or `--grain-28`/`--grain-45` baked into the binder backgrounds.
  - Don't use SVG noise filters or blend modes for grain.
- **Paper texture:** the drawing paper's texture loads only when a marker is picked up (`.paper-ready`).

### Notable features

- **Day/night:**
  - The front page opens in day 07–19 and night otherwise, based on the visitor's device clock. The head script in every HTML file decides this.
  - Clicking the moon/sun switches it and stores the choice in sessionStorage `room-day`.
  - Day assets: `Portfolio_day_transparent*.webp` and `anim/day/`.
- **Hidden gems:**
  - The list is `SITE.gems.groups` (9 gems, each with an `id`). Effects almost every visitor triggers without looking (plants, camera flash, shooting stars) are not gems: they sit in `SITE.gems.details` and show as "Small details" on the Behind page.
  - The logo winks on every hover; the gem is the tongue, after three hovers within 2.5 s (or two quick taps on a phone).
  - `window.gemFound(id)` in `site.js` records a find in localStorage `gems-found` and shows the small score pill.
  - The spoilers section sits at the end of `behind.html` (`#spoilers`).
- **Paintings wall:**
  - `SITE.art.wall` holds `[painting, file, size, col, row]` on a 4-column grid with no holes.
  - Two pieces from the same painting must not touch.
  - Sizes: big 2×5, tall 1×4, p 1×3, s 1×2, l 2×3.
- **Digital grid:**
  - `SITE.digital.grid` holds `[what, w, h, col, row]`.
  - A `poster:<id>` entry with several images cycles through its colourways.
  - Posters with `href` link to a project.
  - Empty slots ('navy', 'black', 'note') must not touch each other.
- **Clothing:** `SITE.clothing.sections`: one gallery per section (`items`, 4 columns of 3:4 tiles, `cols` to change). `size: 'big'` = 2×2, `'tall'` = 1×2; each section's tiles should fill whole rows. An item can have a `clip`.
- **Off the clock** (front page): `SITE.offClock.items` is a carousel. `href` = where the piece lives; items without one open large. `clip` = a looping film.
- **Project cards** use `thumb` (720×540 webp in `media/thumbs/`) when a project has one, so the binder and front page don't decode full-size heroes.
- **Notebook on phones:** a top-bound notepad (pages.js `renderPhone`): swipe a page up or tap it to flip it over the spiral, swipe down to bring it back. A note can have a `phone` text for that layout.
- **Photo page:** `SITE.photo.photos` is one mixed gallery (travel and people). Each photo has `img` (2000 px, large view) and `thumb` (`-sm`, 900 px). A photo that exists in colour and in black and white has `label` + `alt: { img, thumb, label }`: the grid shows the first, hovering shows the other (loaded on first hover), and the lightbox lets you switch. The people photos are `media/photo/people-<DSC number>[-bw].webp`, made from `v2/Photography/Photos`. The parents have agreed to the children being shown.
- **Photo of Freyja:** `SITE.about.portrait` (`media/about/portrait.webp`, cut from `img/Headshot1.jpg`), plus `media/about/avatar.webp` on the contact phone.

## Things to respect

- **No identifiable children's faces.** Crop them out or leave the photo out.
- **Adults:**
  - Prefer back views or crops.
  - Show friends' photos only once the friend has approved.
- **Recommendations:**
  - Name and title only.
  - Never publish phone numbers or private emails (for example Meriem's).
- **BreadByKaerup Instagram photos:** must be credited ("photo: BreadByKaerup"). Their use still needs an OK from William.
- **Hidden gems** (pens, lamps, record player, moon, logo) have no label, and the cursor stays small over them.
- Freyja does not want a "recruiter mode". Keep it to the room plus a plain scroll and a simple menu.
- Write in English, warm but professional (see the About page tone).

## Still to come

- **Freyja's details:**
  - Real email, LinkedIn and Instagram (`SITE.person`).
  - A CV PDF (`SITE.person.cvPdf`).
- **Photography:** friends & family photos for the Photography page, once approved. The start year for that CV entry is also still missing.
- **Titles and facts:**
  - Titles for the one-line drawings.
  - Medium and size for the paintings.
  - The greyscale digital-art video. The source is 911 MB and needs a smaller export.
- **Behind the portfolio:** two "To come" slots in "The idea" (early notes, first rough sketch).

## Source assets (old working folder)

The root of the old folder is `C:\dev\FreyjaPortfolio\`. Its `v2\` subfolder was the previous working copy of the site. It also holds all raw material, sorted by topic:

| Folder | What's in it | Used for |
|---|---|---|
| `v2\Art\<painting>\` | Phone photos of each painting, from first layer to finished, plus a few clips. Folders: Abstract_1, Abstract_2, B dåb (Barnedåb), For baby B, Lille blob, Mama wolf, Metanoia, Nalle, The Orangutan, The Pink Man, The Tiger, The Woman in the Clouds. Loose: Lille blob pencil sketches (2023-10-28) | `media/art/` |
| `v2\Digital art\` | `One liners\` (Procreate screen recordings, .mov), `Plakater\` (poster PDFs: Dream Team, Full of Beans, Pixel Bean, Mosaic Blast, Uge6 "Det er dit ansvar!"), `Greyscale\` (911 MB video, not used yet), the DN wedding monogram (pencil sketches + `Uden_sort.svg`) | `media/digital/` |
| `v2\Notebook\` | Pencil drawings (sleeping woman, sleeping child, two faces), the 2020 snack-vending-machine redesign sketches, a hot-air-balloon concept sketch, a SolidWorks shaker drawing | `media/notebook/` (Notebook page) |
| `v2\Photography\Travel\` | Travel photos, 6000 px originals (Indonesia, Cambodia, the Philippines and more) | `media/photo/travel-*.webp` + `-sm` thumbnails (Photography page) |
| `v2\Clothing\` | Painted jackets ("Cute but dangerous" 2022 incl. videos, "Pink sky" 2023), BreadByKaerup T-shirt Instagram photos, doodle T-shirt (napkins, paper plates, finished shirt 2023), hen-party T-shirts | `media/clothing/` |
| `v2\Extras\` | Mixed making: paper flowers (+2 videos), ceramics, papier-mâché/crochet mobile, collage, watercolours, gel nails, lettering (wedding sign, 25-year heart, R&K card), costumes (fairy wings, phone, gingerbread house), son drawing (videos, no face), selfies | `media/about/`, `media/clothing/` |
| `v2\Portfolio\` | AI explorations of the room (line art, character sheet, colour versions) | `media/behind/explore-*` |
| `v2\Eggventures\` | Photos from CHI PLAY '22 in Bremen, paper PDF, award PDF, `EggventuresSnippit.mp4` (raw gameplay) | `media/eggventures/` (gameplay = compressed snippet) |
| `v2\Bewrite\` | Onboarding screens, mockups, poster versions (PDF/PNG), workshop photos | `media/bewrite/` |
| `v2\BreadbyKaerup\` | Logo files (circle/icon, PNG), T-shirt front/back artwork, sketches, shop/sign/cup photos, Instagram photos | `media/breadbykaerup/` |
| `v2\Kaffebaren\` | Poster sketch and the "SKILTE" poster/sign exports | `media/kaffebaren/` |
| `v2\Rotatris\` | Build photos (plywood, LEDs, plexi, wiring, paint), prototypes, test videos (some >250 MB) | `media/rotatris/` |
| `v2\SANA\` | Founder's original paw drawing, logo iterations, cards, `SANA.pdf` | `media/sana/` |
| `v2\Trekanten\` | Workshop photos, screen mockups, screenshots | `media/trekanten/` |
| `v2\UngAalborg\` | Workshop/activity photos and videos 2022–2024 | `media/ungaalborg/` |
| `v2\Reports\` | Project reports (PDF): CogCom exam 2020, IxD3, IxD5, P4, cs_25 (Bewrite) | Background for case texts |
| `v2\` (root) | `Aktiv 3–13.svg` (portrait/logo faces; Aktiv 3 = logo, Aktiv 6 = wink/tongue), `Freyja_1.svg`, `Anbefaling Freyja Cornelius.pdf` (recommendation), `Gmail - Udtalelse.PDF` (statement, private details), `linkedin.pdf`, Eggventures/Bewrite poster PDFs, `Portfolio_4k-2.jpg` (night room source), `Portfolio_4k (1).jpg` (day room source) | `files/`, logo in `site.js` |
| `Room cutouts\`, `Room cutouts day\` | Every room object cut out for hover/animation (night and day) plus `masks\` and `plants\` | `anim/`, `anim/day/` |
| `cutouts\`, `layers\`, `lava-lamp\`, `room-demo\`, `Claude outputs\` | Early experiments, demos and preview renders | Reference only |

Search tip: file names are mostly camera dates (`YYYYMMDD_HHMMSS`), so a date narrows things down quickly.

### Contact email
- `person.email` is `freyjakbc@gmail.com`. It shows in the footer, on the CV and on the contact card, and the phone on the contact page opens the visitor's mail app addressed to it. If it is ever emptied, every email link hides and the phone copies the message and opens LinkedIn instead.
- The CV PDF (`files/Freyja-Kira-Cornelius-CV.pdf`, `person.cvPdf`) is printed from `cv.html` (A4, print layout, 2 pages). Remake it whenever the CV content or the email changes.
