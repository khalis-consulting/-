const C='riazi10-v2',F=['./','index.html','app.css','core.js','app.js','qr.js','play.js','vazir.woff2','lalezar.woff2','lalezar-latin.woff2','manifest.webmanifest','icon-192.png'];
const D=['glyphs.json',...Array.from({length:13},(_,i)=>'q'+(i+1)+'.json'),'e1.json','e2.json','e3.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('riazi10-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>caches.open(C)).then(c=>Promise.all(D.map(f=>c.match(f).then(m=>m||c.add(f)).catch(()=>0)))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(/\.(woff2|png|webp|json)$/.test(r.url)){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})));return}
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
