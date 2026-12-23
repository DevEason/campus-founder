// One HUD, one camera, one simulation. All alternatives use the same students.
const {dark,cream,gold,jade,box,text,disk,language,stroke,clamp,picker}=require('./ui')
const {siteName,slots,repeats}=require('./i18n')
const {fmt}=require('./game')
const {batches,shiftCost}=require('./market')
const {sprite,idLabel}=require('./counter')
const deals=['rent','house','own'],rose='#b02148',muted='#49675f',red='#b53c29',line='#d9e3d4',mint='#e5eee1'
const title=(i,en)=>en?['Kitchen only','Sell as the café','Sell as yourself'][i]:['只租厨房','以餐厅名义卖','以自己品牌卖'][i]
function chip(s,key,x,y,w,h,a,b,bg=gold,fg=dark,fs=16){
 const c=s.c,dy=key&&s.pressed===key?2:0
 if(bg===gold)box(c,x,y+3,w,h,15,'#e6991b')
 box(c,x,y+dy,w,h,15,bg)
 text(c,a,x+w/2,y+dy+h*(b?.36:.5),fs,fg,true,'center',w-15)
 if(b)text(c,b,x+w/2,y+dy+h*.735,11,fg,false,'center',w-13)
 if(key)s.hit(key,x,y,w,h+2)
}
function label(s,cn,en){return s.en?en:cn}
function sums(s){
 const g=s.g
 if(s.checked!==g.sale){
   s.checked=g.sale
   s.sums=deals.map(k=>g.compare(k))
   s.pair=[g.compare(g.deal,false),g.compare(g.deal,true)]
 }
}
function banner(s){
 const g=s.g,c=s.c,en=s.en,L=s.layout,{w,bar,wide,base}=L
 const t=(a,b)=>en?b:a,plan=g.status==='plan',res=g.status==='result',end=g.status==='end'
 const back=g.fans.length>0&&g.deal!=='house'
 let a=t('只有配方，没厨房、没客源？','A recipe, but no kitchen or customers?')
 let b=t('借餐厅的厨房和客流，做自己的校园品牌。','Use a café’s kitchen and reach. Build your brand.')
 if(g.day===1){
   a=t('换一家店，谁还会来？','New kitchen. Who will come back?')
   b=back?t('先看路人能买几份。你还有 '+g.fans.length+' 位订阅者。','Try walk-ins first. You have '+g.fans.length+' subscribers.'):g.deal==='house'?t('由连锁餐厅署名，顾客无法直接关注你。','The café sells under its name. You cannot reach its fans.'):t('昨天没有人关注你的品牌，只能重新找顾客。','No subscribers yesterday. Find new customers today.')
 }
 if(g.day===2){
   a=t('今天还值得开店吗？','Will this shift pay for itself?')
   b=t('比较预计销量和回本线，也可以选择不开店。','Compare demand with break-even. You can skip today.')
 }
 if(!plan&&!end){
   const r=g.sale
   if(res){
      sums(s)
      a=g.day===0?t('同一批顾客，换种合作会怎样？','Same crowd. Which deal works best?'):t('收摊了，今天卖出 '+r.n+' 份',r.n+' rolls sold at this counter')
      b=r.deal==='house'?t('菜单上只有连锁餐厅，没人能关注同学卷饼。','The café got the credit. No new followers for you.'):r.newFans.length?t('顾客 '+r.newFans.map(idLabel).join('、')+' 关注了同学卷饼，换店也能通知。',r.newFans.map(idLabel).join(' & ')+' followed Student Rolls. Take them with you.'):t('没有新增关注。点下方的合作方式可以重试。','No new followers. Tap a deal below to retry.')
      if(back){
        const [off,on]=s.pair
        if(r.resume){on.n=r.n;on.profit=r.profit}
        a=t('同一个柜台，通知有用吗？','Did the new address make a difference?')
        b=t('不通知 '+off.n+' 份 '+fmt(off.profit)+'    /    通知后 '+on.n+' 份 '+fmt(on.profit),'No alert  '+off.n+' sold  '+fmt(off.profit)+'    /    Alert  '+on.n+' sold  '+fmt(on.profit))
      }
      if(r.hold){
        a=r.cost>r.n?t('还差 '+(r.cost-r.n)+' 单回本，怎么办？',(r.cost-r.n)+' short of break-even. What now?'):t('还有库存，通知老客吗？','Tell your subscribers?')
        b=t('昨天关注你的同学还在校园里。','Yesterday’s subscribers are still on campus.')
      }
   }else{
      a=t('已卖出 '+g.sold+' 份，'+(g.sold<r.cost?'还差 '+(r.cost-g.sold)+' 份回本':g.sold===r.cost?'刚好回本':'已赚 ¥'+(g.sold-r.cost)*10),g.sold+' sold  ·  '+(g.sold<r.cost?(r.cost-g.sold)+' to break even':g.sold===r.cost?'Break-even':fmt((g.sold-r.cost)*10)+' profit'))
      b=r.notified?t('新地址已发出，留意粉色爱心标记的老客。','Address sent. Watch for returning buyers in pink.'):r.deal==='house'?t('顾客在连锁餐厅的菜单上点单。','The rolls carry the café’s name.'):r.deal==='own'?t('顾客从餐厅菜单下单，可以直接关注你。','On the café menu under your own name.'):t('没上餐厅菜单，今天靠自己找顾客。','No menu listing. Customers must find you.')
   }
 }
 if(end){
   a=t('收摊后，品牌留下了什么？','What did your brand keep?')
   b=t('累计售出 '+g.history.reduce((v,x)=>v+x.n,0)+' 份，'+g.fans.length+' 位顾客关注，复购 '+repeats(g)+' 次。',g.history.reduce((v,x)=>v+x.n,0)+' sold  ·  '+g.fans.length+' subscribers  ·  '+repeats(g)+' repeat sales')
 }
 if(s.dragging()){
    a=s.drag.preview?t('松手把摊位搬到','Move to ')+siteName(s.drag.preview.host.id,en):t('把摊位拖到附近的路上','Drag your stall to a nearby path')
    b=t('靠近合作柜台就能重新选址。','Release near a partner café to move.')
 }else if(s.flash)b=s.flash
 const hh=(base-bar)<245?42:wide?68:57
 const ww=Math.min(w-20,wide?478:410),x=(w-ww)*.5,y=bar+(wide?14:7)
 box(c,x,y+2,ww,hh,18,'rgba(6,43,30,.19)')
 box(c,x,y,ww,hh,18,'rgba(13,55,48,.968)')
 text(c,a,w/2,y+hh*.335,wide?20:hh<50?14:17,cream,true,'center',ww-20)
 text(c,b,w/2,y+hh*.737,wide?15:hh<50?11:12.4,gold,true,'center',ww-22)
 s.banner={x,y,w:ww,h:hh}
}
function terms(s,x,y,w,h,res){
 const c=s.c,g=s.g,en=s.en,wide=s.layout.wide
 const gap=6,cw=(w-gap*2)/3
 if(res)sums(s)
 deals.forEach((d,i)=>{
   const on=d===g.deal,left=x+i*(cw+gap),center=left+cw*.5
   const fg=on?cream:dark,hi=on?gold:muted
   box(c,left,y,cw,h,13,on?(i===1?'#972f26':dark):mint)
   if(on){disk(c,left+cw-11,y+10,5,gold);stroke(c,left+cw-13,y+10,left+cw-11,y+12,dark,1.4);stroke(c,left+cw-11,y+12,left+cw-8.6,y+8,dark,1.4)}
   let second=(en?'Cost ¥':'成本 ¥')+shiftCost(g.kit,g.site,d)*10
   if(res){
     const r=s.sums[i]
     second=r.n+(en?' sold  ':' 份  ')+fmt(r.profit)
   }
   const sz=Math.min(cw*.49,h*.51)
   sprite(c,s.images,d,center-sz*.5,y+1,sz,undefined,s.en)
   text(c,title(i,en),center,y+h*.63,wide?15:13,fg,true,'center',cw-7)
   text(c,second,center,y+h*.852,wide?14:12,hi,true,'center',cw-8)
   s.hit('terms:'+d,left,y,cw,h)
 })
}
function options(s){
 const g=s.g,c=s.c,en=s.en,L=s.layout,{wide,bw,bh,bx,by,base,w,bar}=L
 const t=(a,b)=>en?b:a
 if(s.guided&&!s.dragging()&&!s.flash)s.banner=null;else banner(s)
 const plan=g.status==='plan',res=g.status==='result',end=g.status==='end',busy=g.status==='selling'
 const back=g.fans.length&&g.deal!=='house'
 const scale=wide?1:L.scale,x=bx+12,y=by+10,inner=bw-24,left=wide?inner*.49:inner
 const vp=wide?Math.min(43,bh*.28):33*scale
 const loc=siteName(g.site.host.id,en)+(g.site.node===g.site.host.node?'':t('附近',' area'))
 const cap=batches[g.kit].cap
 const a=en?'Simulated at ':'模拟 · '
 const r=g.sale
 const val=busy?(g.sold-r.cost)*10:res?r.profit:0
 const meter=plan?g.predict(g.site):g.sale
 const under=plan&&meter.cost*10>g.bank
 const money=val===0?t('已回本','Break-even'):fmt(val)
 box(c,8,base-17,161,16,6,'rgba(9,42,35,.7)')
 text(c,'© OpenStreetMap contributors',14,base-9,10,cream,false,'left',148)
 box(c,bx,by+4,bw,bh,23,'rgba(12,55,41,.24)')
 box(c,bx,by,bw,bh,22,cream)
 if(end){
    const cx=w*.5
    text(c,t('余额 ¥','Cash ¥')+g.bank+'    '+t('净利润 ','Net ')+fmt(g.bank-100),cx,by+bh*.155,20,dark)
    const p=inner/3
    g.history.forEach((v,i)=>{
      const xx=x+(i+.5)*p
      text(c,'D'+(i+1)+'   '+siteName(v.host.id,en),xx,by+bh*.365,14,dark,true,'center',p-4)
      text(c,v.skipped?t('没开店','Skipped'):fmt(v.profit),xx,by+bh*.52,15,v.profit<0?red:jade)
    })
    chip(s,'replay',x,by+bh*.665,inner*.48,bh*.265,t('同场重玩','Same crowd'),'',mint)
    chip(s,'go',x+inner*.50,by+bh*.665,inner*.5,bh*.265,t('换一批顾客','New crowd'))
    return
 }
 const txt=plan?t(loc+'  ▾',loc+'  ▾'):loc+'   ·   '+(en?g.brand:g.deal==='house'?'连锁餐厅':'同学卷饼')
 const fs=wide?17:15*scale
 const tagWidth=plan?left*.33:left*.59
 text(c,txt,x+3,y+vp*.35,fs,dark,true,'left',tagWidth-6)
 if(plan)s.hit('picker',x-3,y-6,tagWidth,vp)
 let info
 if(plan){
   info=g.deal==='house'?t('餐厅用你的配方，菜单只写餐厅的名字','License the recipe. Listed as Chain Café.'):g.deal==='own'?t('借厨房和菜单，配方归你，顾客能关注你','Rent kitchen + menu. Keep recipe and fans.'):t('借厨房自己做，没上菜单，靠路人和老客','No menu. Walk-ins and your own followers.')
 }else info=res&&r.hold?t('营业中  ·  剩 3 分钟','3 minutes left'):busy?t('每份 ¥10  ·  成本 ¥','¥10 each  ·  Cost ¥')+r.cost*10:t('同场试算  ·  点卡重试','Same crowd  ·  Tap to retry')
 text(c,info,x+left-3,y+vp*.35,wide?13:12*scale,muted,true,'right',left-tagWidth-7)
 const tx=wide?x+left+21:x,tw=wide?inner-left-21:inner
 const th=wide?bh-vp-22:bh*.423
 const ty=y+vp*.88
 const dy=wide?y:ty+th+6,dh=by+bh-dy-11
 if(plan||res&&!r.hold)terms(s,x,ty,left,th,res)
 if(wide)stroke(c,x+left+10,by+16,x+left+10,by+bh-16,line)

 if(res&&r.hold){
   text(c,t(r.n+' 份已卖出，'+(r.cap-r.n)+' 份还在手里',r.n+' sold  ·  '+(r.cap-r.n)+' left'),x+left*.5,ty+th*.19,16,dark,true,'center',left)
   text(c,t('收入 ¥'+r.n*10+'   −   成本 ¥'+r.cost*10+'   =   '+fmt(val),'¥'+r.n*10+' sales  −  ¥'+r.cost*10+' costs  =  '+fmt(val)),x+left*.5,ty+th*.50,17,val<0?red:jade,true,'center',left)
   text(c,'♥  '+g.fans.map(idLabel).join('   ♥  ')+t('  订阅了同学卷饼','  follow Student Rolls'),x+left*.5,ty+th*.84,14,rose,true,'center',left)
   const y1=dy+dh*.15
   text(c,t('要把新地址发给他们吗？','Send them the new location?'),tx+tw/2,y1,wide?17:13,dark)
   chip(s,g.suggestion||'go',tx,dy+dh*.36,tw*.36,dh*.62,t('直接收摊','Close now'),'',mint,dark,15*scale)
   chip(s,'notify',tx+tw*.38,dy+dh*.36,tw*.62,dh*.62,t('通知 '+g.fans.length+' 位老客  →','Alert '+g.fans.length+' subscribers  →'),'',gold,dark,16*scale)
 }else if(busy){
   const x1=x+3,ww=left-6
   const cut=x1+ww*r.cost/cap
   text(c,g.sold+' / '+cap+t(' 份',' sold'),x1,ty+th*.19,21,dark,true,'left')
   text(c,money,x1+ww,ty+th*.19,21,val<0?red:jade,true,'right')
   for(let i=0;i<cap;i++)box(c,x1+ww*i/cap,ty+th*.41,ww/cap-3,th*.2,4,i<g.sold?i<r.cost?jade:gold:line)
   stroke(c,cut-1,ty+th*.37,cut-1,ty+th*.65,dark,2)
   text(c,t(r.cost+' 份回本','Break-even at '+r.cost),x1,ty+th*.81,12,muted,true,'left')
   let got=r.buyers.slice(0,g.sold).filter(b=>r.newFans.includes(b.p.id)||r.returned.includes(b.p.id)).map(b=>idLabel(b.p.id))
   if(got.length)text(c,'♥ '+got.join('   ♥ ')+t(back?' 复购':' 关注',back?' back':' follow'),x1+ww,ty+th*.81,14,rose,true,'right',ww*.6)
   const xx=tx+tw/2
   const buyer=r.resume&&g.sold===r.before?null:r.buyers[g.sold-1]
   const id=buyer?idLabel(buyer.p.id):null
   const who=buyer?(r.newFans.includes(buyer.p.id)?t('关注了同学卷饼','followed Student Rolls'):r.returned.includes(buyer.p.id)?t('又来买卷饼了','bought from you again'):t('带走了一份卷饼','picked up a roll')):''
   text(c,id?t('同学 '+id+' '+who,'Student '+id+' '+who):r.resume?t('新地址已发出，等老客回应','Waiting for subscribers'):t('等待第一位顾客','Waiting for the first order'),xx,dy+dh*.35,16,dark,true,'center',tw)
   text(c,r.notified?t('粉色路线标出老顾客从哪里来。','Pink routes show returning customers.'):t('金色是到店路线，双指可以缩放地图。','Gold marks the path to your counter. Zoom to follow.'),xx,dy+dh*.7,13,muted,false,'center',tw)
 }else if(res){
   const ending=g.day===2||g.balance<20
   const button=ending?'go':g.suggestion||'go'
   const next=ending?t('查看结算','Results'):button==='moveCafe'?t('换到中心餐厅','Move to Canteen'):button==='demoSonghe'?t('去松禾试试','Try Songhe'):t('下一天','Next day')
   const n=tx+tw*.5
   const bt=wide?dy+dh*.47:dy+dh*.292,bh1=wide?dh*.48:dh*.682
   let summary=t('本轮 '+r.n+' 份，'+money+'  ·  新增关注 '+r.newFans.length,r.n+' sold  ·  '+money+'  ·  '+r.newFans.length+' new followers')
   if(back)summary=t((r.notified?'已通知':'未通知')+'  ·  '+r.loyal+' 位回头客  ·  '+money,(r.notified?'Alert sent':'No alert')+'  ·  '+r.loyal+' returned  ·  '+money)
   text(c,summary,n,dy+dh*(wide?.23:.116),wide?17:13*scale,jade,true,'center',tw-4)
   const btn=back?(r.notified?'silent':'notify'):'replay'
   chip(s,btn,tx,bt,tw*.385,bh1,back?r.notified?t('试试不通知','Test no alert'):t('通知再试','Send alert'):t('再试一回','Retry'),'',mint,dark,wide?16:14*scale)
   chip(s,button,tx+tw*.409,bt,tw*.591,bh1,next+'   →','',gold,dark,wide?18:16*scale)
 }else{
   const bh1=wide?dh*.465:dh*.695,bt=dy+dh-bh1-2
   const yy=dy+dh*(wide?.2:.1)
   let forecast=t('预计 '+meter.low+'–'+meter.high+' 份  ·  '+meter.cost+' 份回本','Est. '+meter.low+'–'+meter.high+'   ·   Break even at '+meter.cost)
   text(c,under?t('超出预算，试试小批量','Over budget. Try 6 rolls.'):forecast,tx+2,yy,wide?16:12*scale,under||meter.below>=6?red:jade,true,'left',tw*.73)
   const risk=g.suggestion==='skip'
   const leftLabel=risk&&under?'':risk?t('仍然开卖','Sell anyway'):t('跳过今天','Skip day')
   text(c,leftLabel,tx+tw-4,yy,wide?14:12*scale,jade,true,'right',tw*.215)
   if(!risk||!under)s.hit(risk?'go':'skip',tx+tw*.776,yy-14,tw*.224,Math.min(bt-yy+13,30))
   let ww=tw*.38
   {
     box(c,tx,bt,ww,bh1,13,mint)
     for(let i=0;i<2;i++){
       const lx=tx+i*ww/2,on=g.kit===i
       if(on)box(c,lx,bt,ww/2,bh1,13,dark)
       text(c,batches[i].cap+t(' 份',' rolls'),lx+ww*.25,bt+bh1*.5,wide?15:13*scale,on?cream:dark,true,'center',ww*.5-9)
       s.hit('kit:'+i,lx,bt,ww/2,bh1)
     }
   }
   const main=risk?'skip':back?'walkins':'go'
   const call=risk?t('今天不开店','Skip today'):back&&g.deal==='rent'?t('先卖给路人  →','Start with walk-ins  →'):t('开卖  →','Open  →')
   const xx=tx+ww+7
   chip(s,under&&!risk?'':main,xx,bt,tx+tw-xx,bh1,under&&!risk?t('预算不足','Over budget'):call,'',under&&!risk?line:gold,dark,wide?19:back?15*scale:17*scale)
 }
 if(s.picker)picker(s)
}
module.exports={options,title}
