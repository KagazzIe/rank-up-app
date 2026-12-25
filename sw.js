// Keeps the app working with no signal, and shows the gym-day alerts.
const CACHE = "rank-up-3", FILES = ["./", "manifest.webmanifest", "ball-180.png", "ball-192.png", "ball-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("rank-up-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || (u.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return; // never the GitHub API
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === "navigate" ? caches.match("./") : Response.error())));
});
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(String(d.title || "Gym day"), { body: String(d.body || "Open Rank Up to see today's lifts."), icon: "ball-192.png", tag: "gym" }),
    self.navigator.setAppBadge?.(1),
  ]));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(l => l[0]?.focus() ?? self.clients.openWindow("./#today")));
});
