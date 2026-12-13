// این آدرس فرم خودارزیابی است، نه اپ. این فایل فقط سرویس‌ورکری را که اشتباهی
// اینجا نصب شده بود از مرورگرها پاک می‌کند. اپ گزارش مطالعه در پوشه report/ است.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const root = new URL("./", self.location).href;
    const names = ["", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
    try {
      if (await caches.has("study-report-v1")) {
        const c = await caches.open("study-report-v1");
        await Promise.all(names.map(n => c.delete(root + n)));
      }
    } catch (_) {}
    await self.registration.unregister();
    const list = await self.clients.matchAll({ type: "window" });
    list.forEach(c => { try { c.navigate(c.url); } catch (_) {} });
  })());
});
