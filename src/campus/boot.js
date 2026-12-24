// Choose the data budget before importing the renderer or fetching geometry.
const $=id=>document.getElementById(id)
const q=new URLSearchParams(location.search)
const en=q.get('lang')==='en',tr=(zh,eng)=>en?eng:zh
const linked=window.parent!==window
const post=action=>{if(linked)parent.postMessage({product:'campus-walk',action},'*')}
const exit=()=>{if(linked)post('close');else location.assign(new URL('../',location.href))}
document.documentElement.lang=en?'en':'zh-CN'
const photos=window.POSTCARD
$('cover').src=photos[q.get('site')]||photos.yidan
$('pickTitle').textContent=tr('选择校园清晰度','Choose campus detail')
$('stdTitle').textContent=tr('普通清晰度','Standard')
$('fullTitle').textContent=tr('完整清晰度','Full detail')
$('stdMsg').textContent=tr('真实校园模型，优先流畅飞行','Real campus geometry, smoother flight')
$('fullMsg').textContent=tr('近景立面、植被与材质按需载入','Stream detailed façades, foliage and textures')
$('stdBytes').textContent=tr('约 13 MB','≈ 13 MB')
$('fullBytes').textContent=tr('全量 153 MB','153 MB total')
$('cancelPick').textContent=tr('返回','Back')
$('cancelPick').onclick=exit
$('progress').textContent=tr('正在载入三维校园','Loading 3D campus')
$('details').textContent=tr('素材与许可','Credits')
$('exit').onclick=exit
const level=q.get('quality')
let started=false
function pick(tier){
 if(started)return
 started=true
 window.CAMPUS_TIER=tier
 $('choice').hidden=true;$('loading').hidden=false;$('head').hidden=false
 for(const el of $('head').children)if(el.id!=='exit')el.hidden=true
 document.documentElement.dataset.tier=tier
 const script=document.createElement('script')
 script.type='module'
 script.src='./js/walk.js?v=cf102'
 script.onerror=()=>{
   $('progress').textContent=tr('载入失败，点此重试','Could not load. Tap to retry.')
   $('percentage').textContent=''
   $('loading').onclick=()=>location.reload()
 }
 document.head.appendChild(script)
}
post('options')
$('standard').onclick=()=>pick('standard')
$('fullDetail').onclick=()=>pick('full')
if(window.CAMPUS_PACKAGE==='standard')pick('standard')
else if(level==='standard'||level==='full')pick(level)
else {$('choice').hidden=false;$('standard').focus({preventScroll:true})}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!started){e.preventDefault();exit()}})
