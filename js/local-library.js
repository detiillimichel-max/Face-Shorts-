const KEY="face-shorts-local-v1", CACHE="face-shorts-media-v1";
function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[]}catch{return []}}
function write(items){localStorage.setItem(KEY,JSON.stringify(items))}
function cacheKey(id){return new URL("./__face_shorts_media__/"+encodeURIComponent(id),document.baseURI).href}
export function supportsLocal(){return "caches" in globalThis&&"localStorage" in globalThis&&typeof URL.createObjectURL==="function"}
export function listLocal(){return read().filter(x=>x&&typeof x.id==="string"&&typeof x.title==="string")}
export async function addLocal(files){
 if(!supportsLocal())throw Error("Armazenamento local não disponível neste navegador.");
 const cache=await caches.open(CACHE);let items=read(),added=0,skipped=0;
 for(const file of files){
  if(!file.type.startsWith("video/")&&!/\.(mp4|webm|mov|m4v|ogv)$/i.test(file.name)){skipped++;continue}
  const signature=[file.name,file.size,file.lastModified].join(":");
  if(items.some(x=>x.signature===signature)){skipped++;continue}
  const id=globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random().toString(36).slice(2);
  const entry={id,title:file.name.replace(/\.[^.]+$/,""),signature,addedAt:Date.now(),watched:false,origin:"local"};
  try{
   await cache.put(cacheKey(id),new Response(file,{headers:{"Content-Type":file.type||"video/mp4"}}));
   try{write([...items,entry])}catch(e){await cache.delete(cacheKey(id));throw e}
   items=[...items,entry];added++;
  }catch(e){return {added,skipped,error:"Não foi possível guardar "+file.name+". Verifique o espaço disponível."}}
 }
 return {added,skipped};
}
export async function resolveLocal(id){
 const response=await (await caches.open(CACHE)).match(cacheKey(id));
 if(!response)throw Error("Arquivo local não encontrado. Importe novamente.");
 return URL.createObjectURL(await response.blob());
}
export function markWatched(id){
 const items=read();const item=items.find(x=>x.id===id);if(!item||item.watched)return;
 item.watched=true;write(items);
}