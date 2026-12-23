// Google Analytics (GA4 property 571398283). Live domain only. The page address never holds a
// visitor's location, and only the plain address is sent.
(function () {
  if (location.hostname.replace(/^www\./, "") !== "weatherspotr.com") return;
  var id = "G-3DPH85MJPQ", s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + id; document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id, { page_location: location.origin + location.pathname, allow_google_signals: false });
})();
