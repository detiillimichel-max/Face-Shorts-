import {resolveLocal,markWatched} from "./local-library.js";
export function renderFeed(feed,items){
 const template=document.querySelector("#card");feed.replaceChildren();
 const urls=new Map(),active=new Set();let disposed=false;
 function release(card){active.delete(card);const v=card.querySelector("video");v.pause();if(urls.has(card)){v.removeAttribute("src");v.load();URL.revokeObjectURL(urls.get(card));urls.delete(card)}}
 function status(node,msg){node.querySelector(".details p").textContent=msg}
 const observer=new IntersectionObserver(entries=>{for(const e of entries){const card=e.target,v=card.querySelector("video");if(!e.isIntersecting){release(card);continue}active.add(card);if(urls.has(card)||card.dataset.loading)continue;card.dataset.loading="1";resolveLocal(card.dataset.localId).then(url=>{if(disposed||!active.has(card)){URL.revokeObjectURL(url);return}urls.set(card,url);v.src=url;v.hidden=false;card.querySelector(".placeholder").hidden=true}).catch(()=>status(card,"Arquivo local indisponível. Importe novamente.")).finally(()=>{delete card.dataset.loading;if(active.has(card)&&!urls.has(card)&&!disposed){/* retry on next intersection */}})}},{root:feed,threshold:.5});
 const pauseObserver=new IntersectionObserver(entries=>{for(const e of entries)if(!e.isIntersecting)e.target.querySelector("video").pause()},{root:feed,threshold:.5});
 let cursor=0;let sentinel;const batchObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))appendBatch()},{root:feed,rootMargin:"100% 0px"});function appendBatch(){const end=Math.min(cursor+12,items.length);for(;cursor<end;cursor++){const i=cursor,item=items[i];
  const node=template.content.cloneNode(true),card=node.querySelector(".short"),video=node.querySelector("video"),link=node.querySelector("a");
  const local=item.origin==="local";card.id="video-"+i;
  node.querySelector(".details small").textContent=local?"NO APARELHO · "+(i+1):"FACEBOOK · "+(i+1);
  node.querySelector("h2").textContent=item.title;
  status(node,local?"Vídeo salvo neste aparelho":item.video?"Vídeo disponível para reprodução":"Toque para assistir no Facebook");
  if(local){link.hidden=true;card.dataset.localId=item.id}else link.href=item.source;
  node.querySelector(".next").addEventListener("click",()=>card.nextElementSibling?.scrollIntoView({behavior:"smooth"}));
  node.querySelector(".share").addEventListener("click",async()=>{let temporary;try{
   if(local){if(!navigator.canShare||!navigator.share){status(card,"Compartilhamento de arquivo não disponível neste navegador.");return}const url=urls.get(card)||(temporary=await resolveLocal(item.id));const response=await fetch(url);const blob=await response.blob();const file=new File([blob],item.title+(blob.type.includes("webm")?".webm":".mp4"),{type:blob.type});if(!navigator.canShare({files:[file]})){status(card,"Este navegador não aceita compartilhar o arquivo.");return}await navigator.share({files:[file],title:item.title})}
   else if(navigator.share)await navigator.share({title:item.title,url:item.source});
   else if(navigator.clipboard){await navigator.clipboard.writeText(item.source);status(card,"Link copiado!")}
   else status(card,"Compartilhamento não disponível.");
  }catch(e){if(e.name!=="AbortError")status(card,"Não foi possível compartilhar.")}finally{if(temporary)URL.revokeObjectURL(temporary)}});
  if(item.video){video.src=item.video;video.hidden=false;node.querySelector(".placeholder").hidden=true}
  video.addEventListener("play",()=>{if(local)try{markWatched(item.id)}catch{}});
  video.addEventListener("error",()=>{video.hidden=true;card.querySelector(".placeholder").hidden=false;status(card,local?"Arquivo indisponível. Importe novamente.":"Abra o vídeo original para assistir.")});
  if(sentinel)feed.insertBefore(node,sentinel);else feed.append(node);if(local)observer.observe(card);pauseObserver.observe(card);
 }if(cursor>=items.length&&sentinel){batchObserver.disconnect();sentinel.remove();sentinel=null;}}
 appendBatch();if(cursor<items.length){sentinel=document.createElement("div");sentinel.className="feed-sentinel";sentinel.setAttribute("aria-hidden","true");feed.append(sentinel);batchObserver.observe(sentinel)}
 return ()=>{disposed=true;batchObserver.disconnect();sentinel?.remove();observer.disconnect();pauseObserver.disconnect();feed.querySelectorAll(".short").forEach(release)};
}
export function showMessage(feed,message){const p=document.createElement("p");p.className="empty";p.textContent=message;feed.replaceChildren(p)}