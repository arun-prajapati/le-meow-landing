"""Builds /360-tours.html from gallery.html's shell (head, header, footer, tabs) and the project list below.
Text (types, addresses, descriptions) is the client's: the first seven from Le_Meow_Singapore_Interiors.pdf, the
rest from each tour package's own text and README (Dec 2026). Optional per project: shots (two (file, caption) pairs
under /assets/atelier/tours/; default <img>-day/-night with DAY/NIGHT), place_label, portrait (portrait video).
Run from the repo root: python3 make_tours_page.py"""
import html, re

C = "/tours/collection/"
T = "/assets/atelier/tours/"
P = [
    dict(id="pearl", kind="commercial", name="Pearl Studio", type="Beauty salon", place="14 Scotts Road, Singapore 228213",
         text="A curved counter marks the entrance. Three private treatment rooms line the left side of the aisle, with two pedicure stations opposite.",
         tour=C + "pearl.html", plan=C + "pearl.html#plan", video=C + "videos/01_Pearl_Studio.mp4"),
    dict(id="amber", kind="home", name="Amber House", type="5-room · Type 1", place="614A Tampines North Drive 1, Singapore 521614",
         text="A desk by the window has a nook for the family cat. A glazed Thai prayer altar faces the dining area, with room for the collection to grow.",
         tour=C + "amber.html", plan=C + "amber.html#plan", video=C + "videos/02_Amber_House.mp4"),
    dict(id="sage", kind="home", name="Sage Grove", type="3 bedrooms · 2 baths", place="308A Punggol Walk, Singapore 821308",
         text="The living room turns a corner into the dining area. A thread of green runs from the lounge to the kitchen, with warm oak in the bedrooms.",
         tour=C + "sage.html", plan=C + "sage.html#plan", video=C + "videos/03_Sage_Grove.mp4"),
    dict(id="clay", kind="home", name="Clay & Linen", type="4-room apartment", place="92 Dawson Road, Singapore 141092",
         text="The long living room sits to the left of the bedrooms. A lit arch frames the passage, with pale ash and clay tones carrying through to the kitchen.",
         tour=C + "clay.html", plan=C + "clay.html#plan", video=C + "videos/04_Clay_and_Linen.mp4"),
    dict(id="teak", kind="home", name="Teak & Tide", type="4-room · Model A", place="123 Bishan Street 12, Singapore 570123",
         text="A corridor flat with a generous front living room. Warm teak, deep blue upholstery and reeded glass bring colour and privacy to the shared spaces.",
         tour=C + "teak.html", plan=C + "teak.html#plan", video=C + "videos/05_Teak_and_Tide.mp4"),
    dict(id="tea", kind="home", name="The Tea Room", type="1 bedroom · Study · Balcony", place="5A Shenton Way, Singapore 068814",
         text="The table sits between the balcony and kitchen, beside a tea cabinet lined in lacquer red. Across the living room, a separate study houses a collection of small sculptures.",
         tour=C + "tea.html", plan=C + "tea.html#plan", video=C + "videos/06_The_Tea_Room.mp4"),
    dict(id="fern", kind="commercial", name="Fern Studios", type="Beauty salon & dental clinic", place="10 Sinaran Drive, Singapore 307506",
         text="Two entrances open into separate reception areas. The left side serves three beauty rooms and a rear facial treatment area. The right leads to a waiting lounge and two dental rooms.",
         tour=C + "fern.html", plan=C + "fern.html#plan", video=C + "videos/07_Fern_Studios.mp4"),
    dict(id="block-74a", img="74a", kind="home", name="Block 74A", type="Four-room home · 13 stops", place=None,
         text="Walk through thirteen stops by day and night, from the foyer and living room to the Thai prayer altar, kitchen, study and main bedroom suite. The floor plan is inside the tour.",
         tour="/tours/74a/", plan=None, video=None),
    dict(id="mode-centrepoint", kind="commercial", name="MODE Aesthetics", type="Aesthetics clinic · 10 stops",
         place="The Centrepoint, #03-14 & #03-15, Singapore", place_label="Location",
         text="Walk from the entrance and welcome lounge past the product display and along both corridors to the VIP, standard and medical rooms. The private rooms are concepts based on the clinic's floor plan.",
         tour="/tours/mode-centrepoint/", plan=None, video="/tours/mode-centrepoint/walk.mp4", portrait=True,
         shots=[("mode-centrepoint-a.webp", "WELCOME LOUNGE"), ("mode-centrepoint-b.webp", "VIP ROOM · CONCEPT")]),
    dict(id="singapore-house", kind="home", name="Singapore House", type="Good Class Bungalow · 4 floors", place=None,
         text="Explore fifteen spaces across four floors, from the covered drive and entrance pond to the pool terrace, piano lounge, cinema, gym, spa and main suite.",
         tour="/tours/singapore-house/", plan=None, video=None,
         shots=[("singapore-house-a.webp", "LIVING ROOM"), ("singapore-house-b.webp", "PIANO LOUNGE")]),
    dict(id="only-holland-village", kind="commercial", name="ONLY Aesthetics", type="Aesthetics clinic · 5 stops",
         place="Holland Village, Singapore", place_label="Location",
         text="Five 360° views recreate the clinic from site video and its floor plan: the stair landing, reception and lounge, consultation room, treatment corridor and a representative treatment room.",
         tour="/tours/only-holland-village/", plan=None, video="/tours/only-holland-village/assets/walkthrough.mp4", portrait=True,
         shots=[("only-holland-village-a.webp", "RECEPTION & LOUNGE"), ("only-holland-village-b.webp", "TREATMENT ROOM")]),
    dict(id="orchard-pilates", kind="commercial", name="Pilates Studio", type="Pilates studio · 360° video",
         place="Orchard, Singapore", place_label="Location",
         text="A 36-second 360° walk from the reception through the archway into the studio, reconstructed from two phone recordings. Unseen angles, furniture and the finished look are illustrative.",
         tour="/tours/orchard-pilates/", plan=None, video="/tours/orchard-pilates/assets/guided.mp4", portrait=True,
         shots=[("orchard-pilates-a.webp", "RECEPTION"), ("orchard-pilates-b.webp", "STUDIO")]),
    dict(id="activ-co-woodsquare", kind="commercial", name="Activ Co", type="Fitness studio · 3 spaces",
         place="WoodSquare, Singapore", place_label="Location",
         text="Look around the strength, cardio and Pilates spaces in reconstructed 360° views, then turn to the original on-site film inside the tour.",
         tour="/tours/activ-co-woodsquare/", plan=None, video=None,
         shots=[("activ-co-woodsquare-a.webp", "STRENGTH"), ("activ-co-woodsquare-b.webp", "PILATES")]),
]
N = len(P)
e = lambda s: html.escape(s, quote=True)

