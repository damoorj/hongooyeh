self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => { let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "هنگویه اسپورت", { body: d.body || "", tag: d.tag, dir: "rtl", lang: "fa", vibrate: [200, 100, 200] })); });
self.addEventListener("notificationclick", e => { e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => { const w = l.find(c => c.url.indexOf(self.registration.scope) === 0); return w ? w.focus() : clients.openWindow(self.registration.scope); })); });