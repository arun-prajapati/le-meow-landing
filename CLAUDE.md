# Le Meow landing site

Static site for Le Meow, Singapore (lemeow.meowadvancedintelligence.com). Plain HTML, CSS and JS, no build step.

## Read first

- `DESIGN.md` is the design contract (Discover design, Dec 2026): files, tokens, type, parts to reuse, rules.
- `.claude/skills/` holds the design skills (`better-colors`, `better-typography`, `better-layout`, `better-ui`,
  `better-accessibility`, `ui-taste`). Use them when building or reviewing UI; `DESIGN.md` wins on conflicts.

## Structure

- `index.html` homepage, a copy of the Le Meow Discover reference build. Its markup is static; `assets/discover/discover.js`
  adds the behaviour and builds every dialog. Service data (titles, topics, films) lives in `discover.js` and the
  static tiles in `index.html`: change both together.
- `blog.html`, `blog-post.html` (blog, filled by `blog.js` from the site blog API), `privacy-policy.html`,
  `terms-and-conditions.html` (text from the admin Pages API via `assets/discover/legal.js`), `404.html`.
  They share the homepage header, footer, mobile tabs and dialogs.
- `assets/discover/` all styles, scripts, images, films, thumbnails, icons and fonts. `images/og-image.png` is the share image.
- `scripts/generate-blog-pages.mjs` writes `blogs/<slug>.html` from `blog-post.html` and fills the
  `<!-- POSTS:START -->`/`<!-- POSTS:END -->` lists in `index.html` and `blog.html`. Keep those markers and the
  `#postTitle`, `#postMeta` and empty `#blogPost` elements in `blog-post.html`.
- Enquiries post to the site contact API (`/api/sites/<slug>/contact-enquiries`).
- `openapp/` and `.well-known/` are app deep-link files: keep them.

## Rules

- Do not edit `assets/discover/discover.css`; add styles to `site.css`.
- Links inside the site are root-relative (`/#services`, `/blog.html`), never the full domain.
- The footer and menu are the same on every page: All services, Blog, Meow Solutions (opens an enquiry),
  Privacy policy, Terms & conditions, then the "Our brands" links to the sister sites (SEO audit 24 Dec).
- Before finishing UI work, look at 360, 768 and 1280 px.
- SEO: every page keeps its `<head>` tags from the SEO fix pack (title, description, canonical, Open Graph,
  Twitter, JSON-LD, Google tag); don't change them without the client's SEO doc. Each page has exactly one `<h1>`:
  on the homepage it is the hidden descriptive one at the top of `<main>`, and the slide titles are
  `.hero-title` divs (styled in `site.css` to match the reference). Content images get real `alt` text.

## Hosting

- Live: VPS, web root `/home/lemeow.meowadvancedintelligence.com/public_html` (a git clone of this repo on master), behind Cloudflare.
- nginx serves the site (`/etc/nginx/conf.d/all-sites.conf`, lemeow 443 server block). nginx does not read `.htaccess`:
  every redirect or error page in `.htaccess` must also be added to that server block (`rewrite … permanent;`,
  `error_page 404 /404.html;`), then `nginx -t && nginx -s reload`. Keep the two in sync.
- Deploy: `git pull --ff-only origin master`, then `node scripts/generate-blog-pages.mjs` (it rewrites index.html, blog.html,
  sitemap.xml and blogs/ on the server; discard those three files before the next pull). Purge Cloudflare after a deploy.
- nginx returns 404 for repo/tooling files (`.claude/`, `.agents/`, `.vscode/`, `scripts/`, `*.md`, `skills-lock.json`).
  Add any new non-website file or folder to those rules.
- The old site is on branch `backup/master-old-design`.

## Blog (Le Meow Journal design, Dec 2026)

- `blog.html` (stories grid with topic tabs) and `blog-post.html` / generated `blogs/*.html` (article) follow the client's
  "Le Meow Journal" layout. Styles: `assets/journal/journal.css` (classes start with `j-`). Article images: `assets/journal/<slug>/`.
- Posts are written in the admin (Marketing > Blogs) for the le-meow site. Tags drive the design: the first tag is the topic
  (Nails, Hair, Makeup, Eyes: the filter tabs and the lead colour), the second is the small label above the title.
  The description is the deck under the title; the cover photo is the lead image (4:5 works best).
- Journal articles keep their layout through `j-` classes in the content HTML (`j-intro`, `j-swatches`, `j-parts` > `j-part`
  (`j-plates`/`j-duo` + `j-text` with `j-no`), `j-rates`, `j-pairing`, `j-brief`, `j-faq`, `j-salon`, `j-source`).
  `blog.js` and the generator keep only `j-` classes. Saving one of these posts from the admin's rich-text editor can strip
  that layout, so change journal posts through the API (or re-paste the HTML), not the editor.
- After publishing or editing a post, run `node scripts/generate-blog-pages.mjs` on the server.
- Post dates: the admin always stamps `published_at` with the moment of publishing and has no back-dating field.
  To show an editorial date, start the content with `<time class="j-date" datetime="YYYY-MM-DD" hidden>YYYY-MM-DD</time>`.
  `blog.js` and `scripts/generate-blog-pages.mjs` use that date (10:00 SGT) for display, sorting, JSON-LD and the
  sitemap, and strip the tag from the article. The Beauty Edit posts (admin ids 49 to 56) use it.
