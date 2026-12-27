/** Mixes finite queues without repeating entries or inventing content. */
export function mixFeed(local=[],facebook=[]){
 const a=[...local],b=[...facebook],out=[];
 if(!a.length)return b;
 if(!b.length)return a;
 let ai=0,bi=0;
 while(ai<a.length&&bi<b.length){
  out.push(a[ai++]);
  for(let n=0;n<2&&bi<b.length;n++)out.push(b[bi++]);
 }
 return out.concat(a.slice(ai),b.slice(bi));
}
export function localPriority(items){
 return [...items].sort((a,b)=>Number(Boolean(a.watched))-Number(Boolean(b.watched))||(b.addedAt||0)-(a.addedAt||0));
}