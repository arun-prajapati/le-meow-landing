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
      player.classList.toggle("portrait", "portrait" in b.dataset);
      video.src = b.dataset.video;
      player.showModal();
      video.play().catch(() => {});
    });
  });
  /* Size the player to the film: portrait clips (some are stored rotated) get a narrow 9:16 player. */
  video.addEventListener("loadedmetadata", () => player.classList.toggle("portrait", video.videoHeight > video.videoWidth));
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
