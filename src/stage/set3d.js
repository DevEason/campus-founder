import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const Q=Math.PI, {sin,cos,min,max,abs}=Math, clamp=x=>min(1,max(0,x)),e=x=>clamp(x)**2*(3-2*clamp(x)), ease=(x,a,b)=>e((x-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t
const smooth=(t,keys)=>{let v=keys[0][1];for(let i=1;i<keys.length;i++)v=mix(v,keys[i][1],ease(t,keys[i-1][0],keys[i][0]));return v}
export function theatre(canvas,width,height,quality){
const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
r.setSize(width,height,false);r.shadowMap.enabled=quality;r.shadowMap.type=T.PCFSoftShadowMap
const world=new T.Scene,cam=new T.OrthographicCamera(-9,9,5,-5,.01,85)
const key=new T.DirectionalLight(0xffecd2,2.2);key.position.set(-6,12,7);key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.3,far:42});key.shadow.normalBias=.016;key.shadow.bias=-.00022;key.shadow.radius=3
const fill=new T.DirectionalLight(0xffe8b3,1.65);fill.position.set(4,5,-7)
const sky=new T.HemisphereLight(0xfffaff,0xffd7be,1.95)
world.add(key,fill,sky)
let colors=new Map(), shapes=new Map()
const ink=0x103c39,reef=0x007963,green=0x009674,leaf=0x74bb52,lime=0xb5d757,blue=0x2179ca,cream=0xfff1cc,paper=0xfffaf0,sun=0xffb514,lemon=0xffd442,orange=0xee641b,rose=0xeb3b49,stone=0x9eb3b1,tile=0xf0d7ac,slate=0x29405a,brown=0x8f5233,hair=0x432940,skin=0xffb77f,pink=0xff776b,glass=0x366779
const material=c=>{if(typeof c=='object')return c;if(!colors.has(c))colors.set(c,new T.MeshStandardMaterial({color:c,roughness:.72}));return colors.get(c)}
const geo=(n,fn)=>{if(!shapes.has(n))shapes.set(n,fn());return shapes.get(n)}
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(...args)=>{const[p,...pos]=args;return add(p,new T.Group(),...pos)}
function mesh(p,g,c,x,y,z){let o=add(p,new T.Mesh(g,material(c)),x,y,z);o.castShadow=true;o.receiveShadow=true;return o}
function box(p,c,x,y,z,w,h,d,b=.045){const a=mesh(p,geo([w,h,d,b].join('|'),()=>b?new RoundedBoxGeometry(w,h,d,1,Math.min(b,w/2,h/2,d/2)):new T.BoxGeometry(w,h,d)),c,x,y,z);return a}
function ball(p,c,x,y,z,w,h=w,d=w){let a=mesh(p,geo('sphere',()=>new T.SphereGeometry(1,16,11)),c,x,y,z);a.scale.set(w,h,d);return a}
function cyl(p,c,x,y,z,rad,h,r2=rad,n=32){let a=mesh(p,geo(['c',rad,h,r2,n].join('|'),()=>new T.CylinderGeometry(rad,r2,h,n)),c,x,y,z);return a}
function ring(p,c,x,y,z,R,d){return mesh(p,geo(['r',R,d].join('|'),()=>new T.TorusGeometry(R,d,12,36)),c,x,y,z)}
function pipe(p,c,arr,d){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(arr.map(v=>new T.Vector3(...v))),26,d,10,false),c,0,0,0)}
function panel(p,x,y,z,w,h,txt,bg,fg,pt=.7){
 let can=document.createElement('canvas');can.width=768;can.height=Math.round(768*h/w)
 let a=can.getContext('2d');a.fillStyle='#'+bg.toString(16).padStart(6,'0');a.fillRect(0,0,can.width,can.height);a.fillStyle='#'+fg.toString(16).padStart(6,'0');a.textAlign='center';a.textBaseline='middle'
 a.font='700 '+can.height*pt+'px Fred';a.fillText(txt,384,can.height*.53,743)
 let tx=new T.CanvasTexture(can);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8
 let o=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}),x,y,z);o.castShadow=false;o.receiveShadow=false;return o
}
function squish(p){
 const parts=[];p.updateWorldMatrix(true,true);let mat=new T.Matrix4().copy(p.matrixWorld).invert()
 const carry=[]
 p.traverse(n=>{if(n===p)return;if(n.material?.map){carry.push(n);return}if(!n.geometry)return
 let g=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();g.deleteAttribute('uv')
 g.applyMatrix4(new T.Matrix4().multiplyMatrices(mat,n.matrixWorld))
 const col=n.material.color;let a=new Float32Array(g.attributes.position.count*3)
 if(!g.attributes.color){for(let i=0;i<a.length;i+=3){a[i]=col.r;a[i+1]=col.g;a[i+2]=col.b}g.setAttribute('color',new T.BufferAttribute(a,3))}
 parts.push(g)})
 let temp=new T.Group();p.add(temp);for(const o of carry)temp.attach(o);p.clear();p.add(temp)
 if(parts.length){let o=mesh(p,mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.76}),0,0,0);for(let a of parts)a.dispose()}
 return p
}
function shade(p,x,y,z,w,d,alpha=.4){
 let tex=geo('blob',()=>{let a=document.createElement('canvas');a.width=a.height=256;let b=a.getContext('2d'),u=b.createRadialGradient(128,128,0,128,128,127);u.addColorStop(0,'#ffffff');u.addColorStop(.55,'#ffffff77');u.addColorStop(1,'#ffffff00');b.fillStyle=u;b.fillRect(0,0,256,256);return new T.CanvasTexture(a)})
 let v=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex,color:0x55322a,transparent:true,opacity:alpha,depthWrite:false}),x,y,z);v.rotation.x=-Q/2;v.castShadow=v.receiveShadow=false;return v
}
let second,tags=[],sticker,banner,brass,main,base,store,characters=[],visitors=[],lock,door,sign,menu,wraps=[],stoves,giant,awning,lights=[],trees=[],school=[],kitchen,hearts=[],coins=[],car,oven,menuBar,rolls=[],illustration,steam=[],arm,book,me,cloth,cook,roof,pan,board,customer,gate,door2,recipe,meals=[],shelves=[],blocks=[],labels=[]
function wrap(p,x,y,z,s=1){let m=group(p,x,y,z);m.scale.setScalar(s)
 cyl(m,0xd98637,0,.31,0,.187,.57,.134);cyl(m,cream,0,.195,0,.18,.37,.145)
 cyl(m,orange,0,.194,0,.168,.075,.16)
 cyl(m,0xf4af58,0,.50,0,.193,.24,.177)
 for(let j=0;j<6;j++){let q=j*Q/3;ball(m,[0x6eaf24,0x8dc62e,0xe9482f][j%3],.116*sin(q),.627+.031*sin(q*2),.107*cos(q),.087,.09,.079)}
 ball(m,lemon,0,.649,0,.072,.077,.075);return m}
