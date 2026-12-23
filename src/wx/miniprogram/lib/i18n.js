const {names,fmt}=require('./game')
const enNames={lakeside:'Lakeside',teaching:'Hall 1',business:'Business',engineering:'Eng.',canteen:'Canteen',lynn:'Lynn',yidan:'Yidan',stadium:'Songhe',liyuan:'Liyuan',xinyuan:'Xinyuan',innovation:'Innovation'}
const slots=['07:50','12:05','18:20']
const siteName=(id,en)=>(en?enNames:names)[id]||id
const amount=(n,en)=>n+(en?n===1?' roll':' rolls':' 份')
const kitName=(n,en)=>en?n?'Express':'Small':n?'快线':'小灶'
const shift=(slot,en)=>en?['Morning','Lunch','Evening'][slot]:['早场','午场','晚场'][slot]
function reason(g,en){
 if(!en||!g.sale)return g.reason
 const s=g.sale,m=s.miss
 if(s.n===s.cap)return m.late?'Sold out · '+m.late+' missed out':'Sold out'
 return m.rush>m.money?m.rush+' in a hurry':m.money?m.money+' over budget':'Too far off route'
}
function repeats(g){return g.history.reduce((n,s)=>n+(s.loyal||0),0)}
function help(en){
 const t=(c,e)=>en?e:c
 const lines=en?[
   'Food Business 2.0 describes two barriers for new cooks. Commercial kitchens and sales channels are hard to access. A larger partner could copy your recipe or overshadow your brand.',
   'Test three deals with the same students. Rent a kitchen and reach passers-by, license your recipe to Chain Café, or rent a kitchen and a place on its menu as Student Rolls. Only your own brand can take subscribers to a new counter.',
   'Tap the stall to switch deals. Each roll is ¥10. Test again before moving. Only your last run counts. Tap the crosshair for the campus map. Drag the stall to change locations.',
   'The camera shows campus models. All traffic and sales are simulated.'
 ]:[
   '《Food Business 2.0》中的新手很难获得商用厨房和销售渠道。大公司能提供渠道，也可能复制配方或盖过自己的品牌。',
   '你是同学卷饼的创始人。三种模拟合作都能借商用厨房。只租厨房要自己找客源。以餐厅名义卖需要授权配方，菜单只写连锁餐厅。以自己品牌卖能保留配方，让顾客自愿关注，换店时可以通知他们。',
   '轻点摊位换合作，点击下方地名选柜台，按准星看全校，也能直接拖摊位。每份 10 元，同场重试只结算最后一次。试着在新店给订阅者发地址。',
   '点相机看校园模型。人流、收入和复购均为模拟。'
 ]
 lines.push('© OpenStreetMap contributors · ODbL 1.0\nSUSTech Campus Walk © 2026 contributors · CC BY-NC 4.0')
 return {title:t('一百元，开三天店','Three days with ¥100'),content:lines.join('\n\n'),showCancel:false,confirmText:t('知道了','OK')}
}
module.exports={siteName,help,amount,reason,repeats,slots,shift,kitName}
