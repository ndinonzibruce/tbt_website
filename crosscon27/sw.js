/* Keeps the CrossCon27 guide working with no signal. The content stays encrypted in the
   cache too. Bump GUIDE_VERSION whenever guide.enc.json, guide.js, guide.css or index.html change. */
var GUIDE_VERSION = "46";
var CACHE = "cc27-guide-v" + GUIDE_VERSION;
var CORE = ["./", "index.html", "guide.css?v=12", "guide.js?v=19", "hud.css?v=13", "hud.js?v=2", "drive-entry.js?v=5", "dash-entry.js?v=5", "dash.js?v=3", "watch.js?v=2", "now.js?v=4", "tidy.js?v=4", "drive3d.js?v=4", "img/dash-cast.webp", "img/hero-tall.webp", "img/hero-wide.webp", "hub.js?v=2", "guide.enc.json?v=28", "../images/favicon.png?v=6"];
for (var i = 1; i <= 24; i++) CORE.push("img/icon-" + (i < 10 ? "0" : "") + i + ".svg");
["hero.svg", "icon-25.svg", "qr-guide.svg", "qr-spotify.svg", "qr-apple-music.svg", "qr-iphone.svg", "qr-android.svg", "bag-bible.svg", "bag-journal.svg", "bag-bottle.svg", "bag-snacks.svg", "bag-layer.svg", "bag-charger.svg"].forEach(function (f) { CORE.push("img/" + f); });

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("cc27-guide-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  var url = new URL(req.url);
  var sameGuide = url.origin === location.origin && url.pathname.indexOf("/crosscon27/") === 0;
  var fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameGuide && !fonts) return;
  // Network first (so updates show up), cache when the network is gone.
  e.respondWith(fetch(req).then(function (res) {
    if (res && (res.ok || res.type === "opaque")) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: false }).then(function (hit) { return hit || caches.match(req, { ignoreSearch: true }) || (req.mode === "navigate" ? caches.match("index.html") : undefined); });
  }));
});
