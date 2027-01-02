/* Progressive enhancement. The link and poster work without this file.
   For SPA mounts call LeMeowFll.mount(container), and LeMeowFll.unmount(container) on removal. */
(() => {
  "use strict";
  if (window.LeMeowFll) { window.LeMeowFll.mount(document); return; }
  const cards = new Map();
  const selector = '[data-lm-fll="mfl-fll-2027-bioglow"]';
  const find = root => root.matches?.(selector) ? [root] : [...root.querySelectorAll(selector)];
  function mount(root = document) {
    for (const card of find(root)) {
      if (cards.has(card)) continue;
      const video = card.querySelector("video");
      const btn = card.querySelector(".lm-fll__play");
      if (!btn || !video || !video.canPlayType("video/mp4")) continue;
      const source = video.querySelector("source");
      const setLabel = (text, playing = false) => {
        btn.querySelector("span").textContent = text;
        btn.querySelector("path").setAttribute("d", playing ?
          "M5 3H10V21H5ZM14 3H19V21H14Z" : "M6 3L21 12L6 21Z");
      };
      // A play request is always initiated by the visitor, even with reduced motion.
      const fallback = () => {
        if (!cards.has(card)) return;
        const img = document.createElement("img");
        img.src = video.poster;
        img.alt = video.getAttribute("aria-label") || "";
        btn.hidden = true;
        video.replaceWith(img);
        unmount(card);
      };
      const click = async () => {
        if (!video.paused) { video.pause(); return; }
        try { await video.play(); }
        catch (e) {
          if (e.name === "NotSupportedError" || video.error) fallback();
          else setLabel("Play clip");
        }
      };
      const playing = () => setLabel("Pause", true);
      const paused = () => setLabel(video.ended ? "Replay" : "Play clip");
      const hide = () => { if (document.hidden) video.pause(); };
      const events = [[btn,"click",click],[video,"play",playing],[video,"pause",paused],
        [video,"ended",paused],[video,"error",fallback],[document,"visibilitychange",hide]];
      if (source) events.push([source,"error",fallback]);
      const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) video.pause();
      }) : null;
      io?.observe(video);
      cards.set(card, () => {
        io?.disconnect();
        events.forEach(([el,type,fn]) => el.removeEventListener(type,fn));
        video.pause();
        btn.hidden = true;
        setLabel("Play clip");
      });
      events.forEach(([el,type,fn]) => el.addEventListener(type,fn));
      if (video.error) fallback();
      else btn.hidden = false;
    }
  }
  function unmount(root = document) {
    for (const card of find(root)) {
      cards.get(card)?.();
      cards.delete(card);
    }
  }
  window.LeMeowFll = {mount, unmount};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount());
  else mount();
})();
