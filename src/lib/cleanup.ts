/**
 * Die App ist seit dem Ende der WM ein reiner Rückblick ohne Server. Auf Geräten,
 * die sie früher benutzt haben, werden die alten Kennungen gelöscht und
 * Mitteilungen abgemeldet. Teams, Tipps und Einstellungen bleiben.
 */
const OLD_KEYS = [
  "kicktime-client-id",
  "kicktime.device_id",
  "kicktime-last-ping",
  "kicktime.openCount",
  "kicktime-last-idle-fetch",
  "kicktime-initial-sync-done",
];

export function cleanupOldData(): void {
  try {
    for (const key of Object.keys(localStorage)) {
      if (OLD_KEYS.includes(key) || key.startsWith("kicktime-last-bracket-prefetch"))
        localStorage.removeItem(key);
    }
  } catch {
    /* Speicher gesperrt */
  }
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  void (async () => {
    try {
      for (const reg of await navigator.serviceWorker.getRegistrations()) {
        const sub = await reg.pushManager?.getSubscription();
        await sub?.unsubscribe();
        await reg.unregister();
      }
    } catch {
      /* nichts eingerichtet */
    }
  })();
}
