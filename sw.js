// 電波が弱い場所でもQR画面を開けるようにする。通信できるときは常に新しい内容を使う。
var CACHE = 'meishi-qr-v1';
var FILES = ['qr.html', 'icon.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  var name = new URL(e.request.url).pathname.split('/').pop();
  if(e.request.method !== 'GET' || FILES.indexOf(name) < 0) return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok){ var copy = r.clone(); caches.open(CACHE).then(function(c){ c.put(name, copy); }); }
    return r;
  }).catch(function(){ return caches.match(name); }));
});
