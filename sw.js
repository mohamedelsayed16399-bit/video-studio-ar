// Service Worker — حزمة PWA محلية (مسودة، لم تُنشر ولم تُختبر في متصفح)
// المشروع: video-studio-ar | الكاش مُصدَّر: video-studio-ar-pwa-v1-76413ec4
// الدمج: انسخ ملفات الحزمة إلى جذر المستودع بجوار index.html ثم سجّل sw.js (انظر install.js)
const CACHE = 'video-studio-ar-pwa-v1-76413ec4';
const CORE = ["./", "./index.html", "./offline.html", "./manifest.json", "./icon.svg", "./install.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(() => caches.match('./offline.html').then((r) => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => hit))
  );
});
