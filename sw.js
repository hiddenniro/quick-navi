// 모두의 이동 — 재방문 시 캐시로 즉시 열고, 새 버전은 뒤에서 조용히 받아 두는 서비스워커 (v62: stale-while-revalidate)
var CACHE = 'quick-navi-v62';
var ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './og-image.png', './logo-title-light.png', './logo-title-dark.png', './logo-title-light.webp', './logo-title-light-540.webp', './hero-illust.webp', './icons3d.webp', './card-tmoney.webp', './card-ezl.webp', './card-kpass.webp', './klook-travel.webp'];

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
     SDK의 자체 캐시·업데이트를 그대로 따릅니다. Worker API(quick-navi-bus…)도 외부 주소라 실시간 그대로입니다. */
  if (url.origin !== self.location.origin) return;

  var req = e.request;
  var isNav = req.mode === 'navigate';
  /* v38: 네트워크 우선(매번 기다림) → v39: 캐시에 있으면 즉시 돌려주고, 새 응답은 뒤에서 받아 캐시를 갱신(stale-while-revalidate) */
  var netP = fetch(req).then(function(res){
    if (res && res.ok){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(isNav ? './index.html' : req, copy); });
    }
    return res;
  });
  e.waitUntil(netP.catch(function(){}));
  e.respondWith(
    caches.match(isNav ? './index.html' : req).then(function(hit){
      if (hit) return hit;
      return netP.catch(function(){
        return caches.match('./index.html');
      });
    })
  );
});
