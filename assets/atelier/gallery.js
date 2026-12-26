/* Gallery page: film previews play while on screen (muted, like the home Discover rail); photos open larger.
   Clicking a film opens that brand's film and enquiry through discover.js ([data-open="contact"][data-brand]). */
(function () {
  const films = document.querySelector(".gl-films");
  if (films) {
    const toggle = document.querySelector(".gl-toggle");
    const videos = [...films.querySelectorAll("video")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let on = !reduced && !(navigator.connection && navigator.connection.saveData);
    const seen = new Set();
    const ICON = {
      pause: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg>',
      play: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
    };
    const busy = () => !!document.querySelector("dialog[open]");
    const sync = () => {
      videos.forEach((v) => {
        if (on && seen.has(v) && !busy() && !document.hidden) {
          if (!v.hasAttribute("src")) v.src = v.dataset.clip;
          v.play().catch(() => {});
        } else v.pause();
      });
      toggle.innerHTML = (on ? ICON.pause : ICON.play) + (on ? "Pause previews" : "Play previews");
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      sync();
    }, { threshold: 0.6 });
    videos.forEach((v) => io.observe(v));
    toggle.addEventListener("click", () => { on = !on; sync(); });
    document.addEventListener("visibilitychange", sync);
    new MutationObserver(sync).observe(document.body, { childList: true }); // a film dialog pauses the previews
    sync();
  }

  // Photos: a larger view with previous/next, Escape or a click outside to close.
  const grid = document.querySelector(".gl-photos");
  if (!grid) return;
  const items = [...grid.querySelectorAll("img")];
  let i = 0;
  const d = document.createElement("dialog");
  d.className = "modal gl-viewer";
  d.setAttribute("aria-label", "Photo");
  const arrow = (p) => `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  d.innerHTML = `<button class="dismiss" aria-label="Close">${arrow("M18 6 6 18M6 6l12 12")}</button><figure><img alt=""><figcaption></figcaption></figure><button class="gl-vprev" aria-label="Previous photo">${arrow("m15 18-6-6 6-6")}</button><button class="gl-vnext" aria-label="Next photo">${arrow("m9 18 6-6-6-6")}</button>`;
  document.body.append(d);
  const img = d.querySelector("img");
  const cap = d.querySelector("figcaption");
  const show = (n) => {
    i = (n + items.length) % items.length;
    img.src = items[i].getAttribute("src");
    img.alt = items[i].alt;
    cap.textContent = `${items[i].alt} · ${i + 1} of ${items.length}`;
  };
  const close = () => { d.close(); document.body.style.overflow = ""; items[i].closest("button").focus(); };
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (!b) return;
    show(+b.dataset.i);
    d.showModal();
    document.body.style.overflow = "hidden";
  });
  d.addEventListener("click", (e) => {
    if (e.target.closest(".gl-vprev")) show(i - 1);
    else if (e.target.closest(".gl-vnext")) show(i + 1);
    else if (e.target === d || e.target.closest(".dismiss")) close();
  });
  d.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  d.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  let sx = null;
  d.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  d.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    sx = null;
    if (Math.abs(dx) > 45) show(i + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
