// SUSTech Campus Walk, © 2026 contributors. Apache-2.0 viewer modules.
// Classroom adaption by Campus Founder. Model under CC BY-NC 4.0, see credits.txt.
import {shortcuts} from '../shortcuts.js'
import {Drone,clamp,viewPose,viewFov,flightKeys} from '../walk/public/js/drone.js'
import {openScene} from '../walk/public/js/airspace.js'
import {t} from '../walk/public/js/locale.js'
import {pins,views} from './places.js'
const standard=window.CAMPUS_TIER==='standard'
const params=new URLSearchParams(location.search),en=params.get('lang')==='en'
const title=(zh,english)=>en?english:zh
document.documentElement.lang=en?'en':'zh-CN'
const $=x=>document.getElementById(x),canvas=$('model')
const map={yidan:'yidan',lakeside:'zhicheng',stadium:'stadium',business:'business',engineering:'eng',canteen:'center',lynn:'lynn',teaching:'teaching',liyuan:'liyuan',innovation:'chuangyuan',xinyuan:'xinyuan'}
const reverse=Object.fromEntries(Object.entries(map).map(([k,v])=>[v,k]))
const entry=params.get('site')||'yidan',linked=window.parent!==window
const ref=views.find(v=>v.id===(map[entry]||entry))||views[18]
const gamebase=new URL('../',location.href)
const rig=new Drone(()=>0)
const cruising='cf.flight.speed'
function speed(value,save=true){
  rig.cruise=clamp(Math.round(Number(value)/2)*2||48,6,120)
  $('cruise').value=String(rig.cruise)
  $('velocity').textContent=rig.cruise+' m/s'
  if(save){try{localStorage.setItem(cruising,String(rig.cruise))}catch{}}
}
try{speed(Number(localStorage.getItem(cruising))||48,false)}catch{speed(48,false)}
$('cruise').oninput=e=>speed(e.target.value)
$('cruise').onchange=()=>focus()
$('faster').onclick=()=>{speed(rig.cruise+6);focus()}
$('slower').onclick=()=>{speed(rig.cruise-6);focus()}
const pointer=new Map()
let scene,paused=false,ready=false,mode='orbit',aim,dist,polar,bearing,current=ref,scheduled=false,auto=false,last=0,hidehint,failed=false
const rad=Math.PI/180,buttons=['orbit','fly','fix','go']
const set=(id,txt)=>{if($(id).textContent!==txt)$(id).textContent=txt}
const show=(id,y)=>$(id).hidden=!y
const heading=()=>Math.round((rig.yaw%360+360)%360)
const before=window.location.href.includes('?')&&params.has('proof')
let light=Number(params.get('time')??2)
if(![0,1,2,3,4].includes(light))light=2
const lights=en?['Dawn','Morning','Noon','Afternoon','Night']:['黎明','清晨','正午','午后','夜晚']
const slots=[1,2,4]
const focus=()=>{canvas.focus({preventScroll:true})}
const post=(action,extra={})=>parent.postMessage({product:'campus-walk',action,...extra},'*')
function quit(act='close'){
 const site=reverse[current.id]||'yidan'
 if(linked)post(act,{site})
 else location.href=gamebase.href+(en?'?lang=en':'')
}
function ui(){
 set('level',(standard?title('普通','Standard'):title('完整','Full'))+' ▾')
 show('level',ready&&window.CAMPUS_PACKAGE!=='standard')
 show('rate',ready&&mode==='fly')
 $('cruise').setAttribute('aria-label',title('飞行速度，米每秒','Flight speed in metres per second'))
 $('level').title=title('更改清晰度','Change detail level')
 set('orbit',title('环绕建筑','Orbit'))
 set('fly',title('自由飞行','Fly'))
 set('go',linked?title('在此开店','Use site'):title('试玩','Play'))
 show('go',!linked||!!reverse[current.id]&&mode==='orbit'&&params.get('editable')!=='0')
 set('sun',lights[light]+' ▾')
 set('details',title('改编说明','Credits'))
 set('progress',title('正在载入三维校园','Loading 3D campus'))
 set('sources',title('素材来源与完整许可','Sources and license texts'))
 set('close',title('继续探索','Continue'))
 set('forecast',linked?title('回到建筑全貌与客流预测','Building and sales forecast'):title('打开创业模拟器','Open simulator'))
 $('site').value=current.id
 document.body.classList.toggle('fly',mode==='fly')
 for(let k of ['orbit','fly']){$(k).classList.toggle('on',mode===k);$(k).setAttribute('aria-pressed',String(mode===k))}
 show('move',mode==='fly');show('numbers',ready);show('elev',true)
 set('up',mode==='fly'?'↑':'+');set('down',mode==='fly'?'↓':'−')
 $('fix').title=title('重置视角','Reset view')
 $('exit').title=linked?title('返回经营','Back to game'):title('打开游戏','Open game')
 set('how',title('拖动画面环绕或转向，滚轮或双指缩放。WASD 和方向键都能前后左右移动。Enter 上升，Shift 下降。拖动滑杆或按 [ 和 ] 调速。手机左侧摇杆移动，右侧升降。','Drag to orbit or turn. Use WASD or the arrow keys to fly, Enter to climb and Shift to descend. Use the speed slider or [ and ]. On a phone use the left stick to move, the right buttons for altitude.'))
 set('license',title('模型改编自 SUSTech Campus Walk，© 2026 原项目贡献者。模型采用 CC BY-NC 4.0，浏览器代码采用 Apache 2.0。本次非商业课堂改编增加建筑环绕、选址联动和分区加载。地理数据 © OpenStreetMap 贡献者。非官方重建，仅供体验。','Adapted from SUSTech Campus Walk © 2026 contributors. Model CC BY-NC 4.0. Code Apache 2.0. Noncommercial teaching adaptation with orbit controls, grouped streaming and café selection. © OpenStreetMap contributors. Unofficial reconstruction.'))
}
function tip(str){
 clearTimeout(hidehint)
 set('hint',str);show('hint',true);hidehint=setTimeout(()=>show('hint',false),4300)
}
function intro(){
 tip(mode==='orbit'?title('拖动环绕建筑，双指或滚轮缩放','Drag to orbit. Pinch or scroll to zoom.'):matchMedia('(pointer:coarse)').matches?title('摇杆移动，右侧升降，拖动转向','Move with the stick, use arrows for height, drag to turn.'):title('WASD 或方向键移动，Enter 上升，Shift 下降，? 查看快捷键','WASD or arrows to fly. Enter to climb, Shift to descend. Press ? for shortcuts.'))
}
function queue(){
 if(!scheduled&&!paused){scheduled=true;requestAnimationFrame(render)}
}
function look(){
 const a=bearing*rad,b=polar*rad,d=dist*Math.cos(b)
 rig.x=aim[0]-Math.sin(a)*d;rig.z=aim[2]+Math.cos(a)*d
 rig.y=Math.max(aim[1]+Math.sin(b)*dist,(scene?scene.floor(rig.x,rig.z,1500):0)+2)
 rig.targetYaw=rig.yaw=bearing
 rig.targetPitch=rig.pitch=-Math.atan2(rig.y-aim[1],d)/rad
}
function go(v,notify=true){
 current=v;mode='orbit';rig.clear();pointer.clear()
 const [x,y,z,yaw,pitch]=viewPose(v,innerWidth,innerHeight)
 const coords=v.id==='yidan'?[-453,-307,54]:pins[v.id]||[-243,16,54]
 const dx=coords[0]-x,dz=-coords[1]-z
 let radius=v.id==='sky'?580:Math.max(12,Math.hypot(dx,dz))
 const height=v.id==='sky'?55:clamp(y+Math.tan(pitch*rad)*radius,coords[2]-25,coords[2]+3)
 aim=[coords[0],height,-coords[1]]
 bearing=Math.atan2(dx,-dz)/rad
 polar=clamp(Math.atan2(y-height,radius)/rad,6,78)
 const scale=innerHeight>innerWidth?1.16:1.13
 dist=clamp(Math.hypot(radius,y-height)*scale,12,1450)
 rig.fov=clamp(viewFov(v,innerWidth,innerHeight)*1.06,36,86)
 if(v.id==='yidan'){
    const portrait=innerWidth<innerHeight
    aim=[-453,52,307];dist=portrait?Math.max(202,94*innerHeight/innerWidth):165
    polar=portrait?33:34;bearing=17;rig.fov=portrait?82:56
 }
 rig.light=light
 look();ui();queue()
 if(ready&&notify)intro()
}
function fly(){
 if(mode==='fly')return
 const pos=rig.pose;mode='fly';rig.reset(pos);rig.light=light
 ui();intro();queue()
}
function render(now){
 scheduled=false
 if(!scene||paused)return
 last=now
 let active=false
 if(mode==='orbit')look()
 else active=rig.tick(now)
 active=!!(active||pointer.size)
 scene.render(active)
 set('numbers',heading()+'°    '+Math.round(rig.y-27.55)+' m')
 set('velocity',rig.cruise+' m/s')
 if(active)queue()
}
function zoom(k){
 if(mode==='orbit'){dist=clamp(dist*k,9,1460);look()}
 else rig.fov=clamp(rig.fov*k,26,88)
 queue()
}
const distance=()=>{
 if(pointer.size!==2)return 0
 const [a,b]=Array.from(pointer.values());return Math.hypot(a[0]-b[0],a[1]-b[1])
}
canvas.onpointerdown=e=>{
 focus();if(pointer.size>=2)return
 pointer.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId);show('hint',false);queue()
}
canvas.onpointermove=e=>{
 const old=pointer.get(e.pointerId);if(!old)return
 const a=distance()
 pointer.set(e.pointerId,[e.clientX,e.clientY])
 if(a){zoom(a/Math.max(1,distance()));return}
 const dx=e.clientX-old[0],dy=e.clientY-old[1]
 if(mode==='orbit'){
   bearing+=dx*285/Math.max(440,innerWidth)
   polar=clamp(polar-dy*141/innerHeight,4,85);look()
 }else rig.aim(-dx*.195,dy*.171)
 queue()
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{pointer.delete(e.pointerId);queue()}
canvas.addEventListener('wheel',ev=>{ev.preventDefault();zoom(Math.exp(clamp(ev.deltaY*.0012,-.4,.4)))},{passive:false})

function stopStick(){rig.forward=rig.strafe=0;$('move').firstElementChild.nextElementSibling.style.transform='';queue()}
const stick=$('move')
let contact
function steer(e){
 if(contact!==e.pointerId)return
 const r=stick.getBoundingClientRect(),dx=e.clientX-r.x-r.width/2,dy=e.clientY-r.y-r.height/2,k=1/Math.max(33,Math.hypot(dx,dy))
 rig.strafe=dx*k;rig.forward=-dy*k
 stick.querySelector('i').style.transform='translate('+33*dx*k+'px,'+33*dy*k+'px)';queue()
}
stick.onpointerdown=e=>{contact=e.pointerId;stick.setPointerCapture(contact);steer(e)}
stick.onpointermove=steer
stick.onlostpointercapture=stick.onpointerup=stick.onpointercancel=e=>{contact=null;stopStick()}
for(const id of ['up','down']){
 const d=id==='up'?1:-1
 $(id).onpointerdown=e=>{if(mode==='orbit'){zoom(d===1?.76:1.30);return}
  $(id).setPointerCapture(e.pointerId);rig.lift=d;queue()}
 $(id).onpointerup=$(id).onpointercancel=$(id).onlostpointercapture=()=>{rig.lift=0;queue()}
}
// Typing ? can begin with the same Shift press used to descend.
let chordStart=null
const keys=shortcuts({
 english:()=>en,context:()=>'flight',
 enter(){halt();show('hint',false)},
 leave(){focus();queue()},
 details(){show('info',true)}
})
$('help').title=title('快捷键说明 (?)','Keyboard shortcuts (?)')
$('help').setAttribute('aria-label',$('help').title)
$('help').setAttribute('aria-keyshortcuts','F1 /')
function halt(){contact=null;rig.clear();pointer.clear();stopStick()}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(!keys.open && (e.key==='?'||e.key==='？') && chordStart && performance.now()-chordStart.at<700){
   mode=chordStart.mode;rig.reset(chordStart.pose);ui();queue()
 }
 if(!e.repeat)chordStart=null
 if(ready&&$('info').hidden&&$('initial').hidden&&keys.handle(e))return
 if(e.key==='Escape'){
  if(!$('info').hidden){$('close').click();return}
  if(!$('initial').hidden&&ready){hideChooser();return}
  quit();return
 }
 if(!ready||!$('info').hidden||!$('initial').hidden)return
 if(e.target.tagName==='SELECT'||(e.target===$('cruise')&&e.code.startsWith('Arrow')))return
 if(e.target.tagName==='BUTTON'&&e.key==='Enter'&&e.target.matches(':focus-visible')&&mode!=='fly')return
 if(e.code==='BracketLeft'||e.code==='BracketRight'){
  e.preventDefault();speed(rig.cruise+(e.code==='BracketLeft'?-6:6));return
 }
 if(e.key==='+'||e.key==='='){zoom(.85);return}
 if(e.key==='-'){zoom(1.16);return}
 if(!flightKeys.has(e.code))return
 if(!e.repeat && (e.code==='ShiftLeft'||e.code==='ShiftRight') && !rig.keys.size && !pointer.size){
   chordStart={at:performance.now(),mode,pose:rig.pose}
 }
 e.preventDefault()
 fly();focus()
 rig.keys.add(e.code)
 show('hint',false);queue()
})
window.addEventListener('keyup',e=>{
 if(!e.shiftKey)chordStart=null
 rig.keys.delete(e.code)
 if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!rig.pressed('ShiftLeft','ShiftRight','KeyQ','KeyF','PageDown','KeyC')&&rig.lift>=0)rig.vy=Math.max(0,rig.vy)
 if((e.code==='Enter'||e.code==='NumpadEnter')&&!rig.pressed('Enter','NumpadEnter','KeyE','Space','PageUp','KeyR')&&rig.lift<=0)rig.vy=Math.min(0,rig.vy)
 queue()
})
window.addEventListener('blur',halt)
window.addEventListener('resize',()=>{scene?.resize();queue()})
document.addEventListener('visibilitychange',()=>{paused=document.hidden;if(paused)halt();else queue()})
$('sun').onclick=()=>{light=(light+1)%5;rig.light=light;ui();queue()}
$('fix').onclick=()=>go(current)
$('orbit').onclick=()=>go(current)
$('fly').onclick=()=>{fly();focus()}
$('help').onclick=()=>keys.show()
$('close').onclick=()=>{show('info',false);focus()}
$('exit').onclick=()=>quit()
$('go').onclick=()=>quit('place')
$('forecast').onclick=()=>quit('forecast')
function hideChooser(){
 show('initial',false);show('head',true);show('choice',false);show('loading',true)
 ui();focus();queue()
}
function chooseLevel(level){
 if(level===window.CAMPUS_TIER){hideChooser();return}
 const u=new URL(location.href)
 u.searchParams.set('quality',level);u.searchParams.set('time',String(light))
 u.searchParams.set('site',reverse[current.id]||current.id)
 const resume={pose:rig.pose,mode,fov:rig.fov,aim,dist,polar,bearing}
 u.hash='return='+encodeURIComponent(JSON.stringify(resume))
 location.replace(u)
}
$('level').onclick=()=>{
 halt();show('initial',true);show('choice',true);show('loading',false);show('head',false)
 $('cancelPick').onclick=hideChooser
 $('standard').onclick=()=>chooseLevel('standard')
 $('fullDetail').onclick=()=>chooseLevel('full')
}
$('site').onchange=e=>{go(views.find(v=>v.id===e.target.value));focus()}
for(const v of views)$('site').add(new Option(t(v.name),v.id))
$('cover').src=window.POSTCARD[reverse[ref.id]||'yidan']
go(ref,false)
if(before)window.flight={rig,get scene(){return scene},get mode(){return mode},get ready(){return ready}}
;(async()=>{
 scene=await openScene(canvas,rig,p=>set('percentage',p+'%'),queue)
 rig.floor=scene.floor;scene.resize();ready=true
 if(location.hash.startsWith('#return=')){
   try{
     const back=JSON.parse(decodeURIComponent(location.hash.slice(8)))
     if(back.pose.length===5&&back.pose.concat(back.aim||[],[back.fov,back.bearing,back.polar,back.dist]).every(Number.isFinite)){
        rig.fov=clamp(back.fov,26,88)
        bearing=back.bearing;polar=clamp(back.polar,4,85);dist=clamp(back.dist,9,1460)
        if(back.aim?.length===3)aim=back.aim
        if(back.mode==='fly'){mode='fly';rig.reset(back.pose)}
     }
     history.replaceState(null,'',location.pathname+location.search)
   }catch{}
 }
 for(const el of $('head').children)el.hidden=false
 if(mode==='orbit')look()
 scene.render(false);queue();show('initial',false);ui();intro()
 focus();if(linked)post('ready')
 document.documentElement.dataset.live='true'
})().catch(error=>{
 console.error(error);failed=true
 set('progress',title('三维校园暂时无法载入','3D campus unavailable'))
 set('percentage',title('重试或查看建筑全貌','Retry or open the building view'))
 $('initial').style.pointerEvents='auto'
 $('loading').insertAdjacentHTML('beforeend','<br><button id="again">'+title('重试','Retry')+'</button> <button id="backup">'+title('建筑全貌','Photo')+'</button>')
 $('again').onclick=()=>location.reload()
 $('backup').onclick=()=>quit('forecast')
})

