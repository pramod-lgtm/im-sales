// Caches the static app shell only for offline use; API calls to Google are never cached.
// Opens from the saved copy at once and refreshes it in the background (v43); a new release bumps the cache name below, installs, takes over and reloads the page once.
const C='im-store-v43',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const nav=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
// v43 speed: the app shell opens from the saved copy at once and is refreshed in the background (a new release has a new cache name above, so it still installs, takes over and reloads the page once).
if(nav){e.respondWith(caches.open(C).then(c=>c.match('index.html',{ignoreSearch:true}).then(hit=>{const net=fetch(new Request(e.request.url,{cache:'no-store',credentials:'same-origin'})).then(r=>{if(r.ok)c.put('index.html',r.clone());return r;});if(hit){e.waitUntil(net.catch(()=>{}));return hit;}return net.catch(()=>caches.match('index.html',{ignoreSearch:true}));})));return;}
e.respondWith(fetch(new Request(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));}return r;})
.catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
