'use strict'
/* Campus Founder SUSTech | oblique campus renderer. Distances in m. All visible building
   contours are re-projected OSM vector features. No remote images or network. */
const A=22*Math.PI/180, C=Math.cos(A), S=Math.sin(A), F=.715
function project(x,z,cam){
 const u=C*x+S*z, v=F*(C*z-S*x)
 return cam ? [cam.x+u*cam.k,cam.y+v*cam.k] : [u,v]
}
function unproject(sx,sy,cam){
 let u=cam?(sx-cam.x)/cam.k:sx,v=(cam?(sy-cam.y)/cam.k:sy)/F
 return [C*u-S*v,S*u+C*v]
}
function initial(w,h){
 let k=Math.max(.23,Math.min(w/795,(h-(h>w?240:155))/1170))
 return {x:w*.5+307*k,y:h*.5-38-50*k,k,w,h}
}
function create(world){

 // Cache one set of tree sprites per lighting state. Small projected sprites
 // use a mip to avoid aliasing from sampling a 144 px crown at 3-6 pixels.
 const sprites=[]
 function draw(ctx,cam,slot){
  if(slot!==1&&slot!==2)slot=0
  if(!sprites[slot]){
   const source=makeAtlas(slot)||{}
   // Older base libraries can allocate a canvas but reject it as an image.
   // Check this once, before we have pushed any geometry state.
   if(source.full){
    try{ctx.drawImage(source.full.img,0,0,1,1,0,0,1,1)}
    catch(e){source.full=source.small=undefined}
   }
   sprites[slot]=source
  }
  const source=sprites[slot]
  paint(ctx,cam,slot,cam.k<1.15&&source.small||source.full)
 }
 return {draw,project,initial,unproject,hidden,occlusionClip}
}
module.exports={create,project,initial,unproject}


const map=require('./footprints')
const PI=Math.PI,TAU=2*PI
function rand(n){let i=n|0;return ()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}}
function box(p){
 let l=1e5,t=1e5,r=-1e5,b=-1e5
 for(let i=0;i<p.length;i+=2){l=Math.min(l,p[i]); r=Math.max(r,p[i]); t=Math.min(t,p[i+1]); b=Math.max(b,p[i+1])}
 return [l,t,r,b]
}
const xy=p=>p.map(e=>e*.1)
const surface=map.areas.map(([id,kind,a,aux])=>{const p=xy(a);return {p,id,kind,aux,box:box(p)}})
const ways=map.roads.map(([kind,bridge,w,a])=>{const p=xy(a);return {p,w:w*.1,kind,bridge,box:box(p)}})
const trees=map.trees.filter((t,index)=>{const keep=t[4]?0.84:t[2]>123?.87:.55
 if(((index*179+23)%521)/521>keep)return false;const x=(C*t[0]-S*t[1])*.1,z=(S*t[0]+C*t[1])*.1;return !(x>=-416&&x<=-395&&z>263&&z<361||x>15&&x<35&&z> -205&&z< -105)}).map(t=>({x:t[0]*.1,y:t[1]*.1,r:t[2]*.109,type:t[3],prio:t[4],zOrder:(t[5]||t[1])*.1}))
const blocks=map.buildings.map(([id,type,floor,height,a,roof])=>{
 const p=xy(a),b=box(p),h=height*.1
 const walls=[]
 for(let i=0;i<p.length;i+=2){
  const j=(i+2)%p.length, x=p[j],y=p[j+1],dx=p[i]-x,dy=p[i+1]-y
  if(dx<.001)continue
  let len=Math.sqrt(dx*dx+dy*dy)
  walls.push({x,y,len,a:dx/len,b:dy/len,d:y+dy*.5})
 }
 walls.sort((a,b)=>a.d-b.d)
 return {id,type,floor,h,p,roof,walls,box:b,d:id===77?475.7:(b[1]+b[3])*.5}
})
const scene=blocks.concat(trees).sort((a,b)=>(a.d===undefined?a.zOrder:a.d)-(b.d===undefined?b.zOrder:b.d))
function path(c,p,close,x,y){
 x=x||0;y=y||0
 c.moveTo(p[0]+x,p[1]+y)
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i]+x,p[i+1]+y)
 if(close)c.closePath()
}
function fill(c,k){c.fillStyle=k;c.fill()}
function pen(c,k,w){c.lineWidth=w;c.strokeStyle=k;c.stroke()}
function poly(c,p,k,edge,w){
 c.beginPath();path(c,p,true)
 if(k)fill(c,k)
 if(edge)pen(c,edge,w)
}
function rect(c,x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function disk(c,x,y,r,k){c.beginPath();c.arc(x,y,r,0,TAU);fill(c,k)}
function grad(c,x,y,u,v,a,b){
 const g=c.createLinearGradient(x,y,u,v)
 g.addColorStop(0,a);g.addColorStop(1,b);return g
}
function segment(c,x,y,ex,ey,k,w){
 c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);pen(c,k,w)
}
function oval(c,x,y,rX,rY,color){
 c.save();c.translate(x,y);c.scale(rX,rY);disk(c,0,0,1,color);c.restore()
}
// Procedural three-dimensional crowns. Sparse hemispherical leaf clusters are
// depth sorted and shaded once on an offscreen atlas, never once per player.
function blend(a,b,f){
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16)
 let rgb=0
 for(let i=0;i<24;i+=8)rgb|=(Math.round((x>>>i&255)*(1-f)+(y>>>i&255)*f))<<i
 return '#'+('000000'+rgb.toString(16)).slice(-6)
}
function makeAtlas(slot){
 const W=144,H=192
 let img
 try {
 if(typeof wx!=='undefined'&&typeof wx.createOffscreenCanvas==='function')img=wx.createOffscreenCanvas({type:'2d',width:W*4,height:H*3})
 else if(typeof document!=='undefined')img=document.createElement('canvas')
 else if(typeof OffscreenCanvas!=='undefined')img=new OffscreenCanvas(W*4,H*3)
 else return false
 img.width=W*4;img.height=H*3
 let c=img.getContext('2d')
 if(!c)return false
 const pal=[
 ['#155b4d','#25865b','#54b667','#95d558','#c1e876'],
 ['#116355','#298960','#63af5e','#a9d76a','#d3e784'],
 ['#176052','#26866c','#3daa81','#77d197','#b9e796'],
 ['#104d43','#1d745c','#3f9a62','#77c56b','#b4d971'],
 ['#2b7059','#45984e','#7abb4e','#addd55','#e0ee83'],
 ['#104e46','#267666','#36a377','#7ac288','#b5e187'],
 ['#24594d','#3e8054','#68af64','#80c679','#bfd881'],
 ['#426847','#6a9e42','#9bcc4b','#c3e15e','#f7f595'],
 ['#0e554f','#288968','#48ab78','#8fca68','#c4e785'],
 ['#24594f','#459057','#76b860','#aadc58','#cbef92'],
 ['#7c4b5c','#b05253','#e7745b','#fa9678','#ffd293'],
 ['#874640','#c87335','#f3aa42','#ffcf58','#ffec95']
 ]
 for(let j=0;j<12;j++){
  let p=pal[j]
  if(slot===0){
   p=p.map((s,i)=>blend(s,['#554248','#8f7238','#cda22d','#ffe245','#fffca8'][i],.27))
  }else if(slot===2){
   p=p.map((s,i)=>blend(s,['#1a1e55','#282451','#504075','#9f576f','#ff995c'][i],j%3===0?.85:.66))
  }
  const r=rand(90+j*8731)
  c.save()
  c.beginPath();c.rect(W*(j%4)+2,H*Math.floor(j/4)+2,W-4,H-4);c.clip();c.translate(W*(j%4)+72,H*Math.floor(j/4)+162)
  c.save();c.scale(1,.39)
  let sh=c.createRadialGradient(2,-1,5,2,-1,63)
  sh.addColorStop(0,'rgba(4,60,50,.68)');sh.addColorStop(.6,'rgba(13,76,61,.30)');sh.addColorStop(1,'rgba(13,76,61,0)')
  disk(c,2,-1,63,sh);c.restore()
  c.save();c.translate(24,8);c.scale(.73,.32)
  disk(c,2,-1,63,sh);c.restore()
  segment(c,0,0,0,-91,'#534d3c',11)
  segment(c,-3,-2,-3,-85,'#ac8a57',5)
  segment(c,0,-12,26,-60,'#765c3d',5)
  segment(c,-2,-20,-26,-65,'#886941',6)
  if(j===9){
   // Phoenix palms along the boulevards.
   for(let l=0;l<19;l++){
    const a=l*2.399,t=47+r()*21
    let x=Math.cos(a)*t,y=Math.sin(a)*t*.7
    c.beginPath();c.moveTo(0,-105);c.quadraticCurveTo(x*.6-y*.34,-163+y*.4,x,-92+y)
    c.quadraticCurveTo(x*.6+y*.3,-141+y*.48,0,-105);fill(c,p[1+l%3])
    c.beginPath();c.moveTo(0,-105);c.quadraticCurveTo(x*.6-y*.03,-157+y*.45,x,-92+y);pen(c,p[4],1.5)
   }
  }else{
   c.save();c.translate(0,-92)
   const g=c.createRadialGradient(-29,-44,7,0,0,68)
   g.addColorStop(0,p[4]);g.addColorStop(.53,p[2]);g.addColorStop(.86,p[1]);g.addColorStop(1,p[0])
   c.scale(1,1.05)
   disk(c,0,0,54,g)
   let buds=[]
   for(let k=0;k<29;k++){
    let theta=k*2.4,rv=Math.sqrt(r())*.91,x=rv*Math.cos(theta),y=rv*Math.sin(theta),z=Math.sqrt(1-rv*rv)
    let radius=10+9*r()
    buds.push({x:x*51,y:y*51+3,z,f:Math.min(1,.36-.35*x-.38*y+.25*z),radius})
   }
   buds.sort((a,b)=>a.z-b.z)
   for(const q of buds){
    let f0=Math.max(.01,Math.min(.99,q.f+r()*.17-.085)),i=f0*3.9|0
    disk(c,q.x,q.y,q.radius,p[i])
    disk(c,q.x-3,q.y-4,q.radius*.73,p[Math.min(i+1,4)])
    if(i>=2)disk(c,q.x-8,q.y-8,q.radius*.29,'rgba(255,252,183,.22)')
   }
   c.restore()
  }
  c.restore()
 }
 let small=null
 try{
  let m
  if(typeof wx!=='undefined'&&typeof wx.createOffscreenCanvas==='function')m=wx.createOffscreenCanvas({type:'2d',width:144,height:144})
  else if(typeof document!=='undefined')m=document.createElement('canvas')
  else if(typeof OffscreenCanvas!=='undefined')m=new OffscreenCanvas(144,144)
  if(m){
   m.width=144;m.height=144
   const sc=m.getContext('2d')
   sc.drawImage(img,0,0,576,576,0,0,144,144)
   small={img:m,w:36,h:48}
  }
 }catch(ignored){}
 return {full:{img,w:144,h:192},small}
 }catch(e){return false}
}
function crown(c,item,atlas,quality,slot){
 const {x,y,r,type}=item
 if(atlas){
  let w=r*1.19,h=w*1.79
  c.drawImage(atlas.img,atlas.w*(type%4),atlas.h*Math.floor(type/4),atlas.w,atlas.h,x-.5*w,y-h*.855,w,h)
 }else{
  disk(c,x+r*.16,y-r*.15,r*.42,'rgba(28,89,68,.28)')
  rect(c,x-r*.06,y-r,r*.12,r,'#65573e')
  disk(c,x,y-.81*r,r*.53,slot===2?'#463858':'#27825d')
  disk(c,x-r*.07,y-r*.94,r*.436,type===10?'#fb8466':slot===2?'#79416e':type%2?'#70bb60':'#4fac70')
  if(quality>0)disk(c,x-r*.16,y-r*1.08,r*.244,type===10?'#ffca8a':slot===2?'#df885b':'#adcf68')
 }
}