function person(p,id,chef=false){
 let k=group(p),body=group(k),head=group(body,0,1.59,0),feet=[],hands=[]
 const tone=[skin,0xf6a076,0xffcd9c,0xe39061][id%4],color=chef?paper:[0x37bbd2,rose,0x4279cc,lemon,0xb5ca3a,0x9264ce,green,0xf18441][id%8],pants=[slate,0x34577c,0x4c658c][id%3],hc=[0x382535,0x572f27,0x222638,0x693a2b][id%4]
 const shirt=group(body)
 box(shirt,color,0,.912,0,.64,.72,.432,.17);cyl(shirt,tone,0,1.261,0,.13,.185)
 if(chef){box(shirt,sun,0,.862,.192,.58,.573,.125,.059);box(shirt,ink,0,.87,.266,.32,.18,.042,.017)
 for(let v of [-1,1])box(shirt,sun,v*.23,1.12,.137,.079,.29,.15,.03)
 }else{box(shirt,id%2?ink:orange,0,.926,-.265,.654,.777,.36,.135);box(shirt,id%2?sun:cream,0,.862,-.452,.458,.313,.08,.049)
 for(let v of [-1,1]) box(shirt,id%2?ink:orange,.244*v,1.027,.15,.068,.46,.16,.028)}
 squish(shirt)
 ball(head,tone,0,0,0,.45,.46,.418);ball(head,hc,0,.127,-.062,.477,.443,.443)
 for(let v of [-1,1]){
 ball(head,tone,v*.429,-.024,-.001,.094,.108,.094)
 ball(head,hc,v*.42,.115,.053,.047,.174,.128)
 ball(head,0x261e28,v*.159,-.026,.39,.035,.059,.032)
 ball(head,0xfff9e7,v*.162,-.001,.42,.009)
 ball(head,pink,v*.228,-.114,.344,.058,.032,.029)
 }
 for(let j=0;j<4;j++){let a=-.31+j*.18;ball(head,hc,a,.286+.048*cos(j*2),.25,.126,.154,.13)}
 pipe(head,hc,[[-.08,-.129,.392],[0,-.164,.398],[.08,-.129,.392]],.015)
 if(chef){ball(head,sun,0,.372,-.01,.534,.322,.502);ball(head,lemon,0,.31,.404,.494,.067,.366);ball(head,orange,0,.7,0,.051)
 ball(head,ink,0,.462,.463,.121,.12,.035);ball(head,lemon,0,.46,.483,.075,.078,.024)
 }else if(id%3===1){ball(head,hc,0,.435,-.32,.241);ball(head,hc,0,.4,-.43,.234)}
 if(id%4===2)for(let s of [-1,1])ring(head,ink,s*.165,-.016,.427,.127,.016)
 squish(head)
 for(let s of [-1,1]){
 const foot=group(k,s*.16,.65,0)
 box(foot,pants,0,-.247,0,.238,.54,.241,.081)
 box(foot,paper,0,-.518,.043,.268,.21,.37,.082)
 box(foot,ink,0,-.587,.044,.271,.075,.376,.028)
 feet.push(squish(foot))
 const a=group(body,s*.327,1.174,0)
 cyl(a,color,s*.04,-.13,0,.105,.299,.116);ball(a,color,s*.04,-.011,0,.106,.104,.106)
 cyl(a,tone,s*.041,-.336,0,.083,.188,.086);ball(a,tone,s*.04,-.448,.021,.099,.105,.107)
 hands.push(squish(a))
 }
 shade(k,0,.016,0,1.28,.84,.38)
 let o={k,body,head,feet,hands,step(t,run=0,wave=0){let a=t*8.2+id*1.32;feet.forEach((v,j)=>{v.rotation.x=sin(a+Q*j)*.51*run;hands[j].rotation.x=-sin(a+Q*j)*.562*run-.124-(j===1?wave*1.4:0);hands[j].rotation.z=(j?1:-1)*.17+(j?wave*(.91+.25*sin(t*7)):0)})
 body.position.y=.018*sin(t*3.3+id)+.059*abs(cos(a))*run;head.rotation.y=.118*sin(t*1.76+id);head.rotation.z=.053*cos(t*2.22+id)}}
 return o
}

