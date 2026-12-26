/* 360° Tours page: Homes / Commercial filter and the video player. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Filter */
  const buttons = $$("[data-tf]");
  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      const k = b.dataset.tf;
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $$(".tr-item").forEach((el) => (el.hidden = k !== "all" && el.dataset.kind !== k));
      $$(".tr-jump a").forEach((a) => (a.hidden = k !== "all" && a.dataset.kind !== k));
    });
  });

  /* Video player: one <dialog>, the source is set when a "Watch video" button is pressed. */
  const player = document.getElementById("trPlayer");
  if (!player) return;
  const video = player.querySelector("video");
  const title = player.querySelector("h2");
  let opener = null;
  $$("[data-video]").forEach((b) => {
    b.addEventListener("click", () => {
      opener = b;
      title.textContent = b.dataset.title;
      video.poster = b.dataset.poster;
      video.src = b.dataset.video;
      player.showModal();
      video.play().catch(() => {});
    });
  });
  const shut = () => player.open && player.close();
  player.querySelector(".tr-close").addEventListener("click", shut);
  player.addEventListener("click", (e) => { if (e.target === player) shut(); });
  player.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    opener?.focus();
  });
})();