const solid=map.occlusion.map(a=>{
 let p=xy(a)
 for(let i=1;i<p.length;i+=2)p[i]*=F
 return {p,b:box(p)}
})
function occlusionClip(c,cam){
 const {w,h,x,y,k}=cam
 c.beginPath()
 c.moveTo(0,0);c.lineTo(0,h);c.lineTo(w,h);c.lineTo(w,0);c.closePath()
 for(const {b,p} of solid){
  if(x+k*b[0]>w||y+k*b[1]>h||x+k*b[2]<0||y+k*b[3]<0)continue
  c.moveTo(x+p[0]*k,y+p[1]*k)
  for(let i=2;i<p.length;i+=2)c.lineTo(x+p[i]*k,y+p[i+1]*k)
  c.closePath()
 }
 c.clip()
}
function hidden(u,v){
 let inside=false
 for(let i=0;i<solid.length;i++){
  const f=solid[i],b=f.b
  if(u<b[0]||u>b[2]||v<b[1]||v>b[3])continue
  const p=f.p
  for(let j=0,k=p.length-2;j<p.length;k=j,j+=2){
   if((p[j+1]>v)!==(p[k+1]>v)&&u<(p[k]-p[j])*(v-p[j+1])/(p[k+1]-p[j+1])+p[j])inside=!inside
  }
 }
 return inside
}


