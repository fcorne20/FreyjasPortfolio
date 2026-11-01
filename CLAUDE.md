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

### Notable features

- **Day/night:**
  - The front page opens in day 07–19 and night otherwise, based on the visitor's device clock. The head script in every HTML file decides this.
  - Clicking the moon/sun switches it and stores the choice in sessionStorage `room-day`.
  - Day assets: `Portfolio_day_transparent*.webp` and `anim/day/`.
- **Hidden gems:**
  - The list is `SITE.gems` (12 gems, each with an `id`).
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
- **Clothing:** `SITE.clothing.sections`, made of groups of items. An item can have a `clip`.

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
  - A real photo of her (About page and front-page "Hi, I'm Freyja"). Placeholder for now: `SITE.about.portrait` is commented out.
  - Real email, LinkedIn and Instagram (`SITE.person`).
  - A CV PDF (`SITE.person.cvPdf`).
- **Photography:** friends & family photos for the Photo & video page, once approved. The start year for that CV entry is also still missing.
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
| `v2\Digital art\` | `One liners\` (Procreate screen recordings, .mov), `Plakater\` (poster PDFs: Dream Team, Full of Beans, Pixel Bean, Mosaic Blast, Uge6 "Det er dit ansvar!"), `Greyscale\` (911 MB video, not used yet) | `media/digital/` |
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
