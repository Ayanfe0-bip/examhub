const CACHE_NAME = "examhub-v1";
const OFFLINE_URL = "/";

self.addEventListener("install", (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then(async (cache) => {
await cache.addAll([
"/",
"/manifest.webmanifest",
"/icon.svg"
]);
})
);

self.skipWaiting();
});

self.addEventListener("activate", (event) => {
event.waitUntil(
caches.keys().then((keys) =>
Promise.all(
keys
.filter((key) => key !== CACHE_NAME)
.map((key) => caches.delete(key))
)
)
);

self.clients.claim();
});

self.addEventListener("fetch", (event) => {
const request = event.request;

if (request.method !== "GET") return;

const url = new URL(request.url);

if (url.origin !== self.location.origin) return;

if (url.pathname.startsWith("/api/")) return;

if (request.mode === "navigate") {
event.respondWith(
fetch(request)
.then((response) => {
if (response.ok) {
const copy = response.clone();

        caches.open(CACHE_NAME).then((cache) => {
          cache.put(OFFLINE_URL, copy);
        });
      }

      return response;
    })
    .catch(async () => {
      return (
        await caches.match(request)
      ) || (
        await caches.match(OFFLINE_URL)
      );
    })
);

return;

}

event.respondWith(
caches.match(request).then((cached) => {
if (cached) return cached;

  return fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone();

      caches.open(CACHE_NAME).then((cache) => {
        cache.put(request, copy);
      });
    }

    return response;
  });
})

);
});

self.addEventListener("push", (event) => {
let data = {
title: "EXAMHUB",
body: "You have a new study update.",
url: "/"
};

if (event.data) {
try {
data = {
...data,
...event.data.json()
};
} catch {
data.body = event.data.text();
}
}

event.waitUntil(
self.registration.showNotification(data.title, {
body: data.body,
icon: "/icon.svg",
badge: "/icon.svg",
data: {
url: data.url || "/"
}
})
);
});

self.addEventListener("notificationclick", (event) => {
event.notification.close();

const targetUrl = new URL(
event.notification.data?.url || "/",
self.location.origin
).href;

event.waitUntil(
clients.matchAll({
type: "window",
includeUncontrolled: true
}).then((windowClients) => {
for (const client of windowClients) {
if (client.url === targetUrl && "focus" in client) {
return client.focus();
}
}

  return clients.openWindow(targetUrl);
})

);
});
