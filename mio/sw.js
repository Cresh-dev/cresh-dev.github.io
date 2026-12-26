const C='mio-b5527569',F=['./','icona.png','font/inter-latin-400-normal.woff2','font/inter-latin-500-normal.woff2','font/inter-latin-600-normal.woff2','font/schibsted-grotesk-latin-700-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mio-')&&n!==C&&n!=='mio-dati').map(n=>caches.delete(n)))).then(()=>clients.claim())));
// I dati restano in cache cifrati. I file .bin non cambiano mai: il nome dipende dal contenuto.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const D='mio-dati';
if(u.pathname.endsWith('.bin'))return e.respondWith(caches.open(D).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}));
const n=u.pathname.includes('/dati/')?D:C;
e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(n).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