I_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>'
I_360 = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5C1.5 13 5.6 16.5 12 16.5m5-1.1c3.6-1 4.8-3 2.7-5"/><path d="m10 14.2 2.2 2.3-2.2 2.3"/><ellipse cx="12" cy="9" rx="3.2" ry="3.2"/></svg>'
I_PLAN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h18v18H3zM3 13h6m4 0h3V3m0 10h5M9 21v-4"/></svg>'

def item(i, p):
    img = p.get("img", p["id"])
    place = f'<p class="tr-place"><span>{p.get("place_label", "Location reference")}</span>{e(p["place"])}</p>' if p["place"] else ""
    shots = p.get("shots") or [(f"{img}-day.webp", "DAY"), (f"{img}-night.webp", "NIGHT")]
    night = " night" if shots[1][1] == "NIGHT" else ""
    portrait = " data-portrait" if p.get("portrait") else ""
    alt = lambda c: f'{p["name"]}: {c.lower()}' if p.get("shots") else f'{p["name"]} by {c.lower()}'
    acts = []
    if p["video"]:
        acts.append(f'<button type="button" class="tr-primary" data-video="{p["video"]}" data-title="{e(p["name"])}" data-poster="{T}{shots[0][0]}"{portrait} aria-label="Watch the {e(p["name"])} video">{I_PLAY}Watch video</button>')
    acts.append(f'<a href="{p["tour"]}" aria-label="{e(p["name"])}: 360° tour">{I_360}360° tour</a>')
    if p["plan"]:
        acts.append(f'<a href="{p["plan"]}" aria-label="{e(p["name"])}: 3D plan">{I_PLAN}3D plan</a>')
    lazy = '' if i == 1 else ' loading="lazy"'
    pri = ' fetchpriority="high"' if i == 1 else ''
    return f'''        <li class="tr-item" id="{p["id"]}" data-kind="{p["kind"]}">
          <p class="tr-meta"><b>{i:02d}</b>{e(p["type"])}</p>
          <h2>{e(p["name"])}</h2>
          {place}
          <div class="tr-shots">
            <figure class="tr-shot"><img src="{T}{shots[0][0]}" alt="{e(alt(shots[0][1]))}" width="1200" height="800"{lazy}{pri}><figcaption>{e(shots[0][1])}</figcaption></figure>
            <figure class="tr-shot{night}"><img src="{T}{shots[1][0]}" alt="{e(alt(shots[1][1]))}" width="1200" height="800" loading="lazy"><figcaption>{e(shots[1][1])}</figcaption></figure>
          </div>
          <div class="tr-foot"><p>{e(p["text"])}</p><div class="tr-actions">{"".join(acts)}</div></div>
        </li>'''


