const C='p-c49a23fc31',H={"data.bin": "0318d46e156a6942e4f6fdcbce6d839f2edeb7f6d12f24d4364542e0e92e5c54", "data2.bin": "3a7c471d5a70bcb334470f960821219fbaa6b72203b5e0a506a2db02df9b1d9d"};
// Prima la copia sul telefono, poi la rete: si apre subito anche con poco segnale.
// Una versione nuova si scarica per intero, si controlla e solo dopo prende il posto della vecchia.
const F=['./','icona.png','data.bin','data2.bin'];
const giusto=async(f,r)=>{if(!H[f])return true;const d=await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer());return[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')===H[f]};
const prendi=async(c,f)=>{
  if(H[f])for(const n of await caches.keys())if(n.startsWith('p-')){const v=await(await caches.open(n)).match(f);if(v&&await giusto(f,v))return c.put(f,v)}
  const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok||!await giusto(f,r))throw new Error(f);return c.put(f,r)};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{for(const f of F)if(!await c.match(f))await prendi(c,f)}).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('p-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const f=F.find(n=>new URL(n,registration.scope).pathname===u.pathname);if(!f)return;
  e.respondWith(caches.open(C).then(async c=>{const v=await c.match(f);if(v)return v;const r=await fetch(e.request.url,{cache:'no-cache'});if(r.ok&&await giusto(f,r))e.waitUntil(c.put(f,r.clone()));return r}))});
