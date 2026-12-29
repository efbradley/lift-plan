/* Cache-first for the app shell, so the plan opens with no signal in the gym. */
var CACHE = "gym-plan-v2";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") { return; }
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) { return; }   // demo links go straight to the network
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) {
        // refresh in the background, serve the cached copy now
        e.waitUntil(fetch(req).then(function (res) {
          if (res && res.ok) { return caches.open(CACHE).then(function (c) { return c.put(req, res); }); }
        }).catch(function () {}));
        return hit;
      }
      return fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () { return caches.match("./index.html"); });
    })
  );
});
