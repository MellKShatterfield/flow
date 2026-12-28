/* FLOW v12 – atomic application shell and separately cached original wallpapers. */
const RELEASE='flow-v12';
const SCOPE=self.registration.scope;
const SCOPE_NAME=new URL(SCOPE).pathname;
const APP_PREFIX='flow-app:'+SCOPE_NAME+':';
const CACHE=APP_PREFIX+RELEASE;
const WALL_CACHE='flow-wallpapers-v1:'+SCOPE_NAME;
const CORE=[
  "./index.html",
  "./assets/v12/styles.css",
  "./assets/v12/theme-data.js",
  "./assets/v12/foundation.js",
  "./assets/v12/features.js",
  "./assets/v12/app.js",
  "./manifest.webmanifest",
  "./icons/icon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./leinenruhe.jpg"
];
const WALLPAPERS=[
  "./assets/wallpapers/rosewood-library-7563afd7af51.jpg",
  "./assets/wallpapers/velvet-rose-124632ccc044.jpg",
  "./assets/wallpapers/sunset-reverie-fddb0fb213f4.jpg",
  "./assets/wallpapers/amber-academia-49197d18d098.jpg",
  "./assets/wallpapers/wild-botanica-e732f7883ef4.jpg",
  "./assets/wallpapers/coastal-dusk-6aeb4c4f7147.jpg",
  "./assets/wallpapers/winterberry-7193e553b433.jpg",
  "./assets/wallpapers/twilight-garden-ccb84803cced.jpg",
  "./assets/wallpapers/spring-bloom-d38df4572735.jpg",
  "./assets/wallpapers/amethyst-arcade-002b0a963c63.jpg",
  "./assets/wallpapers/cocoa-harvest-f6c23c0c3bc5.jpg",
  "./assets/wallpapers/riviera-club-fb2182dc9b7f.jpg",
  "./assets/wallpapers/golden-hour-b292ba2eea69.jpg",
  "./assets/wallpapers/porcelain-blue-adc38b8f6d4f.jpg",
  "./assets/wallpapers/olive-grove-1cca9bc76221.jpg",
  "./assets/wallpapers/cherry-blossom-267ebb521a5a.jpg",
  "./assets/wallpapers/sea-glass-32051883fcfe.jpg",
  "./assets/wallpapers/autumn-letter-ccf8341e27b0.jpg",
  "./assets/wallpapers/frosted-village-7b284b44c065.jpg",
  "./assets/wallpapers/victorian-seance-4c80d30c27f7.jpg",
  "./assets/wallpapers/black-cathedral-c3e7092dfbc7.jpg",
  "./assets/wallpapers/darkwave-velvet-536a4c579f47.jpg",
  "./assets/wallpapers/gothic-bloom-df1ba555abb6.jpg",
  "./assets/wallpapers/obsidian-dreams-61b43fc24d08.jpg",
  "./assets/wallpapers/crimson-coven-ecc3377e4ea8.jpg",
  "./assets/wallpapers/midnight-reliquary-6c35e5865587.jpg",
  "./assets/wallpapers/raven-chapel-4721b1086160.jpg",
  "./assets/wallpapers/oxblood-romance-4a691ff6f2e6.jpg",
  "./assets/wallpapers/noir-jardin-98f97d9a64e1.jpg",
  "./assets/wallpapers/stormlight-87405290bcbd.jpg",
  "./assets/wallpapers/eclipse-velvet-1db2b8e71d9a.jpg",
  "./assets/wallpapers/dark-academia-559c8b9c88b7.jpg",
  "./assets/wallpapers/abyssal-reef-4de606752fe3.jpg",
  "./assets/wallpapers/astral-gold-67d8a486bdbc.jpg",
  "./assets/wallpapers/autumn-nocturne-6ced3a32ed54.jpg",
  "./assets/wallpapers/blue-wisteria-c7e193e09646.jpg",
  "./assets/wallpapers/emerald-moon-23cdd6aff30a.jpg",
  "./assets/wallpapers/peach-horizon-4a9c598d2fae.jpg",
  "./assets/wallpapers/willow-mist-9e67661b7d52.jpg",
  "./assets/wallpapers/jellyfish-reverie-ee3f7680d73e.jpg",
  "./assets/wallpapers/enchanted-grotto-cfda8dcee75a.jpg",
  "./assets/wallpapers/emerald-pond-a21d1dca6453.jpg",
  "./assets/wallpapers/jade-pavilion-86fab28f6924.jpg",
  "./assets/wallpapers/golden-atelier-9eb50d277a9f.jpg",
  "./assets/wallpapers/silver-tempest-69b867837747.jpg",
  "./assets/wallpapers/sugarplum-winter-ece68830033a.jpg",
  "./assets/wallpapers/dragon-tempest-baa105c7d5d6.jpg",
  "./assets/wallpapers/midnight-checkmate-73de64c63fbf.jpg",
  "./assets/wallpapers/lantern-lane-59192349835d.jpg"
];
const absolute=p=>new URL(p,SCOPE).href;
const INDEX=absolute('./index.html');
const ROOT=absolute('./');
const CORE_URLS=new Set(CORE.map(absolute));
const WALL_URLS=new Set(WALLPAPERS.map(absolute));
const LEGACY=new Set(['flow-calendar-layout-v11','flow-fitness-diary-v10','flow-fitness-v9']);
const loading=new Map();
let warming=null;

