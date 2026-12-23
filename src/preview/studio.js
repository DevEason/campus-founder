'use strict'
const byId=id=>document.getElementById(id)
const stage=byId('field'), terrain=byId('terrain'), modal=byId('modal')
const opts=new URLSearchParams(location.search)
const mockCapsule=opts.has('wx')
byId('ghost').hidden=!mockCapsule
const qa=opts.has('qa')
const forcedLanguage=opts.get('lang')||((opts.has('en')||location.hash==='#en')?'en':'')
let language=['en','zh'].includes(forcedLanguage)?forcedLanguage:''
const English=()=>language==='en'
const translate=(cn,en)=>English()?en:cn
function syncLocale(locale) {
 language=locale==='en'?'en':'zh'
 document.documentElement.lang=English()?'en':'zh-Hans'
 const title=translate('Campus Founder 南科大创业模拟器','Campus Founder SUSTech founder simulator')
 document.title=title
 document.querySelector('main').setAttribute('aria-label',title)
 stage.setAttribute('aria-label',translate('拖动招牌选址，双指或滚轮缩放。按空格键开卖，按问号查看快捷键。','Drag the shop to choose a counter. Pinch or scroll to zoom. Press Space to sell and ? for shortcuts.'))
}
const raf=requestAnimationFrame.bind(window)
const caf=cancelAnimationFrame.bind(window)
const errors=[]
let page, live=false, dialogCallback=null, firstPaint=false
const $=(obj,fn,...args)=>obj&&typeof obj[fn]==='function'?obj[fn](...args):undefined
const emit=(fn,...args)=>$(page,fn,...args)
function fault(err){
 if(qa)errors.push(String(err))
 console.error(err)
 if(!firstPaint){
  byId('fault').textContent=translate('请使用新版 Chrome、Edge 或 Safari 重新打开 Campus Founder。','Open Campus Founder in an up-to-date version of Chrome, Edge or Safari.')
  byId('fault').hidden=false
 }
}
window.addEventListener('unhandledrejection',e=>fault(e.reason))
window.addEventListener('error',e=>{if(e.error)fault(e.error)})
function closeBox(confirm){
 if(!dialogCallback)return
 const cb=dialogCallback
 dialogCallback=null
 modal.close()
 stage.focus({preventScroll:true})
 cb({confirm,cancel:!confirm,errMsg:'showModal:ok'})
}
byId('yes').onclick=()=>closeBox(true)
byId('no').onclick=()=>closeBox(false)
modal.oncancel=e=>{e.preventDefault();closeBox(false)}
function showModal(o={}){
 if(dialogCallback)closeBox(false)
 byId('heading').textContent=o.title||'Campus Founder'
 const tip=(!mockCapsule&&matchMedia('(pointer:fine)').matches&&o.showCancel===false&&o.content!==NOTICES)?translate('\n\n滚轮缩放，1、2、3 切换时段。空格开卖，R 重试，C 看校园模型，F 全屏。右箭头推进课堂演示。','\n\nScroll to zoom. Press 1, 2 or 3 to change shifts, Space to sell, R to replay, C to scout and F for full screen. Press → to advance the classroom demo.'):''
 byId('copy').textContent=(o.content||'')+tip
 byId('copy').scrollTop=0
 byId('yes').textContent=o.confirmText||translate('知道了','Got it')
 byId('no').hidden=o.showCancel===false
 byId('no').textContent=o.cancelText||translate('取消','Cancel')
 const result=new Promise(resolve=>{dialogCallback=a=>{$(o,'success',a);$(o,'complete',a);resolve(a)}})
 modal.showModal()
 return result
}
function getWindowInfo(){
 const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
 const inset=getComputedStyle(byId('safe'))
 const pad=k=>parseFloat(inset[k])||0
 const t=mockCapsule?47:pad('paddingTop'),l=pad('paddingLeft'),b=mockCapsule?34:pad('paddingBottom'),r=pad('paddingRight')
 const pixelRatio=Math.min(3,Math.max(1,devicePixelRatio||1),Math.max(1,Math.sqrt(10500000/w/h)))
 return {windowWidth:w,windowHeight:h,screenWidth:w,screenHeight:h,windowTop:0,windowBottom:0,pixelRatio,
  statusBarHeight:t,safeArea:{top:t,left:l,bottom:h-b,right:w-r,width:w-l-r,height:h-t-b}}
}
function getMenuButtonBoundingClientRect(){
 return mockCapsule?{width:87,height:32,top:51,bottom:83,left:innerWidth-95,right:innerWidth-8}:
  {width:0,height:0,top:0,bottom:0,left:innerWidth,right:innerWidth}
}
const images=[]
function localImage(){
 const image=new Image()
 const desc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src')
 let from=''
 Object.defineProperty(image,'src',{configurable:true,get(){return from},set(src){
   from=String(src)
   const key='/'+from.replace(/^(?:\.{0,2}\/)+/,'')
   let uri=RESOURCES[key]
   if(!uri&&from.startsWith('data:image/'))uri=from
   if(!uri){Promise.resolve().then(()=>image.dispatchEvent(new Event('error')));return}
   desc.set.call(image,uri)
   if(qa)images.push({key,image})
 }})
 return image
}
function extendCanvas(canvas){
 canvas.requestAnimationFrame=raf
 canvas.cancelAnimationFrame=caf
 canvas.createImage=localImage
 return canvas
}
extendCanvas(terrain)
extendCanvas(byId("actors"))
extendCanvas(stage)
function createOffscreenCanvas({width,height}={}){
 const c=extendCanvas(document.createElement('canvas'))
 c.width=width||1;c.height=height||1
 return c
}
function createSelectorQuery(){
 const refs=[]
 let current
 const q={in(){return q},select(selector){current=document.querySelector(selector);return q},
  fields(config,cb){refs.push({node:current,cb});return q},
  node(cb){return q.fields({},cb)},boundingClientRect(cb){return q.fields({},cb)},
  exec(cb){
   const values=refs.map(({node,cb:one})=>{
    if(!node)return null
    const {width,height,left,top,right,bottom}=node.getBoundingClientRect(),value={node,width,height,left,top,right,bottom}
    if(one)one(value)
    return value
   })
   if(cb)cb(values)
   return q
  }}
 return q
}
const memory=new Map(),ns='sustech.founder.studio.'
function getStorageSync(k){
 if(k==='campus.founder.lang'&&language)return language
 try{let s=localStorage.getItem(ns+k);if(s!==null)return JSON.parse(s)}catch{}
 return memory.has(k)?memory.get(k):''
}
syncLocale(getStorageSync('campus.founder.lang'))
function setStorageSync(k,v){if(k==='campus.founder.lang')syncLocale(v);memory.set(k,v);try{localStorage.setItem(ns+k,JSON.stringify(v))}catch{}}
function removeStorageSync(k){memory.delete(k);try{localStorage.removeItem(ns+k)}catch{}}
const listeners=new Set()
window.wx={createSelectorQuery,getWindowInfo,getSystemInfoSync:getWindowInfo,getMenuButtonBoundingClientRect,
  getStorageSync,setStorageSync,removeStorageSync,showModal,createOffscreenCanvas,
  onWindowResize:fn=>listeners.add(fn),offWindowResize:fn=>listeners.delete(fn),
  nextTick:fn=>Promise.resolve().then(fn),setKeepScreenOn(){},vibrateShort(){},showShareMenu(){},
  getPerformance:()=>performance,
  getDeviceInfo(){return {platform:'devtools',system:navigator.platform}},
  getAppBaseInfo(){return {language:English()?'en':'zh_CN',SDKVersion:'3.8.0'}}}