- Beauty Edit images (covers, plates, swatches) are stored in the admin (`/storage/images/blogs/...` on the API host),
  not in this repo; `assets/journal/<slug>/` keeps the originals.
- Cloudflare caches `blog.js` and `assets/journal/journal.css` for hours. `blog.html` and `blog-post.html` load them as
  `?v=YYYYMMDD`: bump that in both files whenever either file changes, or visitors keep the old copy.

## Home page layout (client "Le Meow Atelier" reference, Dec 2026)

- Backup of the site before this layout: branch `backup/master-before-atelier-20261226` (commit e7772dc). To go back:
  `git checkout master && git reset --hard backup/master-before-atelier-20261226 && git push --force-with-lease origin master`,
  then deploy as usual. (`backup/master-old-design` is the older, pre-Discover site.)

- Reference: https://le-meow-atelier-8c5.sure-coati-2054.chatgpt.site (an app prototype). We take the layout only:
  promotions carousel + right column (Services & Partners rail, membership card), Categories, Featured highlights,
  Member privileges. Bookings, profile, wallet balances, notifications and Ask Meow stay in the app: the site has no
  accounts, so those would show fake numbers or dead buttons.
- Kept from the Discover design: the service tiles' video previews, the membership tier switcher, the Discover films
  rail, From the blog, contact and footer. `#discover`, `#services`, `#membership` and `#films` keep their ids:
  `assets/discover/discover.js` and the phone tab bar depend on them.
- Files: `assets/atelier/atelier.css` and `atelier.js` (carousel). Images in `assets/atelier/`: `promo/NN.webp` (the
  client's 17 cards, 960px; their text is baked in, the alt carries it), `tiles/<service id>.webp` (service rail stills),
  `categories/`, `featured/` (cropped from the reference's 2x2 sheets).
- Clicks: `data-open="contact" data-brand="<service id>"` opens that brand's enquiry (handled in discover.js).
- `promotions.html` ("View all 17" on the carousel) lists every promo card in a grid (3/2/1 columns). It is in
  sitemap.xml. When a promotion is added or removed, change it in both index.html and promotions.html.
- `gallery.html` (the Gallery quick-link tile and "View all" on the Discover rail): the Le Meow film, the 11 brand
  film previews (play muted while on screen, `assets/atelier/gallery.js`; a click opens the brand film + enquiry) and
  32 photos with a larger view. In sitemap.xml. New brand photos or films go here too.
- Home "Member privileges": the four colour tiles (Wallet, Gallery, Gift Vouchers, Rewards; discover.css styles them as
  buttons, so Gallery is `<button data-href>`) beside the list (Spin & Win, Flash Deal, Membership tiers).
- No prices on the site (client rule): Featured highlights show duration only.
- The homepage H1 is visible in an intro block between the hero and Categories (`section.home-intro`, with one line of
  copy). SEO audit 26 Dec asked for it not to be hidden; the client did not want it above the hero.
- Brand order (client, 26 Dec 2026), used in every brand list on this and the sister sites: Meow Aesthetics, Meow Future
  Labs, Madbakes, Meow Development, SureHands, Le Destin, Meow Luxury, Meow Find Me, Hello Meow, Meow Home Services,
  Meow Renovations. Footers: MEOWAI and Le Meow first, Meow Tampines last. Categories shows all 11 as a sliding row.
- `discover.js` is linked as `?v=YYYYMMDD` on every page; bump it whenever the file changes (Cloudflare cache).

## Enquiry form spam trap (Dec 2026, security review)

- Every Le Meow site's enquiry form has an off-screen `hp_website` input (not display:none / type=hidden; keep
  `autocomplete="off"` and `tabindex="-1"`) and sends it next to `data`: `{ "data": {...}, "hp_website": "" }`.
  The API ignores enquiries where it is filled. Here it is in `renderEnquiry` in `assets/discover/discover.js`.

## 360° tour (Meow Renovations "Block 74A · Day & Night", Dec 2026)

- `tours/74a/index.html` is the client's own tour, published unchanged: one self-contained file (styles, scripts and
  all 24 day and night panoramas embedded, ~5.9 MB), 13 stops. Don't edit it, add the site menu, or add it to
  sitemap.xml. Replace the file when the client sends a new version. It replaced the earlier "Walnut & Stone" package
  (`tours/walnut-stone/`, removed 26 Dec 2026; still in git history).
- "360° Tour" in the header (`button.tour-link`, every page) opens a "360° Home Tours" panel; "360° Home Tour" in the
  phone menu expands the same list. One card per HOME (not per room); a card opens `/tours/<slug>/` in a new tab.
  The list is `TOURS` in assets/discover/discover.js; card covers are in assets/atelier/tours/. To add a home: put its
  package in tours/<slug>/, add a cover webp, add one TOURS entry.
- On phones the header hides the heart (Saved services is in the menu) so the 360° icon doesn't crowd the wordmark.
