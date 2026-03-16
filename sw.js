const CACHE='objbac-v1';
const ASSETS=[
  "droit.html",
  "eco.html",
  "index.html",
  "manifest.json",
  "droit/fiche-droit-5-1.html",
  "droit/fiche-droit-5-2.html",
  "droit/fiche-droit-6-1.html",
  "droit/fiche-droit-6-2.html",
  "droit/fiche-droit-6-3.html",
  "droit/fiche-droit-7-1.html",
  "droit/fiche-droit-7-2.html",
  "droit/fiche-droit-7-3.html",
  "droit/fiche-droit-8-1.html",
  "droit/fiche-droit-8-2.html",
  "droit/fiche-droit-8-3.html",
  "droit/fiche-droit-8-4.html",
  "eco/fiche-eco-6-1.html",
  "eco/fiche-eco-6-2.html",
  "eco/fiche-eco-6-3.html",
  "eco/fiche-eco-6-4.html",
  "eco/fiche-eco-7-1.html",
  "eco/fiche-eco-7-2.html",
  "eco/fiche-eco-7-3.html",
  "eco/fiche-eco-8-1.html",
  "eco/fiche-eco-8-2.html",
  "eco/fiche-eco-8-3.html",
  "eco/fiche-eco-9-1.html",
  "eco/fiche-eco-9-2.html",
  "icons/icon-192.svg",
  "icons/icon-512.svg"
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cl=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cl))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});