self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#eb6319;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px"><div><h2>Sem internet agora</h2><p>Liguem o Wi-Fi ou os dados móveis e abram de novo.</p><p><b>Borgui Construções</b></p></div>',{headers:{'Content-Type':'text/html; charset=utf-8'}})))});