function turf(c,feat,q){
 const {id,p,kind,aux}=feat
 if(id===2){
  poly(c,p,'#db6753','#fff1cf',1.2)
  c.save()
  c.translate(aux[0]*.1,aux[1]*.1);c.rotate(aux[4]*.001)
  for(let i=0;i<8;i++){
   let r=45-i*1.28
   c.beginPath();c.moveTo(-41,-r);c.lineTo(41,-r)
   c.arc(41,0,r,-PI*.5,PI*.5)
   c.lineTo(-41,r);c.arc(-41,0,r,PI*.5,PI*1.5)
   if(i===7)fill(c,'#4EAF79');pen(c,'#ffe8d7',q>0?.31:.52)
  }
  for(let i=0;i<8;i++)rect(c,38-i*1.15,35+i*1.32,6,.51,'#fff9dc')
  c.restore();return
 }
 const isField=kind==='field'
 poly(c,p,isField?'#50bb70':id===20||id===21?'#40a4a0':id%3===1?'#eb855e':'#5095af','#f9f1d4',1)
 if(aux.length===0||p.length>12)return
 const w=aux[2]*.1,h=aux[3]*.1
 c.save();c.translate(aux[0]*.1,aux[1]*.1);c.rotate(aux[4]*.001)
 if(isField){
  for(let j=0;j<10;j+=2)rect(c,w*(-.5+j*.1),-h*.5,w*.1,h,'#6ac56e')
 }
 c.strokeStyle='#fbfce7';c.lineWidth=isField?.61:.37
 c.strokeRect(1-w*.5,1-h*.5,w-2,h-2);c.strokeRect(0,1-h*.5,.1,h-2)
 if(q>0||isField){
  c.beginPath();c.arc(0,0,h*.124,0,TAU);c.stroke()
  for(let f=-1;f<=1;f+=2){
   let x=f*(w*.5-1)
   c.strokeRect(x,-h*.26,-f*w*.144,h*.52)
   if(isField){
    c.strokeRect(x,-h*.122,-f*w*.062,h*.244)
    c.strokeRect(x,-h*.061,f*1.7,h*.122)
    if(q>1){
     segment(c,x,-h*.062,x,-h*.062-2.7,'#fff',.44)
     segment(c,x,h*.062,x,h*.062-2.7,'#fff',.44)
     segment(c,x,-h*.062-2.7,x,h*.062-2.7,'#fff',.44)
    }
   }
  }
 }
 c.restore()
}
function bridge(c,road,q){
 const {p,w}=road
 c.beginPath();path(c,p,false,3,5);pen(c,'rgba(26,75,77,.27)',w+2.5)
 c.beginPath();path(c,p);pen(c,'#717f7e',w+2.2);pen(c,'#fffaec',w+1.4);pen(c,road.kind==='path'?'#e2bb8d':'#c6bdae',w-.6)
}
function drawRoads(c,roads,q,night){
 const values=night?{avenue:['#656179','#897b89','#4c506b'],road:['#836b84','#ae8690','#5d5977'],path:['#976e85','#c68884','#d6958c']}:{avenue:['#a2aaa6','#f6eddb','#6b858c'],road:['#afb99c','#f5e8cf','#879c9d'],path:['#b5c09f','#eaddb9','#f9e7c6']}
 const grouped={avenue:[],road:[],path:[]},bridges=[]
 if(q===0){c.lineCap='butt';c.lineJoin='bevel'}
 for(let i=0;i<roads.length;i++){
  let road=roads[i]
  if(road.kind==='stream')continue
  if(road.bridge)bridges.push(road)
  else grouped[road.kind].push(road)
 }
 for(const kind of ['path','avenue','road']){
  const list=grouped[kind]
  if(!list.length)continue
  const w=list[0].w, colors=values[kind]
  c.beginPath()
  for(let j=0;j<list.length;j++)path(c,list[j].p)
  if(q>0)pen(c,colors[0],w+(kind==='path'?.9:4))
  if(kind!=='path')pen(c,colors[1],w+2.8)
  pen(c,colors[2],q<1?w+1:w)
  if(q>0&&kind!=='path'&&c.setLineDash){
   c.setLineDash([3.1,3.15]);pen(c,kind==='avenue'?'#fff6b9':'#fffdf3',.48);c.setLineDash([])
  }
 }
 c.lineCap='butt';for(let i=0;i<bridges.length;i++)bridge(c,bridges[i],q);c.lineCap='round';c.lineJoin='round'
}
function water(c,feat,q,slot){
 const [x,y,x1,y1]=feat.box
 const p=feat.p
 const stream=feat.kind==='stream'
 const base=slot===2?'#394b87':slot===0?'#258e9d':'#179cb5', wave=slot===2?'#a684aa':slot===0?'#70cdb9':'#3cd3ce'
 const w=stream?feat.w:0
 c.beginPath();path(c,p,!stream)
 pen(c,slot===2?'#655c88':'#71ae7a',w+11);pen(c,slot===2?'#cf8988':'#e7daae',w+6.8);pen(c,slot===2?'#806c8f':'#82cbae',w+4.3)
 if(stream){
  pen(c,base,w+1.2);pen(c,wave,w-3)
  if(q>0){
   c.beginPath();path(c,p,false,.1,1.9);pen(c,slot===2?'#8177a9':'#39b8c0',w*.46)
  }
  return
 }
 const sea=grad(c,x,y,x1,y1,wave,base)
 fill(c,sea);pen(c,slot===2?'#5d5688':'#1e9697',1.4)
 c.save();c.clip()
 if(q>0){
  c.beginPath();path(c,p,true,3,5);pen(c,'rgba(12,111,109,.26)',8)
  c.beginPath();path(c,p,true,2,3);pen(c,'rgba(3,111,126,.22)',5)
 }
 const r=rand(feat.id*983)
 const n=Math.min(q>0?220:28,Math.floor((x1-x)*(y1-y)*.0035))
 c.beginPath()
 for(let i=0;i<n;i++){
  const dx=x+(x1-x)*r(),dy=y+(y1-y)*r(),s=.85+5*r()
  c.moveTo(dx,dy);c.lineTo(dx+s,dy)
  if(i%3===1){c.moveTo(dx+s*.3,dy+.76);c.lineTo(dx+s*.6,dy+.76)}
 }
 pen(c,'rgba(211,255,237,.64)',q>1?.39:.69)
 c.restore()
}
function transp(c,obj,flag,q){
 const [X,Y,A,N]=obj
 const x=X*.1,y=Y*.1
 c.save();c.translate(x,y);c.rotate(A*.001)
 if(flag===1){
  let len=N*.1
  for(let y=1-len*.5;y<len*.5-.85;y+=1.18)rect(c,-1.85,y,3.7,.68,'#fffcef')
 }else{
  const k=['#e4674d','#fff3d4','#467ea7','#fff5ee','#ffba4a','#e2ebdf'][N]
  rect(c,-1.7,-.46,4.6,2.35,'rgba(35,62,76,.37)')
  rect(c,-2.26,-1.06,4.52,2.09,k)
  rect(c,-1.83,-.9,3.14,1.8,'#30616c')
  rect(c,-1.33,-.85,1.92,1.7,k)
  if(q>2){rect(c,1.76,-.88,.51,.43,'#ffe995');rect(c,1.76,.46,.51,.43,'#ffe995')}
 }
 c.restore()
}


