/* Privacy policy and terms pages: the text comes from the admin panel (Pages). */
(() => {
  const el = document.getElementById("legal");
  if (!el) return;
  const ENDPOINT = `https://lemeowapis.meowadvancedintelligence.com/api/admin/pages/slug/${el.dataset.slug}`;
  const label = el.dataset.label;
  const titleEl = document.getElementById("legalTitle");
  const updatedEl = document.getElementById("legalLastUpdated");

  const state = (kind, text, retry) => {
    el.innerHTML = `<div class="page-state" data-state="${kind}">${kind === "loading" ? '<span class="spinner" aria-hidden="true"></span>' : ""}<p>${text}</p>${
      retry ? '<button type="button" class="pill">Try again</button>' : ""
    }</div>`;
    el.querySelector(".pill")?.addEventListener("click", load);
  };

  // Admin HTML: drop scripts, frames and inline handlers; keep the formatting.
  const clean = (html) => {
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const root = doc.body.firstChild;
    root.querySelectorAll("script,style,iframe,object,embed,form,link,meta,base").forEach((n) => n.remove());
    root.querySelectorAll("*").forEach((n) => {
      for (const a of Array.from(n.attributes)) {
        const name = a.name.toLowerCase();
        if (name.startsWith("on") || name === "style" || name === "class" || name === "id") n.removeAttribute(a.name);
        else if ((name === "href" || name === "src") && /^\s*javascript:/i.test(a.value)) n.removeAttribute(a.name);
      }
      if (n.tagName === "H1") {
        const h2 = doc.createElement("h2");
        h2.append(...n.childNodes);
        n.replaceWith(h2);
      }
      if (n.tagName === "A" && n.getAttribute("target") === "_blank") n.setAttribute("rel", "noopener noreferrer");
    });
    return root.innerHTML;
  };

  async function load() {
    state("loading", `Loading ${label}…`);
    try {
      const res = await fetch(ENDPOINT, { headers: { Accept: "application/json", "X-Platform": "web", "X-App-Version": "1.0.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const page = (await res.json())?.data;
      if (!page || !page.description || !page.description.trim()) {
        state("empty", `The ${label} isn’t available yet.`);
        return;
      }
      if (page.title) {
        titleEl.textContent = page.title;
        document.title = `${page.title} | Le Meow`;
      }
      const d = page.updated_at && new Date(String(page.updated_at).replace(" ", "T"));
      if (d && !isNaN(d.getTime())) {
        updatedEl.textContent = "Last updated " + d.toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" });
        updatedEl.hidden = false;
      }
      el.innerHTML = `<div class="prose">${clean(page.description.trim())}</div>`;
    } catch (err) {
      console.error(`Failed to load the ${label}:`, err);
      state("error", `We couldn’t load the ${label} right now.`, true);
    }
  }
  load();
})();
