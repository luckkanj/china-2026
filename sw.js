// เก็บหน้าและภาพไว้ในเครื่อง ให้เปิดได้แม้เน็ตในจีนหลุด — หน้า index ดึงใหม่ก่อน (ได้ฉบับล่าสุด) ภาพใช้ของในเครื่องก่อน
const V='cn2026-v10';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(/\/(img|rv)\//.test(u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put(e.request,y));return x})));
  else e.respondWith(fetch(e.request).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put(e.request,y));return x}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
