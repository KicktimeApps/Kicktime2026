/**
 * Mitteilungen gibt es seit dem Ende der WM nicht mehr. Dieser Service Worker
 * ersetzt den alten, meldet das Push-Abo ab und entfernt sich selbst.
 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const sub = await self.registration.pushManager.getSubscription();
      if (sub) await sub.unsubscribe();
      await self.registration.unregister();
    })(),
  );
});