self.addEventListener('install',event=>{
  // A new shell becomes active only after every file of that release is cached.
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(CORE.map(path=>new Request(absolute(path),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    // Do not remove unrelated caches, or the already downloaded photo originals.
    await Promise.all((await caches.keys()).filter(k=>(k.startsWith(APP_PREFIX)&&k!==CACHE)||LEGACY.has(k)).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
function isAppNavigation(url){return url.pathname===new URL(ROOT).pathname||url.pathname===new URL(INDEX).pathname}
async function revalidateNavigation(request){
  try{
    const response=await fetch(request,{cache:'no-cache'});
    if(!response.ok)return null;
    // Never overwrite the cached old shell with HTML from a different release:
    // its versioned scripts may not yet be installed for offline use.
    try{
      const body=await response.clone().text();
      if(body.includes('name="flow-release" content="'+RELEASE+'"')){
        const cache=await caches.open(CACHE);
        await cache.put(INDEX,response.clone());
      }
    }catch(_){}
    return response;
  }catch(_){return null}
}
function navigation(event){
  const fresh=revalidateNavigation(event.request);
  event.waitUntil(fresh.then(()=>{}));
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE),saved=await cache.match(INDEX);
    if(!saved)return (await fresh)||Response.error();
    // Fast repeat openings even when the network is slow, without disabling updates.
    let timer;const timeout=new Promise(resolve=>{timer=setTimeout(()=>resolve(null),500)});
    try{return (await Promise.race([fresh,timeout]))||saved}finally{clearTimeout(timer)}
  })());
}
async function wallpaper(url,request=null,low=false){
  const cache=await caches.open(WALL_CACHE);
  const old=await cache.match(url);
  if(old)return old;
  if(!loading.has(url)){
    const running=(async()=>{
      try{
        const response=await fetch(request||url,low?{cache:'force-cache',priority:'low'}:{cache:'force-cache'});
        if(response.ok){try{await cache.put(url,response.clone())}catch(_){}}
        return response;
      }catch(_){return Response.error()}
    })();
    loading.set(url,running);
    running.finally(()=>loading.delete(url));
  }
  return (await loading.get(url)).clone();
}
function warmWallpapers(){
  if(warming)return warming;
  warming=(async()=>{
    const cache=await caches.open(WALL_CACHE),existing=new Set((await cache.keys()).map(r=>r.url)),remaining=[...WALL_URLS].filter(u=>!existing.has(u));
    // Bound parallel background requests, so interaction never waits on the whole collection.
    let next=0;
    async function worker(){while(next<remaining.length){const url=remaining[next++];const response=await wallpaper(url,null,true);if(!response.ok)break}}
    await Promise.all([worker(),worker()]);
  })().finally(()=>{warming=null});
  return warming;
}
self.addEventListener('message',event=>{
  const data=event.data;if(!data||typeof data!=='object')return;
  if(data.type==='FLOW_CACHE_ACTIVE'&&typeof data.url==='string'){
    const url=absolute(data.url);
    if(WALL_URLS.has(url))event.waitUntil(wallpaper(url,null,true).then(()=>{}));
  }else if(data.type==='FLOW_CACHE_WALLPAPERS')event.waitUntil(warmWallpapers());
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;
  if(request.mode==='navigate'&&isAppNavigation(url)){navigation(event);return}
  if(WALL_URLS.has(url.href)){event.respondWith(wallpaper(url.href,request));return}
  if(CORE_URLS.has(url.href)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE),old=await cache.match(url.href);
      if(old)return old;
      try{const response=await fetch(request);if(response.ok){try{await cache.put(url.href,response.clone())}catch(_){}}return response}catch(_){return Response.error()}
    })());
  }
  // Other URLs are handled normally by the browser, including other releases.
});
