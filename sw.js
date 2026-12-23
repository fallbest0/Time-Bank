// Time Bank works offline: this keeps a copy of the app and its font on the device.
// With a connection the page is always fetched fresh (so updates still arrive by reopening the app);
// the saved copy is used only when the network fails.
const CACHE='timebank-v4.7.10', FILES=['./','./index.html','./figtree.woff2','./figtree-num.woff2'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  if(r.mode==='navigate'){ // the app itself: network first, the saved copy when offline
    e.respondWith(fetch(r).then(res=>{ if(res.ok){ const copy=res.clone(); caches.open(CACHE).then(c=>c.put('./index.html',copy)); } return res; })
      .catch(()=>caches.match('./index.html').then(m=>m||caches.match('./')))); return; }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r))); // the font: the saved copy first
});
