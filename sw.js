// Service worker SIAR: membuat aplikasi bisa dipasang, menyimpan cangkang untuk dibuka cepat,
// dan menangani ketukan pada notifikasi.
var CACHE = 'siar-cangkang-v4';
var BERKAS = ['./app.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './badge-96.png', './firebase-config.js'];

// ---------- web push (Firebase Cloud Messaging) ----------
// Pesan dari server hanya berisi judul/isi singkat; notifikasi ditampilkan di sini walaupun SIAR & Chrome tertutup.
try {
  importScripts('./firebase-config.js');
  if (self.SIAR_FIREBASE && self.SIAR_FIREBASE.apiKey !== 'GANTI') {
    importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
                  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
    firebase.initializeApp(self.SIAR_FIREBASE);
    firebase.messaging().onBackgroundMessage(function (m) {
      var d = (m && m.data) || {}, penting = d.penting === '1';
      return self.registration.showNotification(d.judul || 'SIAR', {
        body: d.isi || '', icon: 'icon-192.png', badge: 'badge-96.png', tag: d.tag || 'siar', renotify: true,
        vibrate: penting ? [300, 120, 300, 120, 300] : [200, 100, 200], requireInteraction: penting, data: { menu: d.menu || '' }
      });
    });
  }
} catch (e) {}

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BERKAS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Hanya berkas cangkang yang disimpan; data SIAR selalu diambil langsung dari server.
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var salin = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, salin); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var menu = (e.notification.data && e.notification.data.menu) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) {
      if (cs[i].url.indexOf('app.html') !== -1) { cs[i].postMessage({ type: 'BUKA_MENU', menu: menu }); return cs[i].focus(); }
    }
    return self.clients.openWindow('./app.html' + (menu ? '#menu=' + encodeURIComponent(menu) : ''));
  }));
});
