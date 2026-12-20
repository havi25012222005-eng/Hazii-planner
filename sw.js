// Hazii Planner service worker: lets the app open instantly and work offline.
// Network first (so updates show up), falling back to the cached copy.
const CACHE = 'hazii-planner-v6';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'firebase-config.js', 'frame.jpg', 'collage.jpg', 'ocean-frame.jpg', 'ocean-collage.jpg', 'sage-frame.jpg', 'sage-collage.jpg', 'lavender-frame.jpg', 'lavender-collage.jpg',
  'icons/cal.png', 'icons/todo.png', 'icons/study.png', 'icons/gym.png', 'icons/diary.png', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
