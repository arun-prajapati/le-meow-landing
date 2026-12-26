/* Home page promotions carousel (client "Le Meow Atelier" layout, Dec 2026).
   Each slide is one of the client's promo cards (its text is part of the image; the alt carries it).
   Clicking a slide opens that brand's enquiry through discover.js ([data-open="contact"][data-brand]). */
(function () {
  const root = document.querySelector(".atl-promo");
  if (!root) return;
  const slides = [...root.querySelectorAll(".atl-slide")];
  const dots = root.querySelector(".atl-dots");
  const playBtn = root.querySelector(".atl-play");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DELAY = 6000;
  let n = 0;
  let playing = !reduced;
  let held = false; // hover or keyboard focus inside the carousel
  let visible = true;
  let timer = 0;

  slides.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Promotion ${i + 1} of ${slides.length}`);
    b.addEventListener("click", () => go(i, true));
    dots.append(b);
  });
  const dotBtns = [...dots.children];

  const ICON = {
    pause: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg>',
    play: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
  };

  function render(animate) {
    slides.forEach((s, i) => {
      const on = i === n;
      s.hidden = !on;
      s.classList.toggle("in", on && animate);
      s.setAttribute("aria-hidden", String(!on));
    });
    dotBtns.forEach((d, i) => d.setAttribute("aria-current", String(i === n)));
    // Warm the next card so it shows at once.
    const next = slides[(n + 1) % slides.length].querySelector("img");
    if (next.loading === "lazy") next.loading = "eager";
    playBtn.setAttribute("aria-label", playing ? "Pause promotions" : "Play promotions");
    playBtn.innerHTML = playing ? ICON.pause : ICON.play;
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || held || !visible || document.querySelector("dialog[open]")) return;
    timer = setTimeout(() => go(n + 1), DELAY);
  }
  function go(i, byUser) {
    if (byUser) playing = false;
    n = (i + slides.length) % slides.length;
    render(!reduced);
  }

  root.querySelector(".atl-prev").addEventListener("click", () => go(n - 1, true));
  root.querySelector(".atl-next").addEventListener("click", () => go(n + 1, true));
  playBtn.addEventListener("click", () => {
    playing = !playing;
    render(false);
  });
  root.addEventListener("mouseenter", () => { held = true; schedule(); });
  root.addEventListener("mouseleave", () => { held = false; schedule(); });
  root.addEventListener("focusin", () => { held = true; schedule(); });
  root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget)) { held = false; schedule(); } });
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { go(n - 1, true); e.preventDefault(); }
    if (e.key === "ArrowRight") { go(n + 1, true); e.preventDefault(); }
  });

  // Swipe on touch screens.
  let start = null;
  root.addEventListener("touchstart", (e) => (start = [e.touches[0].clientX, e.touches[0].clientY]), { passive: true });
  root.addEventListener("touchend", (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start[0];
    const dy = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(n + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  // Stop while the carousel is off screen or the tab is hidden.
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; schedule(); }, { threshold: 0.2 }).observe(root);
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; schedule(); });
  // A dialog (enquiry, app sheet) pauses it; closing resumes.
  new MutationObserver(schedule).observe(document.body, { childList: true });

  // "View all": every promotion in a grid; choosing one shows it in the carousel.
  root.querySelector(".atl-all").addEventListener("click", () => {
    const d = document.createElement("dialog");
    d.className = "modal atl-grid";
    d.setAttribute("aria-label", "All promotions");
    d.innerHTML = `<button class="dismiss" aria-label="Close"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><h2>Promotions</h2><ul>${slides
      .map((s, i) => {
        const img = s.querySelector("img");
        return `<li><button type="button" data-i="${i}"><img src="${img.getAttribute("src")}" alt="${img.alt.replace(/"/g, "&quot;")}" loading="lazy" width="480" height="480"></button></li>`;
      })
      .join("")}</ul>`;
    const close = () => { d.close(); d.remove(); document.body.style.overflow = ""; schedule(); };
    d.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-i]");
      if (pick) { go(+pick.dataset.i, true); close(); root.querySelector(".atl-slide:not([hidden]) button").focus(); return; }
      if (e.target === d || e.target.closest(".dismiss")) close();
    });
    d.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    document.body.append(d);
    d.showModal();
    document.body.style.overflow = "hidden";
  });

  render(false);
})();
