/* Google Analytics 4 with consent (security audit L5). Consent Mode starts denied and gtag.js is not even requested
   until the visitor accepts in the cookie notice (js/consent.js). Accept later in the visit loads it then; Decline
   after accepting switches analytics storage back to denied. */
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });

(function () {
  var ID = "G-WNKWHLFBDP";
  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }
  function apply(value) {
    if (value === "granted") load();
    else if (loaded) gtag("consent", "update", { analytics_storage: "denied" });
  }
  var stored = null;
  try {
    stored = localStorage.getItem("lemeow-consent");
  } catch (e) {}
  apply(window.lemeowConsent || stored);
  document.addEventListener("lemeow:consent", function (e) {
    apply(e.detail);
  });
})();
