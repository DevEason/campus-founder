const {places,nodes,distance,route,closest}=require("./nav")
const {toWorld,toNav}=require("./coords")
const loc=places.reduce((m,p)=>{m[p.id]=p;return m},{})
const xyz=nodes.map(pt=>toWorld(...pt))
// Game pickup points are on nearby road nodes to keep entrances and bridge decks clear.
const hosts=['teaching','canteen','engineering','stadium','liyuan','yidan','xinyuan','lakeside','business','lynn','innovation'].map(k=>{const p=loc[k],m={lakeside:1722,lynn:1681,business:1859,xinyuan:975,canteen:1613}[k];return m?{...p,node:m,x:nodes[m][0],z:nodes[m][1]}:p})
const batches=[{cap:6,cost:4,waiting:4.5},{cap:12,cost:8,waiting:1.6}]
const locations=hosts.map(h=>({host:h,node:h.node,extra:0}))
function generator(s){return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}}
function siteNear(x,z){
 const [a,b]=toNav(x,z)
 let node=closest(a,b),host=null,d=Infinity
 if(node===undefined||Math.hypot(nodes[node][0]-a,nodes[node][1]-b)>8)return null
 for(const h of hosts){
  const dr=distance(node,h.node)
  if(dr<d){d=dr;host=h}
 }
 if(!host||d>19)return null
 return {host,node:d<=3?host.node:node,extra:d>7?1:0}
}
const streams=[
 ['lakeside:4 dorms:4 gate:2 xinyuan:2 liyuan:1','teaching:5 science:2 engineering:3 business:1 yidan:2 innovation:2 lynn:1'],
 ['teaching:4 science:2 engineering:4 business:2 yidan:1 innovation:2 lynn:2','canteen:5 liyuan:4 xinyuan:3 lakeside:3 dorms:2'],
 ['science:2 teaching:2 engineering:2 dorms:4 lakeside:2 innovation:3 business:1','stadium:5 lakeside:3 yidan:3 lynn:3 xinyuan:2 gate:2 liyuan:2']
].map(row=>row.map(list=>[].concat(...list.split(' ').map(x=>{const [k,n]=x.split(':');return Array(Number(n)).fill(loc[k])}))))
const size=156
function population(day,slot,seed=17,prediction=false){
 const rnd=generator(seed*5683+day*271+slot*13033),sources=streams[slot]
 const pick=list=>list[Math.floor(rnd()*list.length)]
 return Array.from({length:size},(_,id)=>{
  const src=pick(sources[0])
  let dst=pick(sources[1])
  if(day===1&&rnd()<.27) dst=slot===0?loc.engineering:slot===1?loc.liyuan:loc.stadium
  if(day===2&&rnd()<.32) dst=slot===0?loc.business:slot===1?loc.xinyuan:loc.lynn
  for(let tries=0;tries<5&&dst===src;tries++)dst=pick(sources[1])
  if(src===dst)dst=loc.canteen
  const a=src.node,b=dst.node
  return {day,id,src,dst,a,b,d:distance(a,b),path:prediction?null:route(a,b),phase:rnd(),rate:.056+rnd()*.039,lane:rnd()-.5,shopping:rnd()<[.41,.45,.45][slot],wallet:8+Math.floor(rnd()*6),patience:1.4+Math.pow(rnd(),1.15)*[14,20,24][slot],time:rnd(),fan:rnd()<.31}
 })
}
// One customer, one meal. A counter can attract a passer-by only if
// both the detour and the wait fit the person's available time.
// All figures are sandbox terms, measured in ten-yuan units.
function shiftCost(kit,site,deal='own'){return batches[kit].cost+site.extra-(deal==='rent'?2:deal==='house'?1:0)}
function offer(pop,site,kit,regulars=[],deal='own'){
 const {host,node,extra}=site,{cap,waiting}=batches[kit],cost=shiftCost(kit,site,deal)
 const willing=[],miss={money:0,rush:0,late:0},potential=[],pass=[]
 let interest=0
 for(const p of pop){
  const first=distance(p.a,node),after=distance(node,p.b),detour=Math.max(0,first+after-p.d)
  const loyal=deal!=='house'&&regulars.includes(p.id)
  if(detour>(loyal?28:22))continue
  pass.push(p)
  if(!p.shopping)continue
  // Without a menu only nearby passers-by and opted-in customers discover the stall.
  if(deal==='rent'&&!loyal&&detour>1.8)continue
  // Some students have already eaten or have not become hungry on this stretch.
  const stage=first/(first+after||1)
  const day=p.day,decision = (day===0&&p.src.kind==='dorm') ? .06 : (day===1 ? .86 : (p.id%2?.08:.92))
  const desire=.58*decision+.42*p.phase
  if(!loyal&&Math.abs(stage-desire)>.38)continue
  if(!loyal&&stage>.22&&stage<.77&&p.id%2!==0)continue
  if(p.wallet<10){miss.money++;continue}
  interest++
  potential.push(p)
  const t=detour+waiting
  if(p.patience+(loyal?6:0)<t){miss.rush++;continue}
  willing.push({p,loyal,detour,first})
 }
 willing.sort((a,b)=>a.p.time-b.p.time)
 const buyers=willing.slice(0,cap)
 miss.late=willing.length-buyers.length
 const followers=deal==='house'?[]:buyers.filter(x=>x.p.fan).slice(0,2).map(x=>x.p.id)
 const n=buyers.length
 return {deal,host,node,cap,kit,n,cost,pass,interest,buyers,miss,followers,profit:(n-cost)*10,loyal:buyers.filter(x=>x.loyal).length}
}
// An independent ensemble of plausible markets, without peeking at the run.
function forecast(pools,site,kit,fans,deal){
 const samples=pools.map(p=>offer(p,site,kit,fans,deal).n).sort((a,b)=>a-b)
 const cost=shiftCost(kit,site,deal)
 return {low:samples[1],high:samples[samples.length-2],mid:samples[Math.floor(samples.length/2)],below:samples.filter(x=>x<cost).length}
}


module.exports={shiftCost,loc,xyz,hosts,batches,locations,siteNear,size,population,offer,forecast}
