/* Le Meow landing page: interactions (hero carousel, service rail, membership, Discover films,
   enquiry player and dialogs). Plain JS, no build step. Markup for the page itself is static
   in index.html so search engines see it; dialogs are built here. */
(() => {
  "use strict";

  const A = "/assets/discover/";
  const API_BASE = "https://lemeowapis.meowadvancedintelligence.com";
  const SITE_SLUG = "le-meow-1788966188";
  const API_KEY = "site_9ab595eb4bb5d2266b875ef8f22c1f366b63486baaaa253e";
  /* Cloudflare Turnstile on the enquiry form (security audit M5). Put the PUBLIC site key here (from the server owner);
     the secret key never goes in the website. Empty = no widget, the form works as before. With a key, Send stays
     disabled until the widget passes, and the token goes to the API as cf-turnstile-response next to hp_website. */
  const TURNSTILE_SITE_KEY = "";
  let turnstileLoad = null;
  const loadTurnstile = () =>
    window.turnstile
      ? Promise.resolve(window.turnstile)
      : (turnstileLoad ||= new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
          s.async = true;
          s.onload = () => resolve(window.turnstile);
          s.onerror = () => {
            turnstileLoad = null;
            reject(new Error("turnstile"));
          };
          document.head.append(s);
        }));
  const PRIVACY = "/privacy-policy.html";
  const IOS = "https://apps.apple.com/sg/app/le-meow/id6763483119";
  const ANDROID = "https://play.google.com/store/apps/details?id=com.meow.lemeow";

  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- icons ---------- */
  const NODES = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "message-circle":
      '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  };
  const svg = (name, size = 24, fill = false) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${
      fill ? "currentColor" : "none"
    }" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${name}" aria-hidden="true">${NODES[name]}</svg>`;
  const lm = (name, size = 24) =>
    `<span aria-hidden="true" class="lm-icon" style="width:${size}px;height:${size}px;mask-image:url(${A}icons/${name}.svg);-webkit-mask-image:url(${A}icons/${name}.svg)"></span>`;

  /* ---------- data ---------- */
  const C = [
    { id: "aesthetics", title: "Meow Aesthetics", group: "Beauty & wellness", film: "My_Look", topics: ["My Look", "AI Stylist", "Try On Me", "AR Video"], extras: ["Manicure & pedicure", "Hair", "Facials", "Brows & lashes", "IPL"], summary: "Preview a new look or ask about an appointment at the salon." },
    { id: "labs", title: "Meow Future Labs", group: "Learning & robotics", film: "Meow_Future_Labs", topics: ["2026 School Holiday Program", "English", "Maths", "Chinese", "Malay", "Higher Mother Tongue", "Science", "Combined Science", "Pure Chemistry", "Pure Physics", "Phonics with Reading", "Robotics", "Humanoid Robot Coding", "NRC Competition", "3D Printing"], summary: "Find a class for your child, from phonics to robotics competitions." },
    { id: "madbakes", title: "Madbakes", group: "Bakes & gifts", film: "Madbakes", topics: ["Oozy Cookies™", "Chunky Cookies™", "DIY Baking Kits", "CNY 2027", "Minis Cookies & Dips"], summary: "Choose your favourite cookies or plan a gift for a special occasion." },
    { id: "development", title: "Meow Development", group: "Apps & AI", film: "Meow_Development", topics: ["App Development", "Websites", "AI Chatbots", "Automation", "Admin Portals", "Integrations"], summary: "Describe what you want to build or automate for your business." },
    { id: "helpers", title: "SureHands Agency", group: "Domestic helpers", film: "Surehands_Agency", topics: ["New Helpers", "Transfer Helpers", "Childcare", "Elder Care", "Housekeeping", "Cooking"], summary: "Tell us about the kind of help your household needs." },
    { id: "destin", title: "Le Destin", group: "Dating & events", film: "Le_Destin_Six_Experiences", topics: ["Treasure Hunt", "Premium Yacht Party", "Matches", "City Lights & Sunset Cruise", "Secret Nightlife & Night Walk", "Discover"], summary: "Meet someone new over a treasure hunt, a sunset cruise or a night out." },
    { id: "luxury", title: "Meow Luxury", group: "Jewellery", film: "Meow_Luxury", topics: ["Luxury Collection"], summary: "Ask about necklace styles, pendant sizes and availability." },
    { id: "find", title: "Meow Find Me", group: "Identity services", film: "Meow_Find_Me", topics: ["Verify Someone", "Find Someone", "Report Someone"], summary: "Please share only your own contact details. Leave out names and personal information about others." },
    { id: "hello", title: "Hello, Meow", group: "Content creation", film: "Hello_Meow", topics: ["Social Media", "Photography", "Videography", "UGC Creators", "Brand Design", "Campaigns"], summary: "Share a brief for a shoot, your social channels or your next campaign." },
    { id: "home", title: "Meow Home Services", group: "Home care", film: "Meow_Home_Services", topics: ["Aircon Services", "Cleaning Services", "Handyman", "Home Transformation Video"], summary: "Arrange a visit for cleaning, aircon servicing or household repairs." },
    { id: "renovations", title: "Meow Renovations", group: "Interiors & renovation", film: "Meow_Renovations", topics: ["Painting", "Electrical & Plumbing Works", "Flooring Works", "Carpentry Works", "Space Planning"], extras: ["Limewash Feature Wall"], summary: "Tell us about the room you want to change and the finishes you like." },
  ];
  const W = { id: "contact", title: "Le Meow", group: "Customer care", film: "", topics: ["General enquiry", "Membership", "Rewards", "Wallet", "Gift vouchers", "Referrals", "App support", "Meow Solutions", "Partnerships"], summary: "Choose a service and let us know how we can help." };
  const ALL = [W, ...C];

  /* 360° tours. The header link goes to /360-tours.html (built by scripts/make-tours-page.py); the phone menu lists
     them here. Keep this list in the same order as the page. Each tour's back link returns to /360-tours.html. */
  const TC = "/tours/collection/";
  const TOURS = [
    ["Pearl Studio", "Beauty salon", TC + "pearl.html", TC + "photos/pearl.webp"],
    ["Amber House", "5-room · Type 1", TC + "amber.html", TC + "photos/amber.webp"],
    ["Sage Grove", "3 bedrooms · 2 baths", TC + "sage.html", TC + "photos/sage.webp"],
    ["Clay & Linen", "4-room apartment", TC + "clay.html", TC + "photos/clay.webp"],
    ["Teak & Tide", "4-room · Model A", TC + "teak.html", TC + "photos/teak.webp"],
    ["The Tea Room", "1 bedroom · Study · Balcony", TC + "tea.html", TC + "photos/tea.webp"],
    ["Fern Studios", "Beauty salon & dental clinic", TC + "fern.html", TC + "photos/fern.webp"],
    ["Block 74A", "Four-room home · 13 stops", "/tours/74a/", "/assets/atelier/tours/74a-day.webp"],
    ["MODE Aesthetics", "Aesthetics clinic · The Centrepoint", "/tours/mode-centrepoint/", "/assets/atelier/tours/mode-centrepoint-a.webp"],
    ["Singapore House", "Good Class Bungalow", "/tours/singapore-house/", "/assets/atelier/tours/singapore-house-a.webp"],
    ["ONLY Aesthetics", "Aesthetics clinic · Holland Village", "/tours/only-holland-village/", "/assets/atelier/tours/only-holland-village-a.webp"],
    ["Pilates Studio", "Pilates studio · Orchard", "/tours/orchard-pilates/", "/assets/atelier/tours/orchard-pilates-a.webp"],
    ["Activ Co", "Fitness studio · WoodSquare", "/tours/activ-co-woodsquare/", "/assets/atelier/tours/activ-co-woodsquare-a.webp"],
  ];
  /* Phone menu: 2-column photo grid (client's mockup): 360° badge, play button, name. */
  const tourRows = () =>
    TOURS.map(
      ([t, sub, href, img]) => `<a class="tour-tile" href="${href}" aria-label="${esc(t)}, ${esc(sub)}: 360° tour"><img src="${img}" alt="" width="360" height="280" loading="lazy"><span class="tour-tile-360" aria-hidden="true"><svg viewBox="0 0 64 40" width="50" height="31" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><text x="32" y="19" text-anchor="middle" fill="currentColor" stroke="none" font-size="17" font-weight="700" font-family="DM, Arial, sans-serif">360°</text><path d="M9 22c-5 3-5 7 2 10 10 4 32 4 42 0 7-3 7-7 2-10"/><path d="m17 29-6 3 6 3"/></svg></span><span class="tour-tile-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span><strong>${esc(t)}</strong></a>`
    ).join("");
  const byId = (id) => ALL.find((b) => b.id === id);
  const options = (b) => [...new Set([...b.topics, ...(b.extras || []), "General enquiry"])];
  const O = {
    aesthetics: [0, "#80063d", "#ffcbd4", null], labs: [1, "#073576", "#c9e3ff", 0], renovations: [2, "#75401b", "#ffdfc1", 15],
    home: [3, "#035139", "#c3efdd", 20], helpers: [4, "#942e25", "#ffd4b4", 24], destin: [5, "#64072b", "#ffe1b9", null],
    madbakes: [6, "#81401b", "#ffdea3", 30], find: [7, "#024555", "#c1eeee", 35], hello: [8, "#49155c", "#f4cced", 38],
    development: [null, "#203044", "#dae3ee", 45], luxury: [null, "#483819", "#eedabe", 44],
  };
  const still = (b) => (O[b.id][0] === null ? `${A}teasers/${b.id}.jpg` : `${A}app/${O[b.id][0]}.webp`);
  const thumb = (b, t) => {
    const n = O[b.id][3];
    return `${A}thumbs/${n === null ? b.id + t : String(n + t).padStart(2, "0")}.webp`;
  };
  const tone = (b) => (O[b.id] ? { tone: O[b.id][1], tint: O[b.id][2] } : { tone: "#1c1816", tint: "#e4dfda" });
  const SHORT = {
    aesthetics: ["Looks", "AI stylist", "Try on", "AR video"], destin: ["Hunt", "Yacht", "Matches", "Cruise", "Night out", "Discover"],
    madbakes: ["Oozy", "Chunky", "DIY kits", "CNY 2027", "Minis"],
    labs: ["Holiday", "English", "Maths", "Chinese", "Malay", "Higher MT", "Science", "Combined", "Chemistry", "Physics", "Phonics", "Robotics", "Humanoid", "NRC", "3D print"],
    renovations: ["Paint", "Fittings", "Flooring", "Carpentry", "Planning"], helpers: ["New", "Transfer", "Childcare", "Elder care", "Housework", "Cooking"],
    hello: ["Social", "Photo", "Video", "Creators", "Branding", "Campaigns"], home: ["Aircon", "Cleaning", "Handyman", "Video"],
    find: ["Verify", "Find", "Report"], development: ["Apps", "Websites", "AI chat", "Automate", "Portals", "Connect"], luxury: ["Jewellery"],
  };
  const short = (b, t) => SHORT[b.id]?.[t] ?? b.topics[t];
  const PRIVS = [
    { label: "Points & rewards", topic: "Rewards", text: "Earn points on eligible bookings and purchases. Your membership tier determines how quickly they add up. Check your balance and redeem rewards in the app." },
    { label: "Le Meow Wallet", topic: "Wallet", text: "Top up your wallet, check your cashback and see payments for bookings and purchases in one place." },
    { label: "Gift vouchers", topic: "Gift vouchers", text: "Pick a voucher amount in the app and send it to someone special. They can redeem it in their Le Meow Wallet." },
    { label: "Refer a friend", topic: "Referrals", text: "Share your referral code from the app. When your friend signs up and completes their first eligible booking, you both earn a wallet reward." },
    { label: "Le Meow AI", topic: "App support", text: "Tell Le Meow AI what you need and when you’re free. It can suggest services and help you find an appointment in the app." },
  ];
  const KEYWORDS = {
    labs: "STEM tuition classes kids coding", aesthetics: "nails salon spa stylist", destin: "yacht romance date sunset night walk",
    helpers: "maid elderly care", hello: "Brandify marketing", madbakes: "bakery cakes cookies", development: "website software design",
  };

  /* ---------- saved services ---------- */
  let saved = [];
  try {
    const s = JSON.parse(localStorage.getItem("lemeow-favourites") || "[]");
    if (Array.isArray(s)) saved = C.filter((b) => s.includes(b.id)).map((b) => b.id);
  } catch {}
  const savedListeners = new Set();
  function toggleSaved(b) {
    saved = saved.includes(b.id) ? saved.filter((x) => x !== b.id) : [...saved, b.id];
    try {
      localStorage.setItem("lemeow-favourites", JSON.stringify(saved));
    } catch {}
    savedListeners.forEach((f) => f());
  }
  function paintHeader() {
    const btn = $("[data-open=saved]");
    btn.innerHTML = lm(saved.length ? "heart-filled" : "heart", 23) + (saved.length ? "<i></i>" : "");
  }
  savedListeners.add(paintHeader);

  /* ---------- modal state ---------- */
  let current = null; // { dialog, cleanup }
  const blockListeners = new Set();
  const blocked = () => !!current;
  function setBlocked() {
    blockListeners.forEach((f) => f());
  }

  /* ---------- hero carousel ---------- */
  const F = [
    { image: "beauty", title: "My Look", brand: C[0], action: "Explore beauty" },
    { image: "yacht", title: "Sunset Sail", brand: C[1], action: "Explore events" },
    { image: "cookies", title: "Oozy Cookies", brand: C[2], action: "Discover bakes" },
  ];
  (function hero() {
    const el = $("#discover.campaign");
    if (!el) return;
    let n = 0;
    let playing = !reduced();
    let visible = true;
    let timer = 0;
    let touch = null;
    const render = () => {
      const f = F[n];
      el.className = "campaign " + f.image;
      $$(".campaign-image", el).forEach((img, i) => img.classList.toggle("chosen", i === n));
      const old = $(".campaign-content", el);
      const content = document.createElement("div");
      content.className = "campaign-content";
      content.innerHTML = `<p>${esc(f.brand.title)}</p><div class="hero-title">${esc(f.title)}</div><button class="discover-action" aria-label="${esc(
        f.action + " with " + f.brand.title
      )}">${svg("play", 15, true)}${esc(f.action)}</button>`;
      old.replaceWith(content);
      $$(".campaign-controls button", el).forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
      const rc = $(".rotate-control", el);
      rc.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
      rc.innerHTML = playing ? svg("pause", 16, true) : svg("play", 16, true);
      schedule();
    };
    const schedule = () => {
      clearTimeout(timer);
      if (!playing || blocked() || !visible) return;
      timer = setTimeout(() => {
        n = (n + 1) % F.length;
        render();
      }, 9500);
    };
    const go = (i) => {
      playing = false;
      n = (i + F.length) % F.length;
      render();
    };
    el.addEventListener("click", (e) => {
      if (e.target.closest(".campaign-tap, .discover-action")) open({ brand: F[n].brand });
    });
    $$(".campaign-controls button", el).forEach((b, i) => b.addEventListener("click", () => go(i)));
    $(".rotate-control", el).addEventListener("click", () => {
      playing = !playing;
      render();
    });
    el.addEventListener("touchstart", (e) => (touch = [e.touches[0].screenX, e.touches[0].screenY]), { passive: true });
    el.addEventListener("touchend", (e) => {
      if (!touch) return;
      const dx = e.changedTouches[0].screenX - touch[0];
      const dy = e.changedTouches[0].screenY - touch[1];
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) go(n + (dx < 0 ? 1 : -1));
      touch = null;
    });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      schedule();
    }, { threshold: 0.1 }).observe(el);
    blockListeners.add(schedule);
    render();
  })();

  /* ---------- services rail ---------- */
  (function services() {
    const sec = $("#services");
    if (!sec) return;
    const rail = $(".service-rail", sec);
    const [prev, next] = $$(".rail-tools button[aria-label]", sec);
    const viewall = $(".viewall", sec);
    const track = $(".position-track span", sec);
    let expanded = false;
    const update = () => {
      const left = (rail.scrollLeft / rail.scrollWidth) * 100;
      const width = (rail.clientWidth / rail.scrollWidth) * 100;
      track.style.left = left + "%";
      track.style.width = width + "%";
      prev.disabled = left < 0.2;
      next.disabled = left + width > 99.8;
    };
    rail.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    const step = (dir) => {
      const n = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
      rail.scrollBy({ left: dir * n * Math.max(1, Math.round(rail.clientWidth / n) - 1), behavior: "smooth" });
    };
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));

    const paintHearts = () =>
      $$(".tile-heart", rail).forEach((h) => {
        const b = byId(h.closest(".service-tile").dataset.id);
        const on = saved.includes(b.id);
        h.setAttribute("aria-pressed", String(on));
        h.setAttribute("aria-label", (on ? "Unsave " : "Save ") + b.title);
        h.innerHTML = lm(on ? "heart-filled" : "heart", 20);
      });
    savedListeners.add(paintHearts);

    viewall.addEventListener("click", () => {
      expanded = !expanded;
      sec.classList.toggle("expanded", expanded);
      viewall.setAttribute("aria-expanded", String(expanded));
      viewall.textContent = expanded ? "Show less" : "See all";
      prev.hidden = next.hidden = expanded;
      $(".position-track", sec).hidden = expanded;
      $$(".service-tile", rail).forEach((tile) => {
        const b = byId(tile.dataset.id);
        $(".tile-heart", tile)?.remove();
        $(".tile-details", tile)?.remove();
        if (!expanded) return;
        const heart = document.createElement("button");
        heart.className = "tile-heart";
        $(".tile-visual", tile).append(heart);
        const det = document.createElement("div");
        det.className = "tile-details";
        det.innerHTML = `<span>${esc(b.group)}</span><button class="enquire-link" aria-label="Enquire about ${esc(b.title)}">Enquire</button>`;
        tile.append(det);
      });
      paintHearts();
      rail.scrollTo(0, 0);
      update();
    });

    rail.addEventListener("click", (e) => {
      const tile = e.target.closest(".service-tile");
      if (!tile) return;
      const b = byId(tile.dataset.id);
      if (e.target.closest(".tile-heart")) toggleSaved(b);
      else if (e.target.closest(".enquire-link")) open({ brand: b, form: true, topic: "General enquiry" });
      else if (e.target.closest(".picture, .service-name")) open({ brand: b });
    });

    // Hover / focus preview: the tile's teaser plays over its still.
    $$(".service-tile", rail).forEach((tile) => {
      const pic = $(".picture", tile);
      let video = null;
      const start = () => {
        if (reduced() || blocked() || video) return;
        video = document.createElement("video");
        video.setAttribute("aria-hidden", "true");
        video.playsInline = video.loop = video.muted = true;
        video.src = `${A}teasers/${tile.dataset.id}.mp4`;
        video.addEventListener("playing", () => video && video.classList.add("shown"));
        pic.insertBefore(video, $(".smallplay", pic));
        video.play().catch(() => {});
      };
      const stop = () => {
        if (!video) return;
        video.pause();
        video.remove();
        video = null;
      };
      tile.addEventListener("mouseenter", start);
      tile.addEventListener("mouseleave", stop);
      pic.addEventListener("focus", start);
      pic.addEventListener("blur", stop);
      blockListeners.add(() => blocked() && stop());
    });
    update();
  })();

  /* ---------- membership ---------- */
  (function membership() {
    const sec = $("#membership");
    if (!sec) return;
    $$(".tier-picker button", sec).forEach((btn) =>
      btn.addEventListener("click", () => {
        const t = btn.textContent;
        $(".tier-card img", sec).src = `${A}app/${t}.webp`;
        $(".tier-card img", sec).alt = `Le Meow ${t} membership card`;
        $(".tier-copy h2", sec).textContent = t + " member";
        $$(".tier-picker button", sec).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      })
    );
    // Warm the other tier cards so switching is instant.
    ["White", "Gold", "Black", "Diamond"].forEach((t) => (new Image().src = `${A}app/${t}.webp`));
  })();

  /* ---------- Discover films ---------- */
  (function films() {
    const sec = $("#films");
    if (!sec) return;
    const rail = $(".discover-rail", sec);
    const ctrl = $(".preview-control", sec);
    let on = !reduced() && !navigator.connection?.saveData;
    let visible = false;
    let detach = null;
    const videos = $$("video", rail);
    const paintCtrl = () => (ctrl.innerHTML = (on ? svg("pause", 14, true) : svg("play", 14, true)) + (on ? "Pause previews" : "Play previews"));
    const sync = () => {
      if (detach) detach();
      detach = null;
      if (blocked() || !visible || !on) return;
      const check = () => {
        const r = rail.getBoundingClientRect();
        videos.forEach((v) => {
          const b = v.getBoundingClientRect();
          if (Math.min(r.right, b.right) - Math.max(r.left, b.left) > b.width * 0.6) {
            if (!v.hasAttribute("src")) v.src = v.dataset.clip;
            if (v.paused) v.play().catch(() => {});
          } else v.pause();
        });
      };
      check();
      rail.addEventListener("scroll", check, { passive: true });
      addEventListener("resize", check);
      detach = () => {
        rail.removeEventListener("scroll", check);
        removeEventListener("resize", check);
        videos.forEach((v) => v.pause());
      };
    };
    ctrl.addEventListener("click", () => {
      on = !on;
      paintCtrl();
      sync();
    });
    const step = (e) => {
      const n = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
      const left =
        e === 1 && rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4
          ? 0
          : e === -1 && rail.scrollLeft <= 2
          ? rail.scrollWidth
          : rail.scrollLeft + n * e;
      rail.scrollTo({ left, behavior: "smooth" });
    };
    $("[aria-label='Previous preview']", sec).addEventListener("click", () => step(-1));
    $("[aria-label='Next preview']", sec).addEventListener("click", () => step(1));
    rail.addEventListener("click", (e) => {
      const reel = e.target.closest(".reel");
      if (!reel) return;
      const b = byId(reel.dataset.id);
      if (e.target.closest(".reel-enquire")) open({ brand: b, form: true, topic: "General enquiry" });
      else if (e.target.closest(".reel-open")) open({ brand: b });
    });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    }, { threshold: 0.15 }).observe(sec);
    blockListeners.add(sync);
    paintCtrl();
  })();

  /* ---------- mobile tabs: current section ---------- */
  (function tabs() {
    const ids = ["discover", "services", "membership", "films", "contact"];
    const nav = $(".mobile-tabs");
    if (!nav || !$("#discover")) return; // other pages: no section to highlight
    const paint = () => {
      const cur = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 170).at(-1) ?? "discover";
      $$("a", nav).forEach((a) => {
        const id = a.getAttribute("href").split("#")[1];
        if (id === cur) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      $("a[href$='#discover'] .lm-icon", nav).outerHTML = lm(cur === "discover" ? "home-filled" : "home");
    };
    paint();
    addEventListener("scroll", paint, { passive: true });
  })();

  /* ---------- page-level buttons ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    const v = b.dataset.open;
    // data-brand="<service id>" opens that brand's enquiry (home page promotions, categories, highlights).
    if (v === "contact") open({ brand: (b.dataset.brand && byId(b.dataset.brand)) || W, topic: b.dataset.topic || undefined });
    else open(v);
  });

  /* ---------- dialogs ---------- */
  function close() {
    if (!current) return;
    const c = current;
    current = null;
    c.cleanup?.();
    c.dialog.close();
    c.dialog.remove();
    document.body.style.overflow = c.overflow;
    setBlocked();
  }

  function open(sel) {
    if (current) close();
    const kind = typeof sel === "string" ? sel : "service";
    const title =
      typeof sel === "string" ? (sel === "film" ? "Le Meow film" : sel === "app" ? "Get Le Meow" : sel) : sel.brand.title + " enquiry";
    const dialog = document.createElement("dialog");
    dialog.className = "modal " + kind;
    dialog.setAttribute("aria-label", title);
    if (kind !== "service" && kind !== "menu") dialog.innerHTML = `<button class="dismiss" aria-label="Close">${svg("x")}</button>`;
    document.body.append(dialog);
    current = { dialog, overflow: document.body.style.overflow };
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      close();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest(".dismiss")) close();
    });
    const body = document.createElement("div");
    dialog.append(body);
    if (sel === "app") renderApp(body);
    else if (sel === "menu") renderMenu(body);
    else if (sel === "privileges") renderPrivileges(body);
    else if (sel === "saved") renderSaved(body);
    else if (sel === "film") renderFilm(body);
    else if (sel === "search" || sel === "directory") renderLookup(body, sel === "directory");
    else current.cleanup = renderEnquiry(body, sel);
    body.replaceWith(...body.childNodes);
    dialog.showModal();
    document.body.style.overflow = "hidden";
    $("[autofocus]", dialog)?.focus();
    setBlocked();
  }

  const stores = () => `<div class="stores"><a target="_blank" rel="noopener noreferrer" href="${IOS}"><svg viewBox="0 0 24 24" width="28" fill="currentColor" aria-hidden="true"><path d="M16.4.7c.12 1.23-.44 2.47-1.16 3.34-.74.9-1.98 1.53-3.14 1.43-.15-1.16.43-2.42 1.14-3.21C14.01 1.34 15.33.74 16.4.7ZM20.8 17.6c-.42 1.08-.88 2.04-1.56 3.01-1.02 1.47-1.91 2.69-3.43 2.7-1.39.02-1.81-.86-3.61-.85-1.77.01-2.24.86-3.62.86-1.43-.02-2.44-1.38-3.45-2.86C2.24 16.24 1.93 11.23 3.8 8.34 5.12 6.31 7.24 5.5 9.03 5.5c1.45 0 2.38.91 3.55.91 1.14 0 1.84-.91 3.54-.91 1.65 0 3.43.89 4.67 2.46-4.07 2.4-3.42 7.95.01 9.64Z"></path></svg><span><small>Download on the</small>App Store</span></a><a target="_blank" rel="noopener noreferrer" href="${ANDROID}"><svg viewBox="0 0 27 30" width="27" aria-hidden="true"><path d="M1 1.3V29L15 15Z" fill="#58bdff"></path><path d="M1 1.3L18.8 11.2 15 15Z" fill="#62d996"></path><path d="M1 29L18.8 18.8 15 15Z" fill="#f56d74"></path><path d="M18.8 11.2 26 15 18.8 18.8 15 15Z" fill="#ffdb62"></path></svg><span><small>GET IT ON</small>Google Play</span></a></div>`;

  function renderApp(el) {
    el.innerHTML = `<div class="appsheet"><div class="store-icon"><img width="72" height="72" alt="" src="/apple-touch-icon.png"></div><h2>Get Le Meow</h2><p>Choose your app store to download Le Meow for iPhone or Android.</p>${stores()}</div>`;
  }

  function renderMenu(el) {
    el.innerHTML = `<div class="mobile-menu"><div class="menu-head"><a class="wordmark" href="/" aria-label="Le Meow home">LE MEOW</a><button class="dismiss" aria-label="Close">${svg("x")}</button></div><nav>
      <a href="/#discover">Home</a>
      <button data-go="directory">Services &amp; Partners</button>
      <a href="/#films">Discover</a>
      <button class="menu-tours" aria-expanded="false" aria-controls="menuTours">360° Tours<span class="tour-count">${TOURS.length} tours</span><svg class="tour-chev" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="tour-rows" id="menuTours" hidden>${tourRows()}<a class="tour-all" href="/360-tours.html">See all on one page</a></div>
      <button data-go="saved">Saved services</button>
      <a href="/#membership">Membership &amp; rewards</a>
      <button data-go="film">Watch Le Meow</button>
      <a href="/blog.html">Blog</a>
      <button data-go="contact">Send an enquiry</button></nav>
      <div class="menu-foot"><button class="pill" data-go="app">Get the app</button></div></div>`;
    el.firstChild.addEventListener("click", (e) => {
      const tg = e.target.closest(".menu-tours");
      if (tg) {
        const openNow = tg.getAttribute("aria-expanded") !== "true";
        tg.setAttribute("aria-expanded", String(openNow));
        document.getElementById("menuTours").hidden = !openNow;
        return;
      }
      const go = e.target.closest("[data-go]");
      if (go) return go.dataset.go === "contact" ? open({ brand: W }) : open(go.dataset.go);
      const a = e.target.closest("a[href^='/#'], a.wordmark");
      if (a) close();
    });
  }

  function renderPrivileges(el) {
    let openIdx = 0;
    const wrap = document.createElement("div");
    wrap.className = "lookup privileges";
    const paint = () => {
      wrap.innerHTML = `<h2>Member privileges</h2><p>Open your profile in the app to check your tier, points balance and available rewards.</p><div class="member-details">${PRIVS.map(
        (p, i) =>
          `<div><button aria-expanded="${openIdx === i}" data-i="${i}">${esc(p.label)}${lm(openIdx === i ? "minus" : "plus", 19)}</button>${
            openIdx === i ? `<div><p>${esc(p.text)}</p><button class="enquire-link" data-topic="${esc(p.topic)}">Enquire</button></div>` : ""
          }</div>`
      ).join("")}</div><button class="pill" data-topic="Membership">Membership enquiry</button>`;
    };
    wrap.addEventListener("click", (e) => {
      const t = e.target.closest("[data-topic]");
      if (t) return open({ brand: W, topic: t.dataset.topic });
      const b = e.target.closest("[data-i]");
      if (b) {
        const i = +b.dataset.i;
        openIdx = openIdx === i ? -1 : i;
        paint();
        $(`[data-i="${i}"]`, wrap).focus();
      }
    });
    paint();
    el.append(wrap);
  }

  function renderSaved(el) {
    const wrap = document.createElement("div");
    wrap.className = "lookup";
    const paint = () => {
      wrap.innerHTML =
        "<h2>Saved services</h2>" +
        (saved.length
          ? `<div class="saved-list">${C.filter((b) => saved.includes(b.id))
              .map(
                (b) =>
                  `<div><button data-show="${b.id}"><img alt="" src="${still(b)}"><span>${esc(b.title)}<small>${esc(b.group)}</small></span></button><button data-unsave="${b.id}" aria-label="Unsave ${esc(
                    b.title
                  )}">${lm("heart-filled", 19)}</button></div>`
              )
              .join("")}</div>`
          : `<div class="empty-saved"><p>Tap the heart on a service to keep it here on this device.</p><button class="pill" data-dir>Explore services</button></div>`);
    };
    wrap.addEventListener("click", (e) => {
      const s = e.target.closest("[data-show]");
      if (s) return open({ brand: byId(s.dataset.show) });
      const u = e.target.closest("[data-unsave]");
      if (u) {
        toggleSaved(byId(u.dataset.unsave));
        paint();
        return;
      }
      if (e.target.closest("[data-dir]")) open("directory");
    });
    paint();
    el.append(wrap);
  }

  function renderFilm(el) {
    el.innerHTML = `<div class="overview"><video aria-label="Le Meow in Singapore" playsinline muted controls autoplay src="${A}media/overview.mp4" poster="${A}media/overview.jpg"></video><a href="/#services" class="pill">Explore services</a></div>`;
    $(".pill", el).addEventListener("click", close);
  }

  function renderLookup(el, directory) {
    const wrap = document.createElement("div");
    wrap.className = "lookup";
    wrap.innerHTML = `<h2>${directory ? "All services" : "Search services"}</h2><label class="searchbox">${svg("search", 21)}<input ${
      directory ? "" : "autofocus "
    }type="search" placeholder="Search by service or category" aria-label="Search by service or category"></label><div class="matches"></div>`;
    const input = $("input", wrap);
    const list = $(".matches", wrap);
    let rows = [];
    const paint = () => {
      const q = input.value.trim().toLowerCase();
      rows = C.map((b) => {
        const hits = options(b).filter((t) => t !== "General enquiry" && t.toLowerCase().includes(q));
        const text = (b.title + " " + b.group + " " + b.summary + " " + (KEYWORDS[b.id] ?? "")).toLowerCase().includes(q);
        return { b, topic: q && hits.length ? hits[0] : undefined, show: text || !!hits.length };
      }).filter((r) => r.show);
      list.innerHTML = rows.length
        ? rows
            .map(
              ({ b, topic }, i) =>
                `<button data-r="${i}"><img alt="" width="54" height="57" src="${still(b)}"><span>${esc(b.title)}<small>${esc(topic || b.group)}</small></span>${svg("play", 16, true)}</button>`
            )
            .join("")
        : `<div class="miss"><p>No services match that search.</p><button class="pill" data-ask>Ask Le Meow</button></div>`;
    };
    input.addEventListener("input", paint);
    list.addEventListener("click", (e) => {
      const r = e.target.closest("[data-r]");
      if (r) return open({ brand: rows[+r.dataset.r].b, topic: rows[+r.dataset.r].topic });
      if (e.target.closest("[data-ask]")) open({ brand: W });
    });
    paint();
    el.append(wrap);
  }

  /* ---------- enquiry: film player + form ---------- */
  function validContact(e) {
    if (typeof e !== "string" || e.length > 254 || /[\u0000-\u001f\u007f]/.test(e)) return false;
    const t = e.trim();
    if (t.includes("@")) {
      const parts = t.split("@");
      if (parts.length !== 2) return false;
      const [n, r] = parts;
      if (!n || n.length > 64 || n.startsWith(".") || n.endsWith(".") || n.includes("..") || /[\s@<>()\[\],;:"\\]/u.test(n)) return false;
      const d = r.split(".");
      return d.length >= 2 && /^[a-z]{2,63}$/i.test(d[d.length - 1]) && d.every((x) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(x));
    }
    const n = t.replace(/[ ().-]/g, "");
    return n.startsWith("+65") ? /^\+65[3689]\d{7}$/.test(n) : /^[3689]\d{7}$/.test(n) || /^\+[1-9]\d{7,14}$/.test(n);
  }

  function renderEnquiry(el, sel) {
    let brand = sel.brand;
    let topic = sel.topic || brand.topics[0];
    let idx = Math.max(0, brand.topics.indexOf(topic));
    let paused = true;
    let showForm = !!sel.form;
    let done = false;
    let doneTopic = "";
    let sending = false;
    let touched = !!sel.topic;
    let turnstileToken = "";
    let turnstileWidget = null;
    const solo = sel.brand.id === W.id;
    const J = brand.topics.length;
    const many = J > 6;

    const root = document.createElement("div");
    const t = tone(brand);
    root.style.setProperty("--tone", t.tone);
    root.style.setProperty("--tint", t.tint);
    const cls = () => (root.className = "enquiry " + (solo ? "solo " : "") + (showForm ? "showform" : ""));
    cls();

    let video = null;
    let player = null;
    if (!solo) {
      player = document.createElement("div");
      player.className = "player";
      player.innerHTML = `<video playsinline muted loop preload="auto" poster="${A}posters/${brand.film}.jpg" src="${A}movies/${brand.film}.mp4" aria-label="${esc(
        brand.title
      )} service preview"></video><div class="film-head"><button aria-label="Close video">${svg("chevron-left", 22)}</button><span>${esc(
        brand.title
      )}</span><button class="save-film"></button></div><button class="playarea"></button><div class="in-film"><button class="scene-enquire">Enquire now</button></div><div class="film-foot">${
        many ? `<button aria-label="Previous scene">${svg("chevron-left", 16)}</button>` : ""
      }<div class="chapter-photos">${brand.topics
        .map(
          (tp, i) =>
            `<button title="${esc(tp)}" aria-label="Preview ${esc(tp)}" aria-pressed="${i === idx}" data-c="${i}"><img alt="" src="${thumb(brand, i)}"><span>${esc(short(brand, i))}</span></button>`
        )
        .join("")}</div>${many ? `<button aria-label="Next scene">${svg("chevron-right", 16)}</button>` : ""}</div>`;
      root.append(player);
      video = $("video", player);
    }

    const panel = document.createElement("div");
    panel.className = "form-panel";
    panel.tabIndex = -1;
    root.append(panel);
    el.append(root);

    const paintSave = () => {
      if (!player) return;
      const b = $(".save-film", player);
      const on = saved.includes(brand.id);
      b.setAttribute("aria-label", (on ? "Unsave " : "Save ") + brand.title);
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = lm(on ? "heart-filled" : "heart", 19);
    };
    const paintPlay = () => {
      if (!player) return;
      const area = $(".playarea, .film-fail", player);
      if (!area || area.classList.contains("film-fail")) return;
      area.setAttribute("aria-label", paused ? "Play video" : "Pause video");
      area.innerHTML =
        `<span class="pause-toggle">${paused ? svg("play", 14, true) : svg("pause", 13, true)}</span>` +
        (paused ? `<span class="bigplay">${svg("play", 23, true)}</span>` : "");
    };
    const centerChapter = () => {
      const row = player && $(".chapter-photos", player);
      const c = row?.children[idx];
      if (row && c) row.scrollLeft = c.offsetLeft - (row.clientWidth - c.clientWidth) / 2;
    };
    const paintChapter = () => {
      if (!player) return;
      $$(".chapter-photos button", player).forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
      centerChapter();
    };
    const paintTopic = () => {
      const s = $("select[name=topic]", panel);
      if (s) s.value = topic;
    };
    const jump = (e) => {
      const n = (e + J) % J;
      idx = n;
      topic = brand.topics[n];
      touched = true;
      if (video) video.currentTime = 4 * n + 0.02;
      paintChapter();
      paintTopic();
    };
    const toggle = () => {
      if (!video) return;
      if (video.paused) video.play().catch(() => ((paused = true), paintPlay()));
      else video.pause();
    };
    const openForm = () => {
      video?.pause();
      touched = true;
      topic = brand.topics[idx];
      showForm = true;
      cls();
      paintTopic();
      centerChapter();
      requestAnimationFrame(() => {
        panel.scrollTop = 0;
        if (matchMedia("(max-width:760px)").matches) panel.focus({ preventScroll: true });
        else $("[name=name]", panel)?.focus();
      });
    };

    function paintPanel() {
      const back = solo ? "" : `<button class="back-video">${svg("chevron-left", 17)} Back to video</button>`;
      if (done) {
        panel.innerHTML = `<button class="dismiss" aria-label="Close">${svg("x")}</button>${back}<div class="thanks" role="status"><span class="check">${svg(
          "check",
          32
        )}</span><h2>Enquiry received</h2><p>Thank you. We’ve saved your enquiry about <strong>${esc(doneTopic)}</strong> for ${esc(
          brand.title
        )}. The team can reach you using the details you provided.</p><button class="pill" data-close>Done</button></div>`;
        return;
      }
      const serviceSel = solo
        ? `<label>Service<select name="service">${ALL.map(
            (b) => `<option value="${b.id}"${b.id === brand.id ? " selected" : ""}>${b.id === "contact" ? "Le Meow customer care" : esc(b.title)}</option>`
          ).join("")}</select></label>`
        : "";
      panel.innerHTML = `<button class="dismiss" aria-label="Close">${svg("x")}</button>${back}<p class="overline">${solo ? "Le Meow" : "Service enquiry"}</p><h2>${
        solo ? "Get in touch" : esc(brand.title)
      }</h2><p class="summary">${esc(brand.summary)}</p><form class="lead"><fieldset>${serviceSel}<label>I'm interested in<select name="topic">${options(brand)
        .map((o) => `<option${o === topic ? " selected" : ""}>${esc(o)}</option>`)
        .join("")}</select></label><label>Your name<input name="name" autocomplete="name" required maxlength="100" placeholder="Full name"></label><label>Email or phone number<input name="contact" autocomplete="email" required maxlength="254" placeholder="Email or mobile" autocapitalize="none" spellcheck="false"></label><label>Message <span>(optional)</span><textarea name="message" rows="2" maxlength="1500" placeholder="How can we help?"></textarea></label><div style="position:absolute; left:-9999px; top:auto; width:1px; height:1px; overflow:hidden;" aria-hidden="true"><label>Website <input type="text" name="hp_website" tabindex="-1" autocomplete="off" value=""></label></div><label class="consent"><input type="checkbox" required name="consent"><span>I agree that Le Meow may contact me about this enquiry. <a href="${PRIVACY}" rel="noopener noreferrer" target="_blank">Privacy policy</a></span></label>${TURNSTILE_SITE_KEY ? `<div class="turnstile" data-turnstile></div>` : ""}<p class="error" role="alert" hidden></p><button class="pill" type="submit">Send enquiry</button></fieldset></form>`;
      const form = $("form", panel);
      form.addEventListener("focusin", () => (touched = true));
      $("select[name=topic]", panel).addEventListener("change", (e) => {
        const v = e.target.value;
        const n = brand.topics.indexOf(v);
        if (n >= 0 && !solo) jump(n);
        else {
          video?.pause();
          topic = v;
        }
        touched = true;
      });
      $("select[name=service]", panel)?.addEventListener("change", (e) => {
        brand = byId(e.target.value);
        topic = brand.topics[0];
        const s = $("select[name=topic]", panel);
        s.innerHTML = options(brand).map((o) => `<option>${esc(o)}</option>`).join("");
        s.value = topic;
        $(".summary", panel).textContent = brand.summary;
      });
      form.addEventListener("submit", submit);
      if (TURNSTILE_SITE_KEY) mountTurnstile();
    }

    function mountTurnstile() {
      const box = $("[data-turnstile]", panel);
      const btn = $("button[type=submit]", panel);
      if (!box || !btn) return;
      turnstileToken = "";
      btn.disabled = true;
      loadTurnstile()
        .then((ts) => {
          if (!document.contains(box)) return;
          turnstileWidget = ts.render(box, {
            sitekey: TURNSTILE_SITE_KEY,
            action: "enquiry",
            callback: (token) => {
              turnstileToken = token;
              if (!sending) btn.disabled = false;
            },
            "expired-callback": () => {
              turnstileToken = "";
              btn.disabled = true;
            },
            "error-callback": () => {
              turnstileToken = "";
              btn.disabled = true;
              showError("The security check didn’t load. Refresh the page and try again.");
            },
          });
        })
        .catch(() => showError("The security check didn’t load. Check your connection, then refresh the page."));
    }

    const resetTurnstile = () => {
      if (!TURNSTILE_SITE_KEY || turnstileWidget == null || !window.turnstile) return;
      turnstileToken = "";
      try {
        window.turnstile.reset(turnstileWidget);
      } catch {}
      const btn = $("button[type=submit]", panel);
      if (btn) btn.disabled = true;
    };

    const showError = (msg) => {
      const p = $(".error", panel);
      p.textContent = msg;
      p.hidden = !msg;
    };

    async function submit(e) {
      e.preventDefault();
      if (sending) return;
      const fd = new FormData(e.currentTarget);
      const val = (k) => String(fd.get(k) ?? "").trim();
      const data = { name: val("name"), contact: val("contact"), message: val("message"), consent: fd.has("consent"), hp: String(fd.get("hp_website") ?? "") };
      if (!data.name) return showError("Enter your name so we know who to contact.");
      if (!validContact(data.contact)) return showError("Enter an email address, an 8-digit Singapore number or a phone number with country code.");
      if (!data.consent) return showError("Tick the box so we may contact you about this enquiry.");
      if (TURNSTILE_SITE_KEY && !turnstileToken) return showError("Please wait for the security check above to finish.");
      const finish = () => {
        video?.pause();
        doneTopic = topic;
        done = true;
        paintPanel();
        if (player) $(".scene-enquire", player).textContent = "Done";
        panel.focus();
      };
      sending = true;
      const fs = $("fieldset", panel);
      const btn = $("button[type=submit]", panel);
      fs.disabled = true;
      btn.textContent = "Sending…";
      showError("");
      const isEmail = data.contact.includes("@");
      const message = [`Service: ${brand.title}`, `Interested in: ${topic}`, data.message ? `\n${data.message}` : ""].join("\n").trim();
      try {
        const res = await fetch(`${API_BASE}/api/sites/${SITE_SLUG}/contact-enquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json", "X-Site-Api-Key": API_KEY },
          // hp_website: spam trap, sent next to data; the API ignores enquiries where it is filled (people never see it).
          body: JSON.stringify({
            data: { name: data.name, email: isEmail ? data.contact : "", phone: isEmail ? "" : data.contact, message },
            hp_website: data.hp,
            ...(TURNSTILE_SITE_KEY ? { "cf-turnstile-response": turnstileToken } : {}),
          }),
          signal: AbortSignal.timeout(18000),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.success) {
          const first = json.data && Object.values(json.data)[0];
          showError((Array.isArray(first) ? first[0] : first) || json.message || "We couldn’t save this enquiry. Please try again.");
          return;
        }
        finish();
      } catch {
        showError("We couldn’t confirm delivery. Check your connection and try again.");
      } finally {
        sending = false;
        if (!done) {
          fs.disabled = false;
          btn.textContent = "Send enquiry";
          resetTurnstile(); // a token is single-use: get a fresh one before the next try
        }
      }
    }

    panel.addEventListener("click", (e) => {
      if (e.target.closest(".dismiss, [data-close]")) return close();
      if (e.target.closest(".back-video")) {
        showForm = false;
        cls();
        video?.play().catch(() => ((paused = true), paintPlay()));
      }
    });

    if (player) {
      player.addEventListener("click", (e) => {
        if (e.target.closest(".film-head button:not(.save-film)")) return close();
        if (e.target.closest(".save-film")) return toggleSaved(brand);
        if (e.target.closest(".playarea")) return toggle();
        if (e.target.closest(".scene-enquire")) return done ? close() : openForm();
        const c = e.target.closest("[data-c]");
        if (c) return jump(+c.dataset.c);
        if (e.target.closest("[aria-label='Previous scene']")) return jump(idx - 1);
        if (e.target.closest("[aria-label='Next scene']")) return jump(idx + 1);
      });
      video.addEventListener("loadedmetadata", () => {
        if (idx !== 0) video.currentTime = idx * 4 + 0.02;
        if (!reduced() && !showForm) video.play().catch(() => ((paused = true), paintPlay()));
      });
      video.addEventListener("play", () => ((paused = false), paintPlay()));
      video.addEventListener("pause", () => ((paused = true), paintPlay()));
      video.addEventListener("error", () => {
        const area = $(".playarea", player);
        const fail = document.createElement("div");
        fail.className = "film-fail";
        fail.textContent = "The preview couldn’t load. You can still send an enquiry.";
        area?.replaceWith(fail);
      });
      video.addEventListener("timeupdate", () => {
        const n = Math.min(J - 1, Math.floor(video.currentTime / 4));
        if (n !== idx) {
          idx = n;
          paintChapter();
        }
        if (!touched && topic !== brand.topics[n]) {
          topic = brand.topics[n];
          paintTopic();
        }
      });
      paintSave();
      paintPlay();
      savedListeners.add(paintSave);
      requestAnimationFrame(centerChapter);
    }
    paintPanel();

    const onHidden = () => document.hidden && video?.pause();
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.removeEventListener("visibilitychange", onHidden);
      savedListeners.delete(paintSave);
      video?.pause();
    };
  }

  paintHeader();
})();
