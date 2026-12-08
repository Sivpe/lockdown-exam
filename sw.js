/* Lockdown Exam service worker — installability only.
   No caching: every load comes fresh from the network so exam
   updates always reach students immediately. */
self.addEventListener("install", function (e) {
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function (e) {
  /* Passthrough — required for Android installability. */
});