window.Page=config=>{
 page={...config,createSelectorQuery,setData(fields,done){Object.assign(this.data,fields);if(done)done()}}
 page.data={...config.data}
}
const touches=new Map()
function point(x,y,id){return {clientX:x,clientY:y,x,y,pageX:x,pageY:y,identifier:id}}
const canvasTarget={id:'field',dataset:{},offsetLeft:0,offsetTop:0}
function send(method,p){
 const a=Array.from(touches.values())
 emit(method,{target:canvasTarget,currentTarget:canvasTarget,touches:a,changedTouches:[p],type:({down:'touchstart',move:'touchmove',up:'touchend',cancel:'touchcancel'})[method],timeStamp:performance.now()})
}
function release(){
 if(!touches.size)return
 const p=touches.values().next().value
 touches.clear()
 send('cancel',p)
}
stage.oncontextmenu=e=>e.preventDefault()
stage.addEventListener('pointerdown',e=>{
 if(!live||e.button!==0||modal.open)return
 e.preventDefault()
 stage.focus({preventScroll:true})
 stage.setPointerCapture(e.pointerId)
 const p=point(e.clientX,e.clientY,e.pointerId)
 touches.set(e.pointerId,p)
 send('down',p)
})
function targetAt(x,y){
 const hits=page?._engine?.hits||emit('state')?.hits||[]
 for(let i=hits.length-1;i>=0;--i){
  const h=hits[i]
  if(x>=h.x&&y>=h.y&&x<h.x+h.w&&y<h.y+h.h)return h
 }
}
stage.addEventListener('pointermove',e=>{
 if(!live)return
 if(!touches.has(e.pointerId)){
  if(e.pointerType==='mouse')stage.style.cursor=targetAt(e.clientX,e.clientY)?'pointer':'grab'
  return
 }
 e.preventDefault()
 if(e.pointerType==='mouse'&&stage.style.cursor!=='grabbing')stage.style.cursor='grabbing'
 const p=point(e.clientX,e.clientY,e.pointerId)
 touches.set(e.pointerId,p)
 send('move',p)
})
for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,e=>{
 if(!touches.has(e.pointerId))return
 const p=point(e.clientX,e.clientY,e.pointerId)
 touches.delete(e.pointerId)
 send(type==='pointerup'?'up':'cancel',p)
 if(e.pointerType==='mouse')stage.style.cursor=targetAt(p.x,p.y)?'pointer':'grab'
})
let wheel=null,scale=0,atX=0,atY=0
stage.addEventListener('wheel',e=>{
 e.preventDefault()
 if(!live||touches.size||modal.open)return
 const unit=e.deltaMode===1?17:e.deltaMode===2?innerHeight:1
 scale+=-e.deltaY*unit*(e.ctrlKey?.009:.0022)
 atX=e.clientX;atY=e.clientY
 if(wheel===null)wheel=raf(()=>{
   const k=Math.exp(Math.min(.49,Math.max(-.49,scale)))
   wheel=null;scale=0
   emit('zoomAt',atX,atY,k)
 })
},{passive:false})
function button(key){
 const h=(emit('state')?.hits||[]).find(h=>h.key===key)
 if(!h||touches.size)return false
 const p=point(h.x+h.w/2,h.y+h.h/2,-120)
 touches.set(p.identifier,p)
 send('down',p)
 touches.clear()
 send('up',p)
 return true
}
function help(){
 showModal({title:translate('怎么玩','How to play'),content:translate('轻点摊位切换合作方式。拖动摊位选址，按准星查看校园全图。\n\n滚轮或双指缩放地图。按 1、2、3 切换早中晚，空格开卖，R 重试，F 全屏。按 C 查看三维模型，左右键翻看，回车选择。右箭头推进课堂演示。\n\n模拟数据仅供课堂探索。','Drag the yellow shop to a counter. Check how many rolls you need to sell to break even.\n\nPinch or scroll to zoom. Press 1, 2 or 3 to change shifts, Space to sell, R to replay and F for full screen. Press C to scout. Use arrow keys to compare counters and Enter to choose one. Press → to advance the classroom demo.\n\nAll results are simulated.'),confirmText:translate('继续','Continue'),cancelText:translate('素材来源','Credits')}).then(r=>{
   if(r.cancel)showModal({title:translate('素材与许可','Credits and licenses'),content:NOTICES,showCancel:false})
 })
}
window.addEventListener('keydown',e=>{
 if(!live||touches.size||e.altKey||e.ctrlKey||e.metaKey||modal.open)return
 const key=e.key.toLowerCase()
 if(e.repeat&&!['=','+','-'].includes(key))return
 if(key==='?'||key==='h')button('info')||help()
 else if(key==='l')button('lang')
 else if(key==='f'){
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})
 }else if(key==='='||key==='+'||key==='-')emit('zoomAt',innerWidth/2,innerHeight/2,key==='-'?.77:1.3)
 else if(key==='0'||key==='home')button('reset')||button('home')
 else if(key==='escape')button('dismissIntro')||button('close')||button('dismiss')
 else if(key==='arrowleft')button('prev')
 else if(key==='arrowright')button('next')||button(emit('state')?.action||'go')
 else if(key==='c')button('camera')||button('close')
 else if(key==='r')button('replay')
 else if(key===' '||key==='enter')button('confirm')||button(emit('state')?.action||'go')||button('dismissIntro')
 else if(['1','2','3'].includes(key))button('lensSlot:'+(Number(key)-1))||button('slot:'+(Number(key)-1))
 else return
 e.preventDefault()
})
window.addEventListener('blur',release)
let resizing=0
function resize(){
 caf(resizing)
 resizing=raf(()=>{
  if(!live)return
  release()
  let size=getWindowInfo(),e={size,deviceOrientation:innerWidth>innerHeight?'landscape':'portrait'}
  emit('onResize',e)
  for(const fn of listeners)fn(e)
 })
}
window.addEventListener('resize',resize)
function watchDPI(){
 const q=matchMedia('(resolution: '+devicePixelRatio+'dppx)')
 if(q.addEventListener)q.addEventListener('change',()=>{resize();watchDPI()},{once:true})
}
watchDPI()
let sleeping=false
function suspend(){
 if(!live||sleeping)return
 sleeping=true;release();emit('onHide')
}
function resume(){
 if(!live||!sleeping)return
 sleeping=false;emit('onShow');resize()
}
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
window.addEventListener('pagehide',e=>{suspend();if(!e.persisted){emit('onUnload');live=false}})
window.addEventListener('pageshow',resume)
try{
 /*APP*/
 if(!page)throw Error('No root page')
 if(qa)window.studio={get page(){return page},state:()=>emit('state'),getWindowInfo,button,errors,
  art:()=>images.map(({key,image})=>({key,w:image.naturalWidth,h:image.naturalHeight}))}
 emit('onLoad',Object.fromEntries(opts))
 emit('onShow')
 emit('onReady')
 live=true
 raf(()=>{firstPaint=true})
}catch(err){fault(err)}

