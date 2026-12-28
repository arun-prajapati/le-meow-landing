/* Cookie notice (security audit 26/27 Dec, L5). Google Analytics runs only after the visitor chooses Accept.
   - First visit: a banner with Accept and Decline (same weight) and a link to the privacy notice.
   - The choice is kept in localStorage ("lemeow-consent": "granted" | "denied") and can be changed from the footer
     ("Cookie settings", any element with data-cookie-settings).
   - Other scripts read window.lemeowConsent ("granted" | "denied" | null) and listen for the "lemeow:consent" event.
     js/csp/ga.js uses this to load gtag.js only after Accept. */
(function () {
  var KEY = "lemeow-consent";
  var read = function () {
    try {
      var v = localStorage.getItem(KEY);
      return v === "granted" || v === "denied" ? v : null;
    } catch (e) {
      return null;
    }
  };
  var state = read();
  window.lemeowConsent = state;
  var banner = null;
  var opener = null;

  function announce(value) {
    window.lemeowConsent = value;
    document.dispatchEvent(new CustomEvent("lemeow:consent", { detail: value }));
  }

  function choose(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {}
    if (value === "denied") clearAnalyticsCookies();
    announce(value);
    hide();
  }

  function clearAnalyticsCookies() {
    var host = location.hostname.split(".");
    var domains = ["", location.hostname];
    for (var i = 1; i < host.length - 1; i++) domains.push("." + host.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_ga/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function hide() {
    if (!banner) return;
    banner.hidden = true;
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  }

  function show(focus) {
    if (!banner) {
      banner = document.createElement("section");
      banner.className = "cookie-notice";
      banner.setAttribute("aria-label", "Cookie notice");
      banner.innerHTML =
        '<p>We use Google Analytics cookies to see how the site is used. They are set only if you accept. ' +
        '<a href="/privacy-policy.html">Privacy notice</a></p>' +
        '<div class="cookie-actions"><button type="button" data-consent="denied">Decline</button>' +
        '<button type="button" data-consent="granted">Accept</button></div>';
      banner.addEventListener("click", function (e) {
        var b = e.target.closest("[data-consent]");
        if (b) choose(b.getAttribute("data-consent"));
      });
      banner.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && read()) hide(); // Escape closes only when a choice already exists
      });
      document.body.append(banner);
    }
    var current = read();
    banner.querySelectorAll("[data-consent]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-consent") === current));
    });
    banner.hidden = false;
    if (focus) banner.querySelector("[data-consent]").focus();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-cookie-settings]");
    if (!t) return;
    e.preventDefault();
    opener = t;
    show(true);
  });

  if (!state) {
    if (document.body) show(false);
    else document.addEventListener("DOMContentLoaded", function () { show(false); });
  }
})();
