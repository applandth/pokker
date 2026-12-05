// สร้างอัตโนมัติ (vite.config.ts)
const CACHE = 'pokker-2.7.1-mxaqh89e';
const FILES = ["./","./assets/confession-CE2D2dha.json","./assets/auction-CS13-dQH.json","./assets/debate-BB1Dnlp6.json","./assets/_target_pool-Ch39nOiV.json","./assets/command-DaGgz387.json","./assets/event--11pqcO4.json","./assets/dare-B8_NvCS0.json","./assets/fortune-Bw1_-gzp.json","./assets/hot_seat-92RHFbt8.json","./assets/impersonate-BAVzTrf7.json","./assets/guess_who-RrVfGhJQ.json","./assets/mission-CUC464e0.json","./assets/deep_talk-CWB75O15.json","./assets/man_code-CKxkdlnY.json","./assets/music-BUSjZ6T8.json","./assets/nominate-BQfQ9cEd.json","./assets/power-DbVa55wG.json","./assets/oops-DPUMlwnI.json","./assets/mini_game-Br7VwC9y.json","./assets/preference-CPnseKWC.json","./assets/ranking-zPQSYcEO.json","./assets/penalty_party-RisGHHWT.json","./assets/rant-C5pZfDSf.json","./assets/question-Dvm1xo33.json","./assets/social-BFZYk9yw.json","./assets/special-dO4KPARk.json","./assets/skinship-BinISPPa.json","./assets/secret-DUfLIoe0.json","./assets/role_play-B56TSZix.json","./assets/spicy-DOp-i9B4.json","./assets/superlative-4YiA9sw2.json","./assets/story-B6PcXeJV.json","./assets/trivia-Db2DZ-OA.json","./assets/what_if-Bn2w_VEl.json","./assets/truth_or_false-Fh0AbsN4.json","./assets/vote-DMRjOeLX.json","./assets/CkSalmonRegular-830r_ac1.ttf","./assets/CkSalmonBold-_f8YAhxK.ttf","./assets/host-badge-BnF9c4tl.css","./assets/encoder-C3P2YTJY.js","./assets/main-huopRPnW.js","./assets/host-badge-DlNqhxoz.js","./assets/bundler-DY0Tl8eL.js","./assets/jsQR-DTXHP3BW.js","./assets/_commonjsHelpers-CqkleIqs.js","./assets/esm-CFEOKCk4.js","./assets/esm-CKNfA7ih.js","./assets/esm-8Nx9_8dC.js","./assets/esm-BNGZJUa5.js","./assets/web-C4iEJQed.js","./assets/web-C3krtrYC.js","./assets/web-CwdCukXe.js","./assets/web-CSQ0oXFH.js","./icon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // หน้า HTML: เอาจากเน็ตก่อน (ได้เวอร์ชันใหม่ทันที) ออฟไลน์ค่อยใช้ของในเครื่อง
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./'))));
});
