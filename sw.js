self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('ses-news').then(cache => cache.addAll([
      '/',
      '/index.html',
      '/assets/css/style.css',
      '/assets/js/main.js',
      '/news.json'
    ]))
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});