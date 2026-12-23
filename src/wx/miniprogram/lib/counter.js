// Everything below uses the projected road point. No separate service scene.
const {dark,cream,gold,jade,text,disk,box,stroke,clamp}=require('./ui')
const names={rent:'rent',house:'chain',own:'booth'}
const red='#b53122'
const idLabel=id=>id===4?'04':String(id)
function shade(c,x,y,w,h,col){
 c.save();c.translate(x,y);c.scale(1,h/w);disk(c,0,0,w,col);c.restore()
}
function anchor(s){
 const [x,y]=s.xy(s.g.site.node), k=s.cam.k,l=s.layout
 const size=Math.min(l.w*.31,(l.base-l.bar)*.352,clamp(28+32*k,38,155))
 const side=['canteen','stadium','lynn','teaching'].includes(s.g.site.host.id)?1:-1
 return {x:x+side*size*.305,y:y-1.5,r:size,side,roadX:x,roadY:y}
}
function sprite(c,im,d,x,y,r,f,en=false){
 const suffix=en&&im.signsEn&&im[names[d]+'En']?'En':''
 const body=im[names[d]+suffix]
 if(!body)return
 c.drawImage(body,x,y,r,r)
 if(d!=='rent'&&im.signs){
   const i=typeof f==='number'?f:d==='own'?0:11
   c.drawImage(im['signs'+suffix],(i%3)*320,Math.floor(i/3)*176,320,176,x+80*r/448,y,320*r/448,176*r/448)
 }
}
function board(c,x,y,r,d,en,level){
 if(level<.05)return
 c.save()
 c.translate(x,y);c.rotate(-.093+(level-1)*.21);c.scale(r/116*level,r/116*level)
 shade(c,0,0,29,7,'rgba(18,36,21,.34)')
 stroke(c,-19,-49,-26,0,'#68361d',4);stroke(c,19,-49,26,0,'#68361d',4)
 box(c,-29,-64,58,58,5,'#653922')
 box(c,-27,-63,54,55,5,'#ecac60')
 box(c,-24,-60,48,49,4,'#173a32')
 text(c,en?'MENU':'今日菜单',0,-51,10,cream,true,'center',44)
 stroke(c,-17,-44,17,-44,'#8fae98',1)
 box(c,-21,-41,42,13,3,d==='own'?gold:'#e45032')
 text(c,d==='own'?(en?'Student Rolls':'同学卷饼'):(en?'Chain Café':'连锁餐厅'),0,-34,10,d==='own'?dark:cream,true,'center',39)
 text(c,en?'Roll ¥10':'卷 ¥10',0,-19,11,cream)
 c.restore()
}
function booth(s,c,a){
 let {x,y,r,side}=a
 const d=s.g.deal
 const f=s.flip,raw=f?clamp((s.clock-f.t)/.54,0,1):1
 const t=raw*raw*(3-2*raw),p=Math.sin(Math.PI*t)
 const from=f?f.from:d,now=t<.5?from:d
 const show=from!=='rent'&&d!=='rent'&&d!==from
 const fr=show?Math.round((from==='own'?raw:1-raw)*11):undefined
 const w=show?r:r*(1-.13*p),h=y-r*.82-r*.038*p
 shade(c,x+r*.06,y+r*.016,r*.51,r*.17,'rgba(33,38,21,.29)')
 shade(c,x,y,r*.39,r*.085,'rgba(38,37,13,.23)')
 if(s.g.slot===2)shade(c,x,y,r*.63,r*.24,'rgba(255,204,79,.23)')
 sprite(c,s.images,now,x-w*.48,h,w,fr,s.en)
 if(s.cam.k>1){
   let level=from==='rent'?d==='rent'?0:t:d==='rent'?1-t:1
   board(c,x+side*r*.525,y+.078*r,r,now,s.en,level)
 }
}
function ripple(c,a,t){
 if(!(t>=0&&t<1.32))return
 for(let i=0;i<2;i++){
   const k=clamp(t-i*.29,0,1)
   if(!k||k>=1)continue
   c.save();c.translate(a.x,a.y);c.scale(1,.715);c.globalAlpha=.9*(1-k)
   c.beginPath();c.arc(0,0,a.r*(.22+1.95*k),0,6.284);c.strokeStyle='#ffed89';c.lineWidth=4;c.stroke()
   c.restore()
 }
}
function receipts(s,c,a){
 const sale=s.g.sale
 if(!sale||!sale.buyers.length||sale.hold&&s.g.status==='result')return
 for(const b of sale.buyers){
   const dt=s.g.elapsed-b.arrive
   if(dt<0||dt>1.14)continue
   const follower=sale.newFans.includes(b.p.id),back=sale.returned.includes(b.p.id)
   const big=follower||back
   const x=clamp(a.x-a.side*a.r*.61,48,s.cam.w-48),y=a.y-a.r*.42-67*dt
   const w=big?86:46
   c.globalAlpha=clamp((1.14-dt)*2.9,0,1)
   box(c,x-w/2,y-13,w,25,12,big?'#b7244f':dark)
   text(c,big?'♥ '+idLabel(b.p.id)+'  +¥10':'+¥10',x,y,14,big?cream:gold)
 }
 c.globalAlpha=1
}
module.exports={anchor,booth,receipts,ripple,sprite,idLabel,shade}
