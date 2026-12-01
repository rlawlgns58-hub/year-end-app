// 홈 화면 앱으로 설치되기 위한 최소 서비스 워커 (오프라인 저장은 하지 않음)
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
