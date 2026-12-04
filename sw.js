// 의P.GG 바로가기(앱 설치)용 최소 서비스 워커 — 저장(캐시)은 하지 않고 항상 최신 사이트를 불러와요
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
