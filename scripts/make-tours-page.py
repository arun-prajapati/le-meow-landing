"""Builds /360-tours.html from gallery.html's shell (head, header, footer, tabs) and the project list below.
Text (types, addresses, descriptions) is the client's, from Le_Meow_Singapore_Interiors.pdf.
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
]
N = len(P)
e = lambda s: html.escape(s, quote=True)

I_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>'
I_360 = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5C1.5 13 5.6 16.5 12 16.5m5-1.1c3.6-1 4.8-3 2.7-5"/><path d="m10 14.2 2.2 2.3-2.2 2.3"/><ellipse cx="12" cy="9" rx="3.2" ry="3.2"/></svg>'
I_PLAN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h18v18H3zM3 13h6m4 0h3V3m0 10h5M9 21v-4"/></svg>'
I_PDF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>'

def item(i, p):
    img = p.get("img", p["id"])
    num = f"{i:02d} / {N:02d}"
    place = f'<p class="tr-place"><span>Location reference</span>{e(p["place"])}</p>' if p["place"] else ""
    acts = []
    if p["video"]:
        acts.append(f'<button type="button" class="tr-primary" data-video="{p["video"]}" data-title="{e(p["name"])}" data-poster="{T}{img}-day.webp" aria-label="Watch the {e(p["name"])} video">{I_PLAY}Watch video</button>')
    acts.append(f'<a href="{p["tour"]}" aria-label="{e(p["name"])}: 360° tour">{I_360}360° tour</a>')
    if p["plan"]:
        acts.append(f'<a href="{p["plan"]}" aria-label="{e(p["name"])}: 3D plan">{I_PLAN}3D plan</a>')
    lazy = '' if i == 1 else ' loading="lazy"'
    pri = ' fetchpriority="high"' if i == 1 else ''
    return f'''        <li class="tr-item" id="{p["id"]}" data-kind="{p["kind"]}">
          <div class="tr-head"><p class="tr-num">{num}</p><h2>{e(p["name"])}</h2><p class="tr-type">{e(p["type"])}</p></div>
          {place}
          <div class="tr-shots">
            <figure class="tr-shot day"><img src="{T}{img}-day.webp" alt="{e(p["name"])} by day" width="1200" height="800"{lazy}{pri}><figcaption>DAY</figcaption></figure>
            <figure class="tr-shot night"><img src="{T}{img}-night.webp" alt="{e(p["name"])} by night" width="1200" height="800" loading="lazy"><figcaption>NIGHT</figcaption></figure>
          </div>
          <div class="tr-foot"><p>{e(p["text"])}</p><div class="tr-actions">{"".join(acts)}</div></div>
        </li>'''

homes = sum(p["kind"] == "home" for p in P)
comm = N - homes
jump = "".join(f'<a href="#{p["id"]}" data-kind="{p["kind"]}"><b>{i:02d}</b>{e(p["name"])}</a>' for i, p in enumerate(P, 1))

TITLE = "360° Tours: Home and Salon Interiors by Day and Night | Le Meow Singapore"
DESC = "Explore Meow Renovations interior concepts in Singapore in 360°: six homes, a beauty salon and a salon with dental clinic, each by day and night, with videos and 3D plans."
URL = "https://lemeow.meowadvancedintelligence.com/360-tours.html"
OG = "https://lemeow.meowadvancedintelligence.com/assets/atelier/tours/amber-day.webp"

main = f'''    <main class="pc-page tr-page wrap">
      <div class="tr-intro">
        <div class="pc-intro">
          <a class="back-link" href="/#discover">BACKICON Home</a>
          <p class="pc-eyebrow">Meow Renovations</p>
          <h1>360° Tours</h1>
          <p class="tr-lead">Step inside {N} interior concepts, each by day and night. Walk through every room in 360°, watch the video or open the 3D plan.</p>
        </div>
        <div class="tr-tools">
          <div class="tr-filter" role="group" aria-label="Show"><button type="button" data-tf="all" aria-pressed="true">All<small>{N}</small></button><button type="button" data-tf="home" aria-pressed="false">Homes<small>{homes}</small></button><button type="button" data-tf="commercial" aria-pressed="false">Commercial<small>{comm}</small></button></div>
          <a class="tr-pdf" href="{C}Le_Meow_Seven_Interiors.pdf" target="_blank" rel="noopener">{I_PDF}Portfolio (PDF)</a>
        </div>
      </div>
      <nav class="tr-jump" aria-label="Projects">{jump}</nav>
      <ol class="tr-list">
{chr(10).join(item(i, p) for i, p in enumerate(P, 1))}
      </ol>
      <p class="tr-note">Illustrative concepts only. Each address is a location reference; no renovation work or tenancy at these sites is implied. Confirm dimensions and finishes on site.</p>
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
head = head.replace("</head>", '    <link rel="stylesheet" href="/assets/atelier/tours.css?v=20261226a" />\n  </head>')
assert head.count(URL) >= 3 and "Gallery" not in re.sub(r"<script.*?</script>", "", head, flags=re.S)

body = g[head_end:]
b0 = body.index("<header>"); b1 = body.index("</header>") + len("</header>")
header = body[b0:b1]
m0 = body.index("    <main"); m1 = body.index("</main>") + len("</main>\n")
foot = body[m1:]
foot = re.sub(r'\s*<script src="/assets/atelier/gallery\.js[^>]*></script>', "", foot)
foot = foot.replace("</body>", '    <script src="/assets/atelier/tours.js?v=20261226a" defer></script>\n  </body>')
back = re.search(r'<a class="back-link" href="/#discover">(<svg.*?</svg>)', body, flags=re.S).group(1)
out = head + body[:b0].replace("gallery-page", "tours-page") + header + "\n" + main.replace("BACKICON ", back) + foot
out = out.replace('<a href="/blog.html" aria-current="page">', '<a href="/blog.html">')
# Mark the header's 360° link as the current page
out = out.replace('class="tour-link" href="/360-tours.html"', 'class="tour-link" href="/360-tours.html" aria-current="page"', 1)
open("360-tours.html", "w", encoding="utf-8", newline="\n").write(out)
print("wrote 360-tours.html", len(out))
