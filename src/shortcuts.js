// Shared by the map and the campus. This overlay never advances the simulation.
const catalog={
 play:[
  ['1 2 3','Select morning, lunch or evening','切换早场、午场、晚场'],
  ['Space|Enter','Use the main action, e.g. open or alert buyers','执行主按钮操作，如开卖或通知老客'],
  ['R','Retry after closing a shift','收摊后重试'],
  ['+ −','Zoom in or out','放大或缩小地图'],
  ['0','Switch between the counter and campus','切换摊位近景与校园全图'],
  ['C','Open the 3D campus','打开三维校园'],
  ['H','Switch to the guide','切到引导模式'],
  ['L','Switch language','切换中英文'],
  ['F','Toggle full screen','全屏或退出全屏']
 ],
 guide:[
  ['← →|PgUp PgDn','Previous or next cue','回看或推进一步'],
  ['A','Start, pause or resume the two-minute pitch','开始、暂停或继续两分钟演示'],
  ['P','Open or close the poster','展开或收起海报'],
  ['T','Open or close page 2','展开或收起第二页'],
  ['K','Show or hide the QR code','展开或收起二维码'],
  ['Q','Enlarge or restore the QR code','放大或还原二维码'],
  ['V','Browse the scenes','打开场景回看'],
  ['Home','Restart the guided story','从开场重新讲解'],
  ['H','Return to free play','回到自由游玩'],
  ['F','Toggle full screen','全屏或退出全屏']
 ],
 flight:[
  ['W A S D|↑ ← ↓ →','Fly forward, left, back or right','前进、左移、后退、右移'],
  ['Enter','Hold to climb','按住上升'],
  ['Shift','Hold either Shift key to descend','按住左或右 Shift 下降'],
  ['[ ]','Slow down or speed up','减速或加速'],
  ['+ −','Zoom in or out','放大或缩小视角'],
  ['Esc','Leave the 3D campus','退出三维校园']
 ]
}
const intro={
 play:['Drag the stall to move it. Tap it to change the deal.','拖动摊位选址，点摊位切换合作方式。'],
 guide:['Advance at your own pace. Esc closes an open panel.','用方向键控制节奏，Esc 关闭面板。'],
 flight:['Drag to turn. Pinch or scroll to zoom. On touchscreens, steer with the left stick and change altitude on the right.','拖动转向，滚轮或双指缩放。触屏用左侧摇杆移动、右侧按钮升降。']
}
function shortcuts({english,context,enter,leave,details}){
 const el=document.createElement('dialog')
 el.id='keyGuide'
 el.setAttribute('aria-labelledby','keyHeading')
 el.innerHTML='<div class="keyTop"><h2 id="keyHeading"></h2><button id="keyClose" type="button" autofocus>×</button></div>'+
 '<nav id="keyGroup"><button data-view="play"></button><button data-view="guide"></button><button data-view="flight"></button></nav>'+
 '<div id="keyPage" tabindex="0"><p id="keyTip"></p><dl id="keyRows"></dl></div>'+
 '<footer><button id="keyAbout"></button><span id="keyExit"></span></footer>'
 document.body.append(el)
 const pick=id=>el.querySelector('#'+id),set=(id,val)=>{pick(id).textContent=val}
 const tr=(a,b)=>english()?a:b
 const groups=[...el.querySelectorAll('[data-view]')]
 function list(kind){
   const names={play:tr('Free play','自由游玩'),guide:tr('Guide','引导讲解'),flight:tr('3D flight','三维飞行')}
   for(const tab of groups){
     tab.textContent=names[tab.dataset.view]
     tab.setAttribute('aria-pressed',String(tab.dataset.view===kind))
   }
   el.dataset.context=kind
   set('keyTip',tr(...intro[kind]))
   const rows=pick('keyRows')
   rows.replaceChildren()
   for(const [keys,en,zh] of catalog[kind]){
     const row=document.createElement('div'),label=document.createElement('dt'),chord=document.createElement('dd')
     label.textContent=tr(en,zh)
     const options=keys.split('|')
     if(options.length>1)row.className='alternates'
     for(const [i,option] of options.entries()){
       if(i){const or=document.createElement('span');or.textContent=tr('or','或');chord.append(or)}
       const wrapper=document.createElement('b')
       for(const key of option.split(' ')){
         const k=document.createElement('kbd')
         k.textContent=key==='Space'?tr('Space','空格'):key
         wrapper.append(k)
       }
       chord.append(wrapper)
     }
     row.append(label,chord);rows.append(row)
   }
   pick('keyPage').scrollTop=0
 }
 function close(more=false){
   if(!el.open)return
   el.close()
   leave()
   if(more)details()
 }
 function show(kind=context()){
   if(el.open){close();return}
   enter()
   set('keyHeading',tr('Keyboard shortcuts','快捷键说明'))
   pick('keyClose').setAttribute('aria-label',tr('Close shortcuts','关闭快捷键说明'))
   pick('keyGroup').setAttribute('aria-label',tr('Controls by scene','按场景查看'))
   set('keyExit',tr('Press ? or Esc to close','按 ? 或 Esc 收起'))
   set('keyAbout',context()==='flight'?tr('Model & forecast','模型与客流预测'):tr('How to play','玩法说明'))
   list(kind);el.showModal()
 }
 for(const tab of groups)tab.onclick=()=>list(tab.dataset.view)
 pick('keyAbout').onclick=()=>close(true)
 pick('keyClose').onclick=()=>close()
 el.oncancel=e=>{e.preventDefault();close()}
 el.onclick=e=>{if(e.target===el){const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
 function handle(e){
   const help=!e.altKey&&!e.metaKey&&!e.ctrlKey&&['?','/','？','／','F1'].includes(e.key)
   if(!el.open&&!help)return false
   e.stopImmediatePropagation()
   if(help||e.key==='Escape'){
     e.preventDefault()
     if(!e.repeat){if(el.open)close();else show()}
   }else if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()
   return true
 }
 return {show,handle,get open(){return el.open}}
}
module.exports={shortcuts}
