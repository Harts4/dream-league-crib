const C='dlc-v15',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const LIB=/^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.gstatic\.com\/)/,CSS=/^https:\/\/fonts\.googleapis\.com\//;
const keep=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);
 if(LIB.test(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>keep(r,x))));return}
 if(CSS.test(r.url)){e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(x=>keep(r,x)).catch(()=>m);return m||n}));return}
 if(u.origin!==location.origin||u.searchParams.has('probe')||/\.(mp4|webm|m4v|mov)(\?|$)/i.test(r.url))return;
 e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(x=>keep(r,x));if(!m)return net.catch(()=>caches.match('index.html'));
  return Promise.race([net,new Promise(s=>setTimeout(()=>s(m),1500))]).catch(()=>m)}))});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