function scene(){
 main=group(world);base=group(main)
 const ground=group(base)
 box(ground,ink,0,-.85,0,12.38,.55,8.98,.23)
 box(ground,0xe5aa53,0,-.552,0,12.41,.154,9,.072)
 box(ground,0xffdf97,0,-.30,0,12.44,.445,9.02,.2)
 box(ground,0x7eb145,0,-.11,0,12.39,.24,8.96,.105)
 box(ground,tile,-.145,-.037,.446,9.87,.137,7.45,.068)
 for(let a=-5;a<5;a++)for(let b=-2;b<=3;b++)box(ground,(a+b)%2?0xf2ddbb:0xf6e4c2,a+.365,.036,b+.452,.98,.065,.979,.027)
 box(ground,0xa8d55b,-.16,.036,-3.42,11.87,.21,1.88,.1)
 for(let i=0;i<13;i++)box(ground,0xfff3cb,-4.72+i*.76,.07,3.767,.738,.12,.59,.055)
 function tree(x,z,s,i){
  const a=group(ground,x,0,z);a.scale.setScalar(s)
  cyl(a,brown,0,.895,0,.111,1.77,.203,13)
  const b=cyl(a,brown,.234,1.12,0,.059,.895,.096);b.rotation.z=-.65
  const c=[0x249662,0x67b533,0xb6bd1b,0x3ba557]
  const u=c[i%4];ball(a,u,0,2.22,0,.81,1.28,.82)
  ball(a,u,.46,1.97,.081,.606,.765,.61)
  ball(a,u,-.44,1.88,-.093,.603,.746,.618)
  ball(a,0x84c432,-.27,2.795,.366,.484,.55,.467)
  for(let j=0;j<5;j++){ball(a,j%2?0xdbdf42:lime,.53*sin(j*5),1.89+.93*abs(cos(j*7)),.57,.101,.198,.108).rotation.z=sin(2*j)}
  shade(base,x,.058,z,2.6*s,2*s,.3)
 }
 ;[[-5.37,-2.87,1.14],[-4.01,-3.49,.867],[4.72,-3.44,1.32],[5.46,-1.56,.758],[-5.64,-.58,.749],[5.52,2.75,.526]].forEach((v,j)=>tree(...v,j))
 for(let s of [-1,1])for(let i=0;i<12;i++){let x=s*(5.42+.284*cos(4*i)),z=-2.58+i*.58
 ball(ground,[0x3b9345,0x609f43,0x99bc32][i%3],x,.16,z,.42,.31+(i%3)*.077,.373)
 if(i%2)for(let j=-1;j<2;j++)ball(ground,(i%3)?paper:lemon,x+.124*j,.53,z+.087*sin(j*7),.092,.101,.091)}
 for(let x of [-4.512,4.26]){const l=group(ground,x,.044,-1.01)
 cyl(l,ink,0,1.537,0,.052,2.99,.076,16);cyl(l,ink,0,.255,0,.157,.495,.19);cyl(l,sun,0,2.94,0,.122,.19)
 ball(l,0xfff0a1,0,3.283,0,.242,.354,.242);cyl(l,ink,0,3.565,0,.08,.165,.325);ball(l,sun,0,3.687,0,.067)
 }
 squish(ground);shade(base,0,.079,-.72,10,5.79,.353)
 // Real miniature campus landmarks, exchanged on the rotating plinth
 store=group(main,0,0,-.676);const k=group(store)
 box(k,0x0f6a5b,0,2.05,-.35,6.03,4.02,2.47,.19)
 box(k,0x1d433c,0,2.519,.91,5.7,2.805,.21,.082)
 box(k,0xffdf8b,0,2.521,1.067,5.52,2.67,.156,.075)
 for(let i=-5;i<=5;i++)for(let j=0;j<4;j++)box(k,(i+j)%2?0xfff3d9:0xffeec6,i*.483,1.913+j*.482,1.161,.471,.472,.091,.016)
 for(let side of [-1,1]){box(k,sun,side*2.8,2.11,1.33,.325,4.02,.705,.091);box(k,ink,side*2.827,.376,1.355,.426,.631,.725,.064)
 box(k,sun,side*2.958,1.924,-.419,.231,3.745,1.885,.079)
 box(k,ink,side*3.084,2.13,-.366,.154,1.988,1.492,.036)
 for(let j=-1;j<=1;j++)box(k,0x70babb,side*3.173,2.121,-.366+.452*j,.05,1.795,.409,.023)
 }
 box(k,sun,0,.747,1.501,5.692,1.27,.745,.093)
 for(let j=-8;j<9;j++)box(k,0xf2a322,j*.323,.823,1.876,.037,1.1,.042,.021)
 box(k,ink,0,.29,1.615,6.016,.249,.863,.063)
 box(k,brown,0,1.509,1.67,6.19,.156,1.45,.065)
 box(k,cream,0,1.638,1.682,6.24,.187,1.49,.083)
 box(k,ink,0,.968,1.954,2.36,.913,.205,.101)
 panel(k,0,.964,2.066,2.203,.658,'SUSTech',ink,cream,.68)
 // Pots, hob, utensils, jar lids and seasonings
 for(let i=0;i<4;i++){let x=-2.308+i*.34
 cyl(k,[rose,stone,reef,sun][i],x,3.092,1.382,.14,.321);cyl(k,cream,x,3.285,1.382,.151,.087);cyl(k,cream,x,3.13,1.382,.141,.08)}
 box(k,brown,-1.78,2.886,1.377,1.583,.119,.495,.039)
 for(let i=-1;i<2;i++){let x=1.813+i*.414
 ball(k,slate,x,2.817,1.358,.182,.203,.058);cyl(k,brown,x,3.079,1.366,.043,.405)}
 box(k,slate,1.52,1.863,1.797,1.572,.254,.892,.073)
 for(let i=0;i<3;i++) cyl(k,rose,1.13+i*.39,1.858,2.249,.078,.072).rotation.x=Q/2
 cyl(k,0xc1d5d2,1.55,2.242,1.81,.471,.495,.383);cyl(k,slate,1.55,2.513,1.81,.49,.098);ball(k,slate,1.55,2.618,1.81,.115,.095,.1)
 box(k,slate,1.55,2.29,1.81,1.315,.108,.127)
 for(let i=0;i<2;i++){let x=-1.759+i*.317;cyl(k,i?rose:lemon,x,1.989,1.83,.108,.518);cyl(k,paper,x,2.311,1.83,.032,.159,.101)}
 box(k,ink,-2.339,1.819,1.927,.515,.173,.49)
 box(k,ink,-2.339,2.094,1.94,.597,.537,.138,.036).rotation.x=-.189
 box(k,0x65dbc1,-2.339,2.094,2.021,.487,.396,.052,.016).rotation.x=-.189
 box(k,ink,0,4.067,.11,6.421,.307,3.578,.13)
 squish(k)
 awning=group(store,0,4.412,.026);const a=group(awning)
 for(let j=-6;j<=6;j++){
 let c=j%2?cream:sun,x=j*.506
 box(a,c,x,-.053,.534,.506,.193,4.049,.057,.233)
 box(a,c,x,-.664,2.477,.505,.439,.155,.058)
 cyl(a,c,x,-.836,2.479,.25,.151).rotation.x=Q/2
 }
 for(let i=-3;i<=3;i++)ball(a,0xffeda3,i*.733,-.988,2.189,.074,.106,.082)
 squish(a)
 sign=group(store,0,5.021,.598)
 box(sign,0x0e463b,0,0,0,4.54,1.315,.376,.169)
 for(let i of [-1,1]){ball(sign,lemon,2.054*i,0,.199,.071);cyl(sign,ink,1.22*i,-.658,0,.074,.481)}
 panel(sign,0,0,.198,3.923,1.093,'Student Rolls',0x0e463b,cream,.713)
 giant=group(store,0,4.951,.992);box(giant,rose,0,0,0,5.17,1.581,.306,.123)
 panel(giant,0,0,.161,4.914,1.254,'Chain Café',rose,paper,.827)
 door=group(store,0,3.72,2.537)
 for(let i=0;i<8;i++)box(door,i%2?0x929f9f:0xa6b8b3,0,-i*.232,0,5.82,.235,.17,.053)
 box(door,slate,0,-1.799,0,5.973,.127,.235,.036)
 squish(door)
 sticker=group(store,0,.968,2.13);box(sticker,rose,0,0,0,2.334,.856,.092,.034);panel(sticker,0,0,.053,2.20,.768,'Chain Café',rose,paper,.74)

 lock=group(store,0,2.729,2.95);ring(lock,slate,0,.418,0,.418,.12)
 box(lock,rose,0,-.08,0,1.378,1.101,.464,.153);ball(lock,cream,0,-.013,.23,.143,.143,.051);box(lock,cream,0,-.191,.227,.159,.32,.07,.035)
 squish(lock)
 brass=group(main);ring(brass,orange,-.96,0,0,.402,.154);ring(brass,lemon,-.956,.007,.096,.382,.103);box(brass,sun,0,0,0,1.394,.218,.213,.066);for(let i of [0,1])box(brass,sun,.302+i*.286,-.123,0,.137,.31+i*.133,.188,.061);squish(brass)
 me=person(store,0,true);me.k.position.set(-.433,1.041,1.616);me.k.scale.setScalar(1.025)
 for(let j=-1;j<=1;j++){let a=wrap(store,-.439+.479*j,1.734,2.179,.888);a.rotation.z=-j*.142;wraps.push(squish(a))}
 for(let j=0;j<4;j++){let b=ball(store,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),1.53,2.686,1.812,.07);b.castShadow=false;steam.push(b)}
 menu=group(main,3.53,0,1.742);let m=group(menu)
 for(let i of [-1,1]){box(m,brown,.711*i,1.459,0,.126,2.835,.132,.034);box(m,brown,.711*i,.832,-.342,.117,1.792,.131,.031,.468)}
 box(m,0xa75f33,0,1.921,0,1.961,2.562,.205,.096)
 box(m,ink,0,1.915,.097,1.771,2.378,.119,.042)
 panel(m,0,2.677,.163,1.478,.49,'MENU',ink,cream,.824)
 for(let j=0;j<2;j++){
 const y=2.10-.456*j;panel(m,0,y,.182,1.542,.395,j?'Toast    ¥6':'Coffee    ¥8',ink,cream,.77)}
 squish(m)
 banner=group(menu,0,1.164,.272);box(banner,rose,0,0,0,1.521,.55,.121,.051);panel(banner,0,0,.064,1.443,.49,'Chain Café',rose,paper,.72)
 menuBar=group(menu,0,1.164,.21);box(menuBar,sun,0,0,0,1.555,.546,.128,.061)
 panel(menuBar,0,0,.067,1.496,.487,'Student Rolls',sun,ink,.66)
 board=group(menu,0,1.133,.308);box(board,rose,0,0,0,1.588,.602,.083,.038);panel(board,0,0,.05,1.434,.542,'FULL',rose,paper,.88)
 shade(main,3.53,.084,1.615,2.98,1.642)
 
 customer=person(main,2);customer.k.scale.setScalar(1.02)
 second=person(main,1)
 for(let i=0;i<2;i++){
   const tag=group(main)
   box(tag,ink,0,0,0,1.028,.51,.126,.063)
   panel(tag,0,0,.067,.866,.409,i?'92':'04',ink,cream,.93)
   tags.push(tag)
 }
 for(let i=0;i<2;i++){
 const g=group(main);for(let j of [-1,1])ball(g,rose,.11*j,0,0,.182,.304,.134).rotation.z=-j*.702
 hearts.push(squish(g))}
 // Serving board with one prop per unit
 book=group(main,-1.448,.129,2.337)
 let d=group(book)
 box(d,0x96532e,0,.173,0,3.63,.205,1.264,.102);box(d,cream,0,.296,0,3.518,.074,1.171,.036)
 for(let j of [-1,1])box(d,ink,1.783*j,.209,0,.19,.163,.448,.052)
 squish(d)
 for(let i=0;i<12;i++){let x=((i%6)-2.5)*.53,z=i<6?.286:-.277
 let o=wrap(book,x,.341,z,1.221);rolls.push(squish(o))}
 for(let i=0;i<12;i++){let c=group(main);cyl(c,0xff9c15,0,0,0,.335,.121);cyl(c,lemon,0,.069,0,.299,.03)
 ring(c,0xe99916,0,.096,0,.231,.017).rotation.x=Q/2
 coins.push(squish(c))}
}