const exteriors=[
 ['#fff1d9','#eaebdd','#f3e8d0','#fbe5d1','#faf5e5'],
 ['#c7b9a8','#e68961','#f0a677','#f9ddbc','#cc7355'],
 ['#e8e0ca','#f7e6cf','#f5e2c9','#e8ece0','#eac8ab'],
 ['#f3e6d2','#f4e3cc','#d6ede0','#efe5c8','#e4d3c2'],
 ['#fff6de','#ecf1e4','#eeefd8','#e6f4f4','#f1ecda']
]
function shadow(c,b,q,sun){
 const p=b.p
 const x=b.h*sun[0],y=b.h*sun[1]
 // Project entire silhouette as a single filled path. Occlusion near the foot
 // and a soft secondary offset keep narrow bridges separate from ground level.
 if(q>0)c.beginPath()
 path(c,p,true,x,y)
 for(let i=0;i<p.length;i+=2){
  const j=(i+2)%p.length
  if((p[j]-p[i])*y-(p[j+1]-p[i+1])*x<=0)continue
  c.moveTo(p[i],p[i+1]);c.lineTo(p[j],p[j+1]);c.lineTo(p[j]+x,p[j+1]+y)
  c.lineTo(p[i]+x,p[i+1]+y);c.closePath()
 }
 if(q>0)fill(c,sun[0]<0?'rgba(33,33,86,.42)':sun[0]>.5?'rgba(103,69,57,.32)':'rgba(29,79,81,.28)')
 if(q>0){
  c.beginPath();path(c,p,true,1.3,1.5)
  pen(c,'rgba(25,69,76,.09)',6.5);pen(c,'rgba(19,67,68,.17)',3.6)
 }
}
function wall(c,b,w,q,night,slot){
 const {a,len:L}=w,H=b.h,n=b.floor
 if(q===0&&a*L<2.45){
  const u=w.x,v=w.y-H,dy=w.b*L
  c.beginPath();c.moveTo(u,v);c.lineTo(u+L*a,v+dy);c.lineTo(u+L*a,v+dy+H);c.lineTo(u,v+H);c.closePath()
  fill(c,night?'#6e5270':w.b<0?'#647a8c':'#a2ad9c')
  return
 }
 c.save();c.transform(a,w.b,0,1,w.x,w.y-H)
 const bright=w.b*(night?-.88:.88)-a*.32
 const lit=bright>-.15
 const dormPanel=b.id>=12&&b.id<=17||b.id===77
 const skin=night?(lit?'#f6a77b':'#9b7a8c'):dormPanel?'#f8f1e2':exteriors[b.type][b.id%5]
 rect(c,0,0,L,H,skin)
 let dorm=b.type===1||b.type===2,glass=b.type===4
 const win=dormPanel&&!night?(lit?'#547a7d':'#344d5b'):night?(lit?'#416478':'#3f637a'):(lit?glass?'#4ba1a6':'#528587':glass?'#377381':'#427488')
 const dark=lit?'#2e6667':'#2b5669'
 let dy=H/n
 if(q===0){
  if(L>1.8&&L*a>1.2){
   c.fillStyle=night?'#4e4b6c':win
   const th=(dorm?.52:.67)*dy
   for(let j=0;j<n;j++)c.fillRect(.5,j*dy+.62,L-1,th)
   if(night&&L>3){
    c.fillStyle='#ffdb76'
    for(let j=b.id%2;j<n;j+=2)c.fillRect(.5+L*.04*(j%4),j*dy+.68,L*.66,th)
   }
  }
  if(!lit&&!night)rect(c,0,0,L,H,'rgba(39,53,96,.37)')
  c.restore()
  return
 }
 if(L>1.8){
  if(L*a<1.3){
   rect(c,0,.85,L,H-.85,win)
  }else{
   const pil=b.id===77||b.id===4, columns=Math.max(1,Math.round(L/(pil?2.5:glass?4.4:dorm?3.3:5.7)))
   const gutter=Math.min(.8,L*.092)
   const dx=(L-2*gutter)/columns
   const detail=q>=2&&a>.18
   for(let j=0;j<n;j++){
    const top=j*dy+.61,ht=dy*(glass?.81:dorm?.58:.68)
    rect(c,gutter,top,L-2*gutter,ht,win)
    if(dormPanel&&q>0){
     for(let i=0;i<columns;i++)if(b.id===77?i%3!==2:i%4<=1){
      rect(c,gutter+dx*i,top,dx*.84,ht,'#b65a41')
      if(q>1)rect(c,gutter+dx*i,top+.18,dx*.81,.4,'#cc7965')
     }
    }
    if(detail){
     rect(c,gutter,top,L-2*gutter,ht*.24,dark)
     if(detail){
      rect(c,gutter,top+ht*.67,L-2*gutter,ht*.12,'rgba(184,224,210,.4)')
      rect(c,gutter,top+ht,L-2*gutter,.19,'#fff4dc')
      rect(c,gutter,top+ht+.20,L-2*gutter,.18,'rgba(58,50,41,.17)')
     }
    }
    if(night){
     const s=(Math.sin(j*523+b.id)*1223)|0
     if(q===1){
      if((s&3)!==0)rect(c,gutter,top,dx*Math.max(1,columns*.58),ht,'#ffcb66')
     }else{
      c.fillStyle=j%2?'#ffd552':'#fff2ac'
      for(let i=0;i<columns;i++)if((i*i+3*i+Math.abs(s+i*1477))%11<5)
       c.fillRect(gutter+dx*i+.07,top+.20,dx-.21,ht-.20)
     }
    }
   }
   if(q>0&&a>.1){
    let wid=pil?.65:glass?.32:dorm?.73:.55
    for(let i=1;i<columns;i++){
     const x=gutter+i*dx
     rect(c,x-wid*.42,.5,wid,H-.5,pil?'#ecc797':skin)
     if(detail){
      rect(c,x+wid*.58,.5,.22,H-.5,'rgba(20,57,66,.30)')
      rect(c,x-wid*.5,.5,.15,H-.55,'#fff6d9')
     }
    }
    if(detail&&dx>2){
     c.fillStyle=glass?'#b9d6c8':dark
     for(let i=0;i<columns;i++){
      const x=gutter+(i+.5)*dx
      for(let j=0;j<n;j++)c.fillRect(x,.67+j*dy,.14,dy*(glass?.79:.56))
     }
    }
    if(detail&&L>12&&H>11){
     const x=L*.5-3.7
     rect(c,x,H-4.1,7.4,4.1,'#3c666d')
     rect(c,x+3.5,H-3.3,.26,3.3,'#ffffe6')
     rect(c,x-.7,H-4.3,8.8,.72,'#e7bc86')
     rect(c,x-.9,H-4.3,9.2,.28,'#fff4d0')
    }
   }
  }
 }
 if(!night&&bright<.45)rect(c,0,0,L+.2,H,'rgba(34,61,95,'+Math.min(.56,(.46-bright)*.39).toFixed(2)+')')
 if(q>=1){
  rect(c,0,0,L,.72,'rgba(25,68,80,.27)')
  rect(c,0,H-.57,L,.57,'#49676e')
  if(q>=2&&L>9){
   const band=grad(c,0,0,0,H,'rgba(255,237,197,.13)','rgba(9,45,73,.26)')
   rect(c,0,0,L,H,band)
  }
 }
 c.restore()
}
function machinery(c,detail,height,q){
 const [x,y,L,W,theta,type]=detail
 const w=L*.1,h=W*.1
 c.save();c.translate(x*.1,y*.1-height);c.rotate(theta*.001);c.translate(-w*.5,-h*.5)
 if(type===4){ // Yidan green roof courts
  rect(c,0,0,w,h,'#d3bb93');rect(c,3,3,w-6,h-6,'#c5ae89')
  rect(c,4.8,4.8,w-9.6,h-9.6,'#a2c77c')
  for(let j=0;j<4;j++)rect(c,6+j*10,6,5,h-12,'#acce77')
  if(q>0){
   rect(c,0,h*.49,w,1.4,'#f4dbc4')
   rect(c,.49*w,0,1.3,h,'#f4dbc4')
   for(let j=0;j<6;j++){
    const xx=w*.16+j*w*.135
    for(const yy of [5.5,h-5.5]){
     disk(c,xx+.65,yy+.5,2.5,'rgba(45,95,52,.24)');disk(c,xx,yy,1.75,'#4e995f')
     disk(c,xx-.44,yy-.45,1.42,'#77bb64')
    }
   }
  }
 }else if(type===3){
  rect(c,0,0,w,h,'#c7d9d0')
  for(let k=0;k<9;k++)for(let j=0;j<5;j++){
   let X=k*w/9+2,Y=j*h/5+2
   poly(c,[X,Y+2,X+2,Y-1,X+4,Y+2],'#4f8590')
   poly(c,[X,Y+2,X+2,Y-1,X+.5,Y-1],'#97c7c7')
  }
 }else if(type===5){
  rect(c,0,0,w,h,'#dde2d2')
  for(let i=0;i<12;i++){
   rect(c,w*i/12,0,w/22,h,i%3?'#fffdf0':'#b7dddf')
   rect(c,w*i/12,0,.5,h,'#83a8af')
  }
 }else{
  let col=type===0?'#f7efe0':type===1?'#6ba5ae':'#b6bfba'
  rect(c,.78,1,w,h,'rgba(30,75,72,.18)')
  rect(c,0,0,w,h,'#879896')
  rect(c,0,-.7,w,h,col)
  if(q>0){
   let cnt=type===1?6:type===2?4:2
   for(let k=1;k<cnt;k++)rect(c,w*k/cnt,-.7,.28,h,'rgba(255,255,237,.77)')
   if(type===1)rect(c,0,h*.5-.7,w,.44,'#eef6e5')
   else if(type===0){
    for(let j=0;j<2;j++){
     const xx=w*(.24+j*.5),yy=h*.5-.7
     disk(c,xx,yy,Math.min(1.8,h*.32),'#b1beb6')
     disk(c,xx,yy,Math.min(1.33,h*.23),'#879c9a')
     if(q>1)disk(c,xx,yy,.52,'#e4e7cc')
    }
   }
  }
 }
 c.restore()
}
function building(c,b,q,night,atlas,slot){
 if(b.id===77)return
 if(b.id===11){seats(c,q,night);return}
 const {id,type,h,p,roof,walls}=b

 for(let j=0;j<walls.length;j++)wall(c,b,walls[j],q,night,slot)
 if(id===0){frontStudy(c,b,q,night,atlas,slot);return}
 if(id>=18&&id<=21){terrace(c,b,q,night);return}
 const lakeside=id>=12&&id<=17
 const col=night?(type===1?'#f2a886':type===2?'#ca978d':type===3?'#bb8a8b':id===77?'#fbbc84':'#edb9a3'):lakeside?'#dedfd9':type===1?'#f7dfc2':type===2?'#ebe4d0':type===3?'#e9cfaa':id===77?'#dfded2':'#fcf2df'
 c.beginPath();path(c,p,true,0,-h);fill(c,col)
 if(q>0){
  c.save();c.clip()
  c.beginPath();path(c,p,true,1.1,-h+.9);pen(c,'rgba(62,74,78,.19)',1.1)
  c.restore()
 }
 c.beginPath();path(c,p,true,0,-h);pen(c,night?'#ffc292':'#fffdf0',q>0?.92:1.18)
 if(lakeside&&q>0){
  c.save();c.clip()
  c.beginPath()
  for(let i=-470;i<-245;i+=3.4){c.moveTo(i,0);c.lineTo(i+60,300)}
  pen(c,'rgba(40,57,69,.11)',.33)
  c.restore()
 }
 if(q===0){
  c.fillStyle=night?'#7d6d86':'#cbbfae'
  for(let j=0;j<roof.length;j++){
   const t=roof[j];if(t[5]>2)machinery(c,t,h,q)
   else{c.fillRect(t[0]*.1-4,t[1]*.1-h-2.1,8,4.2)}
  }
 } else{
  for(let j=0;j<roof.length;j++)machinery(c,roof[j],h,q)
 }
}

