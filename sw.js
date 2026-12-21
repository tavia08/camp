/* V62: offline shell and optional per-course reference media. No student records or external sites are cached. */
importScripts('data/offlinePacks.js?v=62');
const VERSION='v62';
const SCOPE=self.registration.scope;
const PREFIX='humanities-camp:'+SCOPE+':';
const CACHE=PREFIX+VERSION;
const url=path=>new URL(path,SCOPE).href;
const CORE=[
 'index.html','credits.html','manifest.webmanifest','assets/icon-192.png','assets/icon-512.png',
 'css/app.css?v=62','js/recovery.js?v=62','data/photos.js?v=62','data/history.js?v=62',
 'data/discovery.js?v=62','data/advancedStories.js?v=62','data/bookPoints.js?v=62','data/pointGuides.js?v=62',
 'js/discovery.js?v=62','data/palaceMaps.js?v=62','js/palaceMap.js?v=62','js/placeMenu.js?v=62',
 'data/offlinePacks.js?v=62','js/offline.js?v=62','js/app.js?v=62'
];
const allowed=new Set([...CORE,...offlinePacks.flatMap(p=>p.files)].map(url));
const root=new URL(SCOPE).pathname, index=new URL(url('index.html')).pathname;
const jobs=new Map();

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE.map(p=>new Request(url(p),{cache:'reload',credentials:'same-origin'})));
 })());
});
// Wait for old clients to close (or the explicit update button); avoid mixing scripts.
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);
 if(u.origin!==new URL(SCOPE).origin)return;
 if(req.mode==='navigate'&&(u.pathname===root||u.pathname===index)){
  event.respondWith((async()=>{
   try{const cache=await caches.open(CACHE);const cached=await cache.match(url('index.html'));if(cached)return cached;}catch{}
   return fetch(req);
  })());return;
 }
 if(!allowed.has(req.url))return;
 event.respondWith((async()=>{
  let cache;
  try{cache=await caches.open(CACHE);const hit=await cache.match(req);if(hit)return hit;}catch{}
  const response=await fetch(req);
  if(response.ok&&response.type!=='opaque'&&cache){
   // Await put for guaranteed completion but never block a successful network response on quota errors.
   try{await cache.put(req,response.clone());}catch{}
  }
  return response;
 })());
});
async function inspectPack(cache,pack){
 const matches=await Promise.all(pack.files.map(p=>cache.match(url(p))));
 return {missing:pack.files.filter((_,i)=>!matches[i]),done:matches.filter(Boolean).length,total:pack.files.length};
}
function output(port,data){try{port.postMessage(data);}catch{}}
async function downloadPack(clientId,pack,port){
 if(jobs.has(clientId)){output(port,{type:'error',reason:'busy'});return;}
 const job={cancelled:false,controllers:new Set()};jobs.set(clientId,job);
 try{
  const cache=await caches.open(CACHE);
  const initial=await inspectPack(cache,pack);
  let done=initial.done, failed=0, cursor=0, reason='';
  output(port,{type:'progress',done,total:initial.total});
  async function fetchNext(){
   while(!job.cancelled&&failed<6&&reason!=='quota'&&cursor<initial.missing.length){
    const path=initial.missing[cursor++],controller=new AbortController();job.controllers.add(controller);
    const timer=setTimeout(()=>controller.abort(),18000);
    try{
     const req=new Request(url(path),{cache:'reload',credentials:'same-origin',signal:controller.signal});
     // Recheck after another tab or the ordinary page request might have cached this resource.
     if(!(await cache.match(req.url))){
      const res=await fetch(req);
      if(!res.ok||res.type==='opaque'||!(/^(image\/webp|application\/octet-stream)(?:;|$)/i.test(res.headers.get('content-type')||'')))throw Error('network');
      if(job.cancelled)break;
      await cache.put(req.url,res);
     }
     done++;
    }catch(e){if(!job.cancelled){failed++;reason=e?.name==='QuotaExceededError'?'quota':'network';}}
    finally{clearTimeout(timer);job.controllers.delete(controller);}
    if(done%3===0||failed>0)output(port,{type:'progress',done,total:initial.total});
    if(reason==='quota')break;
   }
  }
  await Promise.all(Array.from({length:Math.min(3,initial.missing.length)},fetchNext));
  const final=await inspectPack(cache,pack);
  output(port,{type:'complete',done:final.done,total:final.total,failed:final.total-final.done,cancelled:job.cancelled,reason});
 }catch(e){output(port,{type:'error',reason:e?.name==='QuotaExceededError'?'quota':'cache'});}
 finally{jobs.delete(clientId);}
}
self.addEventListener('message',event=>{
 const message=event.data||{}, port=event.ports?.[0],clientId=event.source?.id;
 if(message.type==='SKIP_WAITING'){event.waitUntil(self.skipWaiting());return;}
 if(!clientId||!port)return;
 if(message.type==='PACK_CANCEL'){
  const job=jobs.get(clientId);if(job){job.cancelled=true;for(const c of job.controllers)c.abort();}
  output(port,{type:'cancelled'});return;
 }
 const pack=offlinePacks[message.course];
 if(!Number.isInteger(message.course)||!pack)return output(port,{type:'error',reason:'invalid'});
 if(message.type==='PACK_STATUS'){
  event.waitUntil((async()=>{
   try{const cache=await caches.open(CACHE),s=await inspectPack(cache,pack);output(port,{type:'status',done:s.done,total:s.total});}
   catch{output(port,{type:'error',reason:'cache'});}
  })());return;
 }
 if(message.type==='PACK_DOWNLOAD')event.waitUntil(downloadPack(clientId,pack,port));
});
