'use strict'
const {shortcuts}=require('../shortcuts.js')
const {by,fmt}=require('../wx/miniprogram/lib/game')
const {anchor,idLabel,sprite}=require('../wx/miniprogram/lib/counter')
const {siteName}=require('../wx/miniprogram/lib/i18n')
const cap=(v,a,b)=>Math.min(b,Math.max(v,a))
const $=key=>document.getElementById(key)
const put=(el,v)=>{if(el.textContent!==v)el.textContent=v}
const hide=(k,v=true)=>{if($(k).hidden!==v)$(k).hidden=v}
const fmtClock=v=>Math.floor(v/60)+':'+String(Math.ceil(v)%60).padStart(2,'0')
const names=['The offer','No kitchen','No menu space','The recipe','Your own brand','Kitchen only','Chain Café','Student Rolls','Two subscribers','Moving kitchens','Four walk-ins','Send an alert','Returning customers','Open tonight?','Sales forecast','Skip this shift','Test before signing','Two cafés','Reading notes']
function connect(s,{qa,stage,opts,RESOURCES,NOTICES,translate,modal,release,touches,assets}){
 const g=s.g, root=$('one')
 const marks=[0,8,15,21,29,35,42,49,56,60,65,70,74,78,83,89,95,102,109]
 const text=(en,zh)=>s.en?en:zh
 let enabled=false,beat=0,adaptive=false,guideAct=0,ui='',zoom='',timed=false,paused=false,seconds=0
 let preferQR=null,folded=false,qrUsed=false,toRead=false,elapsed=0,ticked=0
 let art=null,waiting=false,failed=false,artKey='',heroAt=null,arrows='',lastPrompt='',blocked=false
 const history=[]
 let wasRunning=false
 const keys=shortcuts({
   english:()=>s.en,context:()=>enabled?'guide':'play',
   enter(){setDrop(false);release();wasRunning=s.running;if(wasRunning)s.pause()},
   leave(){if(wasRunning)resumeMap();wasRunning=false},
   details(){if(timed)paused=true;action.call(s,'info')}
 })
 function dirty(){s.first=true;s.hudKey=null;lastPrompt='';arrows='';artKey=''}
 const wide=()=>s.layout.wide&&s.layout.w>=900&&s.layout.h>=510
 const mark=(cmd)=>{guideAct++;try{return cmd()}finally{guideAct--}}
 const doAction=k=>mark(()=>s.action(k))
 const settle=()=>{if(g.status==='selling'){g.step(Math.max(0,g.duration-g.elapsed)+.01);s.first=true;s.hudKey=null}}
 function initLayout(){
  const l=s.layout,bb=root.style
  bb.setProperty('--bar',l.bar+'px');bb.setProperty('--footer',(l.h-l.base)+'px')
  bb.setProperty('--head',Math.max(5,l.top+8)+'px');bb.setProperty('--btop',l.bar+11+'px')
  bb.setProperty('--s',String(Math.min(l.w/1280,l.h/720)))
  bb.setProperty('--fit',String(Math.min(l.w/1280,(l.h-46)/720)))
  $('arrow').setAttribute('viewBox','0 0 '+l.w+' '+l.h)
  if(s.layout.menu?.height)$('tools').style.top=l.top+'px'
  syncBar()
 }
 function refreshQR(){
  const open=preferQR??(enabled&&wide())
  folded=!open
  hide('badge',!!(s.picker||s.lens||ui&&ui!=='board'||zoom)||(!open&&(!wide()||!enabled)&&!qrUsed))
  hide('scan',folded)
  put($('foldQR'),folded?'QR ▾':'▴')
  $('foldQR').setAttribute('aria-expanded',String(open))
  $('foldQR').title=folded?text('Show QR (K)','展开二维码 (K)'):text('Hide QR (K)','收起二维码 (K)')
  $('foldQR').setAttribute('aria-label',$('foldQR').title)
  put($('scan').querySelector('strong'),text('Scan to play','扫码试玩'))
 }
 function syncBar(){
  blocked=!!(s.picker||s.lens)
  if(blocked){hide('hero');hide('proposal');hide('cue');setDrop(false)}
  root.classList.toggle('dimmed',!!(s.picker||s.lens||ui||zoom))
  root.classList.toggle('showreading',ui==='board')
  $('guide').setAttribute('aria-pressed',String(enabled));put($('guide').querySelector('span'),text('Guide','引导'))
  put($('free').querySelector('span'),text('Free play','自由游玩'))
  $('free').setAttribute('aria-pressed',String(!enabled))
  $('choice').classList.toggle('free',!enabled)
  root.classList.toggle('guiding',enabled)
  const viewing=ui==='paper'||ui==='board'
  root.classList.toggle('viewing',viewing)
  hide('papers',!enabled||blocked||!!zoom||!!ui&&!viewing)
  for(const [id,on,name] of [['posterTab',ui==='paper',text('Poster','海报')],['readTab',ui==='board',text('Page 2','第二页')]]){
    const btn=$(id)
    btn.setAttribute('aria-expanded',String(on))
    put(btn.querySelector('span'),name)
    btn.title=(on?text('Collapse ','收起'):text('Expand ','展开'))+name
  }
  hide('poster',enabled);hide('reading',enabled)
  put($('download').querySelector('span'),text('Offline downloads','下载离线版'))
  put($('getStd'),text('Standard','普通清晰度'))
  put($('getFull'),text('Full detail','完整清晰度'))
  put($('downTitle'),text('Offline campus','离线校园'))
  put($('stdSize'),text('For smoother flight','轻量模型，优先流畅'))
  put($('fullSize'),text('All 3D assets','包含完整三维资源'))
  $('guide').title=text('Guided play (H)','引导模式 (H)');$('free').title=text('Free play (H)','自由游玩 (H)')
  hide('steps',!enabled);hide('timeleft',!timed);hide('cue',!enabled||!!(ui||zoom||s.lens||s.picker))
  put($('beat'),adaptive?text('Live','实操'):(beat+1)+' / 19')
  $('back').disabled=$('prev').disabled=!history.length
  const keyName=text('Keyboard shortcuts (?)','快捷键说明 (?)')
  $('mapKeys').title=keyName
  $('mapKeys').setAttribute('aria-label',keyName)
  const labels={
   shortcuts:text('Keyboard shortcuts','快捷键说明'),
   auto:timed?paused?text('Resume','继续放映'):text('Pause','暂停放映'):text('2-minute pitch','两分钟放映'),
   toQR:preferQR??(enabled&&wide())?text('Hide QR','收起二维码'):text('Show QR','展开二维码'),
   poster:text('Poster','海报'),reading:text('Reading','阅读材料'),gallery:text('Scenes','场景回看'),
   tour:text('Explore in 3D','三维校园'),full:text('Full screen','全屏'),
   resetGuide:text('Restart pitch','从头讲解')}
  for(const [id,str] of Object.entries(labels))put($(id).firstElementChild,str)
  refreshQR()
 }
 function toggleQR(){
   if(zoom==='large'){shrink();preferQR=false}
   else preferQR=!(preferQR??(enabled&&wide()))
   qrUsed=true;syncBar()
 }
 function hints(on){
  if(on===enabled)return
  enabled=on;s.guided=on
  if(!enabled){timed=paused=false;hide('hero');hide('proposal');s.reveal=false;s.liveArea=null;s.guideSpeed=1;hide('fans')}
  else if(!adaptive&&beat<=4)loadModel()
  dirty();syncBar()
 }
 function setDrop(b){hide('drop',!b);$('more').setAttribute('aria-expanded',String(b))}
 function pauseExtras(){
  if(timed)paused=true
  release()
  if(s.running)s.pause()
  syncBar()
 }
 function resumeMap(){
  if(ui||zoom||document.hidden||s.lens)return
  dirty();if(!s.running)s.start()
  stage.focus({preventScroll:true})
 }
 function enlarge(id,src){
  if(zoom){shrink();return}
  zoom=id;setDrop(false);pauseExtras()
  if(id==='enlarged')$('enlarged').src=src
  hide('large',id!=='large');hide('qrlink',id!=='large');hide('enlarged',id!=='enlarged');hide('zoom',false)
 }
 function shrink(){zoom='';hide('zoom');syncBar();resumeMap()}
 function attach(src,store=false){
   hide('photo',!src);hide('task',!!src)
   if(src)$('photo').src=src
   put($('photoTool'),src?'Show table':'Add photo')
   if(store)try{if(src)localStorage.setItem('cf.worksheet',src);else localStorage.removeItem('cf.worksheet')}catch{}
 }
 $('photoTool').onclick=()=>{if($('photo').hidden)$('taskPhoto').click();else attach('',true)}
 $('taskPhoto').onchange=()=>{
   const f=$('taskPhoto').files[0]
   if(!f||!/^image\/(png|jpeg|webp)$/.test(f.type))return
   const r=new FileReader();r.onload=()=>{attach(r.result,true);$('taskPhoto').value=''};r.readAsDataURL(f)
 }
 $('photo').onclick=()=>enlarge('enlarged',$('photo').src)
 $('enlargeNotes').onclick=()=>enlarge('enlarged',assets.excerpt)
 try{const photo=localStorage.getItem('cf.worksheet');if(photo&&/^data:image\/(png|jpeg|webp);base64,/.test(photo))attach(photo)}catch{}
 function closeSheet(){
  if(!ui)return
  hide(ui);ui='';hide('shade')
  if(toRead){toRead=false;beat=17;history.pop();timed=paused=false}
  syncBar();resumeMap()
 }
 function panel(id,final=false){
   setDrop(false)
   if(ui===id){closeSheet();return}
   if(ui)hide(ui)
   ui=id;toRead=final||toRead
   if(!final)pauseExtras()
   else {release();if(s.running)s.pause()}
   if(id==='board'){
    if(!$('excerpts').getAttribute('src'))$('excerpts').src=assets.excerpt
    hide('sourceCue',!enabled);$('board').scrollTop=0
   }
   if(id==='paper')$('art').src=assets.poster
   if(id==='grid'&&!$('frames').childElementCount)for(const [n,title] of names.entries()){
     const el=document.createElement('button'),img=new Image()
     img.loading='lazy';img.src=assets.clips[n];img.alt=''
     el.append(img,document.createTextNode(title))
     el.onclick=()=>{closeSheet();jump(n)}
     $('frames').append(el)
   }
   hide('shade',false);hide(ui,false);syncBar()

 }
 for(const area of assets.links){
   const a=document.createElement((area.url?.endsWith('credits.txt')||area.url==='https://github.com/DevEason/campus-founder')?'a':'button')
   a.title=area.label;a.setAttribute('aria-label',area.label)
   Object.assign(a.style,{left:area.x+'px',top:area.y+'px',width:area.w+'px',height:area.h+'px'})
   if(a.tagName==='A'){a.href=area.url;a.target='_blank';a.rel='noopener'}
   else if(area.qr)a.onclick=()=>enlarge('large')
   else if(area.url.endsWith('#shortcuts'))a.onclick=()=>keys.show('guide')
   else if(area.url.endsWith('#scenes'))a.onclick=()=>panel('grid')
   else if(area.url.endsWith('#campus'))a.onclick=()=>{closeSheet();openCamera()}
   else a.onclick=closeSheet
   $('paper').append(a)
 }
 function openCamera(){if(timed)paused=true;setDrop(false);s.action('camera');syncBar()}
 function launch(){
   if(failed||!window.FounderTheatre)return
   const l=s.layout,renderW=wide()?Math.min(1580,Math.max(1000,l.w)):Math.min(900,l.w*1.7)
   try{
    art=window.FounderTheatre($('cartoon'),Math.round(renderW),Math.round(renderW*.8),wide())
    dirty()
   }catch(e){failed=true;console.warn('Using the kiosk stills',e.message)}
 }
 function loadModel(){
   if(waiting||failed||art)return
   waiting=true
   if(opts.has('flat')||matchMedia('(prefers-reduced-motion: reduce)').matches){failed=true;return}
   const ready=()=>document.fonts.load("700 40px Fred").then(launch).catch(()=>{failed=true})
   if(window.FounderTheatre){ready();return}
   const file=document.createElement('script')
   file.src=assets.series;file.onload=ready;file.onerror=()=>{failed=true};document.head.append(file)
 }
 $('cartoon').addEventListener('webglcontextlost',()=>{failed=true;art=null;dirty()})
 function keep(){
   if(history.length>=30)history.shift()
   history.push({g:{...g,pools:new Map(g.pools),forecasts:new Map(g.forecasts),history:g.history.slice(),fans:g.fans.slice()},
    cam:{...(s.flight?.b||s.cam)},beat,adaptive,elapsed,dealFlip:s.flip,broadcast:s.broadcast})
 }
 function previous(){
  if(ui){closeSheet();return}
  if(!enabled){hints(true);return}
  timed=paused=false
  const z=history.pop()
  if(!z)return
  beat=z.beat;adaptive=z.adaptive;elapsed=z.elapsed
  Object.assign(g,z.g)
  s.flip=null;s.broadcast=-8;s.flight=null;s.snap=null
  mark(()=>s.change())
  if(s.layout.w===z.cam.w&&s.layout.h===z.cam.h)s.cam=z.cam
  else s.focus(false,true)
  s.dirty=true;dirty();syncBar()
 }
 const virgin=()=>g.status==='plan'&&!g.history.length&&!g.prev&&g.day===0&&g.deal==='own'&&g.kit===1&&g.slot===0&&g.site.host.id==='yidan'&&g.site.node===g.site.host.node&&g.seed===17
 function restart(){
  if(ui)closeSheet()
  if(zoom)shrink()
  if(!virgin())keep()
  adaptive=false;beat=0;elapsed=0;seconds=0;timed=paused=false
  mark(()=>{g.seed=17;g.reset(false);s.flip=null;s.broadcast=-9;s.change();s.focus(false,true)})
  dirty();hints(true);syncBar()
 }
 function enter(n){
   beat=n;elapsed=0;adaptive=false
   switch(n){
    case 0:case 1:break
    case 2:doAction('terms:rent');break
    case 3:doAction('terms:house');break
    case 4:doAction('terms:own');break
    case 5:case 6:case 7:
      settle();doAction('terms:'+['rent','house','own'][n-5]);doAction('go');break
    case 8:settle();break
    case 9:settle();doAction('moveCafe');break
    case 10:doAction('walkins');break
    case 11:settle();doAction('notify');break
    case 12:settle();break
    case 13:settle();doAction('demoSonghe');break
    case 14:break
    case 15:doAction('skip');break
    case 16:case 17:showPartners(n===16);break
    case 18:panel('board',true);break
   }
   dirty();syncBar()
 }
 function showPartners(move){
   const l=s.layout,a=s.uv[by('yidan').node],b=s.uv[by('canteen').node]
   if(!move)return
   const k=Math.min(4.15,l.w*.51/Math.max(1,Math.abs(a[0]-b[0])),(l.base-l.bar)*.40/Math.max(1,Math.abs(a[1]-b[1])))
   s.fly({x:l.w*.50-k*(a[0]+b[0])*.5,y:l.mid+(l.base-l.bar)*.135-k*(a[1]+b[1])*.5,k,w:l.w,h:l.h})
 }
 function jump(n){
   n=cap(n,0,18);restart()
   for(let i=1;i<=n;i++){keep();enter(i);if(s.flight){s.cam=s.flight.b;s.flight=null;s.dirty=true}}
   if(n<5)loadModel()
 }
 function next(){
  setDrop(false)
  if(ui){if(ui==='board'&&toRead){closeSheet();hints(false)}else closeSheet();return}
  if(!enabled){hints(true);return}
  timed=paused=false
  keep()
  if(adaptive)stepCustom()
  else enter(beat+1)
 }
 function stepCustom(){
   elapsed=0
   if(g.status==='selling'){settle();syncBar();return}
   if(g.status==='end'){panel('board');return}
   if(g.status==='plan'&&g.predict(g.site).cost*10>g.bank&&g.suggestion!=='skip'){
     if(g.kit===1)doAction('kit:0')
     else if(g.deal!=='rent')doAction('terms:rent')
     else doAction('skip')
   }else doAction(s.state().action)
   dirty();syncBar()
 }
 function automatic(){
  setDrop(false)
  if(timed)paused=!paused
  else{
    if(adaptive||beat===18)restart()
    hints(true);timed=true;paused=false;seconds=beat===0?0:marks[beat]
    if(!beat)elapsed=0
  }
  dirty();syncBar()
 }
 function followPlay(){
   const place=g.site.host.id,plan=g.status==='plan',ready=g.status==='result'
   let target=virgin()?0:-1
   // Joining the guide must never place an order or prescribe a different setup.
   const standard=g.seed===17&&g.kit===1&&g.site.node===g.site.host.node
   if(standard&&g.day===0&&g.slot===0&&place==='yidan'&&!plan&&g.status!=='end')
     target=g.deal==='rent'?5:g.deal==='house'?6:ready?8:7
   const pair=g.fans.length===2&&g.fans.includes(4)&&g.fans.includes(92)
   if(standard&&g.day===1&&g.bank===100&&pair&&place==='canteen'&&g.slot===1&&g.deal==='rent'&&g.status!=='end'){
     if(plan)target=9
     else if(g.sale.hold)target=10
     else if(g.sale.resume&&g.sale.before===4)target=ready?12:11
   }
   if(standard&&g.day===2&&g.bank===100&&pair&&place==='stadium'&&g.slot===2&&g.deal==='own'){
     if(plan)target=13
     else if(g.status==='end'&&g.sale?.skipped)target=15
   }
   adaptive=target<0;beat=Math.max(0,target);elapsed=0
   timed=paused=false;dirty();syncBar()
 }
 // Observe the actual game, including drag/drop and the 3D viewer's 'open here' action.
 const change=s.change,action=s.action,resize=s.resize,tick=s.tick,frame=s.frame
 s.change=function(){
   const r=change.call(s)
   if(!guideAct&&!sizing)followPlay()
   return r
 }
 let sizing=false
 s.resize=function(w,h){
   const old=s.cam,oldL=s.layout,retainView=!s.inspectSite
   sizing=true
   try{resize.call(s,w,h)}finally{sizing=false}
   if(retainView&&old&&oldL){
     s.cam=s.bound(w*.50-(oldL.w*.5-old.x),s.layout.mid-(oldL.mid-old.y),old.k)
     s.inspectSite=false
   }
   if(enabled&&!adaptive&&(beat===16||beat===17))showPartners(true)
   initLayout();dirty()
 }
 s.action=function(key){
   if(key==='info'&&!s.lens&&!s.picker)return keys.show()
   if(!guideAct&&['lang','camera','picker','info'].includes(key)&&timed&&key!=='lang')paused=true
   if(!guideAct&&enabled&&/^(?:moveCafe|demoSonghe|go|walkins|notify|skip|silent|replay|terms:|slot:|kit:|site:|pick:|flip)/.test(key))keep()
   const result=action.call(s,key)
   if(['camera','picker','dismiss','lang','info'].includes(key)){syncBar();dirty()}
   return result
 }
 function run(dt){
   if(!enabled||ui||zoom||s.picker||s.lens||modal.open)return
   if(timed&&!paused){
     seconds=Math.min(120,seconds+dt)
     while(beat<18&&seconds>=marks[beat+1]){keep();enter(beat+1)}
     put($('timeleft'),'Ⅱ  '+fmtClock(Math.ceil(120-seconds)))
   }
   elapsed+=dt
 }
 s.tick=function(dt){
   run(dt)
   s.guideSpeed=enabled&&!adaptive&&(beat===5||beat===6||beat===7||beat===10||beat===11)?(beat===11?1.3:1.52):1
   tick.call(s,enabled&&timed&&paused?0:dt)
 }
 s.frame=function(...a){
   const was=s.perf.frames
   frame.apply(s,a)
   if(blocked!==!!(s.picker||s.lens)){syncBar();dirty()}
   if(was!==s.perf.frames&&enabled&&!s.picker&&!s.lens&&!ui&&!zoom)render()
 }

 function kiosk(l,px,py){
   const region=l.base-l.bar
   const k=Math.min(l.w*(l.wide?.61:.98),region*(l.wide?1.26:1.05))*cap(s.cam.k/(l.wide?3.32:Math.min(l.w/136,region/119)),.36,1.36)
   const height=.8*k,x=px-k*.564,y=py-height*(l.wide?(l.w<1160?.452:.495):.595)
   window.anchor=heroAt={x:px,y:py,w:k,h:height,left:x,top:y,scale:k/715}
   $('stand').style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(k/900)+')'
   s.liveArea={x:x+.205*k,y:y+.135*height,w:.652*k,h:.676*height}
   if(!failed&&!waiting)loadModel()
   const period=wide()?47:64
   const useWebGL=!!(art&&!failed)
   const now=performance.now()
   if(useWebGL&&(now-ticked>period||artKey!==beat)){
     try{art.show(beat,Math.min(9,elapsed),s.clock);ticked=now;artKey=beat}
     catch(e){failed=true;art=null}
   }
   if(!art||failed){
     if($('still').dataset.scene!==String(beat)){$('still').src=assets.hero[beat];$('still').dataset.scene=String(beat)}
   }
   hide('cartoon',!art||failed);hide('still',!!art&&!failed)
   const ok=!!(art&&!failed||$('still').complete&&$('still').naturalWidth>100)
   hide('hero',!ok)
   return ok
 }
 function pointFor(name,xx,yy){
    const u=heroAt
    return art&&!failed&&artKey===beat?art.target(name):[u.left+xx*u.w,u.top+yy*u.h]
 }
 function mid(key,x,y){
   const hit=s.hits.find(a=>a.key===key)
   return hit?[hit.x+hit.w*.5,hit.y+hit.h*.5]:[x,y]
 }
 function customPrompt(l,pos){
   const alt=g.deal==='house',forecast=g.predict(g.site),live=g.sale
   const here=siteName(g.site.host.id,s.en)
   let phrase='',end=pos,pad=50
   if(g.status==='plan'){
     const cost=forecast.cost
     const short=cost*10>g.bank
     if(short)phrase=text('Over budget. Try a smaller batch.','成本超过余额，试试小批量。')
     else if(g.suggestion==='skip')phrase=text('Need '+cost+' sales. Worth the risk?',cost+' 份回本，值得冒险吗？')
     else phrase=text(here+' needs '+cost+' sales to break even.',here+'要卖 '+cost+' 份才能回本。')
     end=mid(g.suggestion==='skip'?'skip':short?'kit:0':s.state().action,l.w*.66,l.by+28);pad=26
   }else if(g.status==='selling'){
     const n=Math.max(0,live.cost-g.sold)
     phrase=n?text(n+' more to break even.','还差 '+n+' 单回本。'):text('You’ve covered the cost.','你已经回本了。')
   }else if(g.status==='result'){
     if(live.hold){phrase=text('Alert '+g.fans.length+' subscribers?', '通知 '+g.fans.length+' 位老客吗？');end=mid('notify',l.w*.79,l.by+60);pad=30}
     else if(alt)phrase=text(g.sold+' sold. Who remembers you?', '卖出 '+g.sold+' 份，谁记得你的品牌？')
     else if(live.loyal)phrase=text(live.loyal+' came back. '+fmt(live.profit)+' this shift.',live.loyal+' 人复购，本轮 '+fmt(live.profit)+'。')
     else if(live.newFans.length)phrase=text(live.newFans.length+' new followers. Move cafés?',live.newFans.length+' 人关注了你。要换家店吗？')
     else phrase=text(g.sold+' sold. Try a different deal?', '卖出 '+g.sold+' 份，换种合作试试？')
   }else{
     phrase=text('Who came back for your brand?','换店后，谁还认你的品牌？')
     end=[l.w*.5,l.by+23];pad=19
   }
   return [phrase,end,pad]
 }
 function render(){
   const l=s.layout,{w,h,bar,base}=l,a=anchor(s),p=s.xy(g.site.node)
   const active=enabled&&!ui&&!zoom&&!s.picker&&!s.lens&&!s.dragging()&&!s.flash
   const need=active&&!adaptive&&beat<=4&&s.cam.k>1.03&&p[0]>0&&p[0]<w&&p[1]>bar&&p[1]<base
   const src=need&&kiosk(l,p[0],p[1])
   if(!need)hide('hero')
   if(s.reveal!==!!src){s.reveal=!!src;if(!src)s.liveArea=null;s.first=true;s.hudKey=null}
   const pilot=active&&!adaptive&&(beat===16||beat===17)
   hide('proposal',!pilot);hide('fans');hide('cue',!active)
   if(!active)return
   let label='',focus=[a.x,a.y-a.r*.5],pad=42,offset=0,curve=1
   const obj=(name,x,y)=>src?pointFor(name,x,y):focus
   const compact=w<1140||!l.wide,r=base-bar
   const hit=(key,x=.78,y=.68)=>mid(key,w*x,l.by+l.bh*y)
   const done=g.status==='result'
   if(adaptive){[label,focus,pad]=customPrompt(l,focus)}
   else switch(beat){
    case 0:label=text('Would you trade your name for ¥10?','多赚 10 元，你愿意放弃署名吗？');focus=obj('sign',.57,.17);pad=l.wide?122:35;offset=-.255;curve=-.93;break
    case 1:label=text('We need a commercial kitchen.','首先得有商用厨房。');focus=obj('lock',.58,.4);pad=35;offset=-.249;curve=-.93;break
    case 2:
     if(elapsed<1.86&&art){label=text('Rent one shift to get in.','先租一个时段。');focus=obj('lock',.4,.5);offset=-.255}
     else{label=text('Who will put us on the menu?','谁愿意把我们的卷饼写上菜单？');focus=obj('menu',.8,.57);offset=.151;pad=30}
     break
    case 3:label=text('The café could copy our recipe.','餐厅可能复制我们的配方。');focus=obj('recipe',.57,.44);offset=-.246;pad=41;curve=-.67
     if(elapsed>2.68){label=text('Whose name is on the bag?','看袋子上写的是谁的名字。');focus=obj('bag',.7,.75);offset=.15;pad=34;curve=.91}
     break
    case 4:label=text('Rent a shift. Keep our name on the menu.','租用厨房，以自己的品牌上菜单。');focus=obj('own',.81,.61);offset=.128;pad=20;break
    case 5:label=done?text(g.sold+' sold. We lose ¥'+(-g.sale.profit)+'.','只卖了 '+g.sold+' 份，亏了 '+(-g.sale.profit)+' 元。'):text('Only passers-by see us.','只租厨房，只有路人看得到。');offset=-.156
      if(done){focus=hit('terms:rent',.2,.6);pad=27}
      break
    case 6:label=done?text('We earn ¥'+g.sale.profit+'. Who remembers us?','赚了 '+g.sale.profit+' 元，谁记得我们？'):text('Chain Café gets the credit.','菜单上只有连锁餐厅的名字。');offset=-.139;focus=[a.x,a.y-a.r*.73];pad=19;break
    case 7:label=text('We pay ¥10 more for our own name.','多花 10 元，把自己的品牌写上菜单。');focus=[a.x+a.side*a.r*.525,a.y-a.r*.23];pad=26;offset=-.178;break
    case 8:case 12:{
      let ids=(beat===8?g.sale?.newFans:g.sale?.returned)||[]
      label=beat===8?text(g.sold+' sold. Two choose to follow us.',g.sold+' 份刚好回本。两人主动关注了我们。'):text('Both return. We break even.','两人都回来了，刚好回本。')
      put($('fans'),ids.slice().sort((a,b)=>a-b).map(id=>'♥ '+idLabel(id)).join('    '))
      const x=cap(a.x+Math.min(110,w*.11),85,w-90),y=cap(a.y+21,bar+120,base-46)
      $('fans').style.left=x+'px';$('fans').style.top=y+'px'
      hide('fans',!ids.length);focus=[x,y+13];pad=36;offset=.145;curve=1.3
      break
    }
    case 9:label=text('New kitchen. No menu listing.','换到中心餐厅，撤下菜单。');pad=45;offset=-.084;break
    case 10:label=done?text('Two sales short. What now?','还差两单回本，怎么办？'):text('Can walk-ins cover the rent?','只靠路人能回本吗？')
       if(done){focus=hit('notify');pad=34;offset=.092;curve=.7}
       break
    case 11:{
      label=text('Send 04 and 92 the new address.','把新地址发给 04 和 92。')
      const who=s.paths?.[g.sold>4?92:4]
      if(who&&who.x>0&&who.x<w&&who.y>bar&&who.y<base)focus=[who.x,who.y-28]
      pad=24;offset=-.15;break
    }
    case 13:label=text('A busy stadium. Enough buyers?','松禾人很多，会有多少人买？');focus=[a.x+40,a.y-44];offset=-.11;break
    case 14:{
     const f=g.predict(g.site)
     label=text('Need '+f.cost+' sales. Expect '+f.low+'–'+f.high+'.',f.cost+' 份回本，预计只卖 '+f.low+'–'+f.high+' 份。')
     const b=s.hits.find(x=>x.key==='kit:0')
     focus=[b?b.x+Math.min(125,l.bw*.28):w*.6,l.by+(l.wide?l.bh*.235:l.bh*.67)];offset=.137;pad=19;curve=-.46;break
    }
    case 15:label=text('Skip this shift. Keep ¥'+g.bank+'.','今晚不开店，保住 '+g.bank+' 元。');focus=[w*.50,l.by+l.bh*.17];pad=20;offset=.184;break
    case 16:case 17:{
      const loc=['yidan','canteen'].map(n=>s.xy(by(n).node))
      const size=cap(Math.min(w/980,r/511),.52,1.25)
      for(const [j,[x,y]] of loc.entries()){
       const el=$('partner'+(j+1))
       if(el.dataset.art!==String(s.en)&&s.images.booth&&s.images.signs){
        let tile=el.querySelector('canvas')
        if(!tile){tile=document.createElement('canvas');tile.width=tile.height=320;el.append(tile)}
        const c=tile.getContext('2d');c.clearRect(0,0,320,320);sprite(c,s.images,'own',0,0,320,0,s.en)
        el.dataset.art=String(s.en)
        put(el.querySelector('b'),j?text('Central Canteen','中心餐厅'):text('Yidan Library','一丹图书馆'))
       }
       const k=size*(j?(beat===17?1-(1-cap(elapsed/.66,0,1))**3:0):1)
       el.style.transform='translate('+x+'px,'+y+'px) scale('+k+')'
      }
      label=beat===16?text('Test the deal before spending real money.','先在模拟中试，再决定要不要真花钱。'):text('Would you back a two-café trial?','你愿意支持两家店的试点吗？')
      focus=loc[beat-16].slice();focus[1]-=size*64;pad=size*62;offset=beat===16?-.108:.10;break
    }
   }
   if(s.cam.k<1.04&&g.status==='plan'&&beat<14){focus=p;pad=28}
   const clearance=folded||$('badge').hidden?8:Math.min(w*.28,$('badge').offsetWidth+18)
   const key=[label,compact,offset,w,clearance,beat].join('|')
   if(lastPrompt!==key){
    put($('cuetext'),label)
    const bubble=$('hint'),margin=compact?12:26
    const qlimit=compact&&clearance>65?clearance:compact?8:clearance
    bubble.style.maxWidth=Math.min(w-margin-qlimit,compact?w-22:w*.52)+'px'
    const bw=bubble.offsetWidth,bh=bubble.offsetHeight
    let x=cap(w*(compact?.50:.5+offset),margin+bw/2,w-qlimit-bw/2-margin*.3)
    const y=bar+cap(r*(compact?.037:need?.067:.102),10,65)+(w<1140||!l.wide?(h<520?29:39):0)
    bubble.style.left=x+'px';bubble.style.top=y+'px'
    root._bubble={x,y:y+bh*.5,bw,bh}
    lastPrompt=key
   }
   if(!(focus&&Number.isFinite(focus[0])&&Number.isFinite(focus[1])))return
   const {x,y,bw,bh}=root._bubble
   const fx=cap(focus[0],12,w-16),fy=cap(focus[1],bar+10,h-20)
   const dx=fx-x,dy=fy-y,dist=Math.hypot(dx,dy)||1
   const t=compact?.105:.17
   const mx=x+dx*.5+dy*t*curve,my=y+dy*.5-dx*t*curve
   const angle=Math.atan2(fy-my,fx-mx),len=cap(pad*(compact?.68:1),4,dist*.41)
   const ex=fx-Math.cos(angle)*len,ey=fy-Math.sin(angle)*len,sz=compact?13:17
   const line=(s.flight&&beat>=9||Math.abs(dx)<bw*.5&&Math.abs(dy)<bh*.5+len+12)?'':('M'+x+' '+y+'Q'+mx+' '+my+' '+ex+' '+ey+'M'+(ex-sz*Math.cos(angle-.56))+' '+(ey-sz*Math.sin(angle-.56))+'L'+ex+' '+ey+'L'+(ex-sz*Math.cos(angle+.56))+' '+(ey-sz*Math.sin(angle+.56)))
   if(arrows!==line){arrows=line;$('cueshadow').setAttribute('d',line);$('cuearrow').setAttribute('d',line)}
 }

 function full(){
  if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen)?.call(document)?.catch?.(()=>{})
  else (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)?.call(document.documentElement)?.catch?.(()=>{})
 }
 const handlers={
  shortcuts:()=>keys.show(),mapKeys:()=>keys.show(),
  guide:()=>hints(true),free:()=>hints(false),posterTab:()=>panel('paper'),readTab:()=>panel('board'),download:()=>panel('downloads'),back:previous,prev:previous,next,forward:next,
  auto:automatic,timeleft:automatic,scan:()=>enlarge('large'),foldQR:toggleQR,toQR:toggleQR,
  poster:()=>panel('paper'),gallery:()=>panel('grid'),reading:()=>panel('board'),
  unshade:closeSheet,small:shrink,large:shrink,enlarged:shrink,
  resetGuide:restart,full,tour:openCamera
 }
 for(const [id,fn] of Object.entries(handlers))$(id).onclick=()=>{setDrop(false);fn()}
 $('more').onclick=()=>{syncBar();setDrop($('drop').hidden)}
 $('zoom').onclick=e=>{if(e.target===$('zoom'))shrink()}
 $('shade').onclick=e=>{if(e.target===$('shade'))closeSheet()}
 document.addEventListener('pointerdown',e=>{if(!$('drop').hidden&&!e.target.closest('#tools,#drop'))setDrop(false)},true)
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){if(timed)paused=true;return}
   if(ui||zoom||keys.open)s.pause()
 })
 function hotkeys(e){
   if(modal.open||touches.size||s.picker||s.lens||e.altKey||e.metaKey||e.ctrlKey)return
   if(keys.handle(e))return
   const k=e.key.toLowerCase()
   const cancel=()=>{e.stopImmediatePropagation();e.preventDefault()}
   if(k==='escape'&&!$('drop').hidden){setDrop(false);cancel();return}
   if(zoom){
     cancel()
     if(k==='escape'||k==='q')shrink()
     else if(k==='k')toggleQR()
     return
   }
   if(e.repeat&&!['=','+','-'].includes(k)){cancel();return}
   if(ui){
     cancel()
     if(k==='escape'||k==='t'&&ui==='board'||k==='p'&&ui==='paper'||k==='v'&&ui==='grid'||k==='arrowleft'||k==='pageup')closeSheet()
     else if(k==='arrowright'||k==='pagedown')next()
     else if(k==='q')enlarge('large')
     else if(k==='k')toggleQR()
     else if(k==='home')restart()
     else if(k==='h'||k==='g'){closeSheet();hints(false)}
     else if(k==='f')full()
     return
   }
   const map={h:()=>hints(!enabled),arrowright:next,pagedown:next,arrowleft:previous,pageup:previous,q:handlers.scan,k:toggleQR,
     t:handlers.reading,p:handlers.poster,v:handlers.gallery,g:()=>hints(false),a:automatic,d:openCamera,
     end:handlers.reading,f:full}
   if(enabled){map.home=restart;map.escape=()=>hints(false)}
   if(!map[k])return
   cancel();setDrop(false);map[k]()
 }
 window.addEventListener('keydown',hotkeys,true)
 initLayout()
 if(qa){
   window.studio.guide=()=>({enabled,beat,elapsed,adaptive,timed,paused,seconds,folded,ui,zoom,webgl:!!art,history:history.length})
   window.studio.clock=(v)=>{elapsed=v;dirty()}
   window.studio.goTo=jump
 }
 const hash=location.hash
 if(hash==='#shortcuts')keys.show('guide')
 else if(hash==='#scenes')panel('grid')
 else if(hash==='#guide')hints(true)
 else if(hash==='#campus')setTimeout(openCamera,150)
 else if(hash==='#reading')panel('board')
 else if(hash==='#poster')panel('paper')
 else if(hash==='#auto')automatic()
 else if(hash.startsWith('#scene-'))jump(Number(hash.slice(7))||0)
 if(/^#(guide|scenes|shortcuts|campus|poster|reading|auto|scene-\d+)$/.test(hash)){
   try{window.history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
}
module.exports={connect}