// Three location studies from the local Campus Walk preview and street views.
// Rendered in orthographic local metres to keep small details sharp on pinch.
function local(c){c.save();c.transform(C,-S,S,C,0,0)}
function uv(x,z){return [C*x+S*z,C*z-S*x]}
function strip(c,x,z,w,h,step,col){
 c.beginPath()
 for(let i=step;i<h;i+=step){c.moveTo(x,z+i);c.lineTo(x+w,z+i)}
 pen(c,col,.22)
}
function axisTree(c,x,z,r,t,atlas){
 const p=uv(x,z)
 crown(c,{x:p[0],y:p[1],r,type:t},atlas,2)
}
function libraryFront(c,q,atlas,night){
 // Pool, glazed pedestrian crossings, cream pavers and the avenue of trees.
 local(c)
 let g=grad(c,-415,315,-395,315,'#cec4aa','#fff6da')
 rect(c,-418,267,24,90,g)
 if(q>0){
  rect(c,-417.2,350.9,22.4,20,night?'#b97e73':'#d8c4a9')
  strip(c,-417.2,350.9,22.4,20,2.8,night?'#dda983':'#f4ece0')
  rect(c,-418,267,24,89,g)
 }
 if(q>0)strip(c,-418,268,24,88,2.1,'rgba(125,129,115,.24)')
 rect(c,-411.3,268.6,8.9,87.2,'#f5f4e1')
 rect(c,-410.8,269,8.1,86,'#286986')
 rect(c,-410.55,270,7.7,84.8,grad(c,-411,317,-403,317,'#39aec1','#337ca1'))
 for(let i=0;i<6;i++){
  let z=272+14.6*i
  rect(c,-408.1,z+1.65,3.8,8.7,'#efdec4')
  rect(c,-407.7,z+1.85,3.1,8.2,'#8fbc60')
  if(q>0)for(let j=0;j<3;j++){
   disk(c,-406.6,z+2.7+j*3,.91,'#537e4f')
   disk(c,-406.9,z+2.3+j*3,.64,'#a3ce66')
  }
  rect(c,-413,z-1,12,2.55,'rgba(35,64,61,.33)')
  rect(c,-413,z-1.65,12,2.54,'#f7f7e9')
  if(q>0)segment(c,-413,z-1.58,-401,z-1.58,'#949f9c',.28)
 }
 if(q>=1){
  for(let i=0;i<5;i++){
   const x=-415.3,z=281+i*15.1
   rect(c,x+.42,z+.85,1.2,3.8,'rgba(45,56,76,.42)')
   rect(c,x,z,1.1,3.8,'#955c43')
   rect(c,x,z,.19,3.8,'#f6d790')
  }
 }
 c.restore()
 for(let i=0;i<7;i++)axisTree(c,-399,273+i*12,6.7,i%5,atlas)
}
function lakesideFront(c,q,atlas){
 // The court between Lakeside 3 and 4, including red brick stripes.
 local(c)
 const p=[-420,-28,-404,-54,-347,-50,-337,-32,-358,-12,-382,-6,-415,-7]
 c.beginPath();path(c,p,true);c.clip()
 rect(c,-428,-60,103,61,'#d39a79')
 if(q>=0){
  strip(c,-425,-58,95,56,1.4,'#efd1aa')
  c.beginPath()
  for(let i=-425;i<-325;i+=4){c.moveTo(i,-58);c.lineTo(i,-3)}
  pen(c,'#b97c64',.23)
  segment(c,-404,-39,-339,-28,'#8a6d5e',4)
  segment(c,-404,-39,-339,-28,'#fce0ac',.34)
  for(let j=0;j<3;j++){
   rect(c,-395+j*10,-34+j*1.7,2.5,5,'#f8d9bb')
   rect(c,-394.7+j*10,-33.7+j*1.7,1.9,4.4,'#6f9d52')
  }
 }
 c.restore()
 for(let i=0;i<3;i++)axisTree(c,-394+i*10,-32+i*1.7,6,i+2,atlas)
}
function seats(c,q,night){
 local(c)
 // Three banks of tiered concrete seating, with repeated coloured benches.
 const zsegs=[[-202,-171],[-156,-127],[-122,-106]]
 rect(c,16.8,-205,15.6,102,'#d8d1b8')
 for(let b=0;b<zsegs.length;b++){
  const a=zsegs[b],z=a[0],h=a[1]-z
  for(let i=0;i<7;i++){
   let x=17.1+i*1.82
   rect(c,x,z,1.79,h,i%2?'#bdb8ae':'#ddd3c2')
   rect(c,x,z,.51,h,'#888c8a')
   if(q>=0&&i!==3){
    rect(c,x+.33,z+.69,.89,h-1.38,i%2?'#799bae':'#a67d70')
    if(q>1)strip(c,x+.33,z+.74,.88,h-1.51,1.31,'#f2e0c7')
   }
  }
 }
 c.restore()
 for(const [x,z] of [[38,-246],[120,-242],[34,-85],[124,-88]]){
  const [u,v]=uv(x,z)
  segment(c,u,v,u+12.2,v+4.1,'rgba(47,84,89,.24)',1.2)
  segment(c,u,v,u,v-23,'#596d79',1.18)
  rect(c,u-4.9,v-26,9.8,4.8,'#39505b')
  rect(c,u-4.9,v-26,9.8,.62,'#f6f0db')
  if(night&&c.createRadialGradient){
   const g=c.createRadialGradient(u,v-24,1,u,v-24,16)
   g.addColorStop(0,'rgba(255,249,199,.89)');g.addColorStop(1,'rgba(255,243,167,0)')
   disk(c,u,v-24,16,g)
  }
  if(q>=0)for(let j=0;j<4;j++)for(let i=0;i<2;i++)
    disk(c,u-3.27+j*2.2,v-24.4+1.9*i,.75,night?'#fffccd':'#c5e2df')
 }
}
function terrace(c,b,q,night){
 // A continuous red canopy along the lakeshore.
 const t=b.p,h=b.h
 c.beginPath();path(c,t,true,0,-h)
 fill(c,'#db7662');pen(c,'#f3eee0',.88)
 if(q>0){
  c.save();c.clip()
  c.beginPath();path(c,t,true,1.25,-h+1.9);pen(c,'#c55e4f',1.4)
  c.restore()
 }
}


