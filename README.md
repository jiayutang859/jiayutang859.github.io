# Jiayu Tang – Personal Website

A personal research website. Home has exactly four sections (Now and Path ·
Current Research Focus · News · Contact); About carries the short bio,
the four-stage trajectory, and the closing statement of the research mindset.
All diagrams are inline SVG animated with CSS and respect `prefers-reduced-motion`. Plain HTML, CSS, and
JavaScript with no build step, served by GitHub Pages from the `main` branch.
The positioning and page-by-page rationale are in `_docs/WEBSITE_REDESIGN_PLAN.md`.

Live at <https://jiayutang859.github.io>.

---

## Directory guide

- Keep the public pages, PDF downloads, favicon, search engine files and Google verification file at the root to preserve their URLs.
- `assets/` contains shared website files. Portraits live in `images/`, and `notes/` holds Collections scripts and media.
- `notes/` contains individual articles and their template. The Milestones page is `notes.html`.
- `studio/` is the photography site with its own assets and tools.
- `_docs/` contains the website design plan.
- `local/` is ignored by Git. It holds CV sources in `Local_Agents/`, application materials in `application-uf-cbs/`, personal PDFs in `books/` and the original graduation photo. Keep private files out of commits and deployment uploads.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home: hero with portrait (Now · Path), Current Research Focus card, News (newest five milestones), contact section |
| `research.html` | Research interest, current research (two cards with rotating structures, PDB 5I19 and 5CJQ), previous M.Sc. projects (trial and systematic review, with registry links), contact section |
| `notes.html` | Milestones (the URL stays notes.html): a curved timeline by year, newest first. Content is in `assets/milestones-data.js` |
| `collections.html` | Collections: three rotating panels (Thoughts, Photography, Chef time) on a khaki page; clicking a panel opens its full set below. Rendered from `assets/notes/collections.js` |
| `studio/` | Photography site (separate design, see `studio/README.md`) |

## Shared files

| File | Purpose |
|------|---------|
| `assets/style.css` | All styles. Colours and fonts are CSS variables at the top (`--accent`, `--warm`, `--paper`, …) |
| `assets/script.js` | Mobile menu, scroll reveal, back-to-top, the 3D antibody inside any `.mol-panel`, and redirects from old single-page links (`/#publications` → the CV PDF) |
| `Resume_Jiayu_Tang.pdf` / `CV_Jiayu_Tang.pdf` | Downloadable resume and full CV |
| `assets/images/headshot.jpg` | Portrait (Home hero, social previews) |
| `assets/images/milestones/` | Pictures for Milestones events, each 720 x 540 (4:3), enlarged on click. Certificates and paper first pages are cropped JPGs; the original PDFs are not published |
| `assets/images/graduation-ms.jpg` | Graduation portrait (Milestones page, 2026); the full-resolution `local/Graduation_MS.JPG` is gitignored |
| `assets/logos/` | Institution, journal, and tool logos (Wikimedia Commons, Simple Icons, official sites) |
| `assets/milestones-data.js` / `assets/milestones.js` | Timeline entries for the Milestones page / the script that lays them out and draws the curve |
| `assets/data/1hzh-backbone.pdb` | Backbone-only human IgG1 structure (PDB 1HZH) rendered with 3Dmol.js |
| `assets/notes/collections.js` | Content for the Collections page: `thoughts[]`, `longer[]`, `photos[]`, `chef[]`. Edit this to add items |
| `assets/notes/notes.js` | Renders the collections into `collections.html` (rotating panels, note cards, picture grids, lightbox) |
| `assets/collections/` | Web copies of the Collections pictures (1800px + 900px `thumb/`); originals stay in `studio/photography` and `studio/chef_time`, which are gitignored |
| `assets/notes/books/`, `films/`, `photos/` | Book covers and posters (identification use; rights stay with publishers and studios) and web-sized copies of selected studio photographs |

The header and footer are repeated in every page. If you change the navigation,
change it in the four root pages and `notes/*.html` (including the template). The photography site is
linked from the footer and the About page, not the main nav.

---

## Adding to the Milestones page

Edit `assets/milestones-data.js`; the comment at its top lists every field. Copy one
`{ date: ..., place: ..., text: ... },` entry anywhere in the list and change it. Events are
sorted and grouped automatically, and the thread redraws itself. The newest five also
appear in the News list on Home. `MILESTONES_OPEN` and `MILESTONES_GROUPS` at the top of the
file set how many groups start unfolded and which years share one group.

## Adding to the Collections page

Everything on Collections comes from `assets/notes/collections.js`:

- **A short thought:** add `{ "date": "YYYY-MM-DD", "text": "…", "tags": [...] }`
  to `thoughts[]`, newest first.
- **A longer note:** copy `notes/_template.html` to `notes/<slug>.html` (drop the
  leading underscore: GitHub Pages does not publish files that start with `_`),
  write it, then set that entry's `link` and change `status` from "In draft" to a date.
- **A photograph or a dish:** put the original in `studio/photography/` or
  `studio/chef_time/` (gitignored), save an 1800px copy in
  `assets/collections/<photography|chef>/` and a 900px copy in its `thumb/` folder,
  then add an entry to `photos[]` or `chef[]`. The first entry of each array is the
  signature picture its panel opens on.
- **Rotation rhythm:** `slideTiming()` in `assets/notes/notes.js`.

## Previewing locally

```bash
python3 -m http.server 8767 --bind 127.0.0.1
```

Open <http://127.0.0.1:8767>. Keep the server bound to loopback because it also serves Git-ignored files. Opening the files directly (`file://`) mostly
works, but the 3D antibody needs a local server to load its structure file.

## Visitor counts

Every page loads a small [GoatCounter](https://www.goatcounter.com) script just
before `</body>`. It sets no cookies and stores no personal data, so the site needs
no consent banner. The dashboard is at <https://jaspertang859.goatcounter.com>;
localhost visits are not counted. To remove analytics, delete the
`data-goatcounter` script block from the pages and templates that include it.

## Search engines

Every page carries `<meta name="robots" content="index, follow">`, so the site is
public and indexable. To hide it again, change that tag to `noindex, nofollow`
in the four root pages and `notes/*.html` (including the template).

## Deploying

Commit and push to `main`; GitHub Pages republishes within a minute or two.