// Each prop is driven by the same cue as its counterpart, from the private
// recipe through the store front, the café menu and the package in a hand.
scene()
base.visible=false
const owner=person(main,0,true)
const heading=group(store,0,5.03,.84)
box(heading,ink,0,0,0,5.14,1.16,.31,.102)
panel(heading,0,0,.162,4.84,1,'Commercial kitchen',ink,cream,.74)
const card=group(main)
box(card,0xd07731,0,0,0,1.64,1.987,.11,.08)
box(card,paper,0,-.005,.067,1.48,1.84,.061,.042)
box(card,slate,0,.934,.125,.718,.24,.115,.05)
panel(card,0,.535,.107,1.334,.443,'RECIPE',paper,ink,.816)
const sample=wrap(card,-.344,-.718,.232,1.205)
sample.rotation.z=.175
for(let j=0;j<4;j++){
 box(card,j===0?green:stone,.313,.124-.201*j,.128,.594-.064*j,.067,.032,.012)
}
const fobs=group(brass,.2,-.788,.05)
box(fobs,ink,0,0,0,2.17,.81,.155,.087)
panel(fobs,0,0,.085,1.95,.685,'1 shift',ink,lemon,.78)
const parcels=[customer,second].map((p,i)=>{
 const bag=group(p.body,0,.72,.518)
 box(bag,0xf8c87d,0,0,0,.976,.74,.596,.067)
 for(let j of [-1,1])ring(bag,0xb97832,0,.37,j*.18,.215,.033)
 const order=wrap(bag,-.16,.10,.02,.711)
 const own=panel(bag,0,-.025,.303,.944,.46,'Student Rolls',ink,cream,.723)
 const label=panel(bag,0,-.024,.312,.944,.46,'Chain Café',rose,paper,.79)
 return {bag,label,own}
})
const flier=group(main)
box(flier,sun,0,0,0,2.96,.837,.141,.08)
panel(flier,0,0,.086,2.81,.715,'Student Rolls',sun,ink,.74)
const seal=group(main)
ring(seal,ink,0,.24,0,.31,.082)
box(seal,green,0,-.042,0,.944,.75,.205,.105)
box(seal,paper,-.124,-.083,.114,.306,.083,.04,.021).rotation.z=-.736
box(seal,paper,.103,.022,.114,.499,.083,.042,.021).rotation.z=.87
const caption=group(store,0,.966,2.206)
box(caption,ink,0,0,0,2.45,.845,.141,.056)
panel(caption,0,0,.082,2.291,.714,'Student Rolls',ink,cream,.718)
const general=group(store,0,5.04,.986)
box(general,ink,0,0,0,4.07,1.14,.34,.12)
panel(general,0,0,.18,3.818,.874,'Campus Café',ink,cream,.81)
coins.forEach(o=>o.visible=false)
// The proposed two-café field test. The second kiosk has its own fixtures.
const satellite=group(world)
const kiosk=store.clone(true)
satellite.add(kiosk)
kiosk.position.set(0,0,-.681)
const foundation=base.clone(true);satellite.add(foundation)
const student=person(satellite,5);student.k.position.set(-3.17,.084,1.72)
const still=(o,scale)=>{o.visible=scale>.01;o.scale.setScalar(Math.max(.001,scale))}
const pop=u=>u<=0?0:u>=1?1:1+(2.46*(u-1)+1.46)*(u-1)*(u-1)
function show(k,t,clock){
 // Self-contained poses allow the presenter to go both ways at any moment.
 const f=(a,b)=>ease(t,a,b),bump=(a,b)=>pop((t-a)/(b-a))
 const start=k===0,locked=k===1,menuOnly=k===2,chain=k===3,own=k===4,close=k===12
 const open=locked?1-f(.12,1.02):menuOnly?f(1.06,1.89):1
 const change=chain?f(.72,1.76):own?1-f(.18,1.08):0
 const named=own?bump(.62,1.34):chain?1-f(1.06,1.82):start||close?1:0
 const pitch=locked?-.25:menuOnly?.345:chain?-.074:own?.193:close?-.19:.306
 const angle=pitch+sin(clock*.571)*.037+(1-f(0,1.42))*(menuOnly?-.34:.188)
 const elev=(locked?.27:chain?.228:menuOnly?.246:own?.264:.356)+.016*cos(clock*.65)
 const dh=locked?8.87:menuOnly?8.97:chain?9.41:own?9.53:9.81
 const h=dh+(1-f(0,2.5))*(start?.34:1.41),w=h*width/height
 const x=locked?-.06:menuOnly?.64:chain?.61:own?.61:.57
 const y=2.41
 const z=1.025
 cam.left=-w*.5;cam.right=w*.5;cam.top=h*.5;cam.bottom=-h*.5
 cam.position.set(x+sin(angle)*cos(elev)*24,y+sin(elev)*24,z+cos(angle)*cos(elev)*24)
 cam.lookAt(x,y,z);cam.updateProjectionMatrix()
 // A physical shutter hits its stop. The brass shift key releases the lock.
 door.visible=open<.999;door.scale.y=(1-open)*1.051
 const bolt=locked?bump(.75,1.25):menuOnly?1-f(.92,1.379):0
 still(lock,bolt*1.1);lock.rotation.z=locked?.077*sin(18*t)*(1-f(1,2)):f(.76,1.23)*1.63
 const keyDrop=menuOnly?f(0,.45)*(1-f(1.18,1.688)):0
 still(brass,keyDrop*1.04);brass.position.set(-3.02+2.624*f(.51,.881),2.80+f(1.1,1.67)*1.77,2.96)
 brass.rotation.z=-.38+.38*f(.45,.788)+.49*f(.89,1.169)
 still(heading,locked?1:menuOnly?1-f(1.2,1.95):0)
 still(general,menuOnly?bump(1.49,2.029):0)
 still(sign,named)
 still(giant,change>0?min(1,change*1.97):0)
 giant.position.y=5.09+((1-change)**2)*3.17;giant.rotation.z=(1-change)*.195
 still(sticker,change)
 still(caption,named)
 awning.rotation.x=-.063
 wraps.forEach((b,j)=>{still(b,.88*open);b.position.y=1.738+.013*sin(clock*4+j)})
 steam.forEach((b,j)=>{const q=(clock*.67+j*.25)%1;b.visible=open>.2;b.position.set(1.594+.123*sin(q*6+j)+.232*q,2.69+q,1.91+.21*q);b.scale.setScalar(.039+.113*q);b.material.opacity=open*.58*sin(q*Q)})
 const cookOn=locked?0:menuOnly?f(1.86,2.55):1
 still(me.k,cookOn*1.053);me.k.position.y=1.042
 me.step(clock,0,own||start?.62:0)
 still(owner.k,(locked?1:menuOnly?1-f(.8,1.53):0)*1.272)
 owner.k.position.set(-2.24-.69*(1-f(0,1.03)),.099,3.02)
 owner.k.rotation.y=.309;owner.step(clock,1-f(.12,1.1),.12);owner.hands[1].rotation.x=-1.28
 const right=chain?f(1.29,2.291):own?1-f(1.07,2.05):0
 const cardSize=locked?1:menuOnly?1-f(.34,1.23):chain?bump(.26,.91):own?1-f(2.9,3.65):0
 still(card,cardSize*(locked?1.03:1.142))
 card.position.set(locked||menuOnly?-1.087:-2.63+right*3.585,(locked||menuOnly?1.541:1.973+right*1.562)+.08*sin(clock*2.3),3.57)
 card.rotation.z=(locked?-.112:.117)+.034*sin(clock*2.6);card.rotation.y=angle*.68
 still(seal,own?bump(2.01,2.54)*(1-f(2.86,3.6)):0)
 seal.position.set(card.position.x+.65,card.position.y-.179,card.position.z+.39)

 // When the menu is full the founders' listing bounces off the board.
 const browse=menuOnly?bump(1.715,2.536):locked?0:1
 const menuSize=menuOnly?1.537:chain||own?1.381:1.115
 still(menu,browse*menuSize);menu.rotation.y=angle+.064
 menu.position.set(menuOnly?3.21:3.71,.084,menuOnly?2.154:1.883)
 still(board,menuOnly?bump(2.40,2.91):chain?1-f(0,.794):0)
 board.rotation.z=menuOnly?sin((t-2.45)*10)*.073*(1-f(3,4.2)):0
 still(menuBar,named);still(banner,change)
 const fall=f(3.68,4.586)
 still(flier,menuOnly?bump(2.452,3.039)*(1-f(4.15,5.042)):0)
 flier.position.set(-.336+2.646*f(2.905,3.679)-fall*1.358,1.117+.737*f(2.99,3.685)-fall*1.55,3.177)
 flier.rotation.z=.06-.51*fall
 still(book,locked?0:menuOnly?bump(2.05,2.798):1)
 book.position.set(-1.414,.137,2.508)
 rolls.forEach((o,j)=>still(o,1.19*(menuOnly?bump(2.32+j*.039,2.744+j*.039):1)))
 ;[customer,second].forEach((a,i)=>{
   const walk=menuOnly?f(2.41+i*.308,4.89+i*.19):chain?f(.04+i*.29,1.57+i*.24):own?f(.051,1.05):0
   const weight=locked?0:menuOnly?bump(2.232+i*.3,2.91+i*.335):1
   const showFollow=own?bump(2.46+i*.48,3.105+i*.48):close?1:0
   const scale=start||close?1.009:.94
   still(a.k,weight*scale)
   a.k.position.set(menuOnly?-2.50+i*1.47+2.72*walk:chain? .494+i*1.36+.395*walk:1.07+i*1.39,.098,3.265+.296*i)
   a.k.rotation.y=menuOnly?1.42+1.26*walk:chain?-1.515+1.262*walk:own?-.734+.93*walk:-.196
   a.step(clock,(menuOnly||chain||own)?(1-walk)*weight:0,0)
   const parcel=parcels[i],h=hearts[i],tag=tags[i]
   const bagSize=menuOnly||locked?0:chain?bump(1.969+.36*i,2.462+.36*i):1
   still(parcel.bag,bagSize*(chain||own?1.13:1))
   parcel.own.visible=change<.51;parcel.label.visible=!parcel.own.visible
   if(bagSize>.05)for(const [j,b] of a.hands.entries()){
     b.rotation.x=-1.15;b.rotation.z=(j===1?-1:1)*.30
   }
   const ht=2.52+.04*sin(clock*3+i)
   still(tag,showFollow*1.115)
   tag.position.set(a.k.position.x,ht,3.236+.296*i)
   tag.quaternion.copy(cam.quaternion)
   still(h,showFollow*(1.20+.083*sin(clock*4.83)))
   h.position.set(tag.position.x,ht+.832,tag.position.z)
   h.quaternion.copy(cam.quaternion)
 })
 if(locked)book.visible=false
 if(!start&&!close)for(const n of school)n.visible=false
 satellite.visible=close
 main.scale.setScalar(close?.675:1)
 main.position.set(close?-4.18:0,close?.26:0,close?.4:0)
 main.rotation.y=close?.067:0
 if(close){
   const v=bump(.62,1.55)
   satellite.scale.setScalar(.665*max(.001,v))
   satellite.position.set(4.17,.26,-.91);satellite.rotation.y=-.245
   kiosk.children.forEach((elem,i)=>{const src=store.children[i];elem.visible=src.visible;elem.scale.copy(src.scale);elem.position.copy(src.position);elem.quaternion.copy(src.quaternion)})
   student.step(clock,.026,.146)
   const swing=f(1.64,4.866)
   const off=new T.Vector3(0,0,0)
   main.position.y=.055
   for(let [i,o] of [customer,second].entries()){
      let move=f(1.85-i*.24,5.09-i*.14)
      o.k.position.x=.73+i*1.87+10.36*move
      o.k.position.z=3.613+.379*i-.89*move
      o.k.rotation.y=1.589*sin(move*Q)
      o.step(clock,i===0?.72*sin(move*Q):.68*sin(move*Q),0)
      tags[i].position.x=hearts[i].position.x=o.k.position.x
      tags[i].position.z=hearts[i].position.z=o.k.position.z
   }
   cam.left=-9.38;cam.right=9.38;cam.top=7.504;cam.bottom=-7.504;cam.position.set(.1,11.925,24.47);cam.lookAt(0,1.395,0);cam.updateProjectionMatrix()
 }
 r.render(world,cam)
}
function target(which){
 const item={sign,lock,menu:board,recipe:card,bag:parcels[1].bag,own:menuBar,tag:tags[0],other:tags[1],pilot:satellite}[which]
 if(!item)return null
 const v=item.getWorldPosition(new T.Vector3())
 v.project(cam)
 const m=window.anchor;return [m.left+m.w*.5*(1+v.x),m.top+m.h*.5*(1-v.y)]
}
return {show,target,renderer:r}
}

