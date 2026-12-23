// Local simulation. Replaying a shift never banks its result twice.
const {locations,batches,population,offer,forecast,shiftCost}=require('./market')
const by=id=>locations.find(s=>s.host.id===id)
const fmt=n=>(n<0?'−':n>0?'+':'')+'¥'+Math.abs(n)
const names={lakeside:'湖畔',teaching:'一教',business:'商学院',engineering:'工学院',canteen:'中心餐厅',lynn:'琳恩',yidan:'一丹',stadium:'松禾',liyuan:'荔园',xinyuan:'欣园',innovation:'创园'}
class Game {
 constructor(best){
   this.best=best||0
   this.seed=17
   this.reset(false)
 }
 reset(fresh){
   if(fresh)this.seed+=73
   this.deal='own';this.day=0;this.slot=0;this.kit=1;this.site=by('yidan')
   this.notify=false;this.bank=100;this.fans=[];this.prev=null;this.history=[]
   this.pools=new Map(); this.forecasts=new Map()
   this.plan()
 }
 plan(){
   if(this.status==='result'&&this.sale)this.prev=this.sale
   this.status='plan';this.sold=0;this.sale=null;this.elapsed=0
   const p=this.market(this.slot)
   this.pop=p.pop;this.samples=p.samples
   if(p.pace){this.pace=p.pace;return}
   this.pace=p.pace={}
   for(const s of locations){
     const count=offer(this.pop,s,this.kit,this.fans).pass.length
     this.pace[s.host.id]=count<32?1:count<65?2:3
   }
 }
 market(slot){
   const key=this.day+'-'+slot
   if(!this.pools.has(key)){
     const pop=population(this.day,slot,this.seed)
     // Nine separate plausible crowds form a prediction, independent of today's draw.
     const samples=Array.from({length:9},(_,i)=>population(this.day,slot,this.seed+51+i*11,true))
     this.pools.set(key,{pop,samples})
   }
   return this.pools.get(key)
 }
 predict(site,slot=this.slot,deal=this.deal){
   const key=[this.day,slot,this.kit,site.node,site.extra,deal,+this.notify].join('-')
   if(!this.forecasts.has(key)){
     const result=forecast(this.market(slot).samples,site,this.kit,this.audience,deal)
     result.cost=shiftCost(this.kit,site,deal)
     result.cap=batches[this.kit].cap
     this.forecasts.set(key,result)
   }
   return this.forecasts.get(key)
 }
 get audience(){return this.notify?this.fans:[]}
 get brand(){return this.deal==='house'?'Chain Café':'Student Rolls'}
 setDeal(k){
   if(!this.editable||!['own','rent','house'].includes(k))return
   if(this.status==='result')this.replay()
   this.deal=k
 }
 compare(k,notify=this.notify){
   const r=offer(this.pop,this.site,this.kit,notify?this.fans:[],k)
   r.newFans=r.followers.filter(id=>!this.fans.includes(id))
   r.returned=r.buyers.filter(b=>this.fans.includes(b.p.id)&&k!=='house').map(b=>b.p.id)
   r.loyal=r.returned.length
   r.notified=!!(notify&&this.fans.length&&k!=='house')
   return r
 }
 get balance(){
   if(this.status==='result'||this.status==='selling')return this.bank+(this.sold-this.sale.cost)*10
   return this.bank
 }
 get suggestion(){
   if(this.status==='plan'&&this.day===2&&this.predict(this.site).below>=6)return 'skip'
   if(this.status!=='result'||this.seed!==17||this.kit!==1||this.site.node!==this.site.host.node)return ''
   if(this.day===0&&this.slot===0&&this.site.host.id==='yidan')return 'moveCafe'
   if(this.day===1&&this.slot===1&&this.site.host.id==='canteen')return 'demoSonghe'
   return ''
 }
 skip(){
   if(this.status!=='plan')return
   this.sale={skipped:true,deal:this.deal,slot:this.slot,day:this.day,host:this.site.host,profit:0,n:0,followers:[],buyers:[],loyal:0,cost:0}
   this.sold=0;this.duration=1;this.status='result';this.go()
 }
 get comparing(){return this.prev&&this.prev.deal===this.deal&&this.slot===this.prev.slot&&this.day===this.prev.day}
 get editable(){return this.status==='plan'||this.status==='result'}
 choose(site,slot=this.slot,kit=this.kit){
   if(!this.editable)return
   this.site=site;this.slot=slot;this.kit=kit
   this.plan()
 }
 go(hold=false){
   if(this.status==='end'){this.reset(true);return}
   if(this.status==='result'){
     this.bank=this.balance;this.history.push(this.sale)
     this.fans=Array.from(new Set(this.fans.concat(this.sale.followers)))
     if(this.day===2||this.bank<20){this.status='end';this.best=Math.max(this.best,this.bank);return}
     this.day++;this.notify=false;this.prev=null;this.status='plan'
     this.pools.clear();this.forecasts.clear()
     if(shiftCost(this.kit,this.site,this.deal)*10>this.bank)this.kit=0
     if(shiftCost(this.kit,this.site,this.deal)*10>this.bank)this.site=by(this.site.host.id)
     if(shiftCost(this.kit,this.site,this.deal)*10>this.bank)this.deal='rent'
     this.plan();return
   }
   if(this.status!=='plan')return
   const s=this.compare(this.deal)
   if(s.cost*10>this.bank)return
   s.slot=this.slot;s.day=this.day
   s.hold=hold&&!s.notified&&this.fans.length>0&&s.deal!=='house'&&s.n<s.cap
   this.status='selling';this.sale=s;this.elapsed=0;this.sold=0
   const step=s.n>1?Math.max(.53,(s.hold?2.9:4.35)/(s.n-1)):0
   s.buyers.forEach((b,i)=>{b.arrive=1.55+i*step})
   this.duration=s.n>1?2.62+(s.n-1)*step:3.45
 }
 invite(){
   if(this.status!=='result'||!this.sale.hold)return
   const start=this.duration,previous=this.sale
   const r=this.compare(this.deal,true)
   // Existing customers have already paid. A later message cannot replace their orders.
   const paid=previous.buyers,ids=paid.map(b=>b.p.id)
   const more=r.buyers.filter(b=>b.loyal&&!ids.includes(b.p.id)).slice(0,r.cap-paid.length)
   more.forEach((b,i)=>{b.depart=start;b.arrive=start+1.8+i*1.28})
   r.buyers=paid.concat(more);r.n=r.buyers.length;r.profit=(r.n-r.cost)*10
   r.returned=r.buyers.filter(b=>this.fans.includes(b.p.id)).map(b=>b.p.id)
   r.loyal=r.returned.length
   r.followers=previous.followers.slice();r.newFans=previous.newFans.slice()
   r.resume=start;r.slot=this.slot;r.day=this.day;r.before=previous.n
   this.notify=true;this.elapsed=start;this.sale=r;this.status='selling'
   this.duration=start+2.76+Math.max(0,more.length-1)*1.28
 }
 step(dt){
   if(!this.sale||this.sale.hold&&this.status==='result')return
   this.elapsed+=dt
   if(this.status!=='selling')return
   while(this.sold<this.sale.n && this.sale.buyers[this.sold].arrive<=this.elapsed)this.sold++
   if(this.elapsed>=this.duration){this.status='result';this.sold=this.sale.n;if(this.sale.hold)this.elapsed=this.duration}
 }
 get reason(){
   if(!this.sale)return ''
   const s=this.sale,m=s.miss
   if(s.n===s.cap)return m.late?'售罄，另有 '+m.late+' 人没买到':'全部售罄'
   return m.rush>m.money?m.rush+' 人赶时间':m.money?m.money+' 人预算不够':'顺路的人太少'
 }
 replay(){if(this.status==='result')this.plan();else if(this.status==='end')this.reset(false)}
}
module.exports={Game,by,fmt,names}
