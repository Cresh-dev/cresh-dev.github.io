const C='p-08367d0b2c',H={"data.bin": "9e78dfaf105c38b9af8262317132b6a2f27b8f2fd847e5b8b0fb0cea49145e47", "data2.bin": "9091370c083614e321cb959304fa276718faf0c8cb55f8162fae2d783c762c6d"};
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
