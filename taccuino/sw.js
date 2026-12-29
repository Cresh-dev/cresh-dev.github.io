const C='p-55d3213aa8',H={"data.bin": "8102a766074c01afa8ff3db67cb68e0883b2e051b1762adcbf4b0c91128da99e", "data2.bin": "af0815f0e95ff67666030fc000971bed8033557ce5a94489e35bc710f6582ece"};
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
