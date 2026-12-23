const {xyz,locations}=require('./market')
const {route}=require('./nav')
const {siteName}=require('./i18n')
const {introBounds}=require('./ui')
const {clamp,text,disk,stroke,box,dark,cream,gold,jade}=require('./ui')
function line(path,uv){
 const ds=new Float32Array(path.length)
 for(let i=1;i<ds.length;i++){
   const a=uv[path[i-1]],b=uv[path[i]]
   ds[i]=ds[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1])
 }
 return {path,ds,length:ds[path.length-1]}
}
function point(line,f,uv,p){
 let a=0,b=line.path.length-1
 const t=clamp(f,0,1)*line.length
 while(b>a+1){const m=(a+b)>>1;if(line.ds[m]>t)b=m;else a=m}
 const r=uv[line.path[a]],q=uv[line.path[b]],k=(t-line.ds[a])/(line.ds[b]-line.ds[a]||1)
 const x=q[0]-r[0],y=q[1]-r[1]
 p.seg=a;p.u=r[0]+x*k;p.v=r[1]+y*k;p.dir=Math.abs(x)>Math.abs(y)?x>0?1:3:y>0?0:2
}
function routeLayer(s,c=s.bg,cam=s.cam,buyers=false){
 c.save()
 if(cam.k>1&&s.scene.occlusionClip)s.scene.occlusionClip(c,cam)
 const paths=new Set(),goldPaths=new Set(),pink=new Set()
 const graph=s.paths
 for(const r of graph){if(!buyers)paths.add(r.l);if(buyers&&r.order)(r.order.loyal?pink:goldPaths).add(r.dest)}
 function fill(lines,width,hue){
  c.beginPath()
  for(const l of lines){
    let oldX=NaN,oldY=NaN
    for(let i=0;i<l.path.length;i++){
      const a=s.uv[l.path[i]],x=a[0]*cam.k+cam.x,y=a[1]*cam.k+cam.y
      if(!i||(x<0&&oldX<0||y<0&&oldY<0||x>cam.w&&oldX>cam.w||y>cam.h&&oldY>cam.h))c.moveTo(x,y)
      else c.lineTo(x,y)
      oldX=x;oldY=y
    }
  }
  c.lineJoin='round';c.lineCap='round';c.strokeStyle=hue;c.lineWidth=width;c.stroke()
 }
 const scale=clamp(Math.sqrt(cam.k),.6,2)
 if(paths.size){fill(paths,3.7*scale,'rgba(8,90,81,.43)');fill(paths,1.6*scale,'rgba(112,255,221,.92)')}
 if(goldPaths.size){
  fill(goldPaths,5.7*scale,'rgba(131,78,15,.61)')
  fill(goldPaths,3.4*scale,'#ffdb4c')
 }
 if(pink.size){
   fill(pink,5.9*scale,'rgba(255,250,220,.95)')
   fill(pink,3.35*scale,'#ec4771')
 }
 c.restore()
}
const shop=require('./counter')
// Shift changes route the same students from their present point on the graph.
// There is no second crowd or page for the register.
function populate(s){
 const g=s.g,active=g.status==='selling'||g.status==='result'
 if(s.pathPop===g.pop&&s.pathFans===g.fans&&s.pathSale===g.sale&&s.pathDeal===g.deal&&s.pathNode===g.site.node&&s.pathKit===g.kit)return
 const reuse=s.pathPop===g.pop&&s.pathNode===g.site.node
 s.pathPop=g.pop;s.pathFans=g.fans;s.pathSale=g.sale;s.pathDeal=g.deal;s.pathNode=g.site.node;s.pathKit=g.kit
 const cache=new Map(),arrivals=active?g.sale.buyers:g.compare('own',true).buyers
 const order=new Map(arrivals.map((b,i)=>[b.p.id,i]))
 const last=s.paths||[],target=s.uv[g.site.node]
 s.paths=g.pop.map(p=>{
   const key=p.a+':'+p.b
   if(!cache.has(key))cache.set(key,line(p.path,s.uv))
   const l=cache.get(key)
   let z={l,p,fan:g.deal!=='house'&&g.fans.includes(p.id)}
   const i=order.get(p.id),prev=reuse&&last[p.id]
   if(prev&&prev.seg!==undefined&&!prev.order){z.seg=prev.seg;z.u=prev.u;z.v=prev.v}
   if(i===undefined){
     if(active&&prev&&prev.wait!==undefined)z.wait=prev.wait
     return z
   }
   if(active&&prev&&prev.order===arrivals[i])return prev
   if(!active){
     let near=Infinity,at=0
     for(let k=0;k<p.path.length;k++){
       const q=s.uv[p.path[k]],d=(q[0]-target[0])**2+(q[1]-target[1])**2
       if(d<near){near=d;at=l.ds[k]}
     }
     z.wait=clamp(at-(z.fan?22+8*i:34+20*i),1,Math.max(1,l.length-2))
     return z
   }
   const a=z.seg===undefined?0:z.seg
   // Reserve indices beyond the fixed road graph for exact in-segment origins.
   const temp=xyz.length+p.id
   s.uv[temp]=z.seg===undefined?s.uv[p.path[a]]:[z.u,z.v]
   const u=p.path[a],v=p.path[a+1]===undefined?u:p.path[a+1]
   const l1=route(u,g.site.node),l2=route(v,g.site.node)
   z.dest=line([temp].concat(l1.length<l2.length?l1:l2),s.uv)
   z.from=line(route(g.site.node,p.b),s.uv)
   z.order=arrivals[i]
   return z
 })
 // If several subscribers respond, shorter walks finish first. Sorting the
 // delivery slots leaves purchase decisions, price and the paid orders intact.
 if(active&&g.sale.resume){
   const added=g.sale.buyers.slice(g.sale.before),times=added.map(b=>b.arrive).sort((a,b)=>a-b)
   added.sort((a,b)=>s.paths[a.p.id].dest.length-s.paths[b.p.id].dest.length)
   added.forEach((b,i)=>{b.arrive=times[i];g.sale.buyers[g.sale.before+i]=b})
 }
}
function occupants(s){
 const c=s.a||s.c,cam=s.cam,g=s.g,t=g.elapsed
 const level=clamp((cam.k-.62)/.43,0,1)
 const detailed=level>0,people=s.people
 people.length=0
 const size=clamp(12+cam.k*8.4,15,47)
 const loc=shop.anchor(s)
 const active=g.status==='selling'||g.status==='result'
 const opened=g.status!=='end'&&!s.dragging()&&(cam.k>1.03||active)
 for(const z of s.paths){
    const b=z.order,p=z.p
    z.hot=false;z.follow=false
    if(b){
      const tm=t-b.arrive
      const foot=clamp(1-Math.abs(tm)*1.5,0,1)
      if(tm<=.16){
        point(z.dest,(t-(b.depart||0))/(b.arrive-(b.depart||0)),s.uv,z);z.hot=true
        z.dir=tm>-.15?loc.side>0?1:3:z.dir
      }else {
        const f=(tm-.16)*28/Math.max(1,z.from.length)
        if(f>=1)continue
        point(z.from,f,s.uv,z)
      }
      z.follow=tm>=0&&g.sale.newFans.includes(p.id)
      z.u+=foot*loc.side*loc.r*.09/cam.k;z.v+=foot*loc.r*.157/cam.k
    }else if(z.wait!==undefined){
      point(z.l,(z.wait+Math.sin(s.clock*.58+p.id)*6)/Math.max(1,z.l.length),s.uv,z)
    }else point(z.l,(p.phase+s.clock*p.rate)%1,s.uv,z)
    z.x=z.u*cam.k+cam.x+p.lane*cam.k*3
    z.y=z.v*cam.k+cam.y
    if(z.x< -size||z.x>cam.w+size||z.y<s.layout.nav||z.y>s.layout.by+size*.8)continue
    if(cam.k>1&&s.scene.hidden&&s.scene.hidden(z.u,z.v)&&!(b&&Math.abs(t-b.arrive)<.56))continue
    people.push(z)
 }
 if(opened&&!s.reveal){
    s.stall.x=loc.x;s.stall.y=loc.y-.085*loc.r
    people.push(s.stall)
    shop.ripple(c,loc,s.clock-s.broadcast)
 }
 if(detailed||active)people.sort((a,b)=>a.y-b.y)
 if(level<1){
   c.globalAlpha=1-level
   for(let j=0;j<2;j++){
     c.beginPath();let radius=j?2.15:3.12
     for(const v of people){if(v===s.stall||v.hot||v.fan)continue;c.moveTo(v.x+radius,v.y);c.arc(v.x,v.y,radius,0,6.28318531)}
     c.fillStyle=j?'#f8fff9':'#087565';c.fill()
   }
   c.globalAlpha=1
 }
 const tagged=[]
 for(const p of people){
   if(p===s.stall){shop.booth(s,c,loc);continue}
   const fan=p.follow||p.fan&&(!active||g.sale.notified||g.sale.hold)
   if(detailed&&s.images.atlas){
     c.globalAlpha=level
     const rad=(p.hot||fan)?size*1.14:size
     if(p.hot||fan)shop.shade(c,p.x,p.y,rad*.32,rad*.135,fan?'#ff5e86':'#ffe056')
     const type=p.p.id===92?3:p.p.id%4
     const n=((type*4+p.dir)*6)+Math.floor((s.clock*10+p.p.id)%6)
     c.drawImage(s.images.atlas,n%16*68,Math.floor(n/16)*68,68,68,p.x-rad/2,p.y-rad*.76,rad,rad)
     c.globalAlpha=1
   }
   if((p.hot||fan)&&level<1){
     c.globalAlpha=1-level;disk(c,p.x,p.y,5,'#fff8ca')
     disk(c,p.x,p.y,4,fan?'#f74e56':'#ffaa15');c.globalAlpha=1
   }
   if(fan)tagged.push(p)
 }
 for(const p of tagged){
   const y=p.y-(10+(size*.87-10)*level)
   box(c,p.x-19,y-8,38,17,8,'#bd254e')
   text(c,'♥ '+shop.idLabel(p.p.id),p.x,y+.4,11,cream)
 }
 if(active)shop.receipts(s,c,loc)
}
function flag(s,site,x,y,on,pace){
 const c=s.c,cam=s.cam
 const h=on?36:26
 const name=siteName(site.host.id,s.en)+(site.node!==site.host.node?(s.en?' area':'附近'):'')
 c.font='bold '+(on?15:12)+'px sans-serif'
 const key=(on?'on':'off')+name, measure=s.labelWidth||(s.labelWidth={})
 const w=measure[key]||(measure[key]=Math.ceil(c.measureText(name).width)+(on?52:37))
 const x0=clamp(x-w*.5,5,cam.w-w-5),y0=y-h-13
 let rect={x:x0,y:y0,w,h}
 if(!on){
   if(s.labels.some(q=>q.x+q.w+3>x0&&x0+w+3>q.x&&q.y+q.h+6>y0&&y0+h+6>q.y))return
   if(x0+w>cam.w-53&&y0+h>s.layout.base-168)return
 }
 s.labels.push(rect)
 const selected=s.dragging()&&s.drag.preview&&site.host.id===s.drag.preview.host.id
 const bg=on||selected?gold:cream
 stroke(c,x,y-h*.25-6,x,y,dark,2.4)
 disk(c,x,y,on?5:3.5,dark);disk(c,x,y,on?3.2:2,bg)
 box(c,x0,y0+3,w,h,Math.min(14,h/2),'rgba(11,55,42,.30)')
 box(c,x0-1.5,y0-1.5,w+3,h+3,Math.min(14,h/2)+1.5,on?dark:'#23675b')
 box(c,x0,y0,w,h,Math.min(14,h/2),bg)
 const mid=y0+h/2
 if(on)shop.sprite(c,s.images,s.g.deal,x0+2,mid-18,36,undefined,s.en)
 text(c,name,on?x0+40:x0+9,mid+.5,on?15:12,dark,true,'left')
 if(!on){
   for(let j=0;j<3;j++)box(c,x0+w-20+j*4.6,mid+1-j*3.2,3.1,4+j*3.2,1.3,j<pace?jade:'#cbdace')
 }
 s.hit('site:'+site.host.id,x0-2,y0-3,w+4,h+8)
}
function labels(s){
 const g=s.g,cam=s.cam,c=s.c,l=s.layout
 s.labels=[]
 if(g.status!=='plan')return
 if(cam.k>1.03&&!s.dragging()){
   const a=shop.anchor(s),k=a.r
   if(s.reveal&&s.liveArea){const r=s.liveArea;s.hit('site:'+g.site.host.id,r.x,r.y,r.w,r.h)}else if(a.y>l.bar&&a.y<l.base+12)s.hit('site:'+g.site.host.id,a.x-.6*k,a.y-.81*k,1.2*k,k)
   if(cam.k>1.32)return
 }
 const title=introBounds&&introBounds(s);if(title)s.labels.push(title)
 const all=[g.site].concat(s.ordered.filter(q=>q.host!==g.site.host))
 const dr=s.dragging()
 for(const site of all){
   const on=site===g.site,[x,y]=s.xy(site.node)
   if(on&&cam.k>1.03&&!dr)continue
   if(y<l.bar+43+(on?50:40)||y>l.base-3||x<2||x>cam.w-2)continue
   if(on&&title&&!dr&&x>title.x-50&&x<title.x+title.w+50&&y-52<title.y+title.h&&y>title.y)continue
   if(dr&&on){disk(c,x,y,5,dark);disk(c,x,y,3,gold);continue}
   flag(s,site,x,y,on,g.pace[site.host.id])
 }
 if(dr){
    const d=s.drag
    if(d.preview){
      const [x,y]=s.xy(d.preview.node)
      stroke(c,d.x,d.y,x,y,gold,2.7)
      disk(c,x,y,6.5,dark);disk(c,x,y,4.5,gold)
    }
    flag(s,d.preview||g.site,clamp(d.x,10,cam.w-10),Math.max(d.y-7,l.nav+48),true,0)
 }
}
module.exports={occupants,routeLayer,labels,populate}