// The two sloping towers and double arcades of SUSTech Center. Roof vertices
// are simplified measurements from Campus Walk's preview mesh. The figures
// below use world east/south metres and elevation relative to the public walk.
function survey(points){
 const roof=[],foot=[],sides=[]
 for(const t of points){
  const u=C*t[0]+S*t[1],v=C*t[1]-S*t[0]
  foot.push(u,v);roof.push(u,v-t[2])
 }
 for(let i=0;i<foot.length;i+=2){
  const j=(i+2)%foot.length,dx=foot[j]-foot[i],dy=foot[j+1]-foot[i+1]
  if(dx<=.05)continue
  const u=foot[i],v=foot[i+1],a=roof[i+1],b=roof[j+1]
  sides.push({u,v,a,b,dx,dy,len:Math.hypot(dx,dy),d:v+dy*.5})
 }
 return {foot,roof,sides:sides.sort((a,b)=>a.d-b.d)}
}
const eastTower=survey([[-454,285,23.4],[-454,295,24.4],[-452,304,25.3],[-448,311,25.9],[-430,334,28.2],[-424,334,28.2],[-424,265,21.4],[-443,256,20.6],[-453,277,22.7]])
const westTower=survey([[-516,308,26.6],[-530,325,24.9],[-532,332,24.3],[-534,338,23.7],[-535,345,22.9],[-535,368,20.7],[-518,377,19.7],[-517,340,23.4],[-514,333,24.2],[-500,315,25.9]])
const northTower=survey([[-505,284,10.6],[-490,298,10.6],[-478,286,10.6],[-461,249,10.6],[-472,243,10.6]])
const southTower=survey([[-511,381,10.7],[-490,393,10.7],[-477,394,10.7],[-433,371,10.7],[-438,361,10.7],[-456,372,10.7],[-456,354,10.7],[-504,355,10.7],[-505,375,10.7]])
function terracePath(c,tower,base,q,night,wing){
 const {roof,sides}=tower,glass=night?'#55466b':'#255068',white=night?'#ebb7a7':'#fff9eb'
 for(const face of sides){
  const {u,v,a,b,dx,dy,len}=face
  const bottom=v-base
  const shadowed=dy<-.6
  const red=night?'#9f4c50':shadowed?'#a0412d':'#cc573b'
  poly(c,[u,a,u+dx,b,u+dx,bottom+dy,u,bottom],glass)
  if(wing){
   // A continuous dark curtain wall with full-height terracotta fins.
   const blank=wing===1&&dx<7&&len<7||wing===2&&len>14&&dy<3
   const count=Math.max(2,Math.round(len/(blank?1.5:wing===1?2.4:2.05)))
   for(let i=0;i<count;i++){
    const t=(i+.055)/count,f=(i+.92)/count,x=u+dx*t,xx=u+dx*f
    const y=a+t*(b-a),yy=a+f*(b-a),z=bottom+t*dy,zz=bottom+f*dy
    if(!blank){
     poly(c,[x,y,xx,yy,xx,zz,x,z],red)
     if(q>0){
      const L=(i%2?.27:.41)*(z-y),L2=(i%2?.27:.41)*(zz-yy)
      poly(c,[x,y+L,xx,yy+L2,xx,yy+L2+1.13,x,y+L+1.13],night&&i%3?'#ffcf6b':'#2e3c47')
      if(q>=2&&z-y>11){
       poly(c,[x,y+L+4.62,xx,yy+L2+4.62,xx,yy+L2+5.61,x,y+L+5.61],night&&i%3!==2?'#ffce7f':'#243443')
      }
      segment(c,x,y,x,z,shadowed?'#702f30':'#8b3c30',.25)
      if(wing===2)segment(c,xx-.15,yy,xx-.15,zz,'#feb18b',.19)
     }
    }else if(q>0){
     segment(c,x,y,x,z,night?'#e29c84':'#76a7ad',.25)
    }
   }
   if(blank&&q>0){
    for(let j=0;j<4;j++)segment(c,u,bottom-j*3.54,u+dx,bottom+dy-j*3.54,'#759699',.23)
   }
  }else{
   if(q>0){
    const n=Math.max(1,Math.floor(len/2.7))
    for(let i=0;i<n;i++){
     const t=(i+.15)/n
     segment(c,u+dx*t,a+(b-a)*t,u+dx*t,bottom+dy*t,i%4?'#82999b':'#b65837',i%4?.22:1.25)
    }
   }
   segment(c,u,bottom-4,u+dx,bottom+dy-4,white,.52)
  }
  if(q>=1&&wing&&dx>3){
   const dim=grad(c,u,a,u,bottom,'rgba(253,241,193,.12)','rgba(19,36,56,.30)')
   poly(c,[u,a,u+dx,b,u+dx,bottom+dy,u,bottom],dim)
  }
  segment(c,u,bottom,u+dx,bottom+dy,shadowed?'#849899':'#e0d7c6',.85)
  segment(c,u,a,u+dx,b,white,.66)
 }
 poly(c,roof,night?'#e3ac9c':wing===2?'#f0ece2':'#f9f6e9','#ffffef',.52)
 if(q>0&&wing){
  c.save();c.clip()
  c.beginPath()
  for(let i=-415;i<-190;i+=2.3){c.moveTo(i,345);c.lineTo(i+82,558)}
  pen(c,night?'#b66d6b':'#bfc7c5',.25)
  c.restore()
 }
}
function arcade(c,p,h,night,q){
 // Vertical columns, two concrete decks and a cantilevered rail.
 c.lineJoin='round'
 if(q>0){
  c.beginPath()
  for(let i=2;i<p.length;i+=2){
   let x=p[i-2],y=p[i-1],dx=p[i]-x,dy=p[i+1]-y,n=Math.ceil(Math.hypot(dx,dy)/7.9)
   for(let j=0;j<n;j++){
    const f=j/n,u=x+dx*f,v=y+dy*f
    c.moveTo(u,v-2);c.lineTo(u,v-h)
   }
  }
  pen(c,night?'#d5a28b':'#f3eadd',.81)
 }
 c.beginPath();path(c,p,false,0,-h+.96)
 pen(c,night?'#715474':'#7c9395',3.35)
 c.beginPath();path(c,p,false,0,-h);pen(c,night?'#f4ba9d':'#f7f7ef',3.45)
}
const walkways=[
 [[-536,367],[-536,316],[-527,305],[-473,241],[-421,261],[-421,371],[-479,399],[-490,398],[-536,373]],
 [[-528,306],[-513,306],[-491,317],[-479,304],[-455,247]],
 [[-511,382],[-511,358],[-505,339],[-491,317],[-422,350]]
].map(p=>p.reduce((a,b)=>a.concat(uv(b[0],b[1])),[]))
const centerLobby=survey([[-474,309,11.2],[-465,317,11.2],[-461,319,11.2],[-433,319,11.2],[-423,310,11.2],[-424,265,11.2],[-443,256,11.2]])
function frontStudy(c,b,q,night,atlas,slot){
 const h=3.2,p=b.p
 // The raised courtyard is part of the same block as both landmarks.
 c.beginPath();path(c,p,true,0,-h)
 fill(c,night?'#c79388':'#e7dfd4')
 if(q>0){
  c.save();c.clip();local(c)
  c.beginPath()
  for(let j=235;j<405;j+=4.1){c.moveTo(-540,j);c.lineTo(-416,j)}
  for(let j=-539;j< -416;j+=4.1){c.moveTo(j,235);c.lineTo(j,405)}
  pen(c,'rgba(75,104,102,.16)',.2)
  rect(c,-482,330,15,8,'#9cbf73');rect(c,-498,304,6,6,'#91b96d')
  rect(c,-507,345,19,6,'#e4cba1')
  c.restore();c.restore()
 }
 // The long span casts a thin double shadow on the central piazza.
 if(q>0){
  const sx=slot===2?-3.5:slot===0?6.5:1.8, sy=slot===0?3.25:2.2
  c.beginPath();path(c,walkways[2],false,sx,sy)
  pen(c,'rgba(65,68,75,.19)',3.9)
  c.beginPath();path(c,walkways[1],false,sx,sy)
  pen(c,'rgba(65,68,75,.15)',3.4)
 }
 for(const a of [northTower,southTower,eastTower,westTower]){
  c.beginPath();path(c,a.roof,true,slot===2?-6:slot===0?10:4,slot===0?14:9)
  fill(c,night?'rgba(49,44,88,.44)':'rgba(63,83,91,.22)')
 }
 if(q>0){
  // A west approach bench with two darker end pieces.
  local(c)
  for(let j=0;j<3;j++){
   rect(c,-503+j*8,338,4.8,1.46,'#87543e')
   rect(c,-503+j*8,337.7,4.8,.43,'#e9ba98')
  }
  c.restore()
 }
 for(const w of walkways)arcade(c,w,6.3,night,q)
 terracePath(c,northTower,h,q,night,0)
 if(q>0){
  for(let j=0;j<3;j++){
   let a=uv(-490.3+j*4.67,282.1-j*8.15)
   machinery(c,[a[0]*10,a[1]*10,66,28,1200,0],10.8,q)
  }
 }
 terracePath(c,southTower,h,q,night,0)
 // Glass atrium, steps and small trees on the podium.
 if(q>0){
  c.save();c.translate(0,-h);local(c)
  rect(c,-446,315,8.5,13,'#bfc4c0')
  rect(c,-446.5,315,1,13,'#f6f4e8')
  rect(c,-437.5,315,.54,13,'#f6f4e8')
  strip(c,-446,315,8.5,13,.96,night?'#ffb777':'#f9f8e8')
  rect(c,-475,306,21.5,12,'#e1d8c6')
  c.restore();c.restore()
 }
 // Inner lobby roof and central glass doors.
 const patio=centerLobby
 terracePath(c,patio,h,q,night,0)
 axisTree(c,-473,334,7.5,3,atlas)
 axisTree(c,-494,309,6.2,2,atlas)
 for(const w of walkways)arcade(c,w,10.4,night,q)
 c.save();c.translate(0,-10.8);local(c)
 rect(c,-502,356,43,17,'#c3cecc')
 for(let j=0;j<6;j++){
  rect(c,-501,356.5+j*2.76,41,2.03,night?'#77597c':'#55809b')
 }
 if(q>0){
  c.beginPath();for(let j=1;j<10;j++){c.moveTo(-501+j*4.1,356.5);c.lineTo(-501+j*4.1,372.6)}
  pen(c,'#adc5c9',.21)
  for(let j=0;j<6;j++){
   rect(c,-502+j*7,374.1,5,2.2,'#a6afad')
   rect(c,-502+j*7,373.6,5,1.8,'#d6e3de')
  }
 }
 c.restore();c.restore()
 terracePath(c,eastTower,10.6,q,night,1)
 terracePath(c,westTower,10.5,q,night,2)
}

