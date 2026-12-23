const {siteName,slots,shift}=require('./i18n')
const {locations}=require('./market')
const dark='#103d35',cream='#fffbed',gold='#ffd44b',orange='#f6a128',ink='#0d3531',jade='#167c5a',gray='#506f64',red='#bd4933',moss='#e1ebdf'
const TAU=Math.PI*2
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
function box(c,x,y,w,h,r,col){
 r=Math.min(w/2,h/2,r)
 c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r)
 c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
 c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r)
 c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()
 c.fillStyle=col;c.fill()
}
function disk(c,x,y,r,col){
 c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()
}
function stroke(c,x,y,u,v,col,w){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineCap='round';c.lineWidth=w||1.6;c.strokeStyle=col;c.stroke()
}
function text(c,s,x,y,size,col=dark,bold=true,align='center',width=0){
 c.fillStyle=col;c.textBaseline='middle';c.textAlign=align;c.font=(bold?'bold ':'')+Math.round(size)+'px sans-serif'
 const val=String(s)
 if(width&&c.measureText(val).width>width){
   c.save();c.translate(x,y);c.scale(width/c.measureText(val).width,1);c.fillText(val,0,0);c.restore()
 }else c.fillText(val,x,y)
}
function clock(c,n,x,y,col,bg,r=1){
 c.save();c.translate(x,y);c.scale(r,r)
 if(n===2){
   disk(c,0,0,8,col);disk(c,3.4,-3,7,bg)
   stroke(c,4,-5,9,-5,col,1.45);stroke(c,6.5,-7.5,6.5,-2.5,col,1.45)
   c.restore();return
 }
 disk(c,0,0,4.2,col)
 for(let i=0;i<8;i++){
   if(n===0&&i>0&&i<4)continue
   const a=i*Math.PI/4
   stroke(c,6.8*Math.cos(a),6.8*Math.sin(a),9*Math.cos(a),9*Math.sin(a),col,1.6)
 }
 if(!n){
   stroke(c,-8,4,8,4,col,1.6)
   stroke(c,-5,7.5,5,7.5,col,1.5)
 }
 c.restore()
}
function arrow(c,x,y,col=dark,d=-1){stroke(c,x-4,y-2*d,x,y+2*d,col,1.8);stroke(c,x,y+2*d,x+4,y-2*d,col,1.8)}
function buildLayout(w,h,win,menu){
 const wide=w>=720&&w>h,top=Math.max(win.statusBarHeight||0,win.safeArea&&win.safeArea.top||0)
 const safe=win.safeArea?Math.min(55,Math.max(0,(win.screenHeight||h)-win.safeArea.bottom)):0
 const pad=Math.max(9,Math.round(safe*.76))
 const nav=menu.height?Math.max(menu.bottom+9,top+48):top+54
 const bar=wide?nav+3:nav+53
 const scale=wide?1:clamp(Math.min(w/375,h/730),.83,1.11)
 const bw=wide?Math.min(1090,w-32):Math.min(540,w-18)
 const bh=wide?Math.min(168,Math.max(126,Math.round(h*.19))):Math.round(201*scale)
 const by=h-pad-bh,bx=(w-bw)/2,base=by-9
 return {w,h,wide,top,menu,pad,nav,bar,scale,bw,bh,bx,by,base,mid:(bar+base)*.5}
}
function language(c,s,x,y){
 const pushed=s.pressed==='lang'
 box(c,x-19,y-15,38,30,15,pushed?gold:'#28594f')
 text(c,s.en?'中':'EN',x,y+.4,s.en?14:13,pushed?dark:cream)
 s.hit('lang',x-21,y-19,42,38)
}
const closingTimes=['08:00','12:15','18:30']
const daylight=[gold,'#ffb757','#d1c7ff']
const columns=[-3.08,-2.08,-1.32,-.5,.5,1.32,2.08,3.08]
function clockFrame(l){
 const {wide,menu,w,top,nav}=l
 const available=menu.width?menu.left-6:w-10
 const y=menu.height?(menu.bottom+menu.top)/2:(top+nav)/2
 const tw=wide?Math.min(410,available-439):Math.min(420,w-22)
 return {tw,tx:wide?(available-tw)/2+4:(w-tw)/2,ty:wide?y-22:nav+7,body:wide?'#224e44':dark}
}
// The solid inset is repainted independently of the fixed surrounding pill.
// Each digit occupies a fixed position even on proportional mobile fonts.
function drawClock(s){
 if(s.g.status!=='selling')return
 const {tx,ty,tw,body}=clockFrame(s.layout),c=s.c
 const i=s.g.slot,light=daylight[i],en=s.en
 const tiny=tw<292,small=tw<345
 const size=tiny?17:small?21:24
 const x=tx+tw*.464,y=ty+18
 const end=closingTimes[i]
 c.fillStyle=body;c.fillRect(tx+12,ty+3,tw-24,38)
 const icon=!tiny
 if(icon)clock(c,i,tx+24,y,light,body,.82)
 text(c,en?'Serving':'营业中',tx+(icon?39:17),y,small?12:14,cream,true,'left')
 const raw=s.gameClock||((s.gameTime||slots[i])+':00')
 c.font='bold '+size+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=light
 const dx=size*.61
 for(let j=0;j<8;j++){
   c.fillText(raw.charAt(j),x+columns[j]*dx,y)
 }
 const tail=x+dx*3.65,ax=tx+tw-16
 if(tw>=250){
   const arrowX=(tail+ax-(small?63:74))*.5
   stroke(c,arrowX-6,y,arrowX+5,y,'#b0d3c7',1.7)
   for(let d of [-1,1])stroke(c,arrowX+5,y,arrowX+1,y+d*4,'#b0d3c7',1.7)
 }
 text(c,en?'Ends '+end:end+' 收摊',ax,y,small?12:14,cream,true,'right')
 const left=tx+18,right=tx+tw-18,py=ty+34
 const p=clamp(s.progress||0,0,1),now=left+p*(right-left)
 stroke(c,left,py,right,py,'#487167',3.7)
 if(now>left)stroke(c,left,py,now,py,light,3.7)
 disk(c,now,py,3.6,light)
}
function head(s){
 const {w,top,nav,menu,wide}=s.layout,c=s.c,g=s.g
 const y=menu.height?(menu.bottom+menu.top)/2:(top+nav)/2
 const available=menu.width?menu.left-6:w-10
 const infoX=available-17, langX=infoX-42
 const logoW=wide?117:Math.min(115,(langX-24)*.5)
 const fundsX=wide?langX-65:langX-62
 box(c,0,0,w,nav,0,dark)
 if(w>=1110&&wide)text(c,'CAMPUS',11,y-8,12,cream,true,'left',logoW-13)
 if(w>=1110&&wide)text(c,'FOUNDER',11,y+8,13,gold,true,'left',logoW-13)
 const tally=s.en?'DAY '+(g.day+1)+' / 3':'第 '+(g.day+1)+' 天 / 3'
 text(c,tally,fundsX,y-10,10,'#c2dacd')
 text(c,'¥'+g.balance,fundsX,y+7,20,gold,true,'center',wide?80:langX-logoW-24)
 language(c,s,langX,y)
 disk(c,infoX,y,15,'#28594f');text(c,'?',infoX,y+.5,17,cream)
 s.hit('info',infoX-18,y-19,36,38)
 const {tw,tx,ty,body}=clockFrame(s.layout),th=44
 box(c,tx-1,ty+2,tw+2,th+1,20,'rgba(9,49,39,0.2)')
 box(c,tx,ty,tw,th,20,body)
 if(g.status==='selling'){drawClock(s);return}
 const tab=(tw-6)/3
 const final=g.status==='result'||g.status==='end'
 for(let i=0;i<3;i++){
  const left=tx+3+i*tab,mid=left+tab*.5,cy=ty+th*.5
  const on=g.slot===i,light=daylight[i]
  if(on)box(c,left,ty+3,tab,th-6,17,light)
  const col=on?dark:cream
  const tiny=tab<88
  const nx=mid+(tiny?9:11)
  clock(c,i,mid-(tiny?21:26),cy,on?dark:light,on?light:body,tiny ? .8 : 1)
  text(c,shift(i,s.en),nx,cy-7.7,10,on?'#385542':'#bcd5ce',true,'center',tab-31)
  text(c,on&&final?s.gameTime:slots[i],nx,cy+7.4,tiny?13:15,col)
  if(g.status==='plan')s.hit('slot:'+i,left,ty,tab,th)
 }
}
function introBounds(){return null}
function intro(){}
function tools(s){
 if(s.g.status==='end')return
 const {w,base,bar,wide}=s.layout,c=s.c
 const r=wide?21:17,x=w-r-12
 let y=base-r-1
 const size=2*r
 for(const key of s.g.status==='selling'?['home','minus','plus']:['home','minus','plus','camera']){
   if(y-r<bar+59)break
   disk(c,x,y+2,r+1,'rgba(6,38,33,.2)');disk(c,x,y,r,cream)
   if(key==='camera'){
     box(c,x-10,y-6,20,14,4,dark);box(c,x-6,y-9,12,5,2,dark)
     disk(c,x,y+.5,4.9,cream);disk(c,x,y+.5,3,dark)
     disk(c,x+7,y-3,1.2,gold)
   }else if(key==='home'){
     c.beginPath();c.arc(x,y,7,0,TAU);c.strokeStyle=dark;c.lineWidth=1.8;c.stroke();disk(c,x,y,2.9,dark)
     for(const sign of [-1,1]){stroke(c,x+sign*6,y,x+sign*10,y,dark,1.7);stroke(c,x,y+sign*6,x,y+sign*10,dark,1.7)}
   }else{
    stroke(c,x-6,y,x+6,y,dark,2.3)
    if(key==='plus')stroke(c,x,y-6,x,y+6,dark,2.3)
   }
   s.hit(key,x-r-3,y-r-3,size+6,size+6)
   y-=size+8
 }
}
function picker(s){
 const {w,h,nav}=s.layout,c=s.c,g=s.g,en=s.en
 c.fillStyle='rgba(6,42,35,.52)';c.fillRect(0,0,w,h)
 s.hits=[];s.hit('dismiss',0,0,w,h)
 const tw=Math.min(428,w-28),th=Math.min(460,h-nav-16),left=(w-tw)/2,top=Math.max(nav,(h-th)/2)
 box(c,left,top,tw,th,24,cream)
 text(c,en?'Choose a counter':'选择柜台',left+21,top+29,20,dark,true,'left')
 text(c,en?'Projected sales per shift':'预计销量',left+21,top+54,12,gray,false,'left')
 text(c,'×',left+tw-26,top+28,25,dark)
 const pw=(tw-40)/2,ph=(th-80)/6
 locations.forEach((q,i)=>{
   const on=q.node===g.site.node,x=left+15+(i%2)*(pw+10),y=top+67+Math.floor(i/2)*ph
   const p=g.predict(q)
   box(c,x,y,pw,ph-7,14,on?gold:moss)
   const short=en&&pw<164&&ph>45
   text(c,siteName(q.host.id,en),x+12,y+(ph-7)/2-(short?9:0),15,dark,true,'left',short?pw-22:pw*.5)
   text(c,(p.low===p.high?p.mid:p.low+'–'+p.high)+(en?short?' rolls':'':' 份'),short?x+12:x+pw-11,y+(ph-7)/2+(short?10:0),13,p.below>=6?red:jade,true,short?'left':'right',short?pw-22:pw*.37)
   s.hit('pick:'+q.host.id,x,y,pw,ph-7)
 })
}
function draw(s){head(s);tools(s)}
module.exports={draw,picker,drawClock,buildLayout,introBounds,language,clamp,disk,box,stroke,text,dark,cream,gold,jade}
