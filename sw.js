// Newest version when online, saved copy when offline or slow.
const C='saftrausch',FILES=['./','manifest.webmanifest','lilita.woff2','nunito.woff2','nunito-ext.woff2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r;
  const net=fetch(r.url,{cache:'no-cache'}).then(async a=>{if(a.ok)await(await caches.open(C)).put(key,a.clone());return a});
  const saved=()=>caches.match(key);
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net.then(a=>a.ok?a:saved().then(b=>b||a)),new Promise(k=>setTimeout(k,4000)).then(saved).then(b=>b||net)]).catch(async()=>await saved()||Response.error()));
});