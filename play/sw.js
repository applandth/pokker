// สร้างอัตโนมัติ (vite.config.ts)
const CACHE = 'pokker-2.8.1-mxbkvevs';
const FILES = ["./","./assets/_target_pool-Ch39nOiV.json","./assets/auction-CS13-dQH.json","./assets/confession-CE2D2dha.json","./assets/dare-B8_NvCS0.json","./assets/command-DaGgz387.json","./assets/deep_talk-CWB75O15.json","./assets/debate-BB1Dnlp6.json","./assets/fortune-Bw1_-gzp.json","./assets/man_code-CKxkdlnY.json","./assets/hot_seat-92RHFbt8.json","./assets/event--11pqcO4.json","./assets/guess_who-RrVfGhJQ.json","./assets/nominate-BQfQ9cEd.json","./assets/mission-CUC464e0.json","./assets/mini_game-Br7VwC9y.json","./assets/music-BUSjZ6T8.json","./assets/impersonate-BAVzTrf7.json","./assets/oops-DPUMlwnI.json","./assets/power-DbVa55wG.json","./assets/penalty_party-RisGHHWT.json","./assets/preference-CPnseKWC.json","./assets/question-Dvm1xo33.json","./assets/ranking-zPQSYcEO.json","./assets/role_play-B56TSZix.json","./assets/rant-C5pZfDSf.json","./assets/secret-DUfLIoe0.json","./assets/social-BFZYk9yw.json","./assets/skinship-BinISPPa.json","./assets/special-dO4KPARk.json","./assets/story-B6PcXeJV.json","./assets/superlative-4YiA9sw2.json","./assets/spicy-DOp-i9B4.json","./assets/what_if-Bn2w_VEl.json","./assets/vote-DMRjOeLX.json","./assets/trivia-Db2DZ-OA.json","./assets/truth_or_false-Fh0AbsN4.json","./assets/CkSalmonRegular-830r_ac1.ttf","./assets/CkSalmonBold-_f8YAhxK.ttf","./assets/lang-ui-DudCwlZo.css","./assets/encoder-BIA3an_D.js","./assets/main-IvlCyAs4.js","./assets/lang-ui-rAdWm5Vm.js","./assets/bundler-DY0Tl8eL.js","./assets/jsQR-DTXHP3BW.js","./assets/_commonjsHelpers-CqkleIqs.js","./assets/en-D56Or3Qy.js","./assets/es-Dwq8L6LK.js","./assets/id-Bky6Bjw5.js","./assets/ja-Bv5c7NgO.js","./assets/ko-D3h7n1KV.js","./assets/vi-U2w6XZZl.js","./assets/zh-CFqUEvyM.js","./assets/esm-DebiIzEU.js","./assets/esm-C_yXzEh7.js","./assets/esm-DCcjPo4S.js","./assets/esm-DGZNW3a5.js","./assets/web-ByU2zBWb.js","./assets/web-DDNxwQOz.js","./assets/web-BDbrvEN9.js","./assets/web-B_V4iKhv.js","./icon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];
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
