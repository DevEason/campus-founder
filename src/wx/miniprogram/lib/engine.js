const {Lens}=require('./lens')
const {locations,hosts,xyz,siteNear}=require('./market')
const {Game,by,names}=require('./game')
const {create}=require('./scenery')
const {clamp,buildLayout,draw,drawClock}=require('./ui')
const flow=require('./flow')
const {Campus}=require('./backdrop')
const Desk=require('./founder')
const {help}=require('./i18n')
const pad=n=>(n<10?'0':'')+n
function hhmm(n){return pad(Math.floor(n/60)%24)+':'+pad(n%60)}

const touch=p=>({x:p.clientX===undefined?p.x:p.clientX,y:p.clientY===undefined?p.y:p.clientY})
const order=['lakeside','yidan','stadium','engineering','liyuan','lynn','xinyuan','business','teaching','innovation','canteen']
function pair(points){
 const a=touch(points[0]),b=touch(points[1])
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
}
function getBest(){try{return Number(wx.getStorageSync('campus.founder.best'))||0}catch(e){return 0}}
class Stage {
 constructor(terrain,field,w,h,actors,spare){
   this.en=false
   try{this.en=wx.getStorageSync('campus.founder.lang')==='en'}catch(e){}
   this.intro=false
   this.gameTime='07:50';this.gameClock='07:50:00';this.progress=0;this.clockStamp=0
   this.perf={vectors:0,composites:0,frames:0,huds:0}
   this.actors=actors&&actors!==field?actors:null
   this.a=this.actors?actors.getContext('2d'):null
   this.spare=spare||null;this.campus=new Campus(this)
   this.terrain=terrain;this.field=field
   this.bg=terrain.getContext('2d');this.c=field.getContext('2d')
   this.images={};this.g=new Game(getBest())
   this.scene=create({xyz,hosts,canvas:terrain,refresh:()=>{this.campus.reset();this.dirty=true}})
   this.uv=xyz.map(p=>this.scene.project(p[0],p[1]))
   this.people=[];this.stall={};this.ordered=order.map(by)
   this.clock=0;this.last=0;this.hits=[];this.running=false;this.first=true
   this.drawFrame=t=>this.frame(t)
   this.resize(w,h)
   for(const name of ['booth','chain','rent','signs','atlas','boothEn','chainEn','rentEn','signsEn']){
     const image=field.createImage()
     image.onload=()=>{if(!this.closed){this.images[name]=image;this.first=true;this.hudKey=null}}
     let alternate=false
     image.onerror=()=>{
       if(!alternate&&!this.closed){alternate=true;image.src='../../art/'+name+'.png'}
     }
     image.src='/art/'+name+'.png'
   }
 }
 resize(w,h){
   const win=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()
   const menu=wx.getMenuButtonBoundingClientRect()
   this.layout=buildLayout(w,h,win,menu||{})
   if(this.lens)this.lens.reset()
   const density=win.pixelRatio||2
   this.r=clamp(Math.min(density,Math.sqrt(2180000/(w*h))),1,2.05)
   this.campus.reset();this.hudKey=null
   // All three layers keep a fixed backing size for the entire gesture.
   // Text retains full resolution. The transparent crowd layer has its own budget.
   const size=(node,c,r)=>{
     node.width=Math.round(w*r);node.height=Math.round(h*r)
     c.scale(node.width/w,node.height/h)
     c.imageSmoothingEnabled=true
   }
   size(this.terrain,this.bg,this.r)
   size(this.field,this.c,Math.min(density,3,Math.sqrt(3320000/(w*h))))
   if(this.a)size(this.actors,this.a,Math.min(this.r,1.65,Math.sqrt(1590000/(w*h))))
   this.home(true)
   this.change()
   if(this.g)this.focus(false,true)
 }
 change(){
   if(this.pathPop!==this.g.pop||this.pathSale!==this.g.sale)this.dirty=true
   this.first=true;this.picker=false;this.hudKey=null;this.inspectSite=true
   flow.populate(this);this.flash=''
 }
 xy(i){ const a=this.uv[i],cam=this.cam;return [cam.x+cam.k*a[0],cam.y+cam.k*a[1]] }
 hit(key,x,y,w,h){this.hits.push({key,x,y,w,h})}
 keyAt(x,y,sitesOnly){
   for(let i=this.hits.length-1;i>=0;i--){
     const b=this.hits[i]
     if(sitesOnly&&b.key.indexOf('site:')!==0)continue
     if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return b.key
   }
   return ''
 }
 near(x,y){
   const k=this.keyAt(x,y,true)
   if(k&&k!=='site:'+this.g.site.host.id)return by(k.slice(5))
   const r=Math.min(34,18+this.cam.k*12)
   let min=r*r,n=-1
   for(const site of locations){
     const p=this.xy(site.host.node)
     const d=(p[0]-x)*(p[0]-x)+(p[1]-y)*(p[1]-y)
     if(d<min){min=d;n=site}
   }
   if(n!==-1)return n
   const p=this.scene.unproject(x,y,this.cam)
   return siteNear(p[0],p[1])
 }
 home(snap=false){
   const {w,h,mid,base,bar}=this.layout
   const k=Math.min(w/(w>h?830:760),Math.max(170,base-bar-35)/1060)
   this.homeK=Math.max(.205,k)
   const o={x:w*.50+281*this.homeK,y:mid+18-3*this.homeK,k:this.homeK,w,h}
   if(snap){this.cam=o;this.flight=null;this.dirty=true;this.snap=null}
   else this.fly(o)
 }
 focus(zoom=false,snap=false){
   const {w,h,mid,bar,base,wide}=this.layout
   const p=this.uv[this.g.site.node]
   const k=clamp(Math.min(w/136,(base-bar)/119),1.78,3.32)*(zoom?1.21:1)
   const target={x:w*(wide?.5:.497)-p[0]*k,y:mid+Math.min(38,(base-bar)*.116)-p[1]*k,k,w,h}
   // Both subscribers and the counter fit the lunch shot. The player keeps camera control.
   if(!zoom&&this.g.site.host.id==='canteen'&&this.g.slot===1&&this.g.fans.length&&this.g.deal!=='house'){
     const k2=Math.min(k,w/227,(base-bar)/146)
     target.k=k2;target.x=w*.5-(p[0]+67)*k2
     target.y=mid+Math.min(65,(base-bar)*.152)-p[1]*k2
   }
   if(snap){this.cam=target;this.flight=null;this.dirty=true}
   else this.fly(target)
 }
 bound(x,y,k){
   const {w,h,mid}=this.layout
   return {w,h,k,x:clamp(x,w*.5-171*k,w*.5+719*k),y:clamp(y,mid-659*k,mid+644*k)}
 }
 fly(to){
   this.flight={a:this.cam,b:to,t:0}
   this.first=true
 }
 zoomAt(x,y,f,dx=0,dy=0,soft=false){
   if(this.lens){this.lens.zoom(x,y,f,dx,dy);return}
   if(this.picker)return
   this.intro=false;this.inspectSite=false
   const c=soft&&this.flight?this.flight.b:this.cam
   const k=clamp(c.k*f,this.homeK*.86,4.5)
   const target=this.bound(x+dx-(x-c.x)*k/c.k,y+dy-(y-c.y)*k/c.k,k)
   if(soft)this.fly(target)
   else{this.flight=null;this.cam=target;this.snap=this.clock+.135;this.dirty=true}
 }
 tick(dt){
   this.clock+=dt
   if(this.snap&&!this.drag&&this.clock>=this.snap){this.snap=0;this.dirty=true}
   if(this.flash&&this.clock>this.expire)this.flash=''
   const f=this.flight
   if(f){
     f.t+=dt
     const u=Math.min(1,f.t/.54),t=u*u*(3-2*u),a=f.a,b=f.b
     this.cam={w:b.w,h:b.h,x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,k:a.k+(b.k-a.k)*t}
     if(u===1){this.cam=b;this.flight=null;this.snap=0}
     this.dirty=true
   }
   this.g.step(this.guideSpeed ? dt*this.guideSpeed : dt)
   const g=this.g
   // Each shift compresses ten in-game minutes. The same clock drives
   // arrivals, earnings and the final time displayed at closing.
   this.progress=g.status==='selling'?clamp(g.elapsed/g.duration,0,1):g.status==='result'||g.status==='end'?1:0
   if(g.sale&&g.status!=='end'){
     if(g.sale.hold)this.progress*=.7
     if(g.sale.resume)this.progress=.7+.3*clamp((g.elapsed-g.sale.resume)/(g.duration-g.sale.resume),0,1)
   }
   const seconds=Math.floor(600*this.progress+1e-5)
   this.gameTime=hhmm([470,725,1100][g.slot]+Math.floor(seconds/60))
   this.gameClock=this.gameTime+':'+pad(seconds%60)
 }
 backdrop(){
   this.dirty=false
   this.campus.paint()
 }
 frame(){
   if(!this.running)return
   this.frameId=this.field.requestAnimationFrame(this.drawFrame)
   const now=Date.now(),delta=now-this.last
   if((this.lens||this.picker)&&!this.first)return
   const active=this.drag||this.flight||this.campus.blend||this.flip&&this.clock-this.flip.t<.55
   if(!this.first&&delta<(active?14:30))return
   const dt=this.last?Math.min(.17,delta*.001):0
   this.last=now
   const force=this.first
   this.first=false
   if(this.lens){if(this.a)this.a.clearRect(0,0,this.layout.w,this.layout.h);this.hudKey=null;this.lens.paint();return}
   const old=this.cam,g=this.g
   this.tick(dt)
   if(this.dirty)this.backdrop()
   const width=this.cam.w,height=this.cam.h
   const actors=this.a||this.c
   actors.clearRect(0,0,width,height)
   if(!this.picker)flow.occupants(this)
   this.perf.frames++
   // A static foreground costs no draw calls while the crowd moves.
   // Camera changes must also move the tap targets in exactly the same frame.
   const key=g.status+'|'+g.sold+'|'+this.pressed+'|'+this.flash+'|'+this.en+'|'+this.intro+'|'+this.picker
   const changing=this.labelCam!==this.cam||old!==this.cam
   // Keep fixed menus on a separate layer during a pan. Hand back labels to
   // the text layer once the camera stops. All hit rectangles follow the image.
   const tracking=!!(this.a&&!this.picker&&(this.flight||this.snap||this.drag&&(this.drag.kind==='map'||this.drag.kind==='pinch')))
   if(tracking){
     this.hits.length=0
     const front=this.c;this.c=actors
     flow.labels(this)
     this.c=front
     if(this.tracking&&this.hudKey===key){
       for(const hit of this.staticHits)this.hits.push(hit)
     }else{
       this.c.clearRect(0,0,width,height)
       const n=this.hits.length
       draw(this);Desk.options(this);this.staticHits=this.hits.slice(n);this.perf.huds++
     }
   }else if(!this.a||force||this.tracking||changing||this.hudKey!==key||this.dragging()){
     if(this.a)this.c.clearRect(0,0,width,height)
     this.hits.length=0
     flow.labels(this);draw(this);Desk.options(this)
     this.perf.huds++
   }
   // Only the small strip needs to move between sales.
   if(drawClock&&g.status==='selling'&&now-this.clockStamp>=67&&this.a){
     drawClock(this);this.clockStamp=now
   }
   // Some WeChat compositors put the last frame submitted above static canvases.
   // Keep people clear of price, clock, labels and help even on these devices.
   if(this.a&&!this.picker){
     const c=this.a,L=this.layout
     c.clearRect(0,0,width,L.bar)
     c.clearRect(0,L.base-2,width,height-L.base+2)
     c.clearRect(width-(L.wide?57:51),L.base-(L.wide?202:172),59,206)
     if(this.banner)c.clearRect(this.banner.x,this.banner.y,this.banner.w,this.banner.h)
     if(!tracking&&this.g.status==='plan'&&this.labels){
       for(const b of this.labels)c.clearRect(b.x,b.y,b.w,b.h)
     }
   }
   this.hudKey=key;this.labelCam=this.cam;this.tracking=tracking
 }
 start(){
   if(this.running||this.closed)return
   this.running=true;this.last=0;this.first=true;this.frame()
 }
 pause(){
   this.running=false;this.cancel()
   if(this.frameId!==undefined)this.field.cancelAnimationFrame(this.frameId)
 }
 stop(){
   this.pause();this.closed=true;this.campus.reset();this.images={}
 }
 notice(line){
   this.flash=line;this.expire=this.clock+1.7
 }
 dragging(){return this.drag&&this.drag.kind==='stall'&&this.drag.moved}
 down(ev){
   const list=ev.touches
   if(this.gestureEnded||list.length===0)return
   this.flash=''
   if(list.length>=2&&!this.picker){
      this.intro=false;this.drag={kind:'pinch',start:pair(list)};this.pressed='';return
   }
   const p=touch(list[0]),key=this.keyAt(p.x,p.y)
   const stall=!this.lens&&key==='site:'+this.g.site.host.id&&!this.picker
   const draggable=this.lens?true:p.y>this.layout.bar&&p.y<this.layout.by
   this.drag={kind:stall?'stall':key?'button':draggable?'map':'idle',key,start:p,prev:p,x:p.x,y:p.y,moved:false}
   this.pressed=key; this.first=true
 }
 move(ev){
   const d=this.drag,list=ev.touches
   if(!d||!list.length)return
   if(d.kind==='pinch'){
     if(list.length<2)return
     const p=pair(list),a=d.start
     this.zoomAt(a.x,a.y,p.d/a.d,p.x-a.x,p.y-a.y)
     d.start=p;return
   }
   const p=touch(list[0])
   if(!d.moved&&Math.hypot(p.x-d.start.x,p.y-d.start.y)<5)return
   d.moved=true;this.pressed='';this.intro=false
   if(d.kind==='stall'){
     d.x=p.x;d.y=p.y
     d.preview=this.near(p.x,p.y)
   }else if(d.kind==='map')this.zoomAt(0,0,1,p.x-d.prev.x,p.y-d.prev.y)
   d.prev=p;this.first=true
 }
 cancel(){
   if(!this.lens&&this.drag&&(this.drag.kind==='pinch'||this.drag.kind==='map')){this.snap=this.clock+.135;this.dirty=true}
   this.drag=null;this.pressed='';this.gestureEnded=false;this.first=true
 }
 up(ev){
   if(this.gestureEnded){this.gestureEnded=ev.touches.length>0;return}
   const d=this.drag
   if(!d)return
   const p=ev.changedTouches&&ev.changedTouches.length?touch(ev.changedTouches[0]):d.prev
   if(d.kind==='pinch'){this.cancel();this.gestureEnded=ev.touches.length>0;return}
   if(p)this.move({touches:[p]})
   this.cancel()
   if(d.moved){
     if(d.kind==='stall'){
       if(d.preview){this.g.choose(d.preview);this.inspectSite=true;this.change();this.feedback()}
       else this.notice(this.en?'No counter here. Tap a place name.':'附近没有合作柜台，试试点地名')
     }
     return
   }
   if(d.key==='site:'+this.g.site.host.id&&this.cam.k>1.1&&this.g.status==='plan'){this.action('flip');return}
   if(d.key==='lang'){this.action('lang');return}
   if(this.lens){this.lens.action(d.key,p.x,p.y);return}
   if(d.key)this.action(d.key)
   else if(d.kind==='map'){
     const site=this.g.editable?this.near(p.x,p.y):null
     if(this.previousTap&&this.clock-this.previousTap.t<.32&&Math.hypot(p.x-this.previousTap.x,p.y-this.previousTap.y)<35){
       this.zoomAt(p.x,p.y,1.7,0,0,true);this.previousTap=null;return
     }
     if(site&&site.node===site.host.node&&this.g.status==='plan'){
       this.g.choose(site);this.change()
     }
     this.previousTap={x:p.x,y:p.y,t:this.clock}
   }
 }
 feedback(){try{wx.vibrateShort({type:'light',fail(){}})}catch(e){}}
 action(key){
   const g=this.g,l=this.layout,split=key.split(':'),arg=split[1]
   this.first=true
   if(key==='lang'){
     this.en=!this.en;this.flash='';this.hudKey=null
     try{wx.setStorageSync('campus.founder.lang',this.en?'en':'zh')}catch(e){}
     return
   }
   if(key==='skip'&&g.status==='plan'){g.skip();this.change();if(g.status==='end'){try{wx.setStorageSync('campus.founder.best',g.best)}catch(e){}}else this.focus();return}
   if(key==='dismissIntro'){this.intro=false;return}
   if(key!=='info'&&key!=='dismiss')this.intro=false
   if(key==='plus'||key==='minus'){
     let [x,y]=this.xy(g.site.node)
     if(x<0||x>l.w||y<l.bar||y>l.base){x=l.w/2;y=l.mid}
     this.zoomAt(x,y,key==='plus'?1.54:1/1.54,0,0,true);return
   }
   if(key==='home'){this.inspectSite=false;this.cam.k<1.2||g.status==='selling'||g.status==='result'?this.focus():this.home();return}
   if(key==='info'){wx.showModal(help(this.en));return}
   if(key==='camera'){this.lens=new Lens(this,g.site);return}
   if(key==='picker'){this.picker=true;return}
   if(key==='dismiss'){this.picker=false;return}
   if(key==='flip'||split[0]==='terms'){
     if(!g.editable)return
     const old=g.deal,deal=key==='flip'?{own:'rent',rent:'house',house:'own'}[old]:arg
     if(old===deal&&g.status==='plan')return
     this.flip={from:old,to:deal,t:this.clock}
     g.setDeal(deal);this.change();this.feedback();return
   }
   if((key==='moveCafe'||key==='demoSonghe')&&key===g.suggestion){
     const later=key==='demoSonghe'
     const old=g.deal;g.go();if(g.status==='end'){this.change();return}
     g.setDeal(later?'own':'rent')
     g.choose(by(later?'stadium':'canteen'),later?2:1,1)
     this.flip={from:old,to:g.deal,t:this.clock+.21}
     this.change();this.focus();this.feedback();return
   }
   if(key==='notify'&&g.status==='result'&&g.sale.hold){
     this.broadcast=this.clock;g.invite();this.change();this.feedback();if(!this.inView())this.focus();return
   }
   if(key==='walkins'&&g.status==='plan'){
     if(!this.inView())this.focus()
     g.notify=false;g.go(true);this.change();this.feedback();return
   }
   if(key==='notify'||key==='silent'){
     if(!g.editable)return
     if(g.status==='result')g.replay()
     g.notify=key==='notify'
     if(g.notify)this.broadcast=this.clock
     this.action('go');return
   }
   if(key==='go'){
     const restarting=g.status==='end'
     if(g.status==='plan'&&!this.inView())this.focus()
     g.go();this.change()
     if(restarting){this.focus();return}
     if(g.status==='selling'){this.dirty=true;this.feedback()}
     else if(g.status==='end'){try{wx.setStorageSync('campus.founder.best',g.best)}catch(e){}}
     else this.focus()
     return
   }
   if(key==='replay'){g.replay();this.change();if(g.status==='plan'&&!this.inView())this.focus();return}
   if(g.status!=='plan')return
   if(split[0]==='slot'){if(Number(arg)===g.slot)return;g.choose(g.site,Number(arg))}
   if(split[0]==='kit'){if(Number(arg)===g.kit)return;g.choose(g.site,g.slot,Number(arg))}
   if(split[0]==='pick'||split[0]==='site'){
     if(split[0]==='site'&&g.site.host.id===arg){this.focus();return}
     g.choose(by(arg));this.inspectSite=true;this.focus(false)
   }
   this.change()
 }
 inView(){const [x,y]=this.xy(this.g.site.node),l=this.layout;return this.cam.k>=1.1&&x>42&&x<l.w-49&&y>l.bar+90&&y<l.base-16}
 state(){
   const g=this.g
   return {notify:g.notify,deal:g.deal,brand:g.brand,gameClock:this.gameClock,progress:this.progress,gameTime:this.gameTime,en:this.en,intro:this.intro,suggestion:g.suggestion,perf:this.perf,day:g.day,seed:g.seed,kit:g.kit,slot:g.slot,site:g.site.host.id,node:g.site.node,
    status:g.status,action:g.status==='plan'?g.suggestion==='skip'?'skip':g.fans.length&&g.deal!=='house'?'walkins':'go':g.status==='result'&&g.sale.hold?'notify':g.suggestion||'go',balance:g.balance,profit:g.sale&&g.sale.profit,sold:g.sold,loyal:g.sale&&g.sale.loyal,
    lens:this.lens?{site:this.lens.site.host.id,ratio:this.lens.ratio,ready:this.lens.ready}:null,fans:g.fans,people:g.pop.length,history:g.history.map(r=>r.profit),cam:this.cam,hits:this.hits}
 }
}
module.exports={Stage}