function westFront(c,q,night,atlas,slot){
 // Parallel avenue, terrace access and tree-lined walks at Center Canteen.
 local(c)
 c.beginPath();path(c,[-549,319,-542,311,-540,311,-540,373,-545,371,-545,348,-554,348])
 fill(c,night?'#be8986':'#ddd4b9')
 c.save();c.clip()
 if(q>0){
  for(let j=314;j<373;j+=2.34)segment(c,-557,j,-534,j,'rgba(92,105,103,.24)',.22)
  for(let j=0;j<4;j++){
   rect(c,-544+j*.96,321,.82,13,j%2?'#e9e8dd':'#b7c1b7')
  }
 }
 c.restore()
 // Curved pedestrian strip alongside the dining hall.
 c.beginPath();path(c,[-531,302,-540,316,-549,334,-553,352,-554,373])
 pen(c,night?'#e8afa0':'#e8dcc0',3.1)
 c.beginPath();path(c,[-544,294,-554,314,-562,331,-566,352,-567,367])
 pen(c,night?'#c5858b':'#efe8d6',2.1)
 if(q>0){
  c.save();c.translate(-556,338);c.rotate(.192)
  for(let j=0;j<7;j++)rect(c,-4+j*1.2,-.8,.67,2.65,'#f9f3da')
  c.restore()
  for(let j=0;j<5;j++){
   const x=-543.6-1.4*j,z=339+2.2*j
   rect(c,x,z,3.3,1.55,'#faf2dd')
   rect(c,x+.35,z+.3,2.54,.96,'#97a27d')
  }
 }
 c.restore()
 for(let j=0;j<6;j++){
  let x=-542.5-1.5*j,z=316+j*5.4
  axisTree(c,x,z,4.1+j*.14,j%3+3,atlas)
 }
 for(let j=0;j<4;j++){
  let x=-565-j*.8,z=330+j*8.45
  axisTree(c,x,z,6.6,j%4,atlas)
 }
 if(q>0){
  // Windows and a shaded waiting area along the pavement.
  for(let j=0;j<4;j++){
   const [u,v]=uv(-544.5+j*.1,352+j*4.55)
   segment(c,u,v,u+1.65,v-1.2,'#886044',1.15)
   segment(c,u,v-.4,u+1.65,v-1.6,'#fbc577',.42)
  }
 }
}