TITLE = "360° Tours: Homes, Clinics and Studios | Le Meow Singapore"
DESC = "Explore Meow Renovations interiors in Singapore in 360°: homes and a Good Class Bungalow, aesthetics clinics, salons and fitness studios, with videos and 3D plans."
URL = "https://lemeow.meowadvancedintelligence.com/360-tours.html"
OG = "https://lemeow.meowadvancedintelligence.com/assets/atelier/tours/amber-day.webp"

main = f'''    <main class="pc-page tr-page wrap">
      <div class="tr-intro">
        <div>
          <p class="pc-eyebrow">Meow Renovations</p>
          <h1>360° Tours</h1>
          <p class="tr-lead">Homes, clinics and studios across Singapore, in 360°.</p>
        </div>
        <div class="tr-filter" role="group" aria-label="Show"><button type="button" data-tf="all" aria-pressed="true">All</button><button type="button" data-tf="home" aria-pressed="false">Homes</button><button type="button" data-tf="commercial" aria-pressed="false">Commercial</button></div>
      </div>
      <ol class="tr-list">
{chr(10).join(item(i, p) for i, p in enumerate(P, 1))}
      </ol>
      <p class="tr-note">Illustrative concepts and 3D reconstructions from site footage. A location reference is not a claim of work or tenancy at that address. Confirm dimensions and finishes on site.</p>
    </main>
    <dialog class="tr-player" id="trPlayer" aria-label="Project video">
      <header><div><small>Meow Renovations</small><h2></h2></div><button type="button" class="tr-close" aria-label="Close video"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
      <video controls playsinline muted preload="none"></video>
    </dialog>
'''

g = open("gallery.html", encoding="utf-8").read()
head_end = g.index("<body")
head = g[:head_end]
# Head: title, canonical, description, OG/Twitter, breadcrumb, page CSS
head = re.sub(r"<title>.*?</title>", f"<title>{e(TITLE)}</title>", head, flags=re.S)
head = head.replace("https://lemeow.meowadvancedintelligence.com/gallery.html", URL)
head = re.sub(r'(<meta\s+name="description"\s+content=")[^"]*(")', lambda m: m.group(1) + e(DESC) + m.group(2), head)
head = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + e(TITLE) + m.group(2), head)
head = re.sub(r'(<meta\s+property="og:description"\s+content=")[^"]*(")', lambda m: m.group(1) + e(DESC) + m.group(2), head)
head = re.sub(r'(<meta name="twitter:title" content=")[^"]*(")', lambda m: m.group(1) + e(TITLE) + m.group(2), head)
head = re.sub(r'(<meta name="twitter:description" content=")[^"]*(")', lambda m: m.group(1) + e(DESC) + m.group(2), head)
head = re.sub(r'(<meta property="og:image" content=")[^"]*(")', lambda m: m.group(1) + OG + m.group(2), head)
head = re.sub(r'(<meta name="twitter:image" content=")[^"]*(")', lambda m: m.group(1) + OG + m.group(2), head)
head = re.sub(r'(<meta property="og:image:alt" content=")[^"]*(")', lambda m: m.group(1) + "Amber House living room by Meow Renovations" + m.group(2), head)
head = head.replace('"name": "Gallery"', '"name": "360° Tours"')
head = head.replace("</head>", '    <link rel="stylesheet" href="/assets/atelier/tours.css?v=20261228a" />\n  </head>')
assert head.count(URL) >= 3 and "Gallery" not in re.sub(r"<script.*?</script>", "", head, flags=re.S)

body = g[head_end:]
b0 = body.index("<header>"); b1 = body.index("</header>") + len("</header>")
header = body[b0:b1]
m0 = body.index("    <main"); m1 = body.index("</main>") + len("</main>\n")
foot = body[m1:]
foot = re.sub(r'\s*<script src="/assets/atelier/gallery\.js[^>]*></script>', "", foot)
foot = foot.replace("</body>", '    <script src="/assets/atelier/tours.js?v=20261228a" defer></script>\n  </body>')
out = head + body[:b0].replace("gallery-page", "tours-page") + header + "\n" + main + foot
out = out.replace('<a href="/blog.html" aria-current="page">', '<a href="/blog.html">')
# Mark the header's 360° link as the current page
out = out.replace('class="tour-link" href="/360-tours.html"', 'class="tour-link" href="/360-tours.html" aria-current="page"', 1)
open("360-tours.html", "w", encoding="utf-8", newline="\n").write(out)
print("wrote 360-tours.html", len(out))
