// Keep the simulation alive (paused) below the model. The standard full-building
// inspector is also the offline fallback. Only the camera requests any 3D content.
{
 const root='__ROOT__',cloud=new URL(root).origin
 let viewer=null,fail=null,timer=0
 const savedAction=page._engine.action
 const engine=page._engine
 const supported=['yidan','lakeside','stadium','business','engineering','canteen','lynn','teaching','liyuan','innovation','xinyuan']
 function leave(mode,id){
   if(!viewer)return
   clearTimeout(timer);viewer.remove();viewer=null;fail?.remove();fail=null
   if(mode!=='forecast')engine.lens=null
   if(mode==='place'&&supported.includes(id)&&engine.g.status==='plan'){
     engine.lens=null
     savedAction.call(engine,'pick:'+id)
   }
   engine.first=true;engine.last=0;engine.hudKey=null;engine.dirty=true
   if(!document.hidden)engine.start()
   stage.focus({preventScroll:true})
 }
 engine.action=function(k){
   if(k!=='camera'||(location.protocol==='file:'&&navigator.onLine===false)||viewer)return savedAction.call(this,k)
   savedAction.call(this,'camera');this.lens.paint()
   this.pause()
   const g=this.g
   const web=location.protocol==='file:'?root:new URL('./',location.href).href
   const u=new URL('campus/index.html',web)
   u.searchParams.set('site',g.site.host.id);u.searchParams.set('lang',this.en?'en':'zh')
   u.searchParams.set('time',[1,2,4][g.slot]);u.searchParams.set('editable',g.status==='plan'?'1':'0')
   viewer=document.createElement('iframe')
   viewer.title='SUSTech Campus Walk';viewer.allow='fullscreen';viewer.setAttribute('referrerpolicy','no-referrer')
   viewer.style.cssText='position:fixed;z-index:50;inset:0;width:100%;height:100%;border:0;background:transparent;'
   viewer.src=u.href
   fail=document.createElement('button');fail.textContent='‹';fail.title=this.en?'Back to game':'返回经营'
   fail.style.cssText='position:fixed;z-index:51;top:max(14px,env(safe-area-inset-top));left:10px;padding:0;width:43px;height:43px;color:#103d35;background:#fffbea;border-radius:15px;font:700 26px Arial;'
   fail.onclick=()=>leave('close')
   viewer.onerror=()=>leave('forecast')
   document.body.append(viewer,fail)
   timer=setTimeout(()=>{if(fail) {fail.style.width='auto';fail.style.padding='0 12px';fail.style.font='600 14px system-ui';fail.textContent=engine.en?'Photo instead':'查看全貌';fail.onclick=()=>leave('forecast')}},14500)
 }
 window.addEventListener('message',e=>{
   if(!viewer||viewer.contentWindow!==e.source||e.origin!==cloud&&e.origin!==location.origin||e.data?.product!=='campus-walk')return
   const {action,site}=e.data
   if(action==='ready'||action==='options'){clearTimeout(timer);fail?.remove();fail=null;viewer.focus()}
   else if(['close','place','forecast'].includes(action))leave(action,site)
 })
 window.addEventListener('keydown',e=>{
  if(viewer){if(e.key==='Escape')leave('close');e.stopImmediatePropagation()}
 },true)
 document.addEventListener('visibilitychange',()=>{if(viewer&&!document.hidden)engine.pause()})
}