const lamps=map.lamps.map((a,i)=>{
 const u=a[0]*.1,v=a[1]*.1,theta=a[2]*.001
 const dx=1.7*Math.cos(theta),dy=1.7*Math.sin(theta)
 return {u,v,x:u-dx,y:v-5.7-dy,show:!hidden(u-dx,F*(v-5.7-dy)),i}
})
function poles(c,visible){
 c.beginPath()
 for(let i=0;i<visible.length;i++){
  const l=visible[i];c.moveTo(l.u,l.v);c.lineTo(l.u,l.v-5.7);c.lineTo(l.x,l.y)
 }
 pen(c,'#425660',.44)
 c.fillStyle='#fffdf1'
 for(let i=0;i<visible.length;i++)c.fillRect(visible[i].x-.45,visible[i].y-.45,.9,.9)
}
function lampsOn(c,cam,visible){
 // Lamps are composited after sunset tint. Draw one batch per luminous strip.
 const k=cam.k
 const halos=[['rgba(255,132,48,.16)',5.6],['rgba(255,175,57,.32)',3.48],['#ffce62',1.55],['#fff8bb',.86]]
 const dots=[]
 for(let i=0;i<visible.length;i++){
  const l=visible[i]
  if(!l.show)continue
  dots.push([l.x*k+cam.x,l.y*F*k+cam.y])
 }
 const r=1.06*Math.pow(k,.62)
 for(let j=k<.8?1:0;j<halos.length;j++){
  let [t,s]=halos[j];s*=r
  if(k<1&&j>=2){
   c.fillStyle=t
   const a=s*.86
   for(let i=0;i<dots.length;i++)c.fillRect(dots[i][0]-a,dots[i][1]-a,2*a,2*a)
  }else{
   c.beginPath()
   for(let i=0;i<dots.length;i++){
    const a=dots[i];c.moveTo(a[0]+s,a[1]);c.arc(a[0],a[1],s,0,TAU)
   }
   fill(c,t)
  }
 }
}
const tones=[
 {sky:'#c9cf87',lawn:'#cbd779',wood:'#779f63',woodEdge:'#9ab367',green:'#c9db72',grass:'#bed585',plaza:'#fed3a0'},
 {sky:'#a3d995',lawn:'#a2d78a',wood:'#61b588',woodEdge:'#84c277',green:'#abda77',grass:'#96d886',plaza:'#efd7bd'},
 {sky:'#70718c',lawn:'#727881',wood:'#454b6c',woodEdge:'#746281',green:'#817884',grass:'#7d7984',plaza:'#d78e80'}
]
function sunlight(c,w,h,slot){
 let shade
 if(slot===0){
  shade=grad(c,0,0,w*.87,h,'rgba(255,188,58,.31)','rgba(63,131,162,.06)')
  shade.addColorStop(.45,'rgba(253,180,76,.095)')
 }else if(slot===2){
  shade=grad(c,w,h*.02,w*.06,h,'rgba(255,121,42,.43)','rgba(42,34,101,.42)')
  shade.addColorStop(.27,'rgba(238,106,76,.26)')
  shade.addColorStop(.58,'rgba(109,54,131,.18)')
 }else return
 rect(c,0,0,w,h,shade)
}


const orderedBlocks=blocks.slice().sort((a,b)=>a.d-b.d)
const border=xy(map.boundary)
const grass=Array.from({length:800},(_,i)=>{
 const r=rand(i*11313)
 return [r()*2600-1310,r()*2700-1350,5+r()*19,3+r()*9]
})
// Geometry-only fallback for platforms without offscreen canvases. Combine
// the distant foliage into a handful of fills, not a draw per leaf cluster.
function distantTrees(c,slot,left,top,right,bottom){
 const buckets=[[],[],[]]
 const shade=slot===2?'#4d4667':'#61a069'
 let pending=0
 c.beginPath()
 for(let i=0;i<trees.length;i++){
  const o=trees[i]
  if(o.x<left||o.x>right||o.y<top||o.y>bottom+25)continue
  if(!o.prio&&o.r<11&&i%2===0)continue
  const dx=o.x+o.r*.17,dy=o.y-o.r*.49,r=o.r*.55
  c.moveTo(dx+r,dy);c.arc(dx,dy,r,0,TAU)
  if(++pending===36){fill(c,shade);c.beginPath();pending=0}
  buckets[o.type>=10?2:o.type%2].push(o)
 }
 if(pending)fill(c,shade)
 const colors=slot===2?['#785076','#485170','#c77151']:slot===0?['#7fab50','#62965b','#ef8b53']:['#6aba63','#409d67','#f78156']
 for(let i=0;i<3;i++){
  const a=buckets[i];c.beginPath()
  for(let j=0;j<a.length;j++){
   const o=a[j],r=o.r*.59,y=o.y-o.r*.96
   c.moveTo(o.x+r,y);c.arc(o.x,y,r,0,TAU)
   if(j%36===35){fill(c,colors[i]);c.beginPath()}
  }
  fill(c,colors[i])
 }
}
function paint(c,cam,slot,atlas){
 const {w,h,k,x,y}=cam
 const quality=k<1?0:k<1.84?1:2
 const left=-x/k-15,top=-y/k/F-15,right=(w-x)/k+15,bottom=(h-y)/k/F+15
 function within(p){return p[0]<right&&p[1]<bottom&&p[2]>left&&p[3]>top}
 function nearby(obj){return obj[0]*.1>=left&&obj[0]*.1<=right&&obj[1]*.1>=top&&obj[1]*.1<=bottom}
 const night=slot===2
 const q=quality
 const tone=tones[slot],sky=tone.sky
 c.save();rect(c,0,0,w,h,sky)
 c.translate(x,y);c.scale(k,k*F)
 c.lineCap='round';c.lineJoin='round'
 const vis=surface.filter(o=>within(o.box)),roads=ways.filter(o=>within(o.box))
 poly(c,border,tone.lawn,tone.woodEdge,5)
 if(q>=1){
  c.beginPath()
  for(let i=0;i<grass.length;i++){
   let [u,v,rx,ry]=grass[i]
   if(u<left-23||v<top-8||u>right+23||v>bottom+8)continue
   c.moveTo(u-rx,v);c.quadraticCurveTo(u,v-ry*2,u+rx,v)
   c.quadraticCurveTo(u,v+ry*2,u-rx,v)
  }
  fill(c,'rgba(218,239,148,.27)')
 }
 for(let j=0;j<vis.length;j++){
  const p=vis[j]
  if(p.kind==='wood')poly(c,p.p,tone.wood,tone.woodEdge,5)
  if(p.kind==='lawn')poly(c,p.p,p.id%2?tone.green:tone.grass,tone.lawn,.8)
 }
 for(const f of vis)if(f.kind==='water')water(c,f,q,slot)
 for(const f of roads)if(f.kind==='stream')water(c,f,q,slot)
 for(const f of vis)if(f.kind==='plaza')poly(c,f.p,tone.plaza,tone.plaza,1.8)
 for(const f of vis)if(f.kind==='court')turf(c,f,q)
 for(const f of vis)if(f.kind==='field')turf(c,f,q)
 drawRoads(c,roads,q,night)
 if(left< -340&&right> -430&&top<580&&bottom>434)westFront(c,q,night,atlas,slot)
 if(left< -222&&right> -310&&top<505&&bottom>390)libraryFront(c,q,atlas,night)
 if(left< -315&&right> -422&&top<163&&bottom>55)lakesideFront(c,q,atlas)
 if(q>=1)for(const z of map.zebra)if(nearby(z))transp(c,z,1,q)
 if(q>=1)for(const a of map.cars)if(nearby(a))transp(c,a,2,q)
 const sun=slot===1?[.22,.12]:night?[-1.04,.57]:[1.15,.67]
 if(q===0)c.beginPath()
 for(const b of blocks){const b0=b.box
  if(b.id!==11&&b0[0]<right+b.h*1.2&&b0[1]<bottom&&b0[2]>left-b.h*1.2&&b0[3]>top-b.h*.7)shadow(c,b,q,sun)
 }
 if(q===0)fill(c,night?'rgba(33,33,86,.42)':slot===0?'rgba(103,69,57,.32)':'rgba(29,79,81,.28)')
 const visibleLights=[]
 if(q>=2||night){
  for(let i=0;i<lamps.length;i++){
   const o=lamps[i]
   if((q>=1||i%3!==2)&&o.u>left&&o.u<right&&o.v>top&&o.v<bottom)visibleLights.push(o)
  }
  if(q>=2)poles(c,visibleLights)
 }
 const flat=!atlas&&q===0
 if(flat)distantTrees(c,slot,left,top,right,bottom)
 const objects=flat?orderedBlocks:scene
 for(let i=0;i<objects.length;i++){
  const o=objects[i]
  if(o.d!==undefined){
   let b=o.box
   if(b[0]<right&&b[1]-o.h<bottom&&b[2]>left&&b[3]>top)building(c,o,q,night,atlas,slot)
  }else if(o.x>left&&o.x<right&&o.y>top&&o.y<bottom+28){
   crown(c,o,atlas,q,slot)
  }
 }
 c.restore()
 sunlight(c,w,h,slot)
 if(night)lampsOn(c,cam,visibleLights)
}
