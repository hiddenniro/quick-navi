// 모두의 이동 — 오프라인에서도 페이지가 열리도록 가볍게 캐시합니다.
var CACHE = 'quick-navi-v34';
var ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './og-image.png', './logo-title-light.png', './logo-title-dark.png'];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  /* 같은 출처(GitHub Pages)만 캐시합니다. 카카오 SDK(dapi.kakao.com)·t1.kakaocdn.net 등 외부 스크립트는 가로채지 않아
     SDK의 자체 캐시·업데이트를 그대로 따릅니다. */
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request).then(function(res){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      return res;
    }).catch(function(){
      return caches.match(e.request).then(function(hit){
        return hit || caches.match('./index.html');
      });
    })
  );
});
