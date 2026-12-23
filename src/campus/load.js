import entries from './packs.json'
const loaded=new Map(),waiting=new Map()
const base=new URL('../assets/',import.meta.url)
const limit=(navigator.maxTouchPoints?14:30)*1024*1024
let size=0
async function scan(n){
  if(loaded.has(n)){
    const buf=loaded.get(n);loaded.delete(n);loaded.set(n,buf);return buf
  }
  if(waiting.has(n))return waiting.get(n)
  let req=(async()=>{
    const resp=await fetch(new URL('p'+n+'.bin',base))
    if(!resp.ok)throw new Error('Detail tile '+n+' unavailable')
    const data=await resp.arrayBuffer()
    loaded.set(n,data);size+=data.byteLength
    while(size>limit&&loaded.size>1){const old=loaded.keys().next().value;size-=loaded.get(old).byteLength;loaded.delete(old)}
    return data
  })()
  waiting.set(n,req)
  try{return await req}finally{waiting.delete(n)}
}
export async function assetFetch(u,options={}){
 const x=new URL(u,document.baseURI),key=x.pathname.split('/assets/').pop()
 const part=entries[key]
 if(!part)return fetch(u,options)
 const [n,offset,length]=part
 const bytes=await scan(n)
 if(options.signal?.aborted)throw new DOMException('Cancelled','AbortError')
 if(bytes.byteLength<length+offset)throw new Error('Incomplete tile')
 return new Response(new Uint8Array(bytes,offset,length),{headers:{'Content-Length':String(length),'Content-Type':'application/octet-stream'}})
}
