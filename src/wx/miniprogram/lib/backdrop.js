// One continuous campus. The overview covers the whole reachable map, including
// the margins needed by a gesture. A second, denser patch supplies close-ups.
// No pixel reads, no screenshots of the visible canvas, and no cumulative scaling.
const flow=require('./flow')
const {clamp}=require('./ui')
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x))
function source(s,a,c,alpha=1){
 if(!a||alpha<.002)return
 const z=c.k/a.k,ctx=s.bg
 const x=c.x-z*a.x, y=c.y-z*a.y
 // Crop in source coordinates. The GPU never composites a phone-sized texture
 // into a target eight screens tall, even on maximum zoom.
 const x0=Math.max(0,x), y0=Math.max(s.layout.nav-1,y)
 const w=Math.min(c.w,x+z*a.w)-x0,h=Math.min(c.h,y+z*a.h)-y0
 if(w<=.05||h<=.05)return
 const sx=a.canvas.width/(z*a.w),sy=a.canvas.height/(z*a.h)
 ctx.globalAlpha=alpha
 ctx.drawImage(a.canvas,(x0-x)*sx,(y0-y)*sy,w*sx,h*sy,x0,y0,w,h)
 ctx.globalAlpha=1
}
function covers(a,c){
 if(!a)return false
 const k=c.k/a.k,x=c.x-k*a.x,y=c.y-k*a.y
 return x<=.05&&y<=.05&&x+a.w*k>=c.w-.05&&y+a.h*k>=c.h-.05
}
class Campus {
 constructor(s){this.s=s;this.single=!wx.createOffscreenCanvas&&!!s.spare;this.direct=!wx.createOffscreenCanvas&&!s.spare}
 reset(){
   this.base=null;this.hi=null;this.blend=null;this.pool=null;this.failed=false
 }
 vector(c,cam){
   const s=this.s
   c.imageSmoothingEnabled=true
   s.scene.draw(c,cam,s.g.slot)
   flow.routeLayer(s,c,cam)
   s.perf.vectors++
 }
 make(cam,dpr,reuse){
   const w=Math.round(cam.w*dpr),h=Math.round(cam.h*dpr)
   let canvas=this.single?this.s.spare:reuse&&reuse.canvas
   if(!canvas)canvas=wx.createOffscreenCanvas({type:'2d',width:w,height:h})
   if(canvas.width!==w)canvas.width=w
   if(canvas.height!==h)canvas.height=h
   const ctx=canvas.getContext('2d')
   ctx.save()
   try {
     ctx.scale(w/cam.w,h/cam.h)
     this.vector(ctx,cam)
   }finally{ctx.restore()}
   return Object.assign({},cam,{canvas,slot:this.s.g.slot,pop:this.s.g.pop})
 }
 overview(){
   const s=this.s,{w,h,mid}=s.layout,k=s.homeK
   const W=Math.ceil(w/.86+900*k+10),H=Math.ceil(h/.86+1314*k+10)
   const a={w:W,h:H,k,x:W*.5+274*k,y:H*.5+(mid-h*.5)/.86-7.5*k}
   // Limit total source pixels on very tall phones and tablets.
   const ratio=Math.min(s.r,Math.sqrt(2670000/W/H),3950/W,3950/H)
   const old=this.single?null:this.base,older=this.hi
   this.blend=null
   this.base=this.make(a,ratio,this.pool)
   this.hi=null;this.pool=null
   if(old){
     this.blend={from:old,start:s.clock,light:old.slot!==s.g.slot}
     if(older)this.pool=older
   }
 }
 detail(cam){
   const s=this.s,w=cam.w,h=cam.h
   const mx=Math.ceil(w*.53),my=Math.ceil(h*.204)
   const b={x:cam.x+mx,y:cam.y+my,k:cam.k,w:w+mx*2,h:h+my*2}
   const px=Math.min(s.r,Math.sqrt(2880000/(b.w*b.h)),3950/b.w,3950/b.h)
   const old=this.hi
   this.hi=this.make(b,px,this.pool);this.pool=null
   this.blend={from:old,start:s.clock,light:false}
 }
 paint(){
   const s=this.s,c=s.cam
   if(!this.direct){
    try{
     if(!this.base||this.base.slot!==s.g.slot||this.base.pop!==s.g.pop)this.overview()
     const z=c.k/s.homeK
     const moving=!!(s.flight||s.snap||(s.drag&&(s.drag.kind==='map'||s.drag.kind==='pinch')))
     let use=this.hi&&c.k>this.hi.k*.55
     const enough=use&&covers(this.hi,c)&&c.k/this.hi.k<=1.18
     if(!moving&&!this.blend&&z>1.19&&!enough){
       if(this.single){this.vector(s.bg,c);if(s.g.sale&&!s.flight&&!s.snap)flow.routeLayer(s,s.bg,c,true);return}
       this.detail(c);use=true
     }
     let a=1
     if(this.blend){
       const q=this.blend
       a=smooth((s.clock-q.start)/(q.light ? .48 : .225))
       if(a>=1){
         if(q.from)this.pool=q.from
         this.blend=null
       }
       s.dirty=true
     }
     const ctx=s.bg
     ctx.imageSmoothingEnabled=true
     const strength=use?smooth((c.k/this.hi.k-.55)/.28):0
     const adjacent=use&&this.blend&&this.blend.from&&this.blend.from.slot===this.hi.slot&&covers(this.blend.from,c)
     if(!(use&&strength===1&&(a===1||adjacent)&&covers(this.hi,c)))source(s,this.base,c)
     if(use)source(s,this.hi,c,(adjacent?1:a)*strength)
     if(this.blend&&this.blend.from)source(s,this.blend.from,c,1-a)
     // The neutral route network is part of the cached geometry. Purchase
     // routes are only drawn for the current sale, never baked into a replay.
     if(s.g.sale&&!moving&&!this.blend)flow.routeLayer(s,ctx,c,true)
     s.perf.composites++
     return
    }catch(err){
      this.reset();s.perf.fallback=String(err.message||err)
      if(s.spare&&!this.single){this.single=true;this.paint();return}
      this.direct=true
    }
   }
   this.vector(s.bg,c)
   if(s.g.sale&&!s.flight&&!s.snap)flow.routeLayer(s,s.bg,c,true)
 }
}
module.exports={Campus}

