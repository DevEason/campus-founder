// Native canvas modal. All 11 site images ship in the main package.
const {dark,cream,gold,text,disk,stroke,box,clamp}=require('./ui')
const order=['xinyuan','liyuan','innovation','stadium','lakeside','engineering','canteen','yidan','business','teaching','lynn']
const {by}=require('./game')
const {kitName,slots}=require('./i18n')
const {language}=require('./ui')
class Lens{
 constructor(stage,site){
   this.s=stage;this.slot=stage.g.slot;this.i=order.indexOf(site.host.id)
   this.load(0)
 }
 load(delta){
   this.i=(this.i+order.length+delta)%order.length
   this.site=by(order[this.i])
   this.forecasts=this.s.g.editable?[0,1,2].map(i=>this.s.g.predict(this.site,i)):null
   this.image=null;this.failed=false
   const img=this.s.field.createImage(),s=this.s
   this.ready=false;this.reset()
   this.pending=img
   img.onload=()=>{
     if(this.pending!==img||s.closed)return
     this.image=img;this.ready=true;this.reset();s.first=true
   }
   let alternate=false
   img.onerror=()=>{
     if(this.pending!==img||s.closed)return
     if(!alternate){alternate=true;img.src='../../art/views/'+this.site.host.id+'.jpg';return}
     this.failed=true;s.first=true
   }
   try{img.src='/art/views/'+this.site.host.id+'.jpg'}catch(e){this.failed=true}
 }
 reset(){
   const {nav,w,h,pad}=this.s.layout
   this.top=nav;this.bottom=h-pad-86
   const aspect=4/3
   this.width=Math.min(w,(this.bottom-nav)*aspect)
   this.cx=w/2;this.cy=(nav+this.bottom)/2
   this.panel=this.forecasts&&h>w&&this.bottom-this.top-this.width*3/4>173
   this.x=this.cx;this.y=this.cy
   this.ratio=1
   this.s.first=true
 }
 zoom(x,y,d,dx=0,dy=0){
   const prev=this.ratio
   const limit=this.s.layout.w<660?clamp(1120/this.width,2.5,3.5):2.6
   const k=clamp(prev*d,1,limit),scale=k/prev
   const a=Math.max(0,(this.width*k-this.s.layout.w)*.5),b=Math.max(0,(this.width*k*3/4-(this.bottom-this.top))*.5)
   this.x=clamp(x+dx-(x-this.x)*scale,this.cx-a,this.cx+a)
   this.y=clamp(y+dy-(y-this.y)*scale,this.cy-b,this.cy+b)
   this.ratio=k;this.s.first=true
 }
 action(key,x,y){
   const s=this.s
   if(key==='lang'){s.action('lang');return}
   if(key&&key.indexOf('lensSlot:')===0){this.slot=Number(key.slice(9));s.first=true;return}
   if(key==='close'||key==='confirm'){
     if(key==='confirm'&&s.g.editable&&(s.g.site.host!==this.site.host||this.slot!==s.g.slot)){
       s.g.choose(this.site,this.slot);s.inspectSite=true;s.change();s.focus(false)
     }
     s.lens=null;s.first=true;s.last=0
     return
   }
   if(key==='prev'||key==='next'){this.load(key==='prev'?-1:1);return}
   if(key==='plus'||key==='minus'){this.zoom(this.cx,this.cy,key==='plus'?1.56:1/1.56);return}
   if(key==='reset'){this.reset();return}
   if(!key){
     if(this.panel&&this.ratio===1&&y>this.photoEnd)return
     if(this.ratio>1)this.reset()
     else this.zoom(this.cx,this.cy,1.52)
   }
 }
 summary(c,w){
   const s=this.s,base=this.photoEnd,span=this.bottom-base
   const f=this.forecasts[this.slot]
   const room=span>216?55:36
   const gap=Math.min(55,(span-room-8)/3)
   const y0=base+(span-gap*3-room)*.5
   text(c,s.en?'Sales forecast':'时段预测',17,y0+18,16,cream,true,'left',w*.385)
   text(c,s.en?f.cap+' rolls · Break even at '+f.cost:kitName(s.g.kit,false)+' '+f.cap+' 份   ·   '+f.cost+' 份回本',w-18,y0+18,13,'#b3dbcc',false,'right',w*.48)
   if(room>40)text(c,s.en?'Choose a time to compare demand here.':'点选时段，比较同一柜台的销量',17,y0+39,12,'#b3dbcc',false,'left')
   for(let i=0;i<3;i++){
      const p=this.forecasts[i],y=y0+room+gap*i,t=y+gap*.5
      const on=i===this.slot
      box(c,12,y+3,w-24,gap-6,12,on?gold:'#194840')
      const col=on?dark:cream
      text(c,slots[i],25,t,14,col,true,'left')
      const x=84,tw=w-x-100
      for(let j=0;j<p.cap;j++){
        const color=j<p.low?on?'#115144':'#5fd4a7':j<p.high?on?'#81a85b':'#417c64':on?'#e2b539':'#366156'
        box(c,x+j*tw/p.cap,t-6,tw/p.cap-2,12,2.7,color)
      }
      const cut=x+p.cost*tw/p.cap-1
      stroke(c,cut,t-9,cut,t+9,on?dark:cream,1.5)
      text(c,(p.low===p.high?p.low:p.low+'–'+p.high)+(s.en?' rolls':' 份'),w-23,t,14,col,true,'right',68)
      s.hit('lensSlot:'+i,12,y,w-24,gap)
   }
 }
 paint(){
   const s=this.s,c=s.c,{top,w,h,wide,menu,pad,nav}=s.layout
   s.hits=[]
   c.fillStyle='#0b2928';c.fillRect(0,0,w,h)
   const y=menu.height?(menu.top+menu.bottom)/2:(top+nav)/2
   box(c,0,0,w,nav,0,dark)
   disk(c,28,y,16,'#26564d')
   for(let e of [-1,1])stroke(c,22,y+6*e,34,y-6*e,cream,2)
   s.hit('close',8,y-20,40,40)
   const label=s.en?this.site.host.en:this.site.host.name
   const langX=(menu.width?menu.left:w)-28
   language(c,s,langX,y)
   text(c,label,56,y-7,17,cream,true,'left',langX-81)
   text(c,s.en?'3D campus model':'校园三维模型 · 非实拍',56,y+11,11,'#d2e6d5',false,'left',langX-81)
   const detail=this.panel&&this.ratio===1
   const photoH=detail?Math.min(this.bottom-nav-166,Math.round(w*.75)):this.bottom-nav
   this.photoEnd=nav+photoH
   if(this.image){
      c.save();c.beginPath();c.rect(0,nav,w,photoH);c.clip()
      const r=detail?Math.min(w,photoH*4/3):this.width*this.ratio,hh=r*.75
      c.drawImage(this.image,this.x-r*.5,detail?nav:this.y-hh*.5,r,hh)
      c.restore()
   }else text(c,this.failed?(s.en?'Model unavailable':'暂时无法显示该模型'):(s.en?'Loading model…':'正在展开模型'),this.cx,this.cy,16,cream)
   const yy=this.photoEnd-26
   if(detail){
     this.summary(c,w)
     box(c,8,yy-13,96,26,12,'rgba(7,46,40,.82)')
     text(c,s.en?'Tap to zoom':'点图片可放大',56,yy,12,cream)
   }
   if(!detail&&!wide&&h>625&&this.ratio===1){
     text(c,s.en?'Tap or pinch to zoom':'点图片放大，双指缩放',w*.5,this.cy+this.width*3/8+29,13,'#d1e6dd',false)
   }
   for(let i=0;i<3;i++){
     const xx=w-25-44*i
     box(c,xx-18,yy-18,36,36,18,'rgba(4,46,40,.85)')
     if(i===1)text(c,s.en?'Fit':'全貌',xx,yy,12,cream)
     else {
       stroke(c,xx-6,yy,xx+6,yy,cream,2)
       if(i===0)stroke(c,xx,yy-6,xx,yy+6,cream,2)
     }
     s.hit(['plus','reset','minus'][i],xx-21,yy-21,42,42)
   }
   const bt=this.bottom+28
   const span=Math.min(360,w-25),edge=(w-span)/2
   for(let t of [-1,1]){
      const x=w*.5+t*(span*.5-23)
      disk(c,x,bt,21,'#24504c');stroke(c,x+3*t,bt,x-3*t,bt-6,cream,2.3);stroke(c,x+3*t,bt,x-3*t,bt+6,cream,2.3)
      s.hit(t===-1?'prev':'next',x-22,bt-22,44,44)
   }
   const accept=s.g.editable&&(s.g.site.host!==this.site.host||this.slot!==s.g.slot)
   box(c,edge+57,bt-21,span-114,42,18,gold)
   text(c,accept?(s.en?'Use this shift':'确认选址和时段'):(s.en?'Back to map':'回到地图'),w/2,bt,16,dark,true,'center',span-130)
   s.hit('confirm',edge+57,bt-21,span-114,42)
   text(c,s.en?'Adapted from SUSTech Campus Walk · CC BY-NC 4.0':'模型改编自 SUSTech Campus Walk  ·  CC BY-NC 4.0',w/2,this.bottom+69,11,'#c1d6cc',false,'center',w-24)
 }
}
module.exports={Lens}

