(() => {
  // Le Meow blog (journal design): the list on blog.html and one article on blog-post.html.
  // Posts come from the site blog API (written in the admin under Marketing > Blogs).
  // Tags: the first tag is the topic (the filter tabs), the second is the small label above the title.
  const SITE_SLUG = "le-meow-1788966188";
  const API_KEY = "site_9ab595eb4bb5d2266b875ef8f22c1f366b63486baaaa253e";
  const BASE_URL = "https://lemeowapis.meowadvancedintelligence.com";
  const SITE_URL = "https://lemeow.meowadvancedintelligence.com";
  const BRAND = "Le Meow";
  const LOGO_URL = `${SITE_URL}/icon-192.png`;

  const listEl = document.getElementById("blogList"); // blog.html
  const postEl = document.getElementById("blogPost"); // blog-post.html
  if (!listEl && !postEl) return;

  // ---------- helpers ----------
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const textOf = (html) => {
    const div = document.createElement("div");
    div.innerHTML = String(html ?? "").replace(/<(script|style)[\s\S]*?<\/\1>/gi, "");
    return (div.textContent || "").replace(/\s+/g, " ").trim();
  };
  const assetUrl = (path) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return `${BASE_URL}/${String(path).replace(/^\/+/, "")}`;
  };
  // Journal posts carry their editorial date as <time class="j-date" datetime="YYYY-MM-DD">
  // at the start of the content, because the admin always stamps published_at with "now".
  const DATE_TAG = /<time class="j-date" datetime="(\d{4}-\d{2}-\d{2})"[^>]*>[^<]*<\/time>/;
  const dateTag = (html) => {
    const m = DATE_TAG.exec(String(html || ""));
    return m ? m[1] + "T02:00:00Z" : "";
  };
  const stripDateTag = (html) => String(html || "").replace(DATE_TAG, "");
  // Newest first by the time a post was published in the admin, so a post added later always comes
  // first. Posts with a j-date tag (the journal batch) sort as one block, placed at the latest admin
  // publish time among them, and in date-tag order inside the block.
  const sortNewest = (list, tagged, publishedMs, dateMs) => {
    const block = Math.max(0, ...list.filter(tagged).map(publishedMs));
    const key = (p) => (tagged(p) ? block : publishedMs(p));
    return list.sort((a, b) => key(b) - key(a) || (tagged(b) - tagged(a)) || dateMs(b) - dateMs(a));
  };
  const toDate = (value) => {
    let t = String(value ?? "").trim().replace(" ", "T");
    if (t && !/(Z|[+-]\d\d:?\d\d)$/i.test(t)) t += "Z"; // API times without a zone are UTC
    const d = new Date(t);
    return isNaN(d.getTime()) ? null : d;
  };
  const formatDate = (value) => {
    const d = toDate(value);
    return d ? d.toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Singapore" }) : "";
  };
  const isoDate = (value) => toDate(value)?.toISOString();
  const readMinutes = (html) => Math.max(1, Math.round(textOf(html).split(" ").filter(Boolean).length / 200));

  // Posts that already have a generated page under /blogs/ (scripts/generate-blog-pages.mjs) link there;
  // a post published after the last run still opens through blog-post.html until the script runs again.
  let staticSlugs = new Set();
  const staticSlugsReady = fetch("/blogs/index.json", { cache: "no-cache" })
    .then((res) => (res.ok ? res.json() : []))
    .then((slugs) => {
      staticSlugs = new Set(Array.isArray(slugs) ? slugs : []);
    })
    .catch(() => {});
  const postLink = (slug) =>
    staticSlugs.has(slug) ? `/blogs/${encodeURIComponent(slug)}.html` : `/blog-post.html?slug=${encodeURIComponent(slug)}`;

  // The API can return [], { data: [] } or { data: { data: [] } }
  const unwrap = (json) => {
    if (Array.isArray(json)) return json;
    const d = json && json.data;
    if (Array.isArray(d)) return d;
    if (d && Array.isArray(d.data)) return d.data;
    if (d && Array.isArray(d.items)) return d.items;
    return [];
  };

  // Article HTML comes from the admin: keep safe tags, links, images and the journal's j- layout classes.
  const ALLOWED = new Set(["P", "BR", "HR", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE", "STRONG", "B", "EM", "I", "U", "S", "CODE", "PRE", "A", "IMG", "FIGURE", "FIGCAPTION", "SPAN", "DIV", "SECTION", "ASIDE", "DETAILS", "SUMMARY", "TABLE", "CAPTION", "THEAD", "TBODY", "TFOOT", "TR", "TH", "TD", "SUB", "SUP", "SMALL", "MARK", "TIME"]);
  const REMOVE = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "FORM", "INPUT", "BUTTON", "TEXTAREA", "SELECT", "SVG", "MATH", "LINK", "META", "BASE", "NOSCRIPT", "TEMPLATE", "VIDEO", "AUDIO"]);
  const SAFE_URL = /^(https?:|mailto:|tel:|#|\/(?!\/))/i;
  const LAYOUT_CLASS = /^j-[a-z0-9-]+$/;

  function sanitize(html) {
    const doc = new DOMParser().parseFromString(`<div>${html || ""}</div>`, "text/html");
    const root = doc.body.firstChild;
    const walk = (node) => {
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === 8) { child.remove(); continue; } // comments
        if (child.nodeType !== 1) continue;
        let el = child;
        if (REMOVE.has(el.tagName)) { el.remove(); continue; }
        if (el.tagName === "H1") { // the page already has one <h1>
          const h2 = doc.createElement("h2");
          h2.append(...el.childNodes);
          el.replaceWith(h2);
          el = h2;
        }
        if (!ALLOWED.has(el.tagName)) { walk(el); el.replaceWith(...el.childNodes); continue; }
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          const keep =
            (el.tagName === "A" && (name === "href" || name === "target")) ||
            (el.tagName === "IMG" && (name === "src" || name === "alt" || name === "width" || name === "height")) ||
            ((el.tagName === "TD" || el.tagName === "TH") && (name === "colspan" || name === "rowspan" || name === "scope")) ||
            (el.tagName === "DETAILS" && name === "open") ||
            (el.tagName === "TIME" && name === "datetime") ||
            (name === "class" && attr.value.trim().split(/\s+/).every((c) => LAYOUT_CLASS.test(c)));
          if (!keep) el.removeAttribute(attr.name);
        }
        if (el.tagName === "A") {
          const href = (el.getAttribute("href") || "").trim();
          if (!SAFE_URL.test(href)) el.removeAttribute("href");
          if (el.getAttribute("target") === "_blank") el.setAttribute("rel", "noopener noreferrer");
          else el.removeAttribute("target");
        }
        if (el.tagName === "IMG") {
          const src = (el.getAttribute("src") || "").trim();
          if (/^https?:\/\//i.test(src)) el.setAttribute("src", src);
          else if (/^\/(?!\/)/.test(src)) el.setAttribute("src", assetUrl(src));
          else { el.remove(); continue; }
          if (!el.hasAttribute("alt")) el.setAttribute("alt", "");
          el.setAttribute("loading", "lazy");
          el.setAttribute("decoding", "async");
        }
        walk(el);
      }
    };
    walk(root);
    return root.innerHTML;
  }

  function setTag(selector, attr, value) {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement(selector.startsWith("link") ? "link" : "meta");
      const m = selector.match(/\[(name|property|rel)="([^"]+)"\]/);
      el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  }

  function setPostMeta(post, url) {
    const title = `${post.title} | ${BRAND}`;
    document.title = title;
    setTag('link[rel="canonical"]', "href", url);
    setTag('meta[property="og:url"]', "content", url);
    setTag('meta[property="og:type"]', "content", "article");
    setTag('meta[property="og:title"]', "content", title);
    setTag('meta[name="twitter:title"]', "content", title);
    if (post.description) {
      setTag('meta[name="description"]', "content", post.description);
      setTag('meta[property="og:description"]', "content", post.description);
      setTag('meta[name="twitter:description"]', "content", post.description);
    }
    if (post.image) {
      setTag('meta[property="og:image"]', "content", post.image);
      setTag('meta[name="twitter:image"]', "content", post.image);
      document.head.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]').forEach((m) => m.remove());
    }
    // BlogPosting structured data (SEO audit: every post needs Article / BlogPosting JSON-LD)
    const data = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title.slice(0, 110),
      description: post.description || undefined,
      image: post.image ? [post.image] : undefined,
      datePublished: isoDate(post.date),
      dateModified: isoDate(post.updated || post.date),
      author: { "@type": "Organization", name: BRAND, url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: BRAND, logo: { "@type": "ImageObject", url: LOGO_URL } },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  async function fetchPosts() {
    await staticSlugsReady;
    const res = await fetch(`${BASE_URL}/api/sites/${SITE_SLUG}/blogs?nopaginate=1`, {
      headers: { "X-Site-Api-Key": API_KEY, "X-Platform": "web", Accept: "application/json" },
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === false) throw new Error(json.message || `HTTP ${res.status}`);
    const list = unwrap(json)
      .filter((p) => p && p.slug && p.title)
      .filter((p) => !p.status || p.status === "published" || (p.pivot && p.pivot.status === "published"))
      .map((p) => {
        const excerpt = textOf(p.description || p.excerpt || p.content);
        const tags = (Array.isArray(p.tags) ? p.tags : String(p.tags || "").split(",")).map((t) => String(t).trim()).filter(Boolean);
        return {
          slug: String(p.slug),
          title: textOf(p.title),
          description: excerpt.slice(0, 155),
          content: stripDateTag(p.content),
          topic: tags[0] || "",
          kicker: tags[1] || tags[0] || "Le Meow",
          minutes: readMinutes(p.content),
          image: assetUrl(p.cover_photo_url || p.featured_image_url || p.cover_photo || p.featured_image),
          date: dateTag(p.content) || (p.pivot && p.pivot.published_at) || p.published_at || p.created_at || "",
          updated: p.updated_at || "",
          journal: Boolean(dateTag(p.content)),
          published: (p.pivot && p.pivot.published_at) || p.published_at || p.created_at || "",
        };
      });
    return sortNewest(list, (p) => p.journal, (p) => toDate(p.published)?.getTime() || 0, (p) => toDate(p.date)?.getTime() || 0);
  }

  // A cover that isn't 4:5 is shown whole (contain) inside a thin frame.
  function markFit(scope) {
    scope.querySelectorAll(".j-frame img, .j-leadimg img").forEach((img) => {
      const check = () => {
        if (!img.naturalWidth) return;
        const r = img.naturalWidth / img.naturalHeight;
        img.parentElement.classList.toggle("j-fit", Math.abs(r - 0.8) > 0.03);
      };
      img.complete ? check() : img.addEventListener("load", check, { once: true });
    });
  }

  const tile = (p) => `
    <a class="j-tile" data-topic="${esc(p.topic)}" href="${postLink(p.slug)}">
      <div class="j-frame">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async" />` : ""}</div>
      <div><p class="j-micro">${esc(p.kicker)} <span>· &nbsp;${p.minutes} min read</span></p><h3>${esc(p.title)}</h3></div>
    </a>`;

  const message = (title, text, retry) => `
    <div class="j-empty">
      <p><strong>${title}</strong></p>
      <p>${text}</p>
      ${retry ? `<button type="button" class="pill" id="blogRetry" style="margin-top:16px">Try again</button>` : ""}
    </div>`;
  const loading = (text) => `<div class="page-state" data-state="loading"><span class="spinner" aria-hidden="true"></span>${text}</div>`;

  // ---------- blog.html: grid of stories with topic tabs ----------
  async function showList() {
    const keep = listEl.innerHTML.includes("blog-static-list") ? listEl.innerHTML : "";
    if (!keep) listEl.innerHTML = loading("Loading stories…");
    try {
      const posts = await fetchPosts();
      if (!posts.length) {
        listEl.innerHTML = message("No stories yet", "New stories are on the way. Check back soon.");
        return;
      }
      listEl.innerHTML = `<div class="j-grid">${posts.map(tile).join("")}</div>`;
      markFit(listEl);
      const topics = [...new Set(posts.map((p) => p.topic).filter(Boolean))];
      const tabs = document.getElementById("blogTabs");
      if (tabs && topics.length > 1) {
        tabs.innerHTML = ["All", ...topics]
          .map((t, i) => `<button type="button" data-topic="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`)
          .join("");
        tabs.hidden = false;
        tabs.addEventListener("click", (e) => {
          const b = e.target.closest("button[data-topic]");
          if (!b) return;
          tabs.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          const t = b.dataset.topic;
          listEl.querySelectorAll(".j-tile").forEach((el) => (el.hidden = t !== "All" && el.dataset.topic !== t));
        });
      }
    } catch (err) {
      console.error("Error loading blog:", err);
      if (keep) return; // the generated list is still there
      listEl.innerHTML = message("We couldn’t load the stories", "Please try again in a moment.", true);
      document.getElementById("blogRetry")?.addEventListener("click", showList);
    }
  }

  // ---------- blog-post.html?slug=... and generated /blogs/ pages ----------
  const $id = (id) => document.getElementById(id);

  // The salon request quote gets a "Copy request" button (as in the client's journal).
  function enhanceArticle(scope) {
    scope.querySelectorAll(".j-brief blockquote").forEach((quote) => {
      if (quote.nextElementSibling?.classList.contains("j-copy")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "j-copy";
      b.innerHTML = '<span aria-live="polite">Copy request</span>';
      quote.after(b);
      b.addEventListener("click", async () => {
        const label = b.querySelector("span");
        const text = quote.innerText.replace(/^[“"]|[”"]$/g, "");
        try {
          await navigator.clipboard.writeText(text);
          label.textContent = "Copied";
        } catch {
          const s = getSelection(), r = document.createRange();
          r.selectNodeContents(quote); s.removeAllRanges(); s.addRange(r);
          label.textContent = "Text selected · copy it";
        }
        setTimeout(() => (label.textContent = "Copy request"), 2600);
      });
    });
    markFit(scope);
  }

  function notFound() {
    document.title = `Article not found | ${BRAND}`;
    setTag('meta[name="robots"]', "content", "noindex");
    $id("postTitle").textContent = "Article not found";
    postEl.innerHTML = `<div class="j-content">${message("This article isn’t available", 'It may have been moved or removed. <a href="/blog.html">See all articles</a>.')}</div>`;
  }

  // Two more stories: same topic first, then the newest others.
  const readNext = (post, posts) => {
    const others = posts.filter((p) => p.slug !== post.slug);
    const picks = [...others.filter((p) => post.topic && p.topic === post.topic), ...others.filter((p) => !post.topic || p.topic !== post.topic)].slice(0, 2);
    return picks.length
      ? `<nav class="j-more" aria-labelledby="moreTitle"><h2 id="moreTitle">Read next</h2><div class="j-dual">${picks.map(tile).join("")}</div></nav>`
      : "";
  };

  async function showPost() {
    // Generated pages already contain the article; just add the copy buttons.
    if (postEl.dataset.prerendered) { enhanceArticle(document); return; }
    const slug = new URLSearchParams(location.search).get("slug");
    if (!slug) { location.replace("/blog.html"); return; }
    await staticSlugsReady;
    if (staticSlugs.has(slug)) { location.replace(postLink(slug)); return; }
    postEl.innerHTML = `<div class="j-content">${loading("Loading article…")}</div>`;
    try {
      const posts = await fetchPosts();
      const post = posts.find((p) => p.slug === slug);
      if (!post) { notFound(); return; }
      setPostMeta(post, `${SITE_URL}${postLink(post.slug)}`);
      $id("postMain").dataset.topic = post.topic;
      $id("postKicker").textContent = post.topic ? `${post.kicker}\u00a0 / \u00a0Singapore` : "Le Meow Journal";
      $id("postTitle").textContent = post.title;
      if (post.description) { $id("postDeck").textContent = post.description; $id("postDeck").hidden = false; }
      $id("postMeta").innerHTML = `Le Meow Journal <span>${post.date ? `<time datetime="${esc(isoDate(post.date) || "")}">${esc(formatDate(post.date))}</time> &nbsp;·&nbsp; ` : ""}${post.minutes} min read</span>`;
      $id("postMeta").hidden = false;
      if (post.image) {
        $id("postCover").innerHTML = `<img src="${esc(post.image)}" alt="${esc(post.title)}" width="960" height="1200" fetchpriority="high" />`;
        $id("postCover").hidden = false;
        markFit($id("postCover").parentElement);
      }
      postEl.innerHTML = `<article class="j-content">${sanitize(post.content)}</article>${readNext(post, posts)}`;
      enhanceArticle(postEl);
    } catch (err) {
      console.error("Error loading article:", err);
      postEl.innerHTML = `<div class="j-content">${message("We couldn’t load this article", "Please try again in a moment.", true)}</div>`;
      document.getElementById("blogRetry")?.addEventListener("click", showPost);
    }
  }

  if (listEl) showList();
  if (postEl) showPost();
})();
