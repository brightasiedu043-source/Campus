// Camp US service worker.
// It does not store anything, so a new index.html always shows up right away.
// Its job is to let phones offer "Install app".
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
