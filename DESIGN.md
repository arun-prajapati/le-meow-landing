# Le Meow: Design

Design contract for every page on this site (Discover design, Dec 2026). The homepage is a copy of the
reference build; the blog, article, legal and 404 pages use the same parts. When a skill in `.claude/skills`
disagrees with this file, this file wins.

## Files

- `assets/discover/discover.css`: the reference stylesheet. Do not edit it; it keeps the homepage identical to the reference.
- `assets/discover/site.css`: everything we add (inner pages, blog cards, long-form text, the homepage blog list).
- `assets/discover/discover.js`: header buttons, dialogs (menu, search, saved, app, privileges, film, enquiry) and the homepage sections. Each section only runs when its element is on the page.

## Tokens (from discover.css `:root`)

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#1c1816` | Text, filled buttons (`#090909`) |
| `--second` | `#645b55` | Secondary text |
| `--edge` | `#e4dfda` | Dividers and borders |
| `--mist` | `#fffefa` | Footer and quiet panels |
| `--gold` | `#c88b18` | Focus and small accents only |
| `--pad` | `clamp(30px, 4.2vw, 98px)` | Page side margin (`.wrap`) |
| `--gap` | `clamp(10px, 1.1vw, 21px)` | Rail and grid gap |
| `--nav` | `88px` | Header height |

Each service has its own tone and tint (`O` in `discover.js`), used only inside its film dialog.

## Type

- **Bodoni** (`--serif`, `display.woff`/`italic.woff`) for `h1` and `h2`: weight 400, tight tracking (−0.065em).
- **DM** (`text.woff`/`bold.woff`) for everything else. Section titles are DM 700 uppercase with wide tracking (`.section-top h2`).
- **Montserrat 700** (`word.woff`) for the `LE MEOW` title in the header, footer and menu. Keep it exactly as the reference.
- Favicons, app icons, the app popup icon and the share image use the Le Meow logo (script with the cat), not the reference's cat icon.
- Overlines: 14–18 px uppercase, 0.21em tracking (`.overline`).

## Parts to reuse

- Header (`header > .masthead`), footer, `.mobile-tabs`: copy them from any page; the inner pages link to `/#…`.
- Buttons: `.pill` (black, uppercase) for the main action; `.viewall` (underlined text) for secondary ones.
- Inner page: `.page-head` (overline, Bodoni `h1`, `.page-intro`) then `.page-body`. Long text goes in `.prose` (max 760 px).
- Photos are square-cornered, `object-fit: cover`, on `#eee9e5` while loading.

## Rules

- Photos and films carry the page; no decorative icons, blobs or extra colours.
- Hover changes opacity, colour or underline; nothing lifts or grows.
- Links inside the site are root-relative (`/blog.html`, `/#services`), never the full domain.
- Check 360, 768 and 1280 px before finishing UI work. Respect `prefers-reduced-motion` (slideshow and previews stay paused).
