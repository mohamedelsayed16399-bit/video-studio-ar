// Service Worker — حزمة PWA محلية (مسودة، لم تُنشر ولم تُختبر في متصفح)
// المشروع: video-studio-ar | الكاش مُصدَّر: video-studio-ar-pwa-v3-76413ec4
// الدمج: انسخ ملفات الحزمة إلى جذر المستودع بجوار index.html ثم سجّل sw.js (انظر install.js)
// إصلاح 2026-12-06: كان CORE يخزّن القشرة فقط ويفتقد app.js وstyle.css وadd2..add11.js ففشل الإقلاع الأوفلاين — أُضيفت كل ملفات التطبيق (12 ملفاً)
const CACHE = 'video-studio-ar-pwa-v8-5f8f1e6e';
const PREFIX = 'video-studio-ar-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ["./", "./index.html", "./offline.html", "./manifest.json", "./icon.svg", "./install.js", "./style.css", "./app.js", "./add2.js", "./add3.js", "./add4.js", "./add5.js", "./add6.js", "./add7.js", "./add8.js", "./add9.js", "./add10.js", "./add11.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k))))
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


/* update: activate the new SW immediately so fixes reach installed clients */
self.addEventListener("install", function () { self.skipWaiting(); });
