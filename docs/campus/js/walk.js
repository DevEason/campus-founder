/*! Classroom adaptation. SUSTech Campus Walk contributors, 2026. Viewer Apache 2.0. Modified for Campus Founder: building orbit, controls, game integration and tile streaming. See ../credits.txt. */
var hf=Object.create;var ol=Object.defineProperty;var pf=Object.getOwnPropertyDescriptor;var mf=Object.getOwnPropertyNames;var gf=Object.getPrototypeOf,bf=Object.prototype.hasOwnProperty;var vf=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var _f=(e,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of mf(t))!bf.call(e,n)&&n!==i&&ol(e,n,{get:()=>t[n],enumerable:!(a=pf(t,n))||a.enumerable});return e};var xf=(e,t,i)=>(i=e!=null?hf(gf(e)):{},_f(t||!e||!e.__esModule?ol(i,"default",{value:e,enumerable:!0}):i,e));var cl=vf((c3,ll)=>{var yf={play:[["1 2 3","Select morning, lunch or evening","切换早场、午场、晚场"],["Space|Enter","Use the main action, e.g. open or alert buyers","执行主按钮操作，如开卖或通知老客"],["R","Retry after closing a shift","收摊后重试"],["+ −","Zoom in or out","放大或缩小地图"],["0","Switch between the counter and campus","切换摊位近景与校园全图"],["C","Open the 3D campus","打开三维校园"],["H","Switch to the guide","切到引导模式"],["L","Switch language","切换中英文"],["F","Toggle full screen","全屏或退出全屏"]],guide:[["← →|PgUp PgDn","Previous or next cue","回看或推进一步"],["A","Start, pause or resume the two-minute pitch","开始、暂停或继续两分钟演示"],["P","Open or close the poster","展开或收起海报"],["T","Open or close page 2","展开或收起第二页"],["K","Show or hide the QR code","展开或收起二维码"],["Q","Enlarge or restore the QR code","放大或还原二维码"],["V","Browse the scenes","打开场景回看"],["Home","Restart the guided story","从开场重新讲解"],["H","Return to free play","回到自由游玩"],["F","Toggle full screen","全屏或退出全屏"]],flight:[["W A S D|↑ ← ↓ →","Fly forward, left, back or right","前进、左移、后退、右移"],["Enter","Hold to climb","按住上升"],["Shift","Hold either Shift key to descend","按住左或右 Shift 下降"],["[ ]","Slow down or speed up","减速或加速"],["+ −","Zoom in or out","放大或缩小视角"],["Esc","Leave the 3D campus","退出三维校园"]]},wf={play:["Drag the stall to move it. Tap it to change the deal.","拖动摊位选址，点摊位切换合作方式。"],guide:["Advance at your own pace. Esc closes an open panel.","用方向键控制节奏，Esc 关闭面板。"],flight:["Drag to turn. Pinch or scroll to zoom. On touchscreens, steer with the left stick and change altitude on the right.","拖动转向，滚轮或双指缩放。触屏用左侧摇杆移动、右侧按钮升降。"]};function Mf({english:e,context:t,enter:i,leave:a,details:n}){let r=document.createElement("dialog");r.id="keyGuide",r.setAttribute("aria-labelledby","keyHeading"),r.innerHTML='<div class="keyTop"><h2 id="keyHeading"></h2><button id="keyClose" type="button" autofocus>×</button></div><nav id="keyGroup"><button data-view="play"></button><button data-view="guide"></button><button data-view="flight"></button></nav><div id="keyPage" tabindex="0"><p id="keyTip"></p><dl id="keyRows"></dl></div><footer><button id="keyAbout"></button><span id="keyExit"></span></footer>',document.body.append(r);let s=b=>r.querySelector("#"+b),o=(b,g)=>{s(b).textContent=g},c=(b,g)=>e()?b:g,l=[...r.querySelectorAll("[data-view]")];function d(b){let g={play:c("Free play","自由游玩"),guide:c("Guide","引导讲解"),flight:c("3D flight","三维飞行")};for(let h of l)h.textContent=g[h.dataset.view],h.setAttribute("aria-pressed",String(h.dataset.view===b));r.dataset.context=b,o("keyTip",c(...wf[b]));let p=s("keyRows");p.replaceChildren();for(let[h,E,v]of yf[b]){let _=document.createElement("div"),M=document.createElement("dt"),y=document.createElement("dd");M.textContent=c(E,v);let T=h.split("|");T.length>1&&(_.className="alternates");for(let[N,S]of T.entries()){if(N){let R=document.createElement("span");R.textContent=c("or","或"),y.append(R)}let w=document.createElement("b");for(let R of S.split(" ")){let C=document.createElement("kbd");C.textContent=R==="Space"?c("Space","空格"):R,w.append(C)}y.append(w)}_.append(M,y),p.append(_)}s("keyPage").scrollTop=0}function f(b=!1){r.open&&(r.close(),a(),b&&n())}function u(b=t()){if(r.open){f();return}i(),o("keyHeading",c("Keyboard shortcuts","快捷键说明")),s("keyClose").setAttribute("aria-label",c("Close shortcuts","关闭快捷键说明")),s("keyGroup").setAttribute("aria-label",c("Controls by scene","按场景查看")),o("keyExit",c("Press ? or Esc to close","按 ? 或 Esc 收起")),o("keyAbout",t()==="flight"?c("Model & forecast","模型与客流预测"):c("How to play","玩法说明")),d(b),r.showModal()}for(let b of l)b.onclick=()=>d(b.dataset.view);s("keyAbout").onclick=()=>f(!0),s("keyClose").onclick=()=>f(),r.oncancel=b=>{b.preventDefault(),f()},r.onclick=b=>{if(b.target===r){let g=r.getBoundingClientRect();(b.clientX<g.left||b.clientX>g.right||b.clientY<g.top||b.clientY>g.bottom)&&f()}};function m(b){let g=!b.altKey&&!b.metaKey&&!b.ctrlKey&&["?","/","？","／","F1"].includes(b.key);return!r.open&&!g?!1:(b.stopImmediatePropagation(),g||b.key==="Escape"?(b.preventDefault(),b.repeat||(r.open?f():u())):b.repeat&&(b.key==="Enter"||b.key===" ")&&b.preventDefault(),!0)}return{show:u,handle:m,get open(){return r.open}}}ll.exports={shortcuts:Mf}});var ef=xf(cl());var Jr=[[-926.93,39.96],[-926.27,53.27],[-923.97,63.91],[-919.63,75.17],[-914.19,84.59],[-905.73,94.9],[-897.55,102.07],[-887.36,108.53],[-875.04,113.63],[-859.67,116.69],[-842.73,116.27],[-751.41,97.56],[-735.79,98.92],[-721.44,105.24],[-632.52,187.14],[-613.02,215.21],[-604.07,239.84],[-600.72,253.08],[-600.04,267.15],[-602.79,286.97],[-609.18,308.13],[-614.99,320.62],[-620.36,328.57],[-627.21,335.3],[-637.81,342.79],[-663.36,359.34],[-724.07,393.87],[-747.01,411.68],[-755.02,422.17],[-763.14,439.14],[-767.88,454.11],[-779.11,565.89],[-780.97,627.75],[-776.6,741.88],[-772.88,788.57],[-757.23,867.71],[-750.33,885.06],[-744.4,893.15],[-728.46,905.49],[-716.58,909.25],[-593.15,917.04],[-452.77,920.32],[-359.71,911.85],[-350.28,913.16],[-341.3,916.3],[-311.16,937.74],[-300.94,942.27],[-289.15,945.22],[-279.18,946.04],[-268.03,945.22],[-241.48,937.08],[-223.65,934.29],[-209.54,928.7],[-198.09,920.63],[-188.07,909.24],[-181.12,895.75],[-177.88,882.82],[-177.53,868.82],[-179.79,856.88],[-185.59,840.19],[-186.47,824.54],[-184.54,815.3],[-180.83,806.62],[-171.15,794.29],[-132.11,766.64],[-121,761.69],[-112.04,759.91],[-102.9,759.85],[-78.73,765.68],[-65.03,766.35],[-47.76,762.91],[-32.72,755.35],[-20.96,745],[-11.17,730.36],[-6.12,715.53],[-4.38,696.48],[-2.33,687.5],[2.99,676.45],[10.94,667.1],[324.88,446.94],[335.33,441.3],[343.38,438.57],[443.77,420.29],[528.77,397.7],[608.82,383.52],[616.23,380.9],[621.86,377.23],[628.24,370.15],[694.79,270.71],[811.19,94.05],[815.7,82.14],[815.04,69.35],[812.1,62.13],[808.22,56.71],[790.47,42.59],[783.96,35.05],[765.48,-3.54],[759.92,-9.22],[738.18,-26.07],[730.99,-36.04],[727.4,-44.54],[725.26,-56.64],[727,-71.88],[747.46,-115.52],[750.68,-127.14],[751.99,-141.59],[749.91,-158.41],[745.13,-172.1],[737.07,-185.55],[727.25,-196.22],[713.4,-205.97],[698.91,-211.97],[682.22,-214.87],[667.73,-214.27],[653.63,-210.86],[640.47,-204.76],[630.61,-197.82],[608.83,-178.54],[594.92,-170.97],[585.65,-168.77],[576.13,-168.44],[566.73,-170],[557.82,-173.39],[549.76,-178.47],[540.87,-187.52],[535.93,-195.67],[530.47,-208.91],[525.35,-215.49],[511.06,-226.12],[499.68,-240.42],[493.14,-246.7],[471.14,-260.63],[450.01,-283.78],[441.2,-296.64],[421.33,-331.35],[389.02,-372.61],[381.24,-387.8],[374.73,-395.52],[364.18,-401.43],[352.17,-402.84],[342.79,-400.59],[325.43,-392.17],[316.12,-390.29],[306.61,-390.28],[297.29,-392.15],[288.52,-395.81],[280.64,-401.13],[273.97,-407.9],[268.76,-415.86],[264.44,-427.75],[241.68,-577.56],[230.82,-637.62],[227.79,-646.19],[203.61,-677.02],[162.91,-764.03],[157.53,-772.18],[149.95,-778.23],[140.41,-781.73],[115.84,-781.02],[103.44,-783.74],[92.18,-789.62],[80.91,-800.77],[70.98,-819.27],[67.92,-834.78],[70.06,-850.43],[77.57,-866.53],[79.67,-874.35],[79.36,-884.45],[75.81,-893.9],[70.05,-901.16],[-27.6,-994.11],[-33.66,-998.69],[-42.53,-1002.16],[-52.47,-1002.74],[-62.09,-1000.12],[-70.37,-994.59],[-148.34,-905.33],[-153.36,-896.33],[-155.15,-886.17],[-152.95,-874.49],[-147.29,-865.33],[-68.97,-792.47],[-62.54,-788.73],[-54.96,-786.56],[-33.56,-787],[-21.04,-784.64],[-9.58,-779.06],[0,-770.66],[35.86,-716.76],[58.57,-656.41],[60.98,-647.17],[61.52,-637.65],[60.16,-628.2],[55.51,-616.38],[50.06,-608.54],[43.17,-601.94],[35.11,-596.83],[22.5,-591.2],[14.53,-584.04],[9.14,-573.52],[4.42,-548.34],[-.04,-536.77],[-9.53,-524.54],[-16.93,-518.89],[-25.28,-514.77],[-37.35,-511.93],[-52.8,-512.87],[-157.54,-542.11],[-167.86,-548.92],[-177.76,-560.74],[-183.4,-575.1],[-184.67,-591.71],[-186.49,-599.01],[-191.5,-607.59],[-197.68,-613.3],[-207.75,-617.94],[-299.47,-642.72],[-307.85,-643.8],[-315.85,-642.69],[-323.67,-639.32],[-331.03,-633.12],[-335.48,-626.39],[-361.86,-537.65],[-369.59,-523.94],[-381.35,-513.47],[-392.8,-508.19],[-408.4,-506.08],[-423.85,-509.12],[-434.97,-515.07],[-444.16,-523.71],[-616.57,-734.27],[-630.89,-745.45],[-644.84,-752.17],[-660.99,-756.22],[-679.16,-756.66],[-694.36,-753.76],[-708.71,-747.94],[-721.65,-739.43],[-732.68,-728.56],[-741.38,-715.75],[-747.41,-701.49],[-750.55,-686.33],[-750.55,-669.67],[-746.2,-650.91],[-626.14,-333.04],[-623.07,-317.5],[-625.22,-301.79],[-630.57,-290.28],[-638.76,-280.57],[-646.42,-274.88],[-658.08,-269.87],[-692.09,-266.38],[-782.56,-262.44],[-793.95,-258.91],[-802.87,-251.69],[-807.2,-245],[-811.1,-234.55],[-812.99,-221.27],[-811.13,-191.32],[-800.82,-121.95],[-801.38,-109.57],[-805.1,-97.73],[-809.81,-89.7],[-815.99,-82.74],[-899.68,-14.42],[-908.22,-6.25],[-916.16,4.46],[-921.58,15.23],[-925.45,27.99]],bn=Jr.length,vn=Jr.map(([e,t],i)=>{let[a,n]=Jr[(i+1)%bn],r=a-e,s=n-t,o=Math.hypot(r,s);return{x:e,z:t,dx:r,dz:s,length:o,nx:s/o,nz:-r/o}}),Zr=1e-8,gn=.001;function Ia(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return!1;let i=!1;for(let a of vn){let n=e-a.x,r=t-a.z,s=a.dx*r-a.dz*n;if(Math.abs(s)<=Zr*a.length){let o=(n*a.dx+r*a.dz)/a.length;if(o>=-Zr&&o<=a.length+Zr)return!0}r<0!=r<a.dz&&s>0==a.dz>0&&(i=!i)}return i}function dl(e){let t=vn[(e+bn-1)%bn],i=vn[e],a=t.nx+i.nx,n=t.nz+i.nz,r=gn/Math.hypot(a,n);return[i.x+a*r,i.z+n*r]}function $r(e,t){if(Ia(e,t))return[e,t];if(!Number.isFinite(e)||!Number.isFinite(t))throw new RangeError("Invalid campus position");let i=1/0,a=0,n=0;for(let l=0;l<bn;++l){let d=vn[l],f=e-d.x,u=t-d.z,m=Math.max(0,Math.min(1,(f*d.dx+u*d.dz)/(d.length*d.length))),b=Math.hypot(f-m*d.dx,u-m*d.dz);b<i&&(i=b,a=l,n=m)}let r=vn[a];if(n*r.length<gn)return dl(a);if((1-n)*r.length<gn)return dl((a+1)%bn);let s=r.x+n*r.dx,o=r.z+n*r.dz,c=[s+r.nx*gn,o+r.nz*gn];return Ia(...c)?c:[s,o]}var St=(e,t,i)=>Math.min(i,Math.max(t,e)),fl=e=>(e%360+540)%360-180,Jn=Math.PI/180,ul=[-239.279,294.647,874.31,-1.4,-33.645],$n=1200,Sf=[6,48,120];function Ef({position:[e,t,i],yaw:a,pitch:n}){return[e,i,-t,a,n]}function hl(e,t,i){return Ef(t<i&&e.portrait?.position?e.portrait:e)}function pl(e,t,i){let a=t/i,n=a<1;if(e.id==="sky"||e.id==="banyan"||!n&&e.fixedLandscape)return e.fov;let r=n?e.portrait?.fov??82:e.fov,s=n?St(390/844/a,.66,1.12):St(1.6/a,.92,1.42);return St(2/Jn*Math.atan(Math.tan(r*Jn/2)*s),30,88)}var ml=new Set(["Enter","NumpadEnter","KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyR","KeyF","KeyC","Space","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown"]),Qn=class{constructor(t){this.light=3,this.fov=56,this.floor=t,this.cruise=Sf[1],this.keys=new Set,this.reset()}get speed(){return this.cruise}get pose(){return[this.x,this.y,this.z,fl(this.yaw),this.pitch]}pressed(...t){return t.some(i=>this.keys.has(i))?1:0}clear(){this.keys.clear(),this.lift=this.turn=this.forward=this.strafe=0,this.vx=this.vz=this.vy=this.rate=0,this.targetPitch=this.pitch,this.targetYaw=this.yaw,this.last=0}reset(t=ul){this.clear(),(t.length!==5||!t.every(Number.isFinite))&&(t=ul),[this.x,this.z]=$r(t[0],t[2]),this.y=St(t[1],this.floor(this.x,this.z,t[1]),$n),this.yaw=fl(t[3]),this.pitch=St(t[4],-89,82),this.targetYaw=this.yaw,this.targetPitch=this.pitch}aim(t,i){this.targetYaw+=t,this.targetPitch=St(this.targetPitch+i,-89,82)}tick(t){let i=this.last?St((t-this.last)/1e3,.001,.1):.016666666666666666;this.last=t;let{x:a,y:n,z:r}=this;this.atBoundary=!1;let s=this.turn*(18+24*Math.abs(this.turn));this.targetYaw+=s*i;let o=1-Math.exp(-i*20);this.yaw+=(this.targetYaw-this.yaw)*o,this.pitch+=(this.targetPitch-this.pitch)*o;let c=this.forward+this.pressed("KeyW","ArrowUp")-this.pressed("KeyS","ArrowDown"),l=this.strafe+this.pressed("KeyD","ArrowRight")-this.pressed("KeyA","ArrowLeft"),d=this.lift+this.pressed("Enter","NumpadEnter","KeyE","Space","PageUp","KeyR")-this.pressed("ShiftLeft","ShiftRight","KeyQ","KeyF","PageDown","KeyC"),f=St(d,-1,1)*.7,u=this.speed/Math.max(1,Math.hypot(c,l,f)),m=Math.sin(this.yaw*Jn),b=Math.cos(this.yaw*Jn),g=1-Math.exp(-i*8);this.vx+=((m*c+b*l)*u-this.vx)*g,this.vz+=((m*l-b*c)*u-this.vz)*g,this.vy+=(f*u-this.vy)*g;let p=Math.ceil(Math.max(1,Math.hypot(this.vx,this.vz)*i/.7));for(let E=0;E<p;E++){let v=this.x+this.vx*i/p,_=this.z+this.vz*i/p;Ia(v,_)||(this.atBoundary=!0,[v,_]=$r(v,_));let M=St(this.y+this.vy*i/p,this.floor(this.x,this.z,this.y),this.floor.ceiling?.(this.x,this.z,this.y)??$n);this.floor(v,_,M)<=M+1.1?(this.x=v,this.z=_):(Ia(v,this.z)&&this.floor(v,this.z,M)<=M+1.1&&(this.x=v),Ia(this.x,_)&&this.floor(this.x,_,M)<=M+1.1&&(this.z=_)),this.y=Math.max(M,this.floor(this.x,this.z,M))}this.rate=Math.hypot(a-this.x,n-this.y,r-this.z)/i;let h=!!(this.keys.size||this.strafe||this.lift||this.turn||this.forward||Math.abs(this.targetYaw-this.yaw)+Math.abs(this.targetPitch-this.pitch)>.01||Math.hypot(this.vx,this.vy,this.vz)>.035);return h||this.clear(),h}};var Tf=0,gl=1,Af=2,bc=1,Eo=2,Fi=3,ia=0,Xt=1,gt=2,Qi=0,Qa=1,bl=2,vl=3,_l=4,Rf=5,xa=100,Cf=101,Pf=102,Uf=103,Lf=104,If=200,Df=201,Nf=202,Ff=203,Is=204,Ds=205,zf=206,Of=207,Bf=208,kf=209,Vf=210,Hf=211,Gf=212,Wf=213,Xf=214,Ns=0,Fs=1,zs=2,tn=3,Os=4,Bs=5,ks=6,Vs=7,To=0,jf=1,Yf=2,ea=0,qf=1,Kf=2,Zf=3,Jf=4,$f=5,Qf=6,eu=7,vc=300,an=301,nn=302,Hs=303,Gs=304,Ir=306,An=1e3,wa=1001,Ws=1002,ti=1003,tu=1004,er=1005,Wt=1006,Qr=1007,Kt=1008,Ei=1009,_c=1010,xc=1011,Rn=1012,Ao=1013,Ma=1014,wi=1015,Dn=1016,Ro=1017,Co=1018,Cn=1020,yc=35902,wc=35899,Mc=1021,Sc=1022,mi=1023,Pn=1026,Un=1027,Sa=1028,Po=1029,Ec=1030,Uo=1031,Lo=1033,Mr=33776,Sr=33777,Er=33778,Tr=33779,Xs=35840,js=35841,Ys=35842,qs=35843,Ks=36196,Zs=37492,Js=37496,$s=37808,Qs=37809,eo=37810,to=37811,io=37812,ao=37813,no=37814,ro=37815,so=37816,oo=37817,lo=37818,co=37819,fo=37820,uo=37821,ho=36492,po=36494,mo=36495,go=36283,bo=36284,vo=36285,_o=36286,Pr=2300,xo=2301,es=2302,xl=2400,yl=2401,wl=2402,iu=3200,Nn=3201,Tc=0,au=1,Ji="",Bt="srgb",aa="srgb-linear",Ur="linear",dt="srgb",Da=7680,Ml=519,nu=512,ru=513,su=514,Ac=515,ou=516,lu=517,cu=518,du=519,yo=35044,Nt=35048,Sl="300 es",Mi=2e3,Lr=2001,sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let n=a.indexOf(t);n!==-1&&a.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let n=0,r=a.length;n<r;n++)a[n].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ts=Math.PI/180,wo=180/Math.PI;function ta(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Ht[e&255]+Ht[e>>8&255]+Ht[e>>16&255]+Ht[e>>24&255]+"-"+Ht[t&255]+Ht[t>>8&255]+"-"+Ht[t>>16&15|64]+Ht[t>>24&255]+"-"+Ht[i&63|128]+Ht[i>>8&255]+"-"+Ht[i>>16&255]+Ht[i>>24&255]+Ht[a&255]+Ht[a>>8&255]+Ht[a>>16&255]+Ht[a>>24&255]).toLowerCase()}function at(e,t,i){return Math.max(t,Math.min(i,e))}function fu(e,t){return(e%t+t)%t}function is(e,t,i){return(1-i)*e+i*t}function yi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ft(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ct=class Rc{constructor(t=0,i=0){Rc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,a=this.y,n=t.elements;return this.x=n[0]*i+n[3]*a+n[6],this.y=n[1]*i+n[4]*a+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=at(this.x,t.x,i.x),this.y=at(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=at(this.x,t,i),this.y=at(this.y,t,i),this}clampLength(t,i){let a=this.length();return this.divideScalar(a||1).multiplyScalar(at(a,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let a=this.dot(t)/i;return Math.acos(at(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,a=this.y-t.y;return i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let a=Math.cos(i),n=Math.sin(i),r=this.x-t.x,s=this.y-t.y;return this.x=r*a-s*n+t.x,this.y=r*n+s*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oi=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,n,r,s){let o=i[a+0],c=i[a+1],l=i[a+2],d=i[a+3],f=n[r+0],u=n[r+1],m=n[r+2],b=n[r+3];if(s===0){e[t+0]=o,e[t+1]=c,e[t+2]=l,e[t+3]=d;return}if(s===1){e[t+0]=f,e[t+1]=u,e[t+2]=m,e[t+3]=b;return}if(d!==b||o!==f||c!==u||l!==m){let g=1-s,p=o*f+c*u+l*m+d*b,h=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let _=Math.sqrt(E),M=Math.atan2(_,p*h);g=Math.sin(g*M)/_,s=Math.sin(s*M)/_}let v=s*h;if(o=o*g+f*v,c=c*g+u*v,l=l*g+m*v,d=d*g+b*v,g===1-s){let _=1/Math.sqrt(o*o+c*c+l*l+d*d);o*=_,c*=_,l*=_,d*=_}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,n,r){let s=i[a],o=i[a+1],c=i[a+2],l=i[a+3],d=n[r],f=n[r+1],u=n[r+2],m=n[r+3];return e[t]=s*m+l*d+o*u-c*f,e[t+1]=o*m+l*f+c*d-s*u,e[t+2]=c*m+l*u+s*f-o*d,e[t+3]=l*m-s*d-o*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,n=e._z,r=e._order,s=Math.cos,o=Math.sin,c=s(i/2),l=s(a/2),d=s(n/2),f=o(i/2),u=o(a/2),m=o(n/2);switch(r){case"XYZ":this._x=f*l*d+c*u*m,this._y=c*u*d-f*l*m,this._z=c*l*m+f*u*d,this._w=c*l*d-f*u*m;break;case"YXZ":this._x=f*l*d+c*u*m,this._y=c*u*d-f*l*m,this._z=c*l*m-f*u*d,this._w=c*l*d+f*u*m;break;case"ZXY":this._x=f*l*d-c*u*m,this._y=c*u*d+f*l*m,this._z=c*l*m+f*u*d,this._w=c*l*d-f*u*m;break;case"ZYX":this._x=f*l*d-c*u*m,this._y=c*u*d+f*l*m,this._z=c*l*m-f*u*d,this._w=c*l*d+f*u*m;break;case"YZX":this._x=f*l*d+c*u*m,this._y=c*u*d+f*l*m,this._z=c*l*m-f*u*d,this._w=c*l*d-f*u*m;break;case"XZY":this._x=f*l*d-c*u*m,this._y=c*u*d-f*l*m,this._z=c*l*m+f*u*d,this._w=c*l*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],n=t[8],r=t[1],s=t[5],o=t[9],c=t[2],l=t[6],d=t[10],f=i+s+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(l-o)*u,this._y=(n-c)*u,this._z=(r-a)*u}else if(i>s&&i>d){let u=2*Math.sqrt(1+i-s-d);this._w=(l-o)/u,this._x=.25*u,this._y=(a+r)/u,this._z=(n+c)/u}else if(s>d){let u=2*Math.sqrt(1+s-i-d);this._w=(n-c)/u,this._x=(a+r)/u,this._y=.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+d-i-s);this._w=(r-a)/u,this._x=(n+c)/u,this._y=(o+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,n=e._z,r=e._w,s=t._x,o=t._y,c=t._z,l=t._w;return this._x=i*l+r*s+a*c-n*o,this._y=a*l+r*o+n*s-i*c,this._z=n*l+r*c+i*o-a*s,this._w=r*l-i*s-a*o-n*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,a=this._y,n=this._z,r=this._w,s=r*e._w+i*e._x+a*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=r,this._x=i,this._y=a,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*i+t*this._x,this._y=u*a+t*this._y,this._z=u*n+t*this._z,this.normalize(),this}let c=Math.sqrt(o),l=Math.atan2(c,s),d=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=a*d+this._y*f,this._z=n*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class Cc{constructor(t=0,i=0,a=0){Cc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=a}set(t,i,a){return a===void 0&&(a=this.z),this.x=t,this.y=i,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(El.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,a=this.y,n=this.z,r=t.elements;return this.x=r[0]*i+r[3]*a+r[6]*n,this.y=r[1]*i+r[4]*a+r[7]*n,this.z=r[2]*i+r[5]*a+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,a=this.y,n=this.z,r=t.elements,s=1/(r[3]*i+r[7]*a+r[11]*n+r[15]);return this.x=(r[0]*i+r[4]*a+r[8]*n+r[12])*s,this.y=(r[1]*i+r[5]*a+r[9]*n+r[13])*s,this.z=(r[2]*i+r[6]*a+r[10]*n+r[14])*s,this}applyQuaternion(t){let i=this.x,a=this.y,n=this.z,r=t.x,s=t.y,o=t.z,c=t.w,l=2*(s*n-o*a),d=2*(o*i-r*n),f=2*(r*a-s*i);return this.x=i+c*l+s*f-o*d,this.y=a+c*d+o*l-r*f,this.z=n+c*f+r*d-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,a=this.y,n=this.z,r=t.elements;return this.x=r[0]*i+r[4]*a+r[8]*n,this.y=r[1]*i+r[5]*a+r[9]*n,this.z=r[2]*i+r[6]*a+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=at(this.x,t.x,i.x),this.y=at(this.y,t.y,i.y),this.z=at(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=at(this.x,t,i),this.y=at(this.y,t,i),this.z=at(this.z,t,i),this}clampLength(t,i){let a=this.length();return this.divideScalar(a||1).multiplyScalar(at(a,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let a=t.x,n=t.y,r=t.z,s=i.x,o=i.y,c=i.z;return this.x=n*c-r*o,this.y=r*s-a*c,this.z=a*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let a=t.dot(this)/i;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return as.copy(this).projectOnVector(t),this.sub(as)}reflect(t){return this.sub(as.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let a=this.dot(t)/i;return Math.acos(at(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,a=this.y-t.y,n=this.z-t.z;return i*i+a*a+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,a){let n=Math.sin(i)*t;return this.x=n*Math.sin(a),this.y=Math.cos(i)*t,this.z=n*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,a){return this.x=t*Math.sin(i),this.y=a,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=a,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(t),this.y=i,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},as=new G,El=new Oi,Qe=class Pc{constructor(t,i,a,n,r,s,o,c,l){Pc.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,a,n,r,s,o,c,l)}set(t,i,a,n,r,s,o,c,l){let d=this.elements;return d[0]=t,d[1]=n,d[2]=o,d[3]=i,d[4]=r,d[5]=c,d[6]=a,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(t,i,a){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let a=t.elements,n=i.elements,r=this.elements,s=a[0],o=a[3],c=a[6],l=a[1],d=a[4],f=a[7],u=a[2],m=a[5],b=a[8],g=n[0],p=n[3],h=n[6],E=n[1],v=n[4],_=n[7],M=n[2],y=n[5],T=n[8];return r[0]=s*g+o*E+c*M,r[3]=s*p+o*v+c*y,r[6]=s*h+o*_+c*T,r[1]=l*g+d*E+f*M,r[4]=l*p+d*v+f*y,r[7]=l*h+d*_+f*T,r[2]=u*g+m*E+b*M,r[5]=u*p+m*v+b*y,r[8]=u*h+m*_+b*T,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],a=t[1],n=t[2],r=t[3],s=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return i*s*d-i*o*l-a*r*d+a*o*c+n*r*l-n*s*c}invert(){let t=this.elements,i=t[0],a=t[1],n=t[2],r=t[3],s=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=d*s-o*l,u=o*c-d*r,m=l*r-s*c,b=i*f+a*u+n*m;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/b;return t[0]=f*g,t[1]=(n*l-d*a)*g,t[2]=(o*a-n*s)*g,t[3]=u*g,t[4]=(d*i-n*c)*g,t[5]=(n*r-o*i)*g,t[6]=m*g,t[7]=(a*c-l*i)*g,t[8]=(s*i-a*r)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,a,n,r,s,o){let c=Math.cos(r),l=Math.sin(r);return this.set(a*c,a*l,-a*(c*s+l*o)+s+t,-n*l,n*c,-n*(-l*s+c*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(ns.makeScale(t,i)),this}rotate(t){return this.premultiply(ns.makeRotation(-t)),this}translate(t,i){return this.premultiply(ns.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,a=t.elements;for(let n=0;n<9;n++)if(i[n]!==a[n])return!1;return!0}fromArray(t,i=0){for(let a=0;a<9;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){let a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ns=new Qe;function Uc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ln(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function uu(){let e=Ln("canvas");return e.style.display="block",e}var Tl={};function In(e){e in Tl||(Tl[e]=!0,console.warn(e))}function hu(e,t,i){return new Promise(function(a,n){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(r,i);break;default:a()}}setTimeout(r,i)})}var Al=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pu(){let e={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(n,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===dt&&(n.r=zi(n.r),n.g=zi(n.g),n.b=zi(n.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===dt&&(n.r=en(n.r),n.g=en(n.g),n.b=en(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?Ur:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,s){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return In("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return In("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[aa]:{primaries:t,whitePoint:a,transfer:Ur,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:t,whitePoint:a,transfer:dt,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),e}var st=pu();function zi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function en(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Na,mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Na===void 0&&(Na=Ln("canvas")),Na.width=e.width,Na.height=e.height;let a=Na.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ln("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),n=a.data;for(let r=0;r<n.length;r++)n[r]=zi(n[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gu=0,Io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let n;if(Array.isArray(a)){n=[];for(let r=0,s=a.length;r<s;r++)a[r].isDataTexture?n.push(rs(a[r].image)):n.push(rs(a[r]))}else n=rs(a);i.url=n}return t||(e.images[this.uuid]=i),i}};function rs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?mu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bu=0,ss=new G,ii=class Ar extends sn{constructor(t=Ar.DEFAULT_IMAGE,i=Ar.DEFAULT_MAPPING,a=wa,n=wa,r=Wt,s=Kt,o=mi,c=Ei,l=Ar.DEFAULT_ANISOTROPY,d=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ta(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=n,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let a=t[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}n&&a&&n.isVector2&&a.isVector2||n&&a&&n.isVector3&&a.isVector3||n&&a&&n.isMatrix3&&a.isMatrix3?n.copy(a):this[i]=a}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case wa:t.x=t.x<0?0:1;break;case Ws:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case wa:t.y=t.y<0?0:1;break;case Ws:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=vc;ii.DEFAULT_ANISOTROPY=1;var ut=class Lc{constructor(t=0,i=0,a=0,n=1){Lc.prototype.isVector4=!0,this.x=t,this.y=i,this.z=a,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,a,n){return this.x=t,this.y=i,this.z=a,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,a=this.y,n=this.z,r=this.w,s=t.elements;return this.x=s[0]*i+s[4]*a+s[8]*n+s[12]*r,this.y=s[1]*i+s[5]*a+s[9]*n+s[13]*r,this.z=s[2]*i+s[6]*a+s[10]*n+s[14]*r,this.w=s[3]*i+s[7]*a+s[11]*n+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,a,n,r,s=t.elements,o=s[0],c=s[4],l=s[8],d=s[1],f=s[5],u=s[9],m=s[2],b=s[6],g=s[10];if(Math.abs(c-d)<.01&&Math.abs(l-m)<.01&&Math.abs(u-b)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+m)<.1&&Math.abs(u+b)<.1&&Math.abs(o+f+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let h=(o+1)/2,E=(f+1)/2,v=(g+1)/2,_=(c+d)/4,M=(l+m)/4,y=(u+b)/4;return h>E&&h>v?h<.01?(a=0,n=.707106781,r=.707106781):(a=Math.sqrt(h),n=_/a,r=M/a):E>v?E<.01?(a=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),a=_/n,r=y/n):v<.01?(a=.707106781,n=.707106781,r=0):(r=Math.sqrt(v),a=M/r,n=y/r),this.set(a,n,r,i),this}let p=Math.sqrt((b-u)*(b-u)+(l-m)*(l-m)+(d-c)*(d-c));return Math.abs(p)<.001&&(p=1),this.x=(b-u)/p,this.y=(l-m)/p,this.z=(d-c)/p,this.w=Math.acos((o+f+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=at(this.x,t.x,i.x),this.y=at(this.y,t.y,i.y),this.z=at(this.z,t.z,i.z),this.w=at(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=at(this.x,t,i),this.y=at(this.y,t,i),this.z=at(this.z,t,i),this.w=at(this.w,t,i),this}clampLength(t,i){let a=this.length();return this.divideScalar(a||1).multiplyScalar(at(a,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this.w=t.w+(i.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends sn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let a={width:e,height:t,depth:i.depth},n=new ii(a);this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends vu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ic=class extends ii{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ti,this.minFilter=ti,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Do=class extends ii{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ti,this.minFilter=ti,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},It=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let r=0,s=n.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,fi):fi.fromBufferAttribute(n,r),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let a=e.children;for(let n=0,r=a.length;n<r;n++)this.expandByObject(a[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_n),ir.subVectors(this.max,_n),Fa.subVectors(e.a,_n),za.subVectors(e.b,_n),Oa.subVectors(e.c,_n),Xi.subVectors(za,Fa),ji.subVectors(Oa,za),ha.subVectors(Fa,Oa);let t=[0,-Xi.z,Xi.y,0,-ji.z,ji.y,0,-ha.z,ha.y,Xi.z,0,-Xi.x,ji.z,0,-ji.x,ha.z,0,-ha.x,-Xi.y,Xi.x,0,-ji.y,ji.x,0,-ha.y,ha.x,0];return!os(t,Fa,za,Oa,ir)||(t=[1,0,0,0,1,0,0,0,1],!os(t,Fa,za,Oa,ir))?!1:(ar.crossVectors(Xi,ji),t=[ar.x,ar.y,ar.z],os(t,Fa,za,Oa,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new G,new G,new G,new G,new G,new G,new G,new G],fi=new G,tr=new It,Fa=new G,za=new G,Oa=new G,Xi=new G,ji=new G,ha=new G,_n=new G,ir=new G,ar=new G,pa=new G;function os(e,t,i,a,n){for(let r=0,s=e.length-3;r<=s;r+=3){pa.fromArray(e,r);let o=n.x*Math.abs(pa.x)+n.y*Math.abs(pa.y)+n.z*Math.abs(pa.z),c=t.dot(pa),l=i.dot(pa),d=a.dot(pa);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var _u=new It,xn=new G,ls=new G,Ea=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_u.setFromPoints(e).getCenter(i);let a=0;for(let n=0,r=e.length;n<r;n++)a=Math.max(a,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xn.subVectors(e,this.center);let t=xn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(xn,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ls.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xn.copy(e.center).add(ls)),this.expandByPoint(xn.copy(e.center).sub(ls))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new G,cs=new G,nr=new G,Yi=new G,ds=new G,rr=new G,fs=new G,xu=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){cs.copy(e).add(t).multiplyScalar(.5),nr.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(cs);let n=e.distanceTo(t)*.5,r=-this.direction.dot(nr),s=Yi.dot(this.direction),o=-Yi.dot(nr),c=Yi.lengthSq(),l=Math.abs(1-r*r),d,f,u,m;if(l>0)if(d=r*o-s,f=r*s-o,m=n*l,d>=0)if(f>=-m)if(f<=m){let b=1/l;d*=b,f*=b,u=d*(d+r*f+2*s)+f*(r*d+f+2*o)+c}else f=n,d=Math.max(0,-(r*f+s)),u=-d*d+f*(f+2*o)+c;else f=-n,d=Math.max(0,-(r*f+s)),u=-d*d+f*(f+2*o)+c;else f<=-m?(d=Math.max(0,-(-r*n+s)),f=d>0?-n:Math.min(Math.max(-n,-o),n),u=-d*d+f*(f+2*o)+c):f<=m?(d=0,f=Math.min(Math.max(-n,-o),n),u=f*(f+2*o)+c):(d=Math.max(0,-(r*n+s)),f=d>0?n:Math.min(Math.max(-n,-o),n),u=-d*d+f*(f+2*o)+c);else f=r>0?-n:n,d=Math.max(0,-(r*f+s)),u=-d*d+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(cs).addScaledVector(nr,f),u}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),a=Li.dot(Li)-i*i,n=e.radius*e.radius;if(a>n)return null;let r=Math.sqrt(n-a),s=i-r,o=i+r;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,n,r,s,o,c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,a=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,a=(e.min.x-f.x)*c),l>=0?(n=(e.min.y-f.y)*l,r=(e.max.y-f.y)*l):(n=(e.max.y-f.y)*l,r=(e.min.y-f.y)*l),i>r||n>a||((n>i||isNaN(i))&&(i=n),(r<a||isNaN(a))&&(a=r),d>=0?(s=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d):(s=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d),i>o||s>a)||((s>i||i!==i)&&(i=s),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,a,n){ds.subVectors(t,e),rr.subVectors(i,e),fs.crossVectors(ds,rr);let r=this.direction.dot(fs),s;if(r>0){if(a)return null;s=1}else if(r<0)s=-1,r=-r;else return null;Yi.subVectors(this.origin,e);let o=s*this.direction.dot(rr.crossVectors(Yi,rr));if(o<0)return null;let c=s*this.direction.dot(ds.cross(Yi));if(c<0||o+c>r)return null;let l=-s*Yi.dot(fs);return l<0?null:this.at(l/r,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class Mo{constructor(t,i,a,n,r,s,o,c,l,d,f,u,m,b,g,p){Mo.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,n,r,s,o,c,l,d,f,u,m,b,g,p)}set(t,i,a,n,r,s,o,c,l,d,f,u,m,b,g,p){let h=this.elements;return h[0]=t,h[4]=i,h[8]=a,h[12]=n,h[1]=r,h[5]=s,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=f,h[14]=u,h[3]=m,h[7]=b,h[11]=g,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mo().fromArray(this.elements)}copy(t){let i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){let i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,a=t.elements,n=1/Ba.setFromMatrixColumn(t,0).length(),r=1/Ba.setFromMatrixColumn(t,1).length(),s=1/Ba.setFromMatrixColumn(t,2).length();return i[0]=a[0]*n,i[1]=a[1]*n,i[2]=a[2]*n,i[3]=0,i[4]=a[4]*r,i[5]=a[5]*r,i[6]=a[6]*r,i[7]=0,i[8]=a[8]*s,i[9]=a[9]*s,i[10]=a[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,a=t.x,n=t.y,r=t.z,s=Math.cos(a),o=Math.sin(a),c=Math.cos(n),l=Math.sin(n),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=s*d,m=s*f,b=o*d,g=o*f;i[0]=c*d,i[4]=-c*f,i[8]=l,i[1]=m+b*l,i[5]=u-g*l,i[9]=-o*c,i[2]=g-u*l,i[6]=b+m*l,i[10]=s*c}else if(t.order==="YXZ"){let u=c*d,m=c*f,b=l*d,g=l*f;i[0]=u+g*o,i[4]=b*o-m,i[8]=s*l,i[1]=s*f,i[5]=s*d,i[9]=-o,i[2]=m*o-b,i[6]=g+u*o,i[10]=s*c}else if(t.order==="ZXY"){let u=c*d,m=c*f,b=l*d,g=l*f;i[0]=u-g*o,i[4]=-s*f,i[8]=b+m*o,i[1]=m+b*o,i[5]=s*d,i[9]=g-u*o,i[2]=-s*l,i[6]=o,i[10]=s*c}else if(t.order==="ZYX"){let u=s*d,m=s*f,b=o*d,g=o*f;i[0]=c*d,i[4]=b*l-m,i[8]=u*l+g,i[1]=c*f,i[5]=g*l+u,i[9]=m*l-b,i[2]=-l,i[6]=o*c,i[10]=s*c}else if(t.order==="YZX"){let u=s*c,m=s*l,b=o*c,g=o*l;i[0]=c*d,i[4]=g-u*f,i[8]=b*f+m,i[1]=f,i[5]=s*d,i[9]=-o*d,i[2]=-l*d,i[6]=m*f+b,i[10]=u-g*f}else if(t.order==="XZY"){let u=s*c,m=s*l,b=o*c,g=o*l;i[0]=c*d,i[4]=-f,i[8]=l*d,i[1]=u*f+g,i[5]=s*d,i[9]=m*f-b,i[2]=b*f-m,i[6]=o*d,i[10]=g*f+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,wu)}lookAt(t,i,a){let n=this.elements;return Qt.subVectors(t,i),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),qi.crossVectors(a,Qt),qi.lengthSq()===0&&(Math.abs(a.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),qi.crossVectors(a,Qt)),qi.normalize(),sr.crossVectors(Qt,qi),n[0]=qi.x,n[4]=sr.x,n[8]=Qt.x,n[1]=qi.y,n[5]=sr.y,n[9]=Qt.y,n[2]=qi.z,n[6]=sr.z,n[10]=Qt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let a=t.elements,n=i.elements,r=this.elements,s=a[0],o=a[4],c=a[8],l=a[12],d=a[1],f=a[5],u=a[9],m=a[13],b=a[2],g=a[6],p=a[10],h=a[14],E=a[3],v=a[7],_=a[11],M=a[15],y=n[0],T=n[4],N=n[8],S=n[12],w=n[1],R=n[5],C=n[9],L=n[13],I=n[2],z=n[6],O=n[10],$=n[14],q=n[3],Z=n[7],ve=n[11],Se=n[15];return r[0]=s*y+o*w+c*I+l*q,r[4]=s*T+o*R+c*z+l*Z,r[8]=s*N+o*C+c*O+l*ve,r[12]=s*S+o*L+c*$+l*Se,r[1]=d*y+f*w+u*I+m*q,r[5]=d*T+f*R+u*z+m*Z,r[9]=d*N+f*C+u*O+m*ve,r[13]=d*S+f*L+u*$+m*Se,r[2]=b*y+g*w+p*I+h*q,r[6]=b*T+g*R+p*z+h*Z,r[10]=b*N+g*C+p*O+h*ve,r[14]=b*S+g*L+p*$+h*Se,r[3]=E*y+v*w+_*I+M*q,r[7]=E*T+v*R+_*z+M*Z,r[11]=E*N+v*C+_*O+M*ve,r[15]=E*S+v*L+_*$+M*Se,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],a=t[4],n=t[8],r=t[12],s=t[1],o=t[5],c=t[9],l=t[13],d=t[2],f=t[6],u=t[10],m=t[14],b=t[3],g=t[7],p=t[11],h=t[15];return b*(+r*c*f-n*l*f-r*o*u+a*l*u+n*o*m-a*c*m)+g*(+i*c*m-i*l*u+r*s*u-n*s*m+n*l*d-r*c*d)+p*(+i*l*f-i*o*m-r*s*f+a*s*m+r*o*d-a*l*d)+h*(-n*o*d-i*c*f+i*o*u+n*s*f-a*s*u+a*c*d)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=a),this}invert(){let t=this.elements,i=t[0],a=t[1],n=t[2],r=t[3],s=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=t[9],u=t[10],m=t[11],b=t[12],g=t[13],p=t[14],h=t[15],E=f*p*l-g*u*l+g*c*m-o*p*m-f*c*h+o*u*h,v=b*u*l-d*p*l-b*c*m+s*p*m+d*c*h-s*u*h,_=d*g*l-b*f*l+b*o*m-s*g*m-d*o*h+s*f*h,M=b*f*c-d*g*c-b*o*u+s*g*u+d*o*p-s*f*p,y=i*E+a*v+n*_+r*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=E*T,t[1]=(g*u*r-f*p*r-g*n*m+a*p*m+f*n*h-a*u*h)*T,t[2]=(o*p*r-g*c*r+g*n*l-a*p*l-o*n*h+a*c*h)*T,t[3]=(f*c*r-o*u*r-f*n*l+a*u*l+o*n*m-a*c*m)*T,t[4]=v*T,t[5]=(d*p*r-b*u*r+b*n*m-i*p*m-d*n*h+i*u*h)*T,t[6]=(b*c*r-s*p*r-b*n*l+i*p*l+s*n*h-i*c*h)*T,t[7]=(s*u*r-d*c*r+d*n*l-i*u*l-s*n*m+i*c*m)*T,t[8]=_*T,t[9]=(b*f*r-d*g*r-b*a*m+i*g*m+d*a*h-i*f*h)*T,t[10]=(s*g*r-b*o*r+b*a*l-i*g*l-s*a*h+i*o*h)*T,t[11]=(d*o*r-s*f*r-d*a*l+i*f*l+s*a*m-i*o*m)*T,t[12]=M*T,t[13]=(d*g*n-b*f*n+b*a*u-i*g*u-d*a*p+i*f*p)*T,t[14]=(b*o*n-s*g*n-b*a*c+i*g*c+s*a*p-i*o*p)*T,t[15]=(s*f*n-d*o*n+d*a*c-i*f*c-s*a*u+i*o*u)*T,this}scale(t){let i=this.elements,a=t.x,n=t.y,r=t.z;return i[0]*=a,i[4]*=n,i[8]*=r,i[1]*=a,i[5]*=n,i[9]*=r,i[2]*=a,i[6]*=n,i[10]*=r,i[3]*=a,i[7]*=n,i[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,n))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let a=Math.cos(i),n=Math.sin(i),r=1-a,s=t.x,o=t.y,c=t.z,l=r*s,d=r*o;return this.set(l*s+a,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+a,d*c-n*s,0,l*c-n*o,d*c+n*s,r*c*c+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,n,r,s){return this.set(1,a,r,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,a){let n=this.elements,r=i._x,s=i._y,o=i._z,c=i._w,l=r+r,d=s+s,f=o+o,u=r*l,m=r*d,b=r*f,g=s*d,p=s*f,h=o*f,E=c*l,v=c*d,_=c*f,M=a.x,y=a.y,T=a.z;return n[0]=(1-(g+h))*M,n[1]=(m+_)*M,n[2]=(b-v)*M,n[3]=0,n[4]=(m-_)*y,n[5]=(1-(u+h))*y,n[6]=(p+E)*y,n[7]=0,n[8]=(b+v)*T,n[9]=(p-E)*T,n[10]=(1-(u+g))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,a){let n=this.elements,r=Ba.set(n[0],n[1],n[2]).length(),s=Ba.set(n[4],n[5],n[6]).length(),o=Ba.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],ui.copy(this);let c=1/r,l=1/s,d=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=l,ui.elements[5]*=l,ui.elements[6]*=l,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,i.setFromRotationMatrix(ui),a.x=r,a.y=s,a.z=o,this}makePerspective(t,i,a,n,r,s,o=Mi,c=!1){let l=this.elements,d=2*r/(i-t),f=2*r/(a-n),u=(i+t)/(i-t),m=(a+n)/(a-n),b,g;if(c)b=r/(s-r),g=s*r/(s-r);else if(o===Mi)b=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===Lr)b=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,a,n,r,s,o=Mi,c=!1){let l=this.elements,d=2/(i-t),f=2/(a-n),u=-(i+t)/(i-t),m=-(a+n)/(a-n),b,g;if(c)b=1/(s-r),g=s/(s-r);else if(o===Mi)b=-2/(s-r),g=-(s+r)/(s-r);else if(o===Lr)b=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=b,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,a=t.elements;for(let n=0;n<16;n++)if(i[n]!==a[n])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){let a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}},Ba=new G,ui=new $e,yu=new G(0,0,0),wu=new G(1,1,1),qi=new G,sr=new G,Qt=new G,Cl=new $e,Pl=new Oi,na=class Dc{constructor(t=0,i=0,a=0,n=Dc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,n=this._order){return this._x=t,this._y=i,this._z=a,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){let n=t.elements,r=n[0],s=n[4],o=n[8],c=n[1],l=n[5],d=n[9],f=n[2],u=n[6],m=n[10];switch(i){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};na.DEFAULT_ORDER="XYZ";var Nc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mu=0,Ul=new G,ka=new Oi,Ii=new $e,or=new G,yn=new G,Su=new G,Eu=new Oi,Ll=new G(1,0,0),Il=new G(0,1,0),Dl=new G(0,0,1),Nl={type:"added"},Tu={type:"removed"},Va={type:"childadded",child:null},us={type:"childremoved",child:null},Ct=class Rr extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rr.DEFAULT_UP.clone();let t=new G,i=new na,a=new Oi,n=new G(1,1,1);function r(){a.setFromEuler(i,!1)}function s(){i.setFromQuaternion(a,void 0,!1)}i._onChange(r),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $e},normalMatrix:{value:new Qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Rr.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ka.setFromAxisAngle(t,i),this.quaternion.multiply(ka),this}rotateOnWorldAxis(t,i){return ka.setFromAxisAngle(t,i),this.quaternion.premultiply(ka),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,i){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?or.copy(t):or.set(t,i,a);let n=this.parent;this.updateWorldMatrix(!0,!1),yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(yn,or,this.up):Ii.lookAt(or,yn,this.up),this.quaternion.setFromRotationMatrix(Ii),n&&(Ii.extractRotation(n.matrixWorld),ka.setFromRotationMatrix(Ii),this.quaternion.premultiply(ka.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),Va.child=t,this.dispatchEvent(Va),Va.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Tu),us.child=t,this.dispatchEvent(us),us.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),Va.child=t,this.dispatchEvent(Va),Va.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,n=this.children.length;a<n;a++){let r=this.children[a].getObjectByProperty(t,i);if(r!==void 0)return r}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,t,Su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,Eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let a=0,n=i.length;a<n;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let a=0,n=i.length;a<n;a++)i[a].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let a=0,n=i.length;a<n;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(i){let o=s(t.geometries),c=s(t.materials),l=s(t.textures),d=s(t.images),f=s(t.shapes),u=s(t.skeletons),m=s(t.animations),b=s(t.nodes);o.length>0&&(a.geometries=o),c.length>0&&(a.materials=c),l.length>0&&(a.textures=l),d.length>0&&(a.images=d),f.length>0&&(a.shapes=f),u.length>0&&(a.skeletons=u),m.length>0&&(a.animations=m),b.length>0&&(a.nodes=b)}return a.object=n,a;function s(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){let n=t.children[a];this.add(n.clone())}return this}};Ct.DEFAULT_UP=new G(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new G,Di=new G,hs=new G,Ni=new G,Ha=new G,Ga=new G,Fl=new G,ps=new G,ms=new G,gs=new G,bs=new ut,vs=new ut,_s=new ut,wn=class Za{constructor(t=new G,i=new G,a=new G){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,n){n.subVectors(a,i),hi.subVectors(t,i),n.cross(hi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,i,a,n,r){hi.subVectors(n,i),Di.subVectors(a,i),hs.subVectors(t,i);let s=hi.dot(hi),o=hi.dot(Di),c=hi.dot(hs),l=Di.dot(Di),d=Di.dot(hs),f=s*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*d)*u,b=(s*d-o*c)*u;return r.set(1-m-b,b,m)}static containsPoint(t,i,a,n){return this.getBarycoord(t,i,a,n,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,i,a,n,r,s,o,c){return this.getBarycoord(t,i,a,n,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(s,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(t,i,a,n,r,s){return bs.setScalar(0),vs.setScalar(0),_s.setScalar(0),bs.fromBufferAttribute(t,i),vs.fromBufferAttribute(t,a),_s.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(bs,r.x),s.addScaledVector(vs,r.y),s.addScaledVector(_s,r.z),s}static isFrontFacing(t,i,a,n){return hi.subVectors(a,i),Di.subVectors(t,i),hi.cross(Di).dot(n)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,n){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,a,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),hi.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Za.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Za.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,n,r){return Za.getInterpolation(t,this.a,this.b,this.c,i,a,n,r)}containsPoint(t){return Za.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Za.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let a=this.a,n=this.b,r=this.c,s,o;Ha.subVectors(n,a),Ga.subVectors(r,a),ps.subVectors(t,a);let c=Ha.dot(ps),l=Ga.dot(ps);if(c<=0&&l<=0)return i.copy(a);ms.subVectors(t,n);let d=Ha.dot(ms),f=Ga.dot(ms);if(d>=0&&f<=d)return i.copy(n);let u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),i.copy(a).addScaledVector(Ha,s);gs.subVectors(t,r);let m=Ha.dot(gs),b=Ga.dot(gs);if(b>=0&&m<=b)return i.copy(r);let g=m*l-c*b;if(g<=0&&l>=0&&b<=0)return o=l/(l-b),i.copy(a).addScaledVector(Ga,o);let p=d*b-m*f;if(p<=0&&f-d>=0&&m-b>=0)return Fl.subVectors(r,n),o=(f-d)/(f-d+(m-b)),i.copy(n).addScaledVector(Fl,o);let h=1/(p+g+u);return s=g*h,o=u*h,i.copy(a).addScaledVector(Ha,s).addScaledVector(Ga,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},lr={h:0,s:0,l:0};function xs(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=st.workingColorSpace){if(e=fu(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,r=2*i-n;this.r=xs(r,n,e+1/3),this.g=xs(r,n,e),this.b=xs(r,n,e-1/3)}return st.colorSpaceToWorking(this,a),this}setStyle(e,t=Bt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,r=a[1],s=a[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=a[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=Fc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return st.workingToColorSpace(Gt.copy(this),e),Math.round(at(Gt.r*255,0,255))*65536+Math.round(at(Gt.g*255,0,255))*256+Math.round(at(Gt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,a=Gt.g,n=Gt.b,r=Math.max(i,a,n),s=Math.min(i,a,n),o,c,l=(s+r)/2;if(s===r)o=0,c=0;else{let d=r-s;switch(c=l<=.5?d/(r+s):d/(2-r-s),r){case i:o=(a-n)/d+(a<n?6:0);break;case a:o=(n-i)/d+2;break;case n:o=(i-a)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Bt){st.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,a=Gt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(lr);let i=is(Ki.h,lr.h,t),a=is(Ki.s,lr.s,t),n=is(Ki.l,lr.l,t);return this.setHSL(i,a,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*a,this.g=n[1]*t+n[4]*i+n[7]*a,this.b=n[2]*t+n[5]*i+n[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new nt;nt.NAMES=Fc;var Au=0,Fn=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Qa,this.side=ia,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Is,this.blendDst=Ds,this.blendEquation=xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=tn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qa&&(i.blending=this.blending),this.side!==ia&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Is&&(i.blendSrc=this.blendSrc),this.blendDst!==Ds&&(i.blendDst=this.blendDst),this.blendEquation!==xa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Da&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Da&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Da&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(n){let r=[];for(let s in n){let o=n[s];delete o.metadata,r.push(o)}return r}if(t){let n=a(e.textures),r=a(e.images);n.length>0&&(i.textures=n),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let n=0;n!==a;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ra=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rt=new G,cr=new ct,Ru=0,Be=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yo,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,n=this.itemSize;a<n;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),a=ft(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),a=ft(a,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yo&&(e.usage=this.usage),e}},zc=class extends Be{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Oc=class extends Be{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Si=class extends Be{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cu=0,ri=new $e,ys=new Ct,Wa=new G,ei=new It,Mn=new It,Dt=new G,ot=class Bc extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uc(t)?Oc:zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let r=new Qe().getNormalMatrix(t);a.applyNormalMatrix(r),a.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,i,a){return ri.makeTranslation(t,i,a),this.applyMatrix4(ri),this}scale(t,i,a){return ri.makeScale(t,i,a),this.applyMatrix4(ri),this}lookAt(t){return ys.lookAt(t),ys.updateMatrix(),this.applyMatrix4(ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let a=[];for(let n=0,r=t.length;n<r;n++){let s=t[n];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Si(a,3))}else{let a=Math.min(t.length,i.count);for(let n=0;n<a;n++){let r=t[n];i.setXYZ(n,r.x,r.y,r.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,n=i.length;a<n;a++){let r=i[a];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let a=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),i)for(let r=0,s=i.length;r<s;r++){let o=i[r];Mn.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(ei.min,Mn.min),ei.expandByPoint(Dt),Dt.addVectors(ei.max,Mn.max),ei.expandByPoint(Dt)):(ei.expandByPoint(Mn.min),ei.expandByPoint(Mn.max))}ei.getCenter(a);let n=0;for(let r=0,s=t.count;r<s;r++)Dt.fromBufferAttribute(t,r),n=Math.max(n,a.distanceToSquared(Dt));if(i)for(let r=0,s=i.length;r<s;r++){let o=i[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Dt.fromBufferAttribute(o,l),c&&(Wa.fromBufferAttribute(t,l),Dt.add(Wa)),n=Math.max(n,a.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=i.position,n=i.normal,r=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*a.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<a.count;N++)o[N]=new G,c[N]=new G;let l=new G,d=new G,f=new G,u=new ct,m=new ct,b=new ct,g=new G,p=new G;function h(N,S,w){l.fromBufferAttribute(a,N),d.fromBufferAttribute(a,S),f.fromBufferAttribute(a,w),u.fromBufferAttribute(r,N),m.fromBufferAttribute(r,S),b.fromBufferAttribute(r,w),d.sub(l),f.sub(l),m.sub(u),b.sub(u);let R=1/(m.x*b.y-b.x*m.y);isFinite(R)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(d,-b.x).multiplyScalar(R),o[N].add(g),o[S].add(g),o[w].add(g),c[N].add(p),c[S].add(p),c[w].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,S=E.length;N<S;++N){let w=E[N],R=w.start,C=w.count;for(let L=R,I=R+C;L<I;L+=3)h(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new G,_=new G,M=new G,y=new G;function T(N){M.fromBufferAttribute(n,N),y.copy(M);let S=o[N];v.copy(S),v.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(y,S);let w=_.dot(c[N])<0?-1:1;s.setXYZW(N,v.x,v.y,v.z,w)}for(let N=0,S=E.length;N<S;++N){let w=E[N],R=w.start,C=w.count;for(let L=R,I=R+C;L<I;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Be(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let u=0,m=a.count;u<m;u++)a.setXYZ(u,0,0,0);let n=new G,r=new G,s=new G,o=new G,c=new G,l=new G,d=new G,f=new G;if(t)for(let u=0,m=t.count;u<m;u+=3){let b=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(i,b),r.fromBufferAttribute(i,g),s.fromBufferAttribute(i,p),d.subVectors(s,r),f.subVectors(n,r),d.cross(f),o.fromBufferAttribute(a,b),c.fromBufferAttribute(a,g),l.fromBufferAttribute(a,p),o.add(d),c.add(d),l.add(d),a.setXYZ(b,o.x,o.y,o.z),a.setXYZ(g,c.x,c.y,c.z),a.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=i.count;u<m;u+=3)n.fromBufferAttribute(i,u+0),r.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),d.subVectors(s,r),f.subVectors(n,r),d.cross(f),a.setXYZ(u+0,d.x,d.y,d.z),a.setXYZ(u+1,d.x,d.y,d.z),a.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)Dt.fromBufferAttribute(t,i),Dt.normalize(),t.setXYZ(i,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,f=o.normalized,u=new l.constructor(c.length*d),m=0,b=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*d;for(let h=0;h<d;h++)u[b++]=l[m++]}return new Be(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Bc,a=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,a);i.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,f=l.length;d<f;d++){let u=l[d],m=t(u,a);c.push(m)}i.morphAttributes[o]=c}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];i.addGroup(l.start,l.count,l.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let a=this.attributes;for(let c in a){let l=a[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];d.push(m.toJSON(t.data))}d.length>0&&(n[c]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let n=t.attributes;for(let l in n){let d=n[l];this.setAttribute(l,d.clone(i))}let r=t.morphAttributes;for(let l in r){let d=[],f=r[l];for(let u=0,m=f.length;u<m;u++)d.push(f[u].clone(i));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,d=s.length;l<d;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=new $e,ma=new xu,dr=new Ea,Ol=new G,fr=new G,ur=new G,hr=new G,ws=new G,pr=new G,Bl=new G,mr=new G,vt=class extends Ct{constructor(e=new ot,t=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,n=i.length;a<n;a++){let r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,n=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(n&&s){pr.set(0,0,0);for(let o=0,c=n.length;o<c;o++){let l=s[o],d=n[o];l!==0&&(ws.fromBufferAttribute(d,e),r?pr.addScaledVector(ws,l):pr.addScaledVector(ws.sub(t),l))}t.add(pr)}return t}raycast(e,t){let i=this.geometry,a=this.material,n=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dr.copy(i.boundingSphere),dr.applyMatrix4(n),ma.copy(e.ray).recast(e.near),!(dr.containsPoint(ma.origin)===!1&&(ma.intersectSphere(dr,Ol)===null||ma.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(zl.copy(n).invert(),ma.copy(e.ray).applyMatrix4(zl),!(i.boundingBox!==null&&ma.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ma)))}_computeIntersections(e,t,i){let a,n=this.geometry,r=this.material,s=n.index,o=n.attributes.position,c=n.attributes.uv,l=n.attributes.uv1,d=n.attributes.normal,f=n.groups,u=n.drawRange;if(s!==null)if(Array.isArray(r))for(let m=0,b=f.length;m<b;m++){let g=f[m],p=r[g.materialIndex],h=Math.max(g.start,u.start),E=Math.min(s.count,Math.min(g.start+g.count,u.start+u.count));for(let v=h,_=E;v<_;v+=3){let M=s.getX(v),y=s.getX(v+1),T=s.getX(v+2);a=gr(this,p,e,i,c,l,d,M,y,T),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let m=Math.max(0,u.start),b=Math.min(s.count,u.start+u.count);for(let g=m,p=b;g<p;g+=3){let h=s.getX(g),E=s.getX(g+1),v=s.getX(g+2);a=gr(this,r,e,i,c,l,d,h,E,v),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,b=f.length;m<b;m++){let g=f[m],p=r[g.materialIndex],h=Math.max(g.start,u.start),E=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=h,_=E;v<_;v+=3){let M=v,y=v+1,T=v+2;a=gr(this,p,e,i,c,l,d,M,y,T),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let m=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let g=m,p=b;g<p;g+=3){let h=g,E=g+1,v=g+2;a=gr(this,r,e,i,c,l,d,h,E,v),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function Pu(e,t,i,a,n,r,s,o){let c;if(t.side===Xt?c=a.intersectTriangle(s,r,n,!0,o):c=a.intersectTriangle(n,r,s,t.side===ia,o),c===null)return null;mr.copy(o),mr.applyMatrix4(e.matrixWorld);let l=i.ray.origin.distanceTo(mr);return l<i.near||l>i.far?null:{distance:l,point:mr.clone(),object:e}}function gr(e,t,i,a,n,r,s,o,c,l){e.getVertexPosition(o,fr),e.getVertexPosition(c,ur),e.getVertexPosition(l,hr);let d=Pu(e,t,i,a,fr,ur,hr,Bl);if(d){let f=new G;wn.getBarycoord(Bl,fr,ur,hr,f),n&&(d.uv=wn.getInterpolatedAttribute(n,o,c,l,f,new ct)),r&&(d.uv1=wn.getInterpolatedAttribute(r,o,c,l,f,new ct)),s&&(d.normal=wn.getInterpolatedAttribute(s,o,c,l,f,new G),d.normal.dot(a.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};wn.getNormal(fr,ur,hr,u.normal),d.face=u,d.barycoord=f}return d}var No=class kc extends ot{constructor(t=1,i=1,a=1,n=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:n,heightSegments:r,depthSegments:s};let o=this;n=Math.floor(n),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],d=[],f=[],u=0,m=0;b("z","y","x",-1,-1,a,i,t,s,r,0),b("z","y","x",1,-1,a,i,-t,s,r,1),b("x","z","y",1,1,t,a,i,n,s,2),b("x","z","y",1,-1,t,a,-i,n,s,3),b("x","y","z",1,-1,t,i,a,n,r,4),b("x","y","z",-1,-1,t,i,-a,n,r,5),this.setIndex(c),this.setAttribute("position",new Si(l,3)),this.setAttribute("normal",new Si(d,3)),this.setAttribute("uv",new Si(f,2));function b(g,p,h,E,v,_,M,y,T,N,S){let w=_/T,R=M/N,C=_/2,L=M/2,I=y/2,z=T+1,O=N+1,$=0,q=0,Z=new G;for(let ve=0;ve<O;ve++){let Se=ve*R-L;for(let W=0;W<z;W++){let k=W*w-C;Z[g]=k*E,Z[p]=Se*v,Z[h]=I,l.push(Z.x,Z.y,Z.z),Z[g]=0,Z[p]=0,Z[h]=y>0?1:-1,d.push(Z.x,Z.y,Z.z),f.push(W/T),f.push(1-ve/N),$+=1}}for(let ve=0;ve<N;ve++)for(let Se=0;Se<T;Se++){let W=u+Se+z*ve,k=u+Se+z*(ve+1),se=u+(Se+1)+z*(ve+1),F=u+(Se+1)+z*ve;c.push(W,k,F),c.push(k,se,F),q+=6}o.addGroup(m,q,S),m+=q,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rn(e){let t={};for(let i in e){t[i]={};for(let a in e[i]){let n=e[i][a];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=n.clone():Array.isArray(n)?t[i][a]=n.slice():t[i][a]=n}}return t}function qt(e){let t={};for(let i=0;i<e.length;i++){let a=rn(e[i]);for(let n in a)t[n]=a[n]}return t}function Uu(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Vc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:st.workingColorSpace}var Lu={clone:rn,merge:qt},Iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rn(e.uniforms),this.uniformsGroups=Uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let n=this.uniforms[a].value;n&&n.isTexture?t.uniforms[a]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[a]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[a]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[a]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[a]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[a]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[a]={type:"m4",value:n.toArray()}:t.uniforms[a]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Hc=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new G,kl=new ct,Vl=new ct,kt=class extends Hc{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Vl),t.subVectors(Vl,kl)}setViewOffset(e,t,i,a,n,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ts*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,n=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;n+=r.offsetX*a/o,t-=r.offsetY*i/c,a*=r.width/o,i*=r.height/c}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xa=-90,ja=1,Nu=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new kt(Xa,ja,e,t);a.layers=this.layers,this.add(a);let n=new kt(Xa,ja,e,t);n.layers=this.layers,this.add(n);let r=new kt(Xa,ja,e,t);r.layers=this.layers,this.add(r);let s=new kt(Xa,ja,e,t);s.layers=this.layers,this.add(s);let o=new kt(Xa,ja,e,t);o.layers=this.layers,this.add(o);let c=new kt(Xa,ja,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,n,r,s,o]=t;for(let c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,r,s,o,c,l]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,n),e.setRenderTarget(i,1,a),e.render(t,r),e.setRenderTarget(i,2,a),e.render(t,s),e.setRenderTarget(i,3,a),e.render(t,o),e.setRenderTarget(i,4,a),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,a),e.render(t,l),e.setRenderTarget(d,f,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Gc=class extends ii{constructor(e=[],t=an,i,a,n,r,s,o,c,l){super(e,t,i,a,n,r,s,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fu=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Gc(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new No(5,5,5),n=new si({name:"CubemapFromEquirect",uniforms:rn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Qi});n.uniforms.tEquirect.value=t;let r=new vt(a,n),s=t.minFilter;return t.minFilter===Kt&&(t.minFilter=Wt),new Nu(1,10,this).update(e,r),t.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let n=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(n)}},$i=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},zu={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,n=null,r=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let l=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=l.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&n!==null&&(a=n),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return s!==null&&(s.visible=a!==null),o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wc=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=ta()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,n=this.stride;a<n;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ta()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ta()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new G,jc=class Yc{constructor(t,i,a,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=a,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,a=this.data.count;i<a;i++)Yt.fromBufferAttribute(this,i),Yt.applyMatrix4(t),this.setXYZ(i,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)Yt.fromBufferAttribute(this,i),Yt.applyNormalMatrix(t),this.setXYZ(i,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)Yt.fromBufferAttribute(this,i),Yt.transformDirection(t),this.setXYZ(i,Yt.x,Yt.y,Yt.z);return this}getComponent(t,i){let a=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(a=yi(a,this.array)),a}setComponent(t,i,a){return this.normalized&&(a=ft(a,this.array)),this.data.array[t*this.data.stride+this.offset+i]=a,this}setX(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=yi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=yi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=yi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=yi(i,this.array)),i}setXY(t,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=ft(i,this.array),a=ft(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=a,this}setXYZ(t,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=ft(i,this.array),a=ft(a,this.array),n=ft(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=n,this}setXYZW(t,i,a,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=ft(i,this.array),a=ft(a,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)i.push(this.data.array[n+r])}return new Be(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)i.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ta=class extends ii{constructor(e=null,t=1,i=1,a,n,r,s,o,c=ti,l=ti,d,f){super(null,r,s,o,c,l,a,n,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class extends Be{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ya=new $e,Hl=new $e,br=[],Gl=new It,Ou=new $e,Sn=new vt,En=new Ea,Zt=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,Ou)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ya),Gl.copy(e.boundingBox).applyMatrix4(Ya),this.boundingBox.union(Gl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ea),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ya),En.copy(e.boundingSphere).applyMatrix4(Ya),this.boundingSphere.union(En)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,n=i.length+1,r=e*n+1;for(let s=0;s<i.length;s++)i[s]=a[r+s]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(Sn.geometry=this.geometry,Sn.material=this.material,Sn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),En.copy(this.boundingSphere),En.applyMatrix4(i),e.ray.intersectsSphere(En)!==!1))for(let n=0;n<a;n++){this.getMatrixAt(n,Ya),Hl.multiplyMatrices(i,Ya),Sn.matrixWorld=Hl,Sn.raycast(e,br);for(let r=0,s=br.length;r<s;r++){let o=br[r];o.instanceId=n,o.object=this,t.push(o)}br.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(a*this.count),a,this.count,Sa,wi));let n=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let s=this.geometry.morphTargetsRelative?1:1-r,o=a*e;n[o]=s,n.set(i,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new G,Bu=new G,ku=new Qe,pi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Ss.subVectors(i,t).cross(Bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ss),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ku.getNormalMatrix(e),a=this.coplanarPoint(Ss).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ga=new Ea,Vu=new ct(.5,.5),vr=new G,yt=class{constructor(e=new pi,t=new pi,i=new pi,a=new pi,n=new pi,r=new pi){this.planes=[e,t,i,a,n,r]}set(e,t,i,a,n,r){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(n),s[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let a=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],c=n[3],l=n[4],d=n[5],f=n[6],u=n[7],m=n[8],b=n[9],g=n[10],p=n[11],h=n[12],E=n[13],v=n[14],_=n[15];if(a[0].setComponents(c-r,u-l,p-m,_-h).normalize(),a[1].setComponents(c+r,u+l,p+m,_+h).normalize(),a[2].setComponents(c+s,u+d,p+b,_+E).normalize(),a[3].setComponents(c-s,u-d,p-b,_-E).normalize(),i)a[4].setComponents(o,f,g,v).normalize(),a[5].setComponents(c-o,u-f,p-g,_-v).normalize();else if(a[4].setComponents(c-o,u-f,p-g,_-v).normalize(),t===Mi)a[5].setComponents(c+o,u+f,p+g,_+v).normalize();else if(t===Lr)a[5].setComponents(o,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ga)}intersectsSprite(e){ga.center.set(0,0,0);let t=Vu.distanceTo(e.center);return ga.radius=.7071067811865476+t,ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(ga)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(vr.x=a.normal.x>0?e.max.x:e.min.x,vr.y=a.normal.y>0?e.max.y:e.min.y,vr.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Aa=class extends ii{constructor(e,t,i,a,n,r,s,o,c){super(e,t,i,a,n,r,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qc=class extends ii{constructor(e,t,i=Ma,a,n,r,s=ti,o=ti,c,l=Pn,d=1){if(l!==Pn&&l!==Un)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,n,r,s,o,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kc=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zc=class Jc extends ot{constructor(t=1,i=1,a=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:a,heightSegments:n};let r=t/2,s=i/2,o=Math.floor(a),c=Math.floor(n),l=o+1,d=c+1,f=t/o,u=i/c,m=[],b=[],g=[],p=[];for(let h=0;h<d;h++){let E=h*u-s;for(let v=0;v<l;v++){let _=v*f-r;b.push(_,-E,0),g.push(0,0,1),p.push(v/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let E=0;E<o;E++){let v=E+l*h,_=E+l*(h+1),M=E+1+l*(h+1),y=E+1+l*h;m.push(v,_,y),m.push(_,M,y)}this.setIndex(m),this.setAttribute("position",new Si(b,3)),this.setAttribute("normal",new Si(g,3)),this.setAttribute("uv",new Si(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.width,t.height,t.widthSegments,t.heightSegments)}},$c=class Qc extends ot{constructor(t=1,i=32,a=16,n=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:a,phiStart:n,phiLength:r,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));let c=Math.min(s+o,Math.PI),l=0,d=[],f=new G,u=new G,m=[],b=[],g=[],p=[];for(let h=0;h<=a;h++){let E=[],v=h/a,_=0;h===0&&s===0?_=.5/i:h===a&&c===Math.PI&&(_=-.5/i);for(let M=0;M<=i;M++){let y=M/i;f.x=-t*Math.cos(n+y*r)*Math.sin(s+v*o),f.y=t*Math.cos(s+v*o),f.z=t*Math.sin(n+y*r)*Math.sin(s+v*o),b.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),p.push(y+_,1-v),E.push(l++)}d.push(E)}for(let h=0;h<a;h++)for(let E=0;E<i;E++){let v=d[h][E+1],_=d[h][E],M=d[h+1][E],y=d[h+1][E+1];(h!==0||s>0)&&m.push(v,_,y),(h!==a-1||c<Math.PI)&&m.push(_,M,y)}this.setIndex(m),this.setAttribute("position",new Si(b,3)),this.setAttribute("normal",new Si(g,3)),this.setAttribute("uv",new Si(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ft=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hu=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Gu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Dr=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],n=t[i-1];i:{e:{let r;t:{a:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<n)break a;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(n=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(i=2,n=s);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(a=n,n=t[--i-1],e>=n)break e}r=i,i=0;break t}break i}for(;i<r;){let s=i+r>>>1;e<t[s]?r=s:i=s+1}if(a=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,a)}return this.interpolate_(i,n,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,n=e*a;for(let r=0;r!==a;++r)t[r]=i[n+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wu=class extends Dr{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,i){let a=this.parameterPositions,n=e-2,r=e+1,s=a[n],o=a[r];if(s===void 0)switch(this.getSettings_().endingStart){case yl:n=e,s=2*t-i;break;case wl:n=a.length-2,s=t+a[n]-a[n+1];break;default:n=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case yl:r=e,o=2*i-t;break;case wl:r=1,o=i+a[1]-a[0];break;default:r=e-1,o=t}let c=(i-t)*.5,l=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-i),this._offsetPrev=n*l,this._offsetNext=r*l}interpolate_(e,t,i,a){let n=this.resultBuffer,r=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-t)/(a-t),b=m*m,g=b*m,p=-f*g+2*f*b-f*m,h=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*m+1,E=(-1-u)*g+(1.5+u)*b+.5*m,v=u*g-u*b;for(let _=0;_!==s;++_)n[_]=p*r[l+_]+h*r[c+_]+E*r[o+_]+v*r[d+_];return n}},Xu=class extends Dr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let n=this.resultBuffer,r=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=(i-t)/(a-t),d=1-l;for(let f=0;f!==s;++f)n[f]=r[c+f]*d+r[o+f]*l;return n}},ju=class extends Dr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Ti=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case es:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return es}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e}return this}trim(e,t){let i=this.times,a=i.length,n=0,r=a-1;for(;n!==a&&i[n]<e;)++n;for(;r!==-1&&i[r]>t;)--r;if(++r,n!==0||r!==a){n>=r&&(r=Math.max(r,1),n=r-1);let s=this.getValueSize();this.times=i.slice(n,r),this.values=this.values.slice(n*s,r*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let s=0;s!==n;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,r),e=!1;break}r=o}if(a!==void 0&&Gu(a))for(let s=0,o=a.length;s!==o;++s){let c=a[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===es,n=e.length-1,r=1;for(let s=1;s<n;++s){let o=!1,c=e[s],l=e[s+1];if(c!==l&&(s!==1||c!==e[0]))if(a)o=!0;else{let d=s*i,f=d-i,u=d+i;for(let m=0;m!==i;++m){let b=t[d+m];if(b!==t[f+m]||b!==t[u+m]){o=!0;break}}}if(o){if(s!==r){e[r]=e[s];let d=s*i,f=r*i;for(let u=0;u!==i;++u)t[f+u]=t[d+u]}++r}}if(n>0){e[r]=e[n];for(let s=n*i,o=r*i,c=0;c!==i;++c)t[o+c]=t[s+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=xo;var On=class extends Ti{constructor(e,t,i){super(e,t,i)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Pr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends Ti{constructor(e,t,i,a){super(e,t,i,a)}};Yu.prototype.ValueTypeName="color";var qu=class extends Ti{constructor(e,t,i,a){super(e,t,i,a)}};qu.prototype.ValueTypeName="number";var Ku=class extends Dr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let n=this.resultBuffer,r=this.sampleValues,s=this.valueSize,o=(i-t)/(a-t),c=e*s;for(let l=c+s;c!==l;c+=4)Oi.slerpFlat(n,0,r,c-s,r,c,o);return n}},ed=class extends Ti{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Ku(this.times,this.values,this.getValueSize(),e)}};ed.prototype.ValueTypeName="quaternion";ed.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends Ti{constructor(e,t,i){super(e,t,i)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Pr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Ti{constructor(e,t,i,a){super(e,t,i,a)}};Zu.prototype.ValueTypeName="vector";var Es={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Ju=class{constructor(e,t,i){let a=this,n=!1,r=0,s=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){s++,n===!1&&a.onStart!==void 0&&a.onStart(l,r,s),n=!0},this.itemEnd=function(l){r++,a.onProgress!==void 0&&a.onProgress(l,r,s),r===s&&(n=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(l){a.onError!==void 0&&a.onError(l)},this.resolveURL=function(l){return o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,d){return c.push(l,d),this},this.removeHandler=function(l){let d=c.indexOf(l);return d!==-1&&c.splice(d,2),this},this.getHandler=function(l){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$u=new Ju,Fo=class{constructor(e){this.manager=e!==void 0?e:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,n){i.load(e,a,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=new WeakMap,Qu=class extends Fo{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,r=Es.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(r),n.manager.itemEnd(e)},0);else{let d=qa.get(r);d===void 0&&(d=[],qa.set(r,d)),d.push({onLoad:t,onError:a})}return r}let s=Ln("img");function o(){l(),t&&t(this);let d=qa.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}qa.delete(this),n.manager.itemEnd(e)}function c(d){l(),a&&a(d),Es.remove(`image:${e}`);let f=qa.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onError&&m.onError(d)}qa.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function l(){s.removeEventListener("load",o,!1),s.removeEventListener("error",c,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Es.add(`image:${e}`,s),n.manager.itemStart(e),s.src=e,s}},Nr=class extends Fo{constructor(e){super(e)}load(e,t,i,a){let n=new ii,r=new Qu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(s){n.image=s,n.needsUpdate=!0,t!==void 0&&t(n)},i,a),n}},td=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},id=class extends td{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ts=new $e,Wl=new G,Xl=new G,eh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yt,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wl),Xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xl),t.updateMatrixWorld(),Ts.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ts,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ts)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ad=class extends Hc{constructor(e=-1,t=1,i=1,a=-1,n=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=n,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,n,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,n=i-e,r=i+e,s=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,r=n+c*this.view.width,s-=l*this.view.offsetY,o=s-l*this.view.height}this.projectionMatrix.makeOrthographic(n,r,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends eh{constructor(){super(new ad(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nd=class extends td{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ih=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},zo="\\[\\]\\.:\\/",ah=new RegExp("["+zo+"]","g"),Oo="[^"+zo+"]",nh="[^"+zo.replace("\\.","")+"]",rh=/((?:WC+[\/:])*)/.source.replace("WC",Oo),sh=/(WCOD+)?/.source.replace("WCOD",nh),oh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),lh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),ch=new RegExp("^"+rh+sh+oh+lh+"$"),dh=["material","materials","bones","map"],fh=class{constructor(e,t,i){let a=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=i.length;a!==n;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class Ja{constructor(t,i,a){this.path=i,this.parsedPath=a||Ja.parseTrackName(i),this.node=Ja.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,a){return t&&t.isAnimationObjectGroup?new Ja.Composite(t,i,a):new Ja(t,i,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ah,"")}static parseTrackName(t){let i=ch.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=a.nodeName&&a.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=a.nodeName.substring(n+1);dh.indexOf(r)!==-1&&(a.nodeName=a.nodeName.substring(0,n),a.objectName=r)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(i);if(a!==void 0)return a}if(t.children){let a=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===i||o.uuid===i)return o;let c=a(o.children);if(c)return c}return null},n=a(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)t[i++]=a[n]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,a=i.objectName,n=i.propertyName,r=i.propertyIndex;if(t||(t=Ja.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let l=i.objectIndex;switch(a){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[n];if(s===void 0){let l=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=fh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h3=new Float32Array(1);function jl(e,t,i,a){let n=uh(a);switch(i){case Mc:return e*t;case Sa:return e*t/n.components*n.byteLength;case Po:return e*t/n.components*n.byteLength;case Ec:return e*t*2/n.components*n.byteLength;case Uo:return e*t*2/n.components*n.byteLength;case Sc:return e*t*3/n.components*n.byteLength;case mi:return e*t*4/n.components*n.byteLength;case Lo:return e*t*4/n.components*n.byteLength;case Mr:case Sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Er:case Tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case js:case qs:return Math.max(e,16)*Math.max(t,8)/4;case Xs:case Ys:return Math.max(e,8)*Math.max(t,8)/2;case Ks:case Zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Js:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ho:case po:case mo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case go:case bo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case vo:case _o:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function uh(e){switch(e){case Ei:case _c:return{byteLength:1,components:1};case Rn:case xc:case Dn:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case Ma:case Ao:case wi:return{byteLength:4,components:1};case yc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rd(){let e=null,t=!1,i=null,a=null;function n(r,s){i(r,s),a=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(a=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(r){i=r},setContext:function(r){e=r}}}function hh(e){let t=new WeakMap;function i(o,c){let l=o.array,d=o.usage,f=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,d),o.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=e.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function a(o,c,l){let d=c.array,f=c.updateRanges;if(e.bindBuffer(l,o),f.length===0)e.bufferSubData(l,0,d);else{f.sort((m,b)=>m.start-b.start);let u=0;for(let m=1;m<f.length;m++){let b=f[u],g=f[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,b=f.length;m<b;m++){let g=f[m];e.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,i(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:s}}var ph=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_h=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Th=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ah=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Oh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,u0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,h0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,M0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ap=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Lp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Np=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Op=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:ph,alphahash_pars_fragment:mh,alphamap_fragment:gh,alphamap_pars_fragment:bh,alphatest_fragment:vh,alphatest_pars_fragment:_h,aomap_fragment:xh,aomap_pars_fragment:yh,batching_pars_vertex:wh,batching_vertex:Mh,begin_vertex:Sh,beginnormal_vertex:Eh,bsdfs:Th,iridescence_fragment:Ah,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Ch,clipping_planes_pars_fragment:Ph,clipping_planes_pars_vertex:Uh,clipping_planes_vertex:Lh,color_fragment:Ih,color_pars_fragment:Dh,color_pars_vertex:Nh,color_vertex:Fh,common:zh,cube_uv_reflection_fragment:Oh,defaultnormal_vertex:Bh,displacementmap_pars_vertex:kh,displacementmap_vertex:Vh,emissivemap_fragment:Hh,emissivemap_pars_fragment:Gh,colorspace_fragment:Wh,colorspace_pars_fragment:Xh,envmap_fragment:jh,envmap_common_pars_fragment:Yh,envmap_pars_fragment:qh,envmap_pars_vertex:Kh,envmap_physical_pars_fragment:s0,envmap_vertex:Zh,fog_vertex:Jh,fog_pars_vertex:$h,fog_fragment:Qh,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:i0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:n0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:u0,lights_fragment_begin:h0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:_0,map_fragment:x0,map_pars_fragment:y0,map_particle_fragment:w0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:E0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:U0,normal_fragment_maps:L0,normal_pars_fragment:I0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:V0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:j0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:$0,skinbase_vertex:Q0,skinning_pars_vertex:ep,skinning_vertex:tp,skinnormal_vertex:ip,specularmap_fragment:ap,specularmap_pars_fragment:np,tonemapping_fragment:rp,tonemapping_pars_fragment:sp,transmission_fragment:op,transmission_pars_fragment:lp,uv_pars_fragment:cp,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:up,background_vert:hp,background_frag:pp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:bp,cube_frag:vp,depth_vert:_p,depth_frag:xp,distanceRGBA_vert:yp,distanceRGBA_frag:wp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:Ep,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:Rp,meshlambert_vert:Cp,meshlambert_frag:Pp,meshmatcap_vert:Up,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Fp,meshphysical_vert:zp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:kp,points_vert:Vp,points_frag:Hp,shadow_vert:Gp,shadow_frag:Wp,sprite_vert:Xp,sprite_frag:jp},De={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},xi={basic:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:qt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:qt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:qt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:qt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:qt([De.points,De.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:qt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:qt([De.common,De.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:qt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:qt([De.sprite,De.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:qt([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:qt([De.lights,De.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};xi.physical={uniforms:qt([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var xr={r:0,b:0,g:0},ba=new na,Yp=new $e;function qp(e,t,i,a,n,r,s){let o=new nt(0),c=r===!0?0:1,l,d,f=null,u=0,m=null;function b(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?i:t).get(_)),_}function g(v){let _=!1,M=b(v);M===null?h(o,c):M&&M.isColor&&(h(M,1),_=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?a.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(v,_){let M=b(_);M&&(M.isCubeTexture||M.mapping===Ir)?(d===void 0&&(d=new vt(new No(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:rn(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(y,T,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),ba.copy(_.backgroundRotation),ba.x*=-1,ba.y*=-1,ba.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ba.y*=-1,ba.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(ba)),d.material.toneMapped=st.getTransfer(M.colorSpace)!==dt,(f!==M||u!==M.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=M,u=M.version,m=e.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vt(new Zc(2,2),new si({name:"BackgroundMaterial",uniforms:rn(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,m=e.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function h(v,_){v.getRGB(xr,Vc(e)),a.buffers.color.setClear(xr.r,xr.g,xr.b,_,s)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,h(o,c)},render:g,addToRenderList:p,dispose:E}}function Kp(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},n=u(null),r=n,s=!1;function o(w,R,C,L,I){let z=!1,O=f(L,C,R);r!==O&&(r=O,l(r.object)),z=m(w,L,C,I),z&&b(w,L,C,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(z||s)&&(s=!1,_(w,R,C,L),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return e.createVertexArray()}function l(w){return e.bindVertexArray(w)}function d(w){return e.deleteVertexArray(w)}function f(w,R,C){let L=C.wireframe===!0,I=a[w.id];I===void 0&&(I={},a[w.id]=I);let z=I[R.id];z===void 0&&(z={},I[R.id]=z);let O=z[L];return O===void 0&&(O=u(c()),z[L]=O),O}function u(w){let R=[],C=[],L=[];for(let I=0;I<i;I++)R[I]=0,C[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:w,attributes:{},index:null}}function m(w,R,C,L){let I=r.attributes,z=R.attributes,O=0,$=C.getAttributes();for(let q in $)if($[q].location>=0){let Z=I[q],ve=z[q];if(ve===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor)),Z===void 0||Z.attribute!==ve||ve&&Z.data!==ve.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function b(w,R,C,L){let I={},z=R.attributes,O=0,$=C.getAttributes();for(let q in $)if($[q].location>=0){let Z=z[q];Z===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));let ve={};ve.attribute=Z,Z&&Z.data&&(ve.data=Z.data),I[q]=ve,O++}r.attributes=I,r.attributesNum=O,r.index=L}function g(){let w=r.newAttributes;for(let R=0,C=w.length;R<C;R++)w[R]=0}function p(w){h(w,0)}function h(w,R){let C=r.newAttributes,L=r.enabledAttributes,I=r.attributeDivisors;C[w]=1,L[w]===0&&(e.enableVertexAttribArray(w),L[w]=1),I[w]!==R&&(e.vertexAttribDivisor(w,R),I[w]=R)}function E(){let w=r.newAttributes,R=r.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==w[C]&&(e.disableVertexAttribArray(C),R[C]=0)}function v(w,R,C,L,I,z,O){O===!0?e.vertexAttribIPointer(w,R,C,I,z):e.vertexAttribPointer(w,R,C,L,I,z)}function _(w,R,C,L){g();let I=L.attributes,z=C.getAttributes(),O=R.defaultAttributeValues;for(let $ in z){let q=z[$];if(q.location>=0){let Z=I[$];if(Z===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let ve=Z.normalized,Se=Z.itemSize,W=t.get(Z);if(W===void 0)continue;let k=W.buffer,se=W.type,F=W.bytesPerElement,ee=se===e.INT||se===e.UNSIGNED_INT||Z.gpuType===Ao;if(Z.isInterleavedBufferAttribute){let de=Z.data,pe=de.stride,_e=Z.offset;if(de.isInstancedInterleavedBuffer){for(let ye=0;ye<q.locationSize;ye++)h(q.location+ye,de.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ye=0;ye<q.locationSize;ye++)p(q.location+ye);e.bindBuffer(e.ARRAY_BUFFER,k);for(let ye=0;ye<q.locationSize;ye++)v(q.location+ye,Se/q.locationSize,se,ve,pe*F,(_e+Se/q.locationSize*ye)*F,ee)}else{if(Z.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)h(q.location+de,Z.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let de=0;de<q.locationSize;de++)p(q.location+de);e.bindBuffer(e.ARRAY_BUFFER,k);for(let de=0;de<q.locationSize;de++)v(q.location+de,Se/q.locationSize,se,ve,Se*F,Se/q.locationSize*de*F,ee)}}else if(O!==void 0){let ve=O[$];if(ve!==void 0)switch(ve.length){case 2:e.vertexAttrib2fv(q.location,ve);break;case 3:e.vertexAttrib3fv(q.location,ve);break;case 4:e.vertexAttrib4fv(q.location,ve);break;default:e.vertexAttrib1fv(q.location,ve)}}}}E()}function M(){N();for(let w in a){let R=a[w];for(let C in R){let L=R[C];for(let I in L)d(L[I].object),delete L[I];delete R[C]}delete a[w]}}function y(w){if(a[w.id]===void 0)return;let R=a[w.id];for(let C in R){let L=R[C];for(let I in L)d(L[I].object),delete L[I];delete R[C]}delete a[w.id]}function T(w){for(let R in a){let C=a[R];if(C[w.id]===void 0)continue;let L=C[w.id];for(let I in L)d(L[I].object),delete L[I];delete C[w.id]}}function N(){S(),s=!0,r!==n&&(r=n,l(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:N,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:p,disableUnusedAttributes:E}}function Zp(e,t,i){let a;function n(l){a=l}function r(l,d){e.drawArrays(a,l,d),i.update(d,a,1)}function s(l,d,f){f!==0&&(e.drawArraysInstanced(a,l,d,f),i.update(d,a,f))}function o(l,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,l,0,d,0,f);let u=0;for(let m=0;m<f;m++)u+=d[m];i.update(u,a,1)}function c(l,d,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<l.length;b++)s(l[b],d[b],u[b]);else{m.multiDrawArraysInstancedWEBGL(a,l,0,d,0,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g]*u[g];i.update(b,a,1)}}this.setMode=n,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jp(e,t,i,a){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(T){return!(T!==mi&&a.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let N=T===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ei&&a.convert(T)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wi&&!N)}function c(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=i.precision!==void 0?i.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=b>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:b,maxTextureSize:g,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:y}}function $p(e){let t=this,i=null,a=0,n=!1,r=!1,s=new pi,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||a!==0||n;return n=u,a=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){i=d(f,u,0)},this.setState=function(f,u,m){let b=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,h=e.get(f);if(!n||b===null||b.length===0||r&&!p)r?d(null):l();else{let E=r?0:a,v=E*4,_=h.clippingState||null;c.value=_,_=d(b,u,v,m);for(let M=0;M!==v;++M)_[M]=i[M];h.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==i&&(c.value=i,c.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function d(f,u,m,b){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=c.value,b!==!0||p===null){let h=m+g*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,_=m;v!==g;++v,_+=4)s.copy(f[v]).applyMatrix4(E,o),s.normal.toArray(p,_),p[_+3]=s.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Qp(e){let t=new WeakMap;function i(s,o){return o===Hs?s.mapping=an:o===Gs&&(s.mapping=nn),s}function a(s){if(s&&s.isTexture){let o=s.mapping;if(o===Hs||o===Gs)if(t.has(s)){let c=t.get(s).texture;return i(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new Fu(c.height);return l.fromEquirectangularTexture(e,s),t.set(s,l),s.addEventListener("dispose",n),i(l.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:a,dispose:r}}var $a=4,Yl=[.125,.215,.35,.446,.526,.582],ya=20,As=new ad,ql=new nt,Rs=null,Cs=0,Ps=0,Us=!1,_a=(1+Math.sqrt(5))/2,Ka=1/_a,Kl=[new G(-_a,Ka,0),new G(_a,Ka,0),new G(-Ka,0,_a),new G(Ka,0,_a),new G(0,_a,-Ka),new G(0,_a,Ka),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],e1=new G,Zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100,n={}){let{size:r=256,position:s=e1}=n;Rs=this._renderer.getRenderTarget(),Cs=this._renderer.getActiveCubeFace(),Ps=this._renderer.getActiveMipmapLevel(),Us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,a,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rs,Cs,Ps),this._renderer.xr.enabled=Us,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===an||e.mapping===nn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rs=this._renderer.getRenderTarget(),Cs=this._renderer.getActiveCubeFace(),Ps=this._renderer.getActiveMipmapLevel(),Us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Dn,format:mi,colorSpace:aa,depthBuffer:!1},a=Jl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t1(n)),this._blurMaterial=i1(n,e,t)}return a}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,As)}_sceneToCubeUV(e,t,i,a,n){let r=new kt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,d=c.toneMapping;c.getClearColor(ql),c.toneMapping=ea,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(a),c.clearDepth(),c.setRenderTarget(null));let f=new ra({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),u=new vt(new No,f),m=!1,b=e.background;b?b.isColor&&(f.color.copy(b),e.background=null,m=!0):(f.color.copy(ql),m=!0);for(let g=0;g<6;g++){let p=g%3;p===0?(r.up.set(0,s[g],0),r.position.set(n.x,n.y,n.z),r.lookAt(n.x+o[g],n.y,n.z)):p===1?(r.up.set(0,0,s[g]),r.position.set(n.x,n.y,n.z),r.lookAt(n.x,n.y+o[g],n.z)):(r.up.set(0,s[g],0),r.position.set(n.x,n.y,n.z),r.lookAt(n.x,n.y,n.z+o[g]));let h=this._cubeSize;yr(a,p*h,g>2?h:0,h,h),c.setRenderTarget(a),m&&c.render(u,r),c.render(e,r)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=d,c.autoClear=l,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,a=e.mapping===an||e.mapping===nn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());let n=a?this._cubemapMaterial:this._equirectMaterial,r=new vt(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;yr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(r,As)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let n=1;n<a;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Kl[(a-n-1)%Kl.length];this._blur(e,n-1,n,r,s)}t.autoClear=i}_blur(e,t,i,a,n){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,a,"latitudinal",n),this._halfBlur(r,e,i,i,a,"longitudinal",n)}_halfBlur(e,t,i,a,n,r,s){let o=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,d=new vt(this._lodPlanes[a],c),f=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*u):2*Math.PI/(2*ya-1),b=n/m,g=isFinite(n)?1+Math.floor(l*b):ya;g>ya&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ya}`);let p=[],h=0;for(let y=0;y<ya;++y){let T=y/b,N=Math.exp(-T*T/2);p.push(N),y===0?h+=N:y<g&&(h+=2*N)}for(let y=0;y<p.length;y++)p[y]=p[y]/h;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=r==="latitudinal",s&&(f.poleAxis.value=s);let{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-i;let v=this._sizeLods[a],_=3*v*(a>E-$a?a-E+$a:0),M=4*(this._cubeSize-v);yr(t,_,M,3*v,2*v),o.setRenderTarget(t),o.render(d,As)}};function t1(e){let t=[],i=[],a=[],n=e,r=e-$a+1+Yl.length;for(let s=0;s<r;s++){let o=Math.pow(2,n);i.push(o);let c=1/o;s>e-$a?c=Yl[s-e+$a-1]:s===0&&(c=0),a.push(c);let l=1/(o-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,b=6,g=3,p=2,h=1,E=new Float32Array(g*b*m),v=new Float32Array(p*b*m),_=new Float32Array(h*b*m);for(let y=0;y<m;y++){let T=y%3*2/3-1,N=y>2?0:-1,S=[T,N,0,T+2/3,N,0,T+2/3,N+1,0,T,N,0,T+2/3,N+1,0,T,N+1,0];E.set(S,g*b*y),v.set(u,p*b*y);let w=[y,y,y,y,y,y];_.set(w,h*b*y)}let M=new ot;M.setAttribute("position",new Be(E,g)),M.setAttribute("uv",new Be(v,p)),M.setAttribute("faceIndex",new Be(_,h)),t.push(M),n>$a&&n--}return{lodPlanes:t,sizeLods:i,sigmas:a}}function Jl(e,t,i){let a=new gi(e,t,i);return a.texture.mapping=Ir,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function yr(e,t,i,a,n){e.viewport.set(t,i,a,n),e.scissor.set(t,i,a,n)}function i1(e,t,i){let a=new Float32Array(ya),n=new G(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:ya,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function $l(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Ql(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Bo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function a1(e){let t=new WeakMap,i=null;function a(o){if(o&&o.isTexture){let c=o.mapping,l=c===Hs||c===Gs,d=c===an||c===nn;if(l||d){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return i===null&&(i=new Zl(e)),f=l?i.fromEquirectangular(o,f):i.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return l&&m&&m.height>0||d&&m&&n(m)?(i===null&&(i=new Zl(e)),f=l?i.fromEquirectangular(o):i.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function n(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:s}}function n1(e){let t={};function i(a){if(t[a]!==void 0)return t[a];let n;switch(a){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(a)}return t[a]=n,n}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){let n=i(a);return n===null&&In("THREE.WebGLRenderer: "+a+" extension not supported."),n}}}function r1(e,t,i,a){let n={},r=new WeakMap;function s(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let b in u.attributes)t.remove(u.attributes[b]);u.removeEventListener("dispose",s),delete n[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),a.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",s),n[u.id]=!0,i.memory.geometries++),u}function c(f){let u=f.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function l(f){let u=[],m=f.index,b=f.attributes.position,g=0;if(m!==null){let E=m.array;g=m.version;for(let v=0,_=E.length;v<_;v+=3){let M=E[v+0],y=E[v+1],T=E[v+2];u.push(M,y,y,T,T,M)}}else if(b!==void 0){let E=b.array;g=b.version;for(let v=0,_=E.length/3-1;v<_;v+=3){let M=v+0,y=v+1,T=v+2;u.push(M,y,y,T,T,M)}}else return;let p=new(Uc(u)?Oc:zc)(u,1);p.version=g;let h=r.get(f);h&&t.remove(h),r.set(f,p)}function d(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:d}}function s1(e,t,i){let a;function n(u){a=u}let r,s;function o(u){r=u.type,s=u.bytesPerElement}function c(u,m){e.drawElements(a,m,r,u*s),i.update(m,a,1)}function l(u,m,b){b!==0&&(e.drawElementsInstanced(a,m,r,u*s,b),i.update(m,a,b))}function d(u,m,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,m,0,r,u,0,b);let g=0;for(let p=0;p<b;p++)g+=m[p];i.update(g,a,1)}function f(u,m,b,g){if(b===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)l(u[h]/s,m[h],g[h]);else{p.multiDrawElementsInstancedWEBGL(a,m,0,r,u,0,g,0,b);let h=0;for(let E=0;E<b;E++)h+=m[E]*g[E];i.update(h,a,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function o1(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(r,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(r/3);break;case e.LINES:i.lines+=o*(r/2);break;case e.LINE_STRIP:i.lines+=o*(r-1);break;case e.LINE_LOOP:i.lines+=o*r;break;case e.POINTS:i.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:a}}function l1(e,t,i){let a=new WeakMap,n=new ut;function r(s,o,c){let l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=a.get(o);if(u===void 0||u.count!==f){let m=function(){N.dispose(),a.delete(o),o.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let b=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;b===!0&&(_=1),g===!0&&(_=2),p===!0&&(_=3);let M=o.attributes.position.count*_,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*y*4*f),N=new Ic(T,M,y,f);N.type=wi,N.needsUpdate=!0;let S=_*4;for(let w=0;w<f;w++){let R=h[w],C=E[w],L=v[w],I=M*y*4*w;for(let z=0;z<R.count;z++){let O=z*S;b===!0&&(n.fromBufferAttribute(R,z),T[I+O+0]=n.x,T[I+O+1]=n.y,T[I+O+2]=n.z,T[I+O+3]=0),g===!0&&(n.fromBufferAttribute(C,z),T[I+O+4]=n.x,T[I+O+5]=n.y,T[I+O+6]=n.z,T[I+O+7]=0),p===!0&&(n.fromBufferAttribute(L,z),T[I+O+8]=n.x,T[I+O+9]=n.y,T[I+O+10]=n.z,T[I+O+11]=L.itemSize===4?n.w:1)}}u={count:f,texture:N,size:new ct(M,y)},a.set(o,u),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let b=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",b),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function c1(e,t,i,a){let n=new WeakMap;function r(c){let l=a.render.frame,d=c.geometry,f=t.get(c,d);if(n.get(f)!==l&&(t.update(f),n.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return f}function s(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),i.remove(l.instanceMatrix),l.instanceColor!==null&&i.remove(l.instanceColor)}return{update:r,dispose:s}}var sd=new ii,ec=new qc(1,1),od=new Ic,ld=new Do,cd=new Gc,tc=[],ic=[],ac=new Float32Array(16),nc=new Float32Array(9),rc=new Float32Array(4);function on(e,t,i){let a=e[0];if(a<=0||a>0)return e;let n=t*i,r=tc[n];if(r===void 0&&(r=new Float32Array(n),tc[n]=r),t!==0){a.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(r,o)}return r}function Ut(e,t){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++)if(e[i]!==t[i])return!1;return!0}function Lt(e,t){for(let i=0,a=t.length;i<a;i++)e[i]=t[i]}function Fr(e,t){let i=ic[t];i===void 0&&(i=new Int32Array(t),ic[t]=i);for(let a=0;a!==t;++a)i[a]=e.allocateTextureUnit();return i}function d1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function f1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2fv(this.addr,t),Lt(i,t)}}function u1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ut(i,t))return;e.uniform3fv(this.addr,t),Lt(i,t)}}function h1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4fv(this.addr,t),Lt(i,t)}}function p1(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Ut(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Lt(i,t)}else{if(Ut(i,a))return;rc.set(a),e.uniformMatrix2fv(this.addr,!1,rc),Lt(i,a)}}function m1(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Ut(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Lt(i,t)}else{if(Ut(i,a))return;nc.set(a),e.uniformMatrix3fv(this.addr,!1,nc),Lt(i,a)}}function g1(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Ut(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Lt(i,t)}else{if(Ut(i,a))return;ac.set(a),e.uniformMatrix4fv(this.addr,!1,ac),Lt(i,a)}}function b1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function v1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2iv(this.addr,t),Lt(i,t)}}function _1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ut(i,t))return;e.uniform3iv(this.addr,t),Lt(i,t)}}function x1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4iv(this.addr,t),Lt(i,t)}}function y1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function w1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2uiv(this.addr,t),Lt(i,t)}}function M1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ut(i,t))return;e.uniform3uiv(this.addr,t),Lt(i,t)}}function S1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4uiv(this.addr,t),Lt(i,t)}}function E1(e,t,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(e.uniform1i(this.addr,n),a[0]=n);let r;this.type===e.SAMPLER_2D_SHADOW?(ec.compareFunction=Ac,r=ec):r=sd,i.setTexture2D(t||r,n)}function T1(e,t,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(e.uniform1i(this.addr,n),a[0]=n),i.setTexture3D(t||ld,n)}function A1(e,t,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(e.uniform1i(this.addr,n),a[0]=n),i.setTextureCube(t||cd,n)}function R1(e,t,i){let a=this.cache,n=i.allocateTextureUnit();a[0]!==n&&(e.uniform1i(this.addr,n),a[0]=n),i.setTexture2DArray(t||od,n)}function C1(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return u1;case 35666:return h1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return b1;case 35667:case 35671:return v1;case 35668:case 35672:return _1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return w1;case 36295:return M1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}function P1(e,t){e.uniform1fv(this.addr,t)}function U1(e,t){let i=on(t,this.size,2);e.uniform2fv(this.addr,i)}function L1(e,t){let i=on(t,this.size,3);e.uniform3fv(this.addr,i)}function I1(e,t){let i=on(t,this.size,4);e.uniform4fv(this.addr,i)}function D1(e,t){let i=on(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function N1(e,t){let i=on(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function F1(e,t){let i=on(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function z1(e,t){e.uniform1iv(this.addr,t)}function O1(e,t){e.uniform2iv(this.addr,t)}function B1(e,t){e.uniform3iv(this.addr,t)}function k1(e,t){e.uniform4iv(this.addr,t)}function V1(e,t){e.uniform1uiv(this.addr,t)}function H1(e,t){e.uniform2uiv(this.addr,t)}function G1(e,t){e.uniform3uiv(this.addr,t)}function W1(e,t){e.uniform4uiv(this.addr,t)}function X1(e,t,i){let a=this.cache,n=t.length,r=Fr(i,n);Ut(a,r)||(e.uniform1iv(this.addr,r),Lt(a,r));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||sd,r[s])}function j1(e,t,i){let a=this.cache,n=t.length,r=Fr(i,n);Ut(a,r)||(e.uniform1iv(this.addr,r),Lt(a,r));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||ld,r[s])}function Y1(e,t,i){let a=this.cache,n=t.length,r=Fr(i,n);Ut(a,r)||(e.uniform1iv(this.addr,r),Lt(a,r));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||cd,r[s])}function q1(e,t,i){let a=this.cache,n=t.length,r=Fr(i,n);Ut(a,r)||(e.uniform1iv(this.addr,r),Lt(a,r));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||od,r[s])}function K1(e){switch(e){case 5126:return P1;case 35664:return U1;case 35665:return L1;case 35666:return I1;case 35674:return D1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return z1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return H1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return q1}}var Z1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},J1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K1(t.type)}},$1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let n=0,r=a.length;n!==r;++n){let s=a[n];s.setValue(e,t[s.id],i)}}},Ls=/(\w+)(\])?(\[|\.)?/g;function sc(e,t){e.seq.push(t),e.map[t.id]=t}function Q1(e,t,i){let a=e.name,n=a.length;for(Ls.lastIndex=0;;){let r=Ls.exec(a),s=Ls.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===n){sc(i,l===void 0?new Z1(o,e,t):new J1(o,e,t));break}else{let d=i.map[o];d===void 0&&(d=new $1(o),sc(i,d)),i=d}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let n=e.getActiveUniform(t,a),r=e.getUniformLocation(t,n.name);Q1(n,r,this)}}setValue(e,t,i,a){let n=this.map[t];n!==void 0&&n.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let n=0,r=t.length;n!==r;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,n=e.length;a!==n;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function oc(e,t,i){let a=e.createShader(t);return e.shaderSource(a,i),e.compileShader(a),a}var e2=37297,t2=0;function i2(e,t){let i=e.split(`
`),a=[],n=Math.max(t-6,0),r=Math.min(t+6,i.length);for(let s=n;s<r;s++){let o=s+1;a.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return a.join(`
`)}var lc=new Qe;function a2(e){st._getMatrix(lc,st.workingColorSpace,e);let t=`mat3( ${lc.elements.map(i=>i.toFixed(4))} )`;switch(st.getTransfer(e)){case Ur:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cc(e,t,i){let a=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(a&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let s=parseInt(r[1]);return i.toUpperCase()+`

`+n+`

`+i2(e.getShaderSource(t),s)}else return n}function n2(e,t){let i=a2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function r2(e,t){let i;switch(t){case qf:i="Linear";break;case Kf:i="Reinhard";break;case Zf:i="Cineon";break;case Jf:i="ACESFilmic";break;case Qf:i="AgX";break;case eu:i="Neutral";break;case $f:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var wr=new G;function s2(){st.getLuminanceCoefficients(wr);let e=wr.x.toFixed(4),t=wr.y.toFixed(4),i=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tn).join(`
`)}function l2(e){let t=[];for(let i in e){let a=e[i];a!==!1&&t.push("#define "+i+" "+a)}return t.join(`
`)}function c2(e,t){let i={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<a;n++){let r=e.getActiveAttrib(t,n),s=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),i[s]={type:r.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Tn(e){return e!==""}function dc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(e){return e.replace(d2,u2)}var f2=new Map;function u2(e,t){let i=et[t];if(i===void 0){let a=f2.get(t);if(a!==void 0)i=et[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return So(i)}var h2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(e){return e.replace(h2,p2)}function p2(e,t,i,a){let n="";for(let r=parseInt(t);r<parseInt(i);r++)n+=a.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function hc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Eo?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function g2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case an:case nn:t="ENVMAP_TYPE_CUBE";break;case Ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===nn&&(t="ENVMAP_MODE_REFRACTION"),t}function v2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case To:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case Yf:t="ENVMAP_BLENDING_ADD";break}return t}function _2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function x2(e,t,i,a){let n=e.getContext(),r=i.defines,s=i.vertexShader,o=i.fragmentShader,c=m2(i),l=g2(i),d=b2(i),f=v2(i),u=_2(i),m=o2(i),b=l2(r),g=n.createProgram(),p,h,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Tn).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Tn).join(`
`),h.length>0&&(h+=`
`)):(p=[hc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tn).join(`
`),h=[hc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+l:"",i.envMap?"#define "+d:"",i.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ea?"#define TONE_MAPPING":"",i.toneMapping!==ea?et.tonemapping_pars_fragment:"",i.toneMapping!==ea?r2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,n2("linearToOutputTexel",i.outputColorSpace),s2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Tn).join(`
`)),s=So(s),s=dc(s,i),s=fc(s,i),o=So(o),o=dc(o,i),o=fc(o,i),s=uc(s),o=uc(o),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",i.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=E+p+s,_=E+h+o,M=oc(n,n.VERTEX_SHADER,v),y=oc(n,n.FRAGMENT_SHADER,_);n.attachShader(g,M),n.attachShader(g,y),i.index0AttributeName!==void 0?n.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(R){if(e.debug.checkShaderErrors){let C=n.getProgramInfoLog(g)||"",L=n.getShaderInfoLog(M)||"",I=n.getShaderInfoLog(y)||"",z=C.trim(),O=L.trim(),$=I.trim(),q=!0,Z=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,g,M,y);else{let ve=cc(n,M,"vertex"),Se=cc(n,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+ve+`
`+Se)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||$==="")&&(Z=!1);Z&&(R.diagnostics={runnable:q,programLog:z,vertexShader:{log:O,prefix:p},fragmentShader:{log:$,prefix:h}})}n.deleteShader(M),n.deleteShader(y),N=new Cr(n,g),S=c2(n,g)}let N;this.getUniforms=function(){return N===void 0&&T(this),N};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(g,e2)),w},this.destroy=function(){a.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=t2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=y,this}var y2=0,w2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),n=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new M2(e),t.set(e,i)),i}},M2=class{constructor(e){this.id=y2++,this.code=e,this.usedTimes=0}};function S2(e,t,i,a,n,r,s){let o=new Nc,c=new w2,l=new Set,d=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures,m=n.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,w,R,C,L){let I=C.fog,z=L.geometry,O=S.isMeshStandardMaterial?C.environment:null,$=(S.isMeshStandardMaterial?i:t).get(S.envMap||O),q=$&&$.mapping===Ir?$.image.height:null,Z=b[S.type];S.precision!==null&&(m=n.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let ve=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=ve!==void 0?ve.length:0,W=0;z.morphAttributes.position!==void 0&&(W=1),z.morphAttributes.normal!==void 0&&(W=2),z.morphAttributes.color!==void 0&&(W=3);let k,se,F,ee;if(Z){let Fe=xi[Z];k=Fe.vertexShader,se=Fe.fragmentShader}else k=S.vertexShader,se=S.fragmentShader,c.update(S),F=c.getVertexShaderID(S),ee=c.getFragmentShaderID(S);let de=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),_e=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,Ne=!!S.map,U=!!S.matcap,Pe=!!$,Te=!!S.aoMap,Ge=!!S.lightMap,Ie=!!S.bumpMap,qe=!!S.normalMap,Ue=!!S.displacementMap,Le=!!S.emissiveMap,me=!!S.metalnessMap,Me=!!S.roughnessMap,ze=S.anisotropy>0,P=S.clearcoat>0,x=S.dispersion>0,B=S.iridescence>0,ne=S.sheen>0,ue=S.transmission>0,V=ze&&!!S.anisotropyMap,H=P&&!!S.clearcoatMap,K=P&&!!S.clearcoatNormalMap,ge=P&&!!S.clearcoatRoughnessMap,he=B&&!!S.iridescenceMap,ae=B&&!!S.iridescenceThicknessMap,we=ne&&!!S.sheenColorMap,Re=ne&&!!S.sheenRoughnessMap,X=!!S.specularMap,oe=!!S.specularColorMap,xe=!!S.specularIntensityMap,D=ue&&!!S.transmissionMap,Q=ue&&!!S.thicknessMap,re=!!S.gradientMap,le=!!S.alphaMap,ie=S.alphaTest>0,te=!!S.alphaHash,j=!!S.extensions,be=ea;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(be=e.toneMapping);let Ce={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:k,fragmentShader:se,defines:S.defines,customVertexShaderID:F,customFragmentShaderID:ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:_e,instancingColor:_e&&L.instanceColor!==null,instancingMorph:_e&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?e.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:aa,alphaToCoverage:!!S.alphaToCoverage,map:Ne,matcap:U,envMap:Pe,envMapMode:Pe&&$.mapping,envMapCubeUVHeight:q,aoMap:Te,lightMap:Ge,bumpMap:Ie,normalMap:qe,displacementMap:u&&Ue,emissiveMap:Le,normalMapObjectSpace:qe&&S.normalMapType===au,normalMapTangentSpace:qe&&S.normalMapType===Tc,metalnessMap:me,roughnessMap:Me,anisotropy:ze,anisotropyMap:V,clearcoat:P,clearcoatMap:H,clearcoatNormalMap:K,clearcoatRoughnessMap:ge,dispersion:x,iridescence:B,iridescenceMap:he,iridescenceThicknessMap:ae,sheen:ne,sheenColorMap:we,sheenRoughnessMap:Re,specularMap:X,specularColorMap:oe,specularIntensityMap:xe,transmission:ue,transmissionMap:D,thicknessMap:Q,gradientMap:re,opaque:S.transparent===!1&&S.blending===Qa&&S.alphaToCoverage===!1,alphaMap:le,alphaTest:ie,alphaHash:te,combine:S.combine,mapUv:Ne&&g(S.map.channel),aoMapUv:Te&&g(S.aoMap.channel),lightMapUv:Ge&&g(S.lightMap.channel),bumpMapUv:Ie&&g(S.bumpMap.channel),normalMapUv:qe&&g(S.normalMap.channel),displacementMapUv:Ue&&g(S.displacementMap.channel),emissiveMapUv:Le&&g(S.emissiveMap.channel),metalnessMapUv:me&&g(S.metalnessMap.channel),roughnessMapUv:Me&&g(S.roughnessMap.channel),anisotropyMapUv:V&&g(S.anisotropyMap.channel),clearcoatMapUv:H&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:K&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&g(S.sheenRoughnessMap.channel),specularMapUv:X&&g(S.specularMap.channel),specularColorMapUv:oe&&g(S.specularColorMap.channel),specularIntensityMapUv:xe&&g(S.specularIntensityMap.channel),transmissionMapUv:D&&g(S.transmissionMap.channel),thicknessMapUv:Q&&g(S.thicknessMap.channel),alphaMapUv:le&&g(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(qe||ze),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ne||le),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:be,decodeVideoTexture:Ne&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:Le&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gt,flipSided:S.side===Xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:j&&S.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&S.extensions.multiDraw===!0||ye)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function h(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)w.push(R),w.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(E(w,S),v(w,S),w.push(e.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function E(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let w=b[S.type],R;if(w){let C=xi[w];R=Lu.clone(C.uniforms)}else R=S.uniforms;return R}function M(S,w){let R;for(let C=0,L=d.length;C<L;C++){let I=d[C];if(I.cacheKey===w){R=I,++R.usedTimes;break}}return R===void 0&&(R=new x2(e,w,S,r),d.push(R)),R}function y(S){if(--S.usedTimes===0){let w=d.indexOf(S);d[w]=d[d.length-1],d.pop(),S.destroy()}}function T(S){c.remove(S)}function N(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:d,dispose:N}}function E2(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function a(s){e.delete(s)}function n(s,o,c){e.get(s)[o]=c}function r(){e=new WeakMap}return{has:t,get:i,remove:a,update:n,dispose:r}}function T2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function pc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function mc(){let e=[],t=0,i=[],a=[],n=[];function r(){t=0,i.length=0,a.length=0,n.length=0}function s(f,u,m,b,g,p){let h=e[t];return h===void 0?(h={id:f.id,object:f,geometry:u,material:m,groupOrder:b,renderOrder:f.renderOrder,z:g,group:p},e[t]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=m,h.groupOrder=b,h.renderOrder=f.renderOrder,h.z=g,h.group=p),t++,h}function o(f,u,m,b,g,p){let h=s(f,u,m,b,g,p);m.transmission>0?a.push(h):m.transparent===!0?n.push(h):i.push(h)}function c(f,u,m,b,g,p){let h=s(f,u,m,b,g,p);m.transmission>0?a.unshift(h):m.transparent===!0?n.unshift(h):i.unshift(h)}function l(f,u){i.length>1&&i.sort(f||T2),a.length>1&&a.sort(u||pc),n.length>1&&n.sort(u||pc)}function d(){for(let f=t,u=e.length;f<u;f++){let m=e[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:a,transparent:n,init:r,push:o,unshift:c,finish:d,sort:l}}function A2(){let e=new WeakMap;function t(a,n){let r=e.get(a),s;return r===void 0?(s=new mc,e.set(a,[s])):n>=r.length?(s=new mc,r.push(s)):s=r[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function R2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new G,color:new nt};break;case"SpotLight":i={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new G,color:new nt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new G,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":i={color:new nt,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=i,i}}}function C2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var P2=0;function U2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function L2(e){let t=new R2,i=C2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)a.probe.push(new G);let n=new G,r=new $e,s=new $e;function o(l){let d=0,f=0,u=0;for(let S=0;S<9;S++)a.probe[S].set(0,0,0);let m=0,b=0,g=0,p=0,h=0,E=0,v=0,_=0,M=0,y=0,T=0;l.sort(U2);for(let S=0,w=l.length;S<w;S++){let R=l[S],C=R.color,L=R.intensity,I=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=C.r*L,f+=C.g*L,u+=C.b*L;else if(R.isLightProbe){for(let O=0;O<9;O++)a.probe[O].addScaledVector(R.sh.coefficients[O],L);T++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,q=i.get(R);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,a.directionalShadow[m]=q,a.directionalShadowMap[m]=z,a.directionalShadowMatrix[m]=R.shadow.matrix,E++}a.directional[m]=O,m++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(C).multiplyScalar(L),O.distance=I,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,a.spot[g]=O;let $=R.shadow;if(R.map&&(a.spotLightMap[M]=R.map,M++,$.updateMatrices(R),R.castShadow&&y++),a.spotLightMatrix[g]=$.matrix,R.castShadow){let q=i.get(R);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,a.spotShadow[g]=q,a.spotShadowMap[g]=z,_++}g++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(C).multiplyScalar(L),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),a.rectArea[p]=O,p++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let $=R.shadow,q=i.get(R);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,a.pointShadow[b]=q,a.pointShadowMap[b]=z,a.pointShadowMatrix[b]=R.shadow.matrix,v++}a.point[b]=O,b++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(L),O.groundColor.copy(R.groundColor).multiplyScalar(L),a.hemi[h]=O,h++}}p>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=De.LTC_FLOAT_1,a.rectAreaLTC2=De.LTC_FLOAT_2):(a.rectAreaLTC1=De.LTC_HALF_1,a.rectAreaLTC2=De.LTC_HALF_2)),a.ambient[0]=d,a.ambient[1]=f,a.ambient[2]=u;let N=a.hash;(N.directionalLength!==m||N.pointLength!==b||N.spotLength!==g||N.rectAreaLength!==p||N.hemiLength!==h||N.numDirectionalShadows!==E||N.numPointShadows!==v||N.numSpotShadows!==_||N.numSpotMaps!==M||N.numLightProbes!==T)&&(a.directional.length=m,a.spot.length=g,a.rectArea.length=p,a.point.length=b,a.hemi.length=h,a.directionalShadow.length=E,a.directionalShadowMap.length=E,a.pointShadow.length=v,a.pointShadowMap.length=v,a.spotShadow.length=_,a.spotShadowMap.length=_,a.directionalShadowMatrix.length=E,a.pointShadowMatrix.length=v,a.spotLightMatrix.length=_+M-y,a.spotLightMap.length=M,a.numSpotLightShadowsWithMaps=y,a.numLightProbes=T,N.directionalLength=m,N.pointLength=b,N.spotLength=g,N.rectAreaLength=p,N.hemiLength=h,N.numDirectionalShadows=E,N.numPointShadows=v,N.numSpotShadows=_,N.numSpotMaps=M,N.numLightProbes=T,a.version=P2++)}function c(l,d){let f=0,u=0,m=0,b=0,g=0,p=d.matrixWorldInverse;for(let h=0,E=l.length;h<E;h++){let v=l[h];if(v.isDirectionalLight){let _=a.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(p),f++}else if(v.isSpotLight){let _=a.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let _=a.rectArea[b];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),s.identity(),r.copy(v.matrixWorld),r.premultiply(p),s.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),b++}else if(v.isPointLight){let _=a.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let _=a.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:a}}function gc(e){let t=new L2(e),i=[],a=[];function n(d){l.camera=d,i.length=0,a.length=0}function r(d){i.push(d)}function s(d){a.push(d)}function o(){t.setup(i)}function c(d){t.setupView(i,d)}let l={lightsArray:i,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:s}}function I2(e){let t=new WeakMap;function i(n,r=0){let s=t.get(n),o;return s===void 0?(o=new gc(e),t.set(n,[o])):r>=s.length?(o=new gc(e),s.push(o)):o=s[r],o}function a(){t=new WeakMap}return{get:i,dispose:a}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function F2(e,t,i){let a=new yt,n=new ct,r=new ct,s=new ut,o=new zn({depthPacking:Nn}),c=new Hu,l={},d=i.maxTextureSize,f={[ia]:Xt,[Xt]:ia,[gt]:gt},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:D2,fragmentShader:N2}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let b=new ot;b.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vt(b,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let h=this.type;this.render=function(y,T,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;let S=e.getRenderTarget(),w=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),C=e.state;C.setBlending(Qi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=h!==Fi&&this.type===Fi,I=h===Fi&&this.type!==Fi;for(let z=0,O=y.length;z<O;z++){let $=y[z],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let Z=q.getFrameExtents();if(n.multiply(Z),r.copy(q.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/Z.x),n.x=r.x*Z.x,q.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/Z.y),n.y=r.y*Z.y,q.mapSize.y=r.y)),q.map===null||L===!0||I===!0){let Se=this.type!==Fi?{minFilter:ti,magFilter:ti}:{};q.map!==null&&q.map.dispose(),q.map=new gi(n.x,n.y,Se),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();let ve=q.getViewportCount();for(let Se=0;Se<ve;Se++){let W=q.getViewport(Se);s.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(s),q.updateMatrices($,Se),a=q.getFrustum(),_(T,N,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===Fi&&E(q,N),q.needsUpdate=!1}h=this.type,p.needsUpdate=!1,e.setRenderTarget(S,w,R)};function E(y,T){let N=t.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new gi(n.x,n.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,e.setRenderTarget(y.mapPass),e.clear(),e.renderBufferDirect(T,null,N,u,g,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,e.setRenderTarget(y.map),e.clear(),e.renderBufferDirect(T,null,N,m,g,null)}function v(y,T,N,S){let w=null,R=N.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)w=R;else if(w=N.isPointLight===!0?c:o,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=w.uuid,L=T.uuid,I=l[C];I===void 0&&(I={},l[C]=I);let z=I[L];z===void 0&&(z=w.clone(),I[L]=z,T.addEventListener("dispose",M)),w=z}if(w.visible=T.visible,w.wireframe=T.wireframe,S===Fi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=e.properties.get(w);C.light=N}return w}function _(y,T,N,S,w){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===Fi)&&(!y.frustumCulled||a.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,y.matrixWorld);let C=t.update(y),L=y.material;if(Array.isArray(L)){let I=C.groups;for(let z=0,O=I.length;z<O;z++){let $=I[z],q=L[$.materialIndex];if(q&&q.visible){let Z=v(y,q,S,w);y.onBeforeShadow(e,y,T,N,C,Z,$),e.renderBufferDirect(N,null,C,Z,y,$),y.onAfterShadow(e,y,T,N,C,Z,$)}}}else if(L.visible){let I=v(y,L,S,w);y.onBeforeShadow(e,y,T,N,C,I,null),e.renderBufferDirect(N,null,C,I,y,null),y.onAfterShadow(e,y,T,N,C,I,null)}}let R=y.children;for(let C=0,L=R.length;C<L;C++)_(R[C],T,N,S,w)}function M(y){y.target.removeEventListener("dispose",M);for(let T in l){let N=l[T],S=y.target.uuid;S in N&&(N[S].dispose(),delete N[S])}}}var z2={[Ns]:Fs,[zs]:ks,[Os]:Vs,[tn]:Bs,[Fs]:Ns,[ks]:zs,[Vs]:Os,[Bs]:tn};function O2(e,t){function i(){let D=!1,Q=new ut,re=null,le=new ut(0,0,0,0);return{setMask:function(ie){re!==ie&&!D&&(e.colorMask(ie,ie,ie,ie),re=ie)},setLocked:function(ie){D=ie},setClear:function(ie,te,j,be,Ce){Ce===!0&&(ie*=be,te*=be,j*=be),Q.set(ie,te,j,be),le.equals(Q)===!1&&(e.clearColor(ie,te,j,be),le.copy(Q))},reset:function(){D=!1,re=null,le.set(-1,0,0,0)}}}function a(){let D=!1,Q=!1,re=null,le=null,ie=null;return{setReversed:function(te){if(Q!==te){let j=t.get("EXT_clip_control");te?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),Q=te;let be=ie;ie=null,this.setClear(be)}},getReversed:function(){return Q},setTest:function(te){te?de(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(te){re!==te&&!D&&(e.depthMask(te),re=te)},setFunc:function(te){if(Q&&(te=z2[te]),le!==te){switch(te){case Ns:e.depthFunc(e.NEVER);break;case Fs:e.depthFunc(e.ALWAYS);break;case zs:e.depthFunc(e.LESS);break;case tn:e.depthFunc(e.LEQUAL);break;case Os:e.depthFunc(e.EQUAL);break;case Bs:e.depthFunc(e.GEQUAL);break;case ks:e.depthFunc(e.GREATER);break;case Vs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=te}},setLocked:function(te){D=te},setClear:function(te){ie!==te&&(Q&&(te=1-te),e.clearDepth(te),ie=te)},reset:function(){D=!1,re=null,le=null,ie=null,Q=!1}}}function n(){let D=!1,Q=null,re=null,le=null,ie=null,te=null,j=null,be=null,Ce=null;return{setTest:function(Fe){D||(Fe?de(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(Fe){Q!==Fe&&!D&&(e.stencilMask(Fe),Q=Fe)},setFunc:function(Fe,je,Ae){(re!==Fe||le!==je||ie!==Ae)&&(e.stencilFunc(Fe,je,Ae),re=Fe,le=je,ie=Ae)},setOp:function(Fe,je,Ae){(te!==Fe||j!==je||be!==Ae)&&(e.stencilOp(Fe,je,Ae),te=Fe,j=je,be=Ae)},setLocked:function(Fe){D=Fe},setClear:function(Fe){Ce!==Fe&&(e.clearStencil(Fe),Ce=Fe)},reset:function(){D=!1,Q=null,re=null,le=null,ie=null,te=null,j=null,be=null,Ce=null}}}let r=new i,s=new a,o=new n,c=new WeakMap,l=new WeakMap,d={},f={},u=new WeakMap,m=[],b=null,g=!1,p=null,h=null,E=null,v=null,_=null,M=null,y=null,T=new nt(0,0,0),N=0,S=!1,w=null,R=null,C=null,L=null,I=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=$>=2);let Z=null,ve={},Se=e.getParameter(e.SCISSOR_BOX),W=e.getParameter(e.VIEWPORT),k=new ut().fromArray(Se),se=new ut().fromArray(W);function F(D,Q,re,le){let ie=new Uint8Array(4),te=e.createTexture();e.bindTexture(D,te),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let j=0;j<re;j++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(Q,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,ie):e.texImage2D(Q+j,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ie);return te}let ee={};ee[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),de(e.DEPTH_TEST),s.setFunc(tn),Ie(!1),qe(gl),de(e.CULL_FACE),Te(Qi);function de(D){d[D]!==!0&&(e.enable(D),d[D]=!0)}function pe(D){d[D]!==!1&&(e.disable(D),d[D]=!1)}function _e(D,Q){return f[D]!==Q?(e.bindFramebuffer(D,Q),f[D]=Q,D===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=Q),D===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=Q),!0):!1}function ye(D,Q){let re=m,le=!1;if(D){re=u.get(Q),re===void 0&&(re=[],u.set(Q,re));let ie=D.textures;if(re.length!==ie.length||re[0]!==e.COLOR_ATTACHMENT0){for(let te=0,j=ie.length;te<j;te++)re[te]=e.COLOR_ATTACHMENT0+te;re.length=ie.length,le=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,le=!0);le&&e.drawBuffers(re)}function Ne(D){return b!==D?(e.useProgram(D),b=D,!0):!1}let U={[xa]:e.FUNC_ADD,[Cf]:e.FUNC_SUBTRACT,[Pf]:e.FUNC_REVERSE_SUBTRACT};U[Uf]=e.MIN,U[Lf]=e.MAX;let Pe={[If]:e.ZERO,[Df]:e.ONE,[Nf]:e.SRC_COLOR,[Is]:e.SRC_ALPHA,[Vf]:e.SRC_ALPHA_SATURATE,[Bf]:e.DST_COLOR,[zf]:e.DST_ALPHA,[Ff]:e.ONE_MINUS_SRC_COLOR,[Ds]:e.ONE_MINUS_SRC_ALPHA,[kf]:e.ONE_MINUS_DST_COLOR,[Of]:e.ONE_MINUS_DST_ALPHA,[Hf]:e.CONSTANT_COLOR,[Gf]:e.ONE_MINUS_CONSTANT_COLOR,[Wf]:e.CONSTANT_ALPHA,[Xf]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(D,Q,re,le,ie,te,j,be,Ce,Fe){if(D===Qi){g===!0&&(pe(e.BLEND),g=!1);return}if(g===!1&&(de(e.BLEND),g=!0),D!==Rf){if(D!==p||Fe!==S){if((h!==xa||_!==xa)&&(e.blendEquation(e.FUNC_ADD),h=xa,_=xa),Fe)switch(D){case Qa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bl:e.blendFunc(e.ONE,e.ONE);break;case vl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case _l:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Qa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,v=null,M=null,y=null,T.set(0,0,0),N=0,p=D,S=Fe}return}ie=ie||Q,te=te||re,j=j||le,(Q!==h||ie!==_)&&(e.blendEquationSeparate(U[Q],U[ie]),h=Q,_=ie),(re!==E||le!==v||te!==M||j!==y)&&(e.blendFuncSeparate(Pe[re],Pe[le],Pe[te],Pe[j]),E=re,v=le,M=te,y=j),(be.equals(T)===!1||Ce!==N)&&(e.blendColor(be.r,be.g,be.b,Ce),T.copy(be),N=Ce),p=D,S=!1}function Ge(D,Q){D.side===gt?pe(e.CULL_FACE):de(e.CULL_FACE);let re=D.side===Xt;Q&&(re=!re),Ie(re),D.blending===Qa&&D.transparent===!1?Te(Qi):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);let le=D.stencilWrite;o.setTest(le),le&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){w!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),w=D)}function qe(D){D!==Tf?(de(e.CULL_FACE),D!==R&&(D===gl?e.cullFace(e.BACK):D===Af?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pe(e.CULL_FACE),R=D}function Ue(D){D!==C&&(O&&e.lineWidth(D),C=D)}function Le(D,Q,re){D?(de(e.POLYGON_OFFSET_FILL),(L!==Q||I!==re)&&(e.polygonOffset(Q,re),L=Q,I=re)):pe(e.POLYGON_OFFSET_FILL)}function me(D){D?de(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function Me(D){D===void 0&&(D=e.TEXTURE0+z-1),Z!==D&&(e.activeTexture(D),Z=D)}function ze(D,Q,re){re===void 0&&(Z===null?re=e.TEXTURE0+z-1:re=Z);let le=ve[re];le===void 0&&(le={type:void 0,texture:void 0},ve[re]=le),(le.type!==D||le.texture!==Q)&&(Z!==re&&(e.activeTexture(re),Z=re),e.bindTexture(D,Q||ee[D]),le.type=D,le.texture=Q)}function P(){let D=ve[Z];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{e.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{e.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{e.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{e.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{e.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{e.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{e.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{e.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{e.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(D){k.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),k.copy(D))}function Re(D){se.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function X(D,Q){let re=l.get(Q);re===void 0&&(re=new WeakMap,l.set(Q,re));let le=re.get(D);le===void 0&&(le=e.getUniformBlockIndex(Q,D.name),re.set(D,le))}function oe(D,Q){let re=l.get(Q).get(D);c.get(Q)!==re&&(e.uniformBlockBinding(Q,re,D.__bindingPointIndex),c.set(Q,re))}function xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},Z=null,ve={},f={},u=new WeakMap,m=[],b=null,g=!1,p=null,h=null,E=null,v=null,_=null,M=null,y=null,T=new nt(0,0,0),N=0,S=!1,w=null,R=null,C=null,L=null,I=null,k.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:de,disable:pe,bindFramebuffer:_e,drawBuffers:ye,useProgram:Ne,setBlending:Te,setMaterial:Ge,setFlipSided:Ie,setCullFace:qe,setLineWidth:Ue,setPolygonOffset:Le,setScissorTest:me,activeTexture:Me,bindTexture:ze,unbindTexture:P,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:he,texImage3D:ae,updateUBOMapping:X,uniformBlockBinding:oe,texStorage2D:K,texStorage3D:ge,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:V,compressedTexSubImage3D:H,scissor:we,viewport:Re,reset:xe}}function B2(e,t,i,a,n,r,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,d=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,x){return m?new OffscreenCanvas(P,x):Ln("canvas")}function g(P,x,B){let ne=1,ue=ze(P);if((ue.width>B||ue.height>B)&&(ne=B/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let V=Math.floor(ne*ue.width),H=Math.floor(ne*ue.height);f===void 0&&(f=b(V,H));let K=x?b(V,H):f;return K.width=V,K.height=H,K.getContext("2d").drawImage(P,0,0,V,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+V+"x"+H+")."),K}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function p(P){return P.generateMipmaps}function h(P){e.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(P,x,B,ne,ue=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let V=x;if(x===e.RED&&(B===e.FLOAT&&(V=e.R32F),B===e.HALF_FLOAT&&(V=e.R16F),B===e.UNSIGNED_BYTE&&(V=e.R8)),x===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(V=e.R8UI),B===e.UNSIGNED_SHORT&&(V=e.R16UI),B===e.UNSIGNED_INT&&(V=e.R32UI),B===e.BYTE&&(V=e.R8I),B===e.SHORT&&(V=e.R16I),B===e.INT&&(V=e.R32I)),x===e.RG&&(B===e.FLOAT&&(V=e.RG32F),B===e.HALF_FLOAT&&(V=e.RG16F),B===e.UNSIGNED_BYTE&&(V=e.RG8)),x===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(V=e.RG8UI),B===e.UNSIGNED_SHORT&&(V=e.RG16UI),B===e.UNSIGNED_INT&&(V=e.RG32UI),B===e.BYTE&&(V=e.RG8I),B===e.SHORT&&(V=e.RG16I),B===e.INT&&(V=e.RG32I)),x===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(V=e.RGB8UI),B===e.UNSIGNED_SHORT&&(V=e.RGB16UI),B===e.UNSIGNED_INT&&(V=e.RGB32UI),B===e.BYTE&&(V=e.RGB8I),B===e.SHORT&&(V=e.RGB16I),B===e.INT&&(V=e.RGB32I)),x===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),B===e.UNSIGNED_INT&&(V=e.RGBA32UI),B===e.BYTE&&(V=e.RGBA8I),B===e.SHORT&&(V=e.RGBA16I),B===e.INT&&(V=e.RGBA32I)),x===e.RGB&&(B===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),x===e.RGBA){let H=ue?Ur:st.getTransfer(ne);B===e.FLOAT&&(V=e.RGBA32F),B===e.HALF_FLOAT&&(V=e.RGBA16F),B===e.UNSIGNED_BYTE&&(V=H===dt?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function _(P,x){let B;return P?x===null||x===Ma||x===Cn?B=e.DEPTH24_STENCIL8:x===wi?B=e.DEPTH32F_STENCIL8:x===Rn&&(B=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ma||x===Cn?B=e.DEPTH_COMPONENT24:x===wi?B=e.DEPTH_COMPONENT32F:x===Rn&&(B=e.DEPTH_COMPONENT16),B}function M(P,x){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==Wt?Math.log2(Math.max(x.width,x.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?x.mipmaps.length:1}function y(P){let x=P.target;x.removeEventListener("dispose",y),N(x),x.isVideoTexture&&d.delete(x)}function T(P){let x=P.target;x.removeEventListener("dispose",T),w(x)}function N(P){let x=a.get(P);if(x.__webglInit===void 0)return;let B=P.source,ne=u.get(B);if(ne){let ue=ne[x.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&S(P),Object.keys(ne).length===0&&u.delete(B)}a.remove(P)}function S(P){let x=a.get(P);e.deleteTexture(x.__webglTexture);let B=P.source,ne=u.get(B);delete ne[x.__cacheKey],s.memory.textures--}function w(P){let x=a.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),a.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let ue=0;ue<x.__webglFramebuffer[ne].length;ue++)e.deleteFramebuffer(x.__webglFramebuffer[ne][ue]);else e.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)e.deleteFramebuffer(x.__webglFramebuffer[ne]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=P.textures;for(let ne=0,ue=B.length;ne<ue;ne++){let V=a.get(B[ne]);V.__webglTexture&&(e.deleteTexture(V.__webglTexture),s.memory.textures--),a.remove(B[ne])}a.remove(P)}let R=0;function C(){R=0}function L(){let P=R;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),R+=1,P}function I(P){let x=[];return x.push(P.wrapS),x.push(P.wrapT),x.push(P.wrapR||0),x.push(P.magFilter),x.push(P.minFilter),x.push(P.anisotropy),x.push(P.internalFormat),x.push(P.format),x.push(P.type),x.push(P.generateMipmaps),x.push(P.premultiplyAlpha),x.push(P.flipY),x.push(P.unpackAlignment),x.push(P.colorSpace),x.join()}function z(P,x){let B=a.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(B,P,x);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+x)}function O(P,x){let B=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){ee(B,P,x);return}i.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+x)}function $(P,x){let B=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){ee(B,P,x);return}i.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+x)}function q(P,x){let B=a.get(P);if(P.version>0&&B.__version!==P.version){de(B,P,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+x)}let Z={[An]:e.REPEAT,[wa]:e.CLAMP_TO_EDGE,[Ws]:e.MIRRORED_REPEAT},ve={[ti]:e.NEAREST,[tu]:e.NEAREST_MIPMAP_NEAREST,[er]:e.NEAREST_MIPMAP_LINEAR,[Wt]:e.LINEAR,[Qr]:e.LINEAR_MIPMAP_NEAREST,[Kt]:e.LINEAR_MIPMAP_LINEAR},Se={[nu]:e.NEVER,[du]:e.ALWAYS,[ru]:e.LESS,[Ac]:e.LEQUAL,[su]:e.EQUAL,[cu]:e.GEQUAL,[ou]:e.GREATER,[lu]:e.NOTEQUAL};function W(P,x){if(x.type===wi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Wt||x.magFilter===Qr||x.magFilter===er||x.magFilter===Kt||x.minFilter===Wt||x.minFilter===Qr||x.minFilter===er||x.minFilter===Kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,Z[x.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,Z[x.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,Z[x.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,ve[x.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,ve[x.minFilter]),x.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ti||x.minFilter!==er&&x.minFilter!==Kt||x.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||a.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),a.get(x).__currentAnisotropy=x.anisotropy}}}function k(P,x){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,x.addEventListener("dispose",y));let ne=x.source,ue=u.get(ne);ue===void 0&&(ue={},u.set(ne,ue));let V=I(x);if(V!==P.__cacheKey){ue[V]===void 0&&(ue[V]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ue[V].usedTimes++;let H=ue[P.__cacheKey];H!==void 0&&(ue[P.__cacheKey].usedTimes--,H.usedTimes===0&&S(x)),P.__cacheKey=V,P.__webglTexture=ue[V].texture}return B}function se(P,x,B){return Math.floor(Math.floor(P/B)/x)}function F(P,x,B,ne){let ue=P.updateRanges;if(ue.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,B,ne,x.data);else{ue.sort((he,ae)=>he.start-ae.start);let V=0;for(let he=1;he<ue.length;he++){let ae=ue[V],we=ue[he],Re=ae.start+ae.count,X=se(we.start,x.width,4),oe=se(ae.start,x.width,4);we.start<=Re+1&&X===oe&&se(we.start+we.count-1,x.width,4)===X?ae.count=Math.max(ae.count,we.start+we.count-ae.start):(++V,ue[V]=we)}ue.length=V+1;let H=e.getParameter(e.UNPACK_ROW_LENGTH),K=e.getParameter(e.UNPACK_SKIP_PIXELS),ge=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let he=0,ae=ue.length;he<ae;he++){let we=ue[he],Re=Math.floor(we.start/4),X=Math.ceil(we.count/4),oe=Re%x.width,xe=Math.floor(Re/x.width),D=X;e.pixelStorei(e.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(e.UNPACK_SKIP_ROWS,xe),i.texSubImage2D(e.TEXTURE_2D,0,oe,xe,D,1,B,ne,x.data)}P.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,H),e.pixelStorei(e.UNPACK_SKIP_PIXELS,K),e.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function ee(P,x,B){let ne=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=e.TEXTURE_3D);let ue=k(P,x),V=x.source;i.bindTexture(ne,P.__webglTexture,e.TEXTURE0+B);let H=a.get(V);if(V.version!==H.__version||ue===!0){i.activeTexture(e.TEXTURE0+B);let K=st.getPrimaries(st.workingColorSpace),ge=x.colorSpace===Ji?null:st.getPrimaries(x.colorSpace),he=x.colorSpace===Ji||K===ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ae=g(x.image,!1,n.maxTextureSize);ae=Me(x,ae);let we=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),X=v(x.internalFormat,we,Re,x.colorSpace,x.isVideoTexture);W(ne,x);let oe,xe=x.mipmaps,D=x.isVideoTexture!==!0,Q=H.__version===void 0||ue===!0,re=V.dataReady,le=M(x,ae);if(x.isDepthTexture)X=_(x.format===Un,x.type),Q&&(D?i.texStorage2D(e.TEXTURE_2D,1,X,ae.width,ae.height):i.texImage2D(e.TEXTURE_2D,0,X,ae.width,ae.height,0,we,Re,null));else if(x.isDataTexture)if(xe.length>0){D&&Q&&i.texStorage2D(e.TEXTURE_2D,le,X,xe[0].width,xe[0].height);for(let ie=0,te=xe.length;ie<te;ie++)oe=xe[ie],D?re&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,oe.width,oe.height,we,Re,oe.data):i.texImage2D(e.TEXTURE_2D,ie,X,oe.width,oe.height,0,we,Re,oe.data);x.generateMipmaps=!1}else D?(Q&&i.texStorage2D(e.TEXTURE_2D,le,X,ae.width,ae.height),re&&F(x,ae,we,Re)):i.texImage2D(e.TEXTURE_2D,0,X,ae.width,ae.height,0,we,Re,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&Q&&i.texStorage3D(e.TEXTURE_2D_ARRAY,le,X,xe[0].width,xe[0].height,ae.depth);for(let ie=0,te=xe.length;ie<te;ie++)if(oe=xe[ie],x.format!==mi)if(we!==null)if(D){if(re)if(x.layerUpdates.size>0){let j=jl(oe.width,oe.height,x.format,x.type);for(let be of x.layerUpdates){let Ce=oe.data.subarray(be*j/oe.data.BYTES_PER_ELEMENT,(be+1)*j/oe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,be,oe.width,oe.height,1,we,Ce)}x.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,oe.width,oe.height,ae.depth,we,oe.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,X,oe.width,oe.height,ae.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,oe.width,oe.height,ae.depth,we,Re,oe.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ie,X,oe.width,oe.height,ae.depth,0,we,Re,oe.data)}else{D&&Q&&i.texStorage2D(e.TEXTURE_2D,le,X,xe[0].width,xe[0].height);for(let ie=0,te=xe.length;ie<te;ie++)oe=xe[ie],x.format!==mi?we!==null?D?re&&i.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,oe.width,oe.height,we,oe.data):i.compressedTexImage2D(e.TEXTURE_2D,ie,X,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,oe.width,oe.height,we,Re,oe.data):i.texImage2D(e.TEXTURE_2D,ie,X,oe.width,oe.height,0,we,Re,oe.data)}else if(x.isDataArrayTexture)if(D){if(Q&&i.texStorage3D(e.TEXTURE_2D_ARRAY,le,X,ae.width,ae.height,ae.depth),re)if(x.layerUpdates.size>0){let ie=jl(ae.width,ae.height,x.format,x.type);for(let te of x.layerUpdates){let j=ae.data.subarray(te*ie/ae.data.BYTES_PER_ELEMENT,(te+1)*ie/ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,we,Re,j)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,Re,ae.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,X,ae.width,ae.height,ae.depth,0,we,Re,ae.data);else if(x.isData3DTexture)D?(Q&&i.texStorage3D(e.TEXTURE_3D,le,X,ae.width,ae.height,ae.depth),re&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,Re,ae.data)):i.texImage3D(e.TEXTURE_3D,0,X,ae.width,ae.height,ae.depth,0,we,Re,ae.data);else if(x.isFramebufferTexture){if(Q)if(D)i.texStorage2D(e.TEXTURE_2D,le,X,ae.width,ae.height);else{let ie=ae.width,te=ae.height;for(let j=0;j<le;j++)i.texImage2D(e.TEXTURE_2D,j,X,ie,te,0,we,Re,null),ie>>=1,te>>=1}}else if(xe.length>0){if(D&&Q){let ie=ze(xe[0]);i.texStorage2D(e.TEXTURE_2D,le,X,ie.width,ie.height)}for(let ie=0,te=xe.length;ie<te;ie++)oe=xe[ie],D?re&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,we,Re,oe):i.texImage2D(e.TEXTURE_2D,ie,X,we,Re,oe);x.generateMipmaps=!1}else if(D){if(Q){let ie=ze(ae);i.texStorage2D(e.TEXTURE_2D,le,X,ie.width,ie.height)}re&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,we,Re,ae)}else i.texImage2D(e.TEXTURE_2D,0,X,we,Re,ae);p(x)&&h(ne),H.__version=V.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function de(P,x,B){if(x.image.length!==6)return;let ne=k(P,x),ue=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+B);let V=a.get(ue);if(ue.version!==V.__version||ne===!0){i.activeTexture(e.TEXTURE0+B);let H=st.getPrimaries(st.workingColorSpace),K=x.colorSpace===Ji?null:st.getPrimaries(x.colorSpace),ge=x.colorSpace===Ji||H===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let he=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,we=[];for(let te=0;te<6;te++)!he&&!ae?we[te]=g(x.image[te],!0,n.maxCubemapSize):we[te]=ae?x.image[te].image:x.image[te],we[te]=Me(x,we[te]);let Re=we[0],X=r.convert(x.format,x.colorSpace),oe=r.convert(x.type),xe=v(x.internalFormat,X,oe,x.colorSpace),D=x.isVideoTexture!==!0,Q=V.__version===void 0||ne===!0,re=ue.dataReady,le=M(x,Re);W(e.TEXTURE_CUBE_MAP,x);let ie;if(he){D&&Q&&i.texStorage2D(e.TEXTURE_CUBE_MAP,le,xe,Re.width,Re.height);for(let te=0;te<6;te++){ie=we[te].mipmaps;for(let j=0;j<ie.length;j++){let be=ie[j];x.format!==mi?X!==null?D?re&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j,0,0,be.width,be.height,X,be.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j,xe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j,0,0,be.width,be.height,X,oe,be.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j,xe,be.width,be.height,0,X,oe,be.data)}}}else{if(ie=x.mipmaps,D&&Q){ie.length>0&&le++;let te=ze(we[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,le,xe,te.width,te.height)}for(let te=0;te<6;te++)if(ae){D?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,we[te].width,we[te].height,X,oe,we[te].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,xe,we[te].width,we[te].height,0,X,oe,we[te].data);for(let j=0;j<ie.length;j++){let be=ie[j].image[te].image;D?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j+1,0,0,be.width,be.height,X,oe,be.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j+1,xe,be.width,be.height,0,X,oe,be.data)}}else{D?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,X,oe,we[te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,xe,X,oe,we[te]);for(let j=0;j<ie.length;j++){let be=ie[j];D?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j+1,0,0,X,oe,be.image[te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,j+1,xe,X,oe,be.image[te])}}}p(x)&&h(e.TEXTURE_CUBE_MAP),V.__version=ue.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function pe(P,x,B,ne,ue,V){let H=r.convert(B.format,B.colorSpace),K=r.convert(B.type),ge=v(B.internalFormat,H,K,B.colorSpace),he=a.get(x),ae=a.get(B);if(ae.__renderTarget=x,!he.__hasExternalTextures){let we=Math.max(1,x.width>>V),Re=Math.max(1,x.height>>V);ue===e.TEXTURE_3D||ue===e.TEXTURE_2D_ARRAY?i.texImage3D(ue,V,ge,we,Re,x.depth,0,H,K,null):i.texImage2D(ue,V,ge,we,Re,0,H,K,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),Le(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,ue,ae.__webglTexture,0,Ue(x)):(ue===e.TEXTURE_2D||ue>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,ue,ae.__webglTexture,V),i.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(P,x,B){if(e.bindRenderbuffer(e.RENDERBUFFER,P),x.depthBuffer){let ne=x.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,V=_(x.stencilBuffer,ue),H=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=Ue(x);Le(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,K,V,x.width,x.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,K,V,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,V,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,H,e.RENDERBUFFER,P)}else{let ne=x.textures;for(let ue=0;ue<ne.length;ue++){let V=ne[ue],H=r.convert(V.format,V.colorSpace),K=r.convert(V.type),ge=v(V.internalFormat,H,K,V.colorSpace),he=Ue(x);B&&Le(x)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,he,ge,x.width,x.height):Le(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he,ge,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,ge,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(P,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=a.get(x.depthTexture);B.__renderTarget=x,(!B.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);let ne=B.__webglTexture,ue=Ue(x);if(x.depthTexture.format===Pn)Le(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0);else if(x.depthTexture.format===Un)Le(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ne(P){let x=a.get(P),B=P.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let ue=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),x.__depthDisposeCallback=ue}x.__boundDepthTexture=ne}if(P.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let ne=P.texture.mipmaps;ne&&ne.length>0?ye(x.__webglFramebuffer[0],P):ye(x.__webglFramebuffer,P)}else if(B){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=e.createRenderbuffer(),_e(x.__webglDepthbuffer[ne],P,!1);else{let ue=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,V)}}else{let ne=P.texture.mipmaps;if(ne&&ne.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),_e(x.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,V),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,V)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function U(P,x,B){let ne=a.get(P);x!==void 0&&pe(ne.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Ne(P)}function Pe(P){let x=P.texture,B=a.get(P),ne=a.get(x);P.addEventListener("dispose",T);let ue=P.textures,V=P.isWebGLCubeRenderTarget===!0,H=ue.length>1;if(H||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=x.version,s.memory.textures++),V){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let ge=0;ge<x.mipmaps.length;ge++)B.__webglFramebuffer[K][ge]=e.createFramebuffer()}else B.__webglFramebuffer[K]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)B.__webglFramebuffer[K]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(H)for(let K=0,ge=ue.length;K<ge;K++){let he=a.get(ue[K]);he.__webglTexture===void 0&&(he.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&Le(P)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<ue.length;K++){let ge=ue[K];B.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let he=r.convert(ge.format,ge.colorSpace),ae=r.convert(ge.type),we=v(ge.internalFormat,he,ae,ge.colorSpace,P.isXRRenderTarget===!0),Re=Ue(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,we,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,B.__webglColorRenderbuffer[K])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(B.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(V){i.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),W(e.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)pe(B.__webglFramebuffer[K][ge],P,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge);else pe(B.__webglFramebuffer[K],P,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(x)&&h(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(H){for(let K=0,ge=ue.length;K<ge;K++){let he=ue[K],ae=a.get(he),we=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(we,ae.__webglTexture),W(we,he),pe(B.__webglFramebuffer,P,he,e.COLOR_ATTACHMENT0+K,we,0),p(he)&&h(we)}i.unbindTexture()}else{let K=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(K,ne.__webglTexture),W(K,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)pe(B.__webglFramebuffer[ge],P,x,e.COLOR_ATTACHMENT0,K,ge);else pe(B.__webglFramebuffer,P,x,e.COLOR_ATTACHMENT0,K,0);p(x)&&h(K),i.unbindTexture()}P.depthBuffer&&Ne(P)}function Te(P){let x=P.textures;for(let B=0,ne=x.length;B<ne;B++){let ue=x[B];if(p(ue)){let V=E(P),H=a.get(ue).__webglTexture;i.bindTexture(V,H),h(V),i.unbindTexture()}}}let Ge=[],Ie=[];function qe(P){if(P.samples>0){if(Le(P)===!1){let x=P.textures,B=P.width,ne=P.height,ue=e.COLOR_BUFFER_BIT,V=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=a.get(P),K=x.length>1;if(K)for(let he=0;he<x.length;he++)i.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,H.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let ge=P.texture.mipmaps;ge&&ge.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let he=0;he<x.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=e.STENCIL_BUFFER_BIT)),K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,H.__webglColorRenderbuffer[he]);let ae=a.get(x[he]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0)}e.blitFramebuffer(0,0,B,ne,0,0,B,ne,ue,e.NEAREST),c===!0&&(Ge.length=0,Ie.length=0,Ge.push(e.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ge.push(V),Ie.push(V),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ie)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ge))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<x.length;he++){i.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,H.__webglColorRenderbuffer[he]);let ae=a.get(x[he]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,H.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let x=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function Ue(P){return Math.min(n.maxSamples,P.samples)}function Le(P){let x=a.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function me(P){let x=s.render.frame;d.get(P)!==x&&(d.set(P,x),P.update())}function Me(P,x){let B=P.colorSpace,ne=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==aa&&B!==Ji&&(st.getTransfer(B)===dt?(ne!==mi||ue!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=U,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Le}function k2(e,t){function i(a,n=Ji){let r,s=st.getTransfer(n);if(a===Ei)return e.UNSIGNED_BYTE;if(a===Ro)return e.UNSIGNED_SHORT_4_4_4_4;if(a===Co)return e.UNSIGNED_SHORT_5_5_5_1;if(a===yc)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===wc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===_c)return e.BYTE;if(a===xc)return e.SHORT;if(a===Rn)return e.UNSIGNED_SHORT;if(a===Ao)return e.INT;if(a===Ma)return e.UNSIGNED_INT;if(a===wi)return e.FLOAT;if(a===Dn)return e.HALF_FLOAT;if(a===Mc)return e.ALPHA;if(a===Sc)return e.RGB;if(a===mi)return e.RGBA;if(a===Pn)return e.DEPTH_COMPONENT;if(a===Un)return e.DEPTH_STENCIL;if(a===Sa)return e.RED;if(a===Po)return e.RED_INTEGER;if(a===Ec)return e.RG;if(a===Uo)return e.RG_INTEGER;if(a===Lo)return e.RGBA_INTEGER;if(a===Mr||a===Sr||a===Er||a===Tr)if(s===dt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(a===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(a===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Xs||a===js||a===Ys||a===qs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(a===Xs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===js)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Ys)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===qs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Ks||a===Zs||a===Js)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(a===Ks||a===Zs)return s===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(a===Js)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===$s||a===Qs||a===eo||a===to||a===io||a===ao||a===no||a===ro||a===so||a===oo||a===lo||a===co||a===fo||a===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(a===$s)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Qs)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===eo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===to)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===io)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===ao)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===no)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===ro)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===so)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===oo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===lo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===co)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===fo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===uo)return s===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===ho||a===po||a===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(a===ho)return s===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===go||a===bo||a===vo||a===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(a===go)return r.COMPRESSED_RED_RGTC1_EXT;if(a===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Cn?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:i}}var V2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,G2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:V2,fragmentShader:H2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Zc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},W2=class extends sn{constructor(e,t){super();let i=this,a=null,n=1,r=null,s="local-floor",o=1,c=null,l=null,d=null,f=null,u=null,m=null,b=typeof XRWebGLBinding<"u",g=new G2,p={},h=t.getContextAttributes(),E=null,v=null,_=[],M=[],y=new ct,T=null,N=new kt;N.viewport=new ut;let S=new kt;S.viewport=new ut;let w=[N,S],R=new ih,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ee=_[F];return ee===void 0&&(ee=new Ms,_[F]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(F){let ee=_[F];return ee===void 0&&(ee=new Ms,_[F]=ee),ee.getGripSpace()},this.getHand=function(F){let ee=_[F];return ee===void 0&&(ee=new Ms,_[F]=ee),ee.getHandSpace()};function I(F){let ee=M.indexOf(F.inputSource);if(ee===-1)return;let de=_[ee];de!==void 0&&(de.update(F.inputSource,F.frame,c||r),de.dispatchEvent({type:F.type,data:F.inputSource}))}function z(){a.removeEventListener("select",I),a.removeEventListener("selectstart",I),a.removeEventListener("selectend",I),a.removeEventListener("squeeze",I),a.removeEventListener("squeezestart",I),a.removeEventListener("squeezeend",I),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",O);for(let F=0;F<_.length;F++){let ee=M[F];ee!==null&&(M[F]=null,_[F].disconnect(ee))}C=null,L=null,g.reset();for(let F in p)delete p[F];e.setRenderTarget(E),u=null,f=null,d=null,a=null,v=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){n=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(F){if(a=F,a!==null){if(E=e.getRenderTarget(),a.addEventListener("select",I),a.addEventListener("selectstart",I),a.addEventListener("selectend",I),a.addEventListener("squeeze",I),a.addEventListener("squeezestart",I),a.addEventListener("squeezeend",I),a.addEventListener("end",z),a.addEventListener("inputsourceschange",O),h.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,de=null,pe=null;h.depth&&(pe=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=h.stencil?Un:Pn,de=h.stencil?Cn:Ma);let _e={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:n};d=this.getBinding(),f=d.createProjectionLayer(_e),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new gi(f.textureWidth,f.textureHeight,{format:mi,type:Ei,depthTexture:new qc(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:n};u=new XRWebGLLayer(a,t,ee),a.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new gi(u.framebufferWidth,u.framebufferHeight,{format:mi,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await a.requestReferenceSpace(s),se.setContext(a),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(F){for(let ee=0;ee<F.removed.length;ee++){let de=F.removed[ee],pe=M.indexOf(de);pe>=0&&(M[pe]=null,_[pe].disconnect(de))}for(let ee=0;ee<F.added.length;ee++){let de=F.added[ee],pe=M.indexOf(de);if(pe===-1){for(let ye=0;ye<_.length;ye++)if(ye>=M.length){M.push(de),pe=ye;break}else if(M[ye]===null){M[ye]=de,pe=ye;break}if(pe===-1)break}let _e=_[pe];_e&&_e.connect(de)}}let $=new G,q=new G;function Z(F,ee,de){$.setFromMatrixPosition(ee.matrixWorld),q.setFromMatrixPosition(de.matrixWorld);let pe=$.distanceTo(q),_e=ee.projectionMatrix.elements,ye=de.projectionMatrix.elements,Ne=_e[14]/(_e[10]-1),U=_e[14]/(_e[10]+1),Pe=(_e[9]+1)/_e[5],Te=(_e[9]-1)/_e[5],Ge=(_e[8]-1)/_e[0],Ie=(ye[8]+1)/ye[0],qe=Ne*Ge,Ue=Ne*Ie,Le=pe/(-Ge+Ie),me=Le*-Ge;if(ee.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(me),F.translateZ(Le),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),_e[10]===-1)F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Me=Ne+Le,ze=U+Le,P=qe-me,x=Ue+(pe-me),B=Pe*U/ze*Me,ne=Te*U/ze*Me;F.projectionMatrix.makePerspective(P,x,B,ne,Me,ze),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ve(F,ee){ee===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ee.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(a===null)return;let ee=F.near,de=F.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(de=g.depthFar)),R.near=S.near=N.near=ee,R.far=S.far=N.far=de,(C!==R.near||L!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,L=R.far),R.layers.mask=F.layers.mask|6,N.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let pe=F.parent,_e=R.cameras;ve(R,pe);for(let ye=0;ye<_e.length;ye++)ve(_e[ye],pe);_e.length===2?Z(R,N,S):R.projectionMatrix.copy(N.projectionMatrix),Se(F,R,pe)};function Se(F,ee,de){de===null?F.matrix.copy(ee.matrixWorld):(F.matrix.copy(de.matrixWorld),F.matrix.invert(),F.matrix.multiply(ee.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=wo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return o},this.setFoveation=function(F){o=F,f!==null&&(f.fixedFoveation=F),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(F){return p[F]};let W=null;function k(F,ee){if(l=ee.getViewerPose(c||r),m=ee,l!==null){let de=l.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let pe=!1;de.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let ye=0;ye<de.length;ye++){let Ne=de[ye],U=null;if(u!==null)U=u.getViewport(Ne);else{let Te=d.getViewSubImage(f,Ne);U=Te.viewport,ye===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let Pe=w[ye];Pe===void 0&&(Pe=new kt,Pe.layers.enable(ye),Pe.viewport=new ut,w[ye]=Pe),Pe.matrix.fromArray(Ne.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ne.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(U.x,U.y,U.width,U.height),ye===0&&(R.matrix.copy(Pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(Pe)}let _e=a.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let ye=d.getDepthInformation(de[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,a.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let ye=0;ye<de.length;ye++){let Ne=de[ye].camera;if(Ne){let U=p[Ne];U||(U=new Kc,p[Ne]=U);let Pe=d.getCameraImage(Ne);U.sourceTexture=Pe}}}}for(let de=0;de<_.length;de++){let pe=M[de],_e=_[de];pe!==null&&_e!==void 0&&_e.update(pe,ee,c||r)}W&&W(F,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let se=new rd;se.setAnimationLoop(k),this.setAnimationLoop=function(F){W=F},this.dispose=function(){}}},va=new na,X2=new $e;function j2(e,t){function i(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function a(p,h){h.color.getRGB(p.fogColor.value,Vc(e)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function n(p,h,E,v,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),u(p,h),h.isMeshPhysicalMaterial&&m(p,h,_)):h.isMeshMatcapMaterial?(r(p,h),b(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),g(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(s(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,E,v):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,i(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,i(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,i(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Xt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,i(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Xt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,i(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,i(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,i(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let E=t.get(h),v=E.envMap,_=E.envMapRotation;v&&(p.envMap.value=v,va.copy(_),va.x*=-1,va.y*=-1,va.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(va.y*=-1,va.z*=-1),p.envMapRotation.value.setFromMatrix4(X2.makeRotationFromEuler(va)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,i(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,i(h.aoMap,p.aoMapTransform))}function s(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,i(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,E,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*E,p.scale.value=v*.5,h.map&&(p.map.value=h.map,i(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,i(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,i(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,i(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,i(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,i(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,E){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,i(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,i(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,i(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,i(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,i(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,i(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,i(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,i(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,i(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,i(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,i(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,i(h.specularIntensityMap,p.specularIntensityMapTransform))}function b(p,h){h.matcap&&(p.matcap.value=h.matcap)}function g(p,h){let E=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:n}}function Y2(e,t,i,a){let n={},r={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,v){let _=v.program;a.uniformBlockBinding(E,_)}function l(E,v){let _=n[E.id];_===void 0&&(b(E),_=d(E),n[E.id]=_,E.addEventListener("dispose",p));let M=v.program;a.updateUBOMapping(E,M);let y=t.render.frame;r[E.id]!==y&&(u(E),r[E.id]=y)}function d(E){let v=f();E.__bindingPointIndex=v;let _=e.createBuffer(),M=E.__size,y=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,_),_}function f(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let v=n[E.id],_=E.uniforms,M=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let y=0,T=_.length;y<T;y++){let N=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,w=N.length;S<w;S++){let R=N[S];if(m(R,y,S,M)===!0){let C=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],I=0;for(let z=0;z<L.length;z++){let O=L[z],$=g(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,C+I,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,I),I+=$.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,C,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,v,_,M){let y=E.value,T=v+"_"+_;if(M[T]===void 0)return typeof y=="number"||typeof y=="boolean"?M[T]=y:M[T]=y.clone(),!0;{let N=M[T];if(typeof y=="number"||typeof y=="boolean"){if(N!==y)return M[T]=y,!0}else if(N.equals(y)===!1)return N.copy(y),!0}return!1}function b(E){let v=E.uniforms,_=0,M=16;for(let T=0,N=v.length;T<N;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,R=S.length;w<R;w++){let C=S[w],L=Array.isArray(C.value)?C.value:[C.value];for(let I=0,z=L.length;I<z;I++){let O=L[I],$=g(O),q=_%M,Z=q%$.boundary,ve=q+Z;_+=Z,ve!==0&&M-ve<$.storage&&(_+=M-ve),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=$.storage}}}let y=_%M;return y>0&&(_+=M-y),E.__size=_,E.__cache={},this}function g(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function p(E){let v=E.target;v.removeEventListener("dispose",p);let _=s.indexOf(v.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function h(){for(let E in n)e.deleteBuffer(n[E]);s=[],n={},r={}}return{bind:c,update:l,dispose:h}}var dd=class{constructor(e={}){let{canvas:t=uu(),context:i=null,depth:a=!0,stencil:n=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,h=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ea,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=Bt;let M=0,y=0,T=null,N=-1,S=null,w=new ut,R=new ut,C=null,L=new nt(0),I=0,z=t.width,O=t.height,$=1,q=null,Z=null,ve=new ut(0,0,z,O),Se=new ut(0,0,z,O),W=!1,k=new yt,se=!1,F=!1,ee=new $e,de=new G,pe=new ut,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ne(){return T===null?$:1}let U=i;function Pe(A,J){return t.getContext(A,J)}try{let A={alpha:!0,depth:a,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){let J="webgl2";if(U=Pe(J,A),U===null)throw Pe(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Te,Ge,Ie,qe,Ue,Le,me,Me,ze,P,x,B,ne,ue,V,H,K,ge,he,ae,we,Re,X,oe;function xe(){Te=new n1(U),Te.init(),Re=new k2(U,Te),Ge=new Jp(U,Te,e,Re),Ie=new O2(U,Te),Ge.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),qe=new o1(U),Ue=new E2,Le=new B2(U,Te,Ie,Ue,Ge,Re,qe),me=new Qp(v),Me=new a1(v),ze=new hh(U),X=new Kp(U,ze),P=new r1(U,ze,qe,X),x=new c1(U,P,ze,qe),he=new l1(U,Ge,Le),H=new $p(Ue),B=new S2(v,me,Me,Te,Ge,X,H),ne=new j2(v,Ue),ue=new A2,V=new I2(Te),ge=new qp(v,me,Me,Ie,x,u,o),K=new F2(v,x,Ge),oe=new Y2(U,qe,Ge,Ie),ae=new Zp(U,Te,qe),we=new s1(U,Te,qe),qe.programs=B.programs,v.capabilities=Ge,v.extensions=Te,v.properties=Ue,v.renderLists=ue,v.shadowMap=K,v.state=Ie,v.info=qe}xe();let D=new W2(v,U);this.xr=D,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(z,O,!1))},this.getSize=function(A){return A.set(z,O)},this.setSize=function(A,J,ce=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,O=J,t.width=Math.floor(A*$),t.height=Math.floor(J*$),ce===!0&&(t.style.width=A+"px",t.style.height=J+"px"),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(z*$,O*$).floor()},this.setDrawingBufferSize=function(A,J,ce){z=A,O=J,$=ce,t.width=Math.floor(A*ce),t.height=Math.floor(J*ce),this.setViewport(0,0,A,J)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(ve)},this.setViewport=function(A,J,ce,fe){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,J,ce,fe),Ie.viewport(w.copy(ve).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,J,ce,fe){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,J,ce,fe),Ie.scissor(R.copy(Se).multiplyScalar($).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(A){Ie.setScissorTest(W=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,ce=!0){let fe=0;if(A){let Y=!1;if(T!==null){let Ee=T.texture.format;Y=Ee===Lo||Ee===Uo||Ee===Po}if(Y){let Ee=T.texture.type,Oe=Ee===Ei||Ee===Ma||Ee===Rn||Ee===Cn||Ee===Ro||Ee===Co,ke=ge.getClearColor(),Ve=ge.getClearAlpha(),Ke=ke.r,Je=ke.g,Ze=ke.b;Oe?(m[0]=Ke,m[1]=Je,m[2]=Ze,m[3]=Ve,U.clearBufferuiv(U.COLOR,0,m)):(b[0]=Ke,b[1]=Je,b[2]=Ze,b[3]=Ve,U.clearBufferiv(U.COLOR,0,b))}else fe|=U.COLOR_BUFFER_BIT}J&&(fe|=U.DEPTH_BUFFER_BIT),ce&&(fe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ge.dispose(),ue.dispose(),V.dispose(),Ue.dispose(),me.dispose(),Me.dispose(),x.dispose(),X.dispose(),oe.dispose(),B.dispose(),D.dispose(),D.removeEventListener("sessionstart",je),D.removeEventListener("sessionend",Ae),tt.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function re(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=qe.autoReset,J=K.enabled,ce=K.autoUpdate,fe=K.needsUpdate,Y=K.type;xe(),qe.autoReset=A,K.enabled=J,K.autoUpdate=ce,K.needsUpdate=fe,K.type=Y}function le(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){let J=A.target;J.removeEventListener("dispose",ie),te(J)}function te(A){j(A),Ue.remove(A)}function j(A){let J=Ue.get(A).programs;J!==void 0&&(J.forEach(function(ce){B.releaseProgram(ce)}),A.isShaderMaterial&&B.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,ce,fe,Y,Ee){J===null&&(J=_e);let Oe=Y.isMesh&&Y.matrixWorld.determinant()<0,ke=qr(A,J,ce,fe,Y);Ie.setMaterial(fe,Oe);let Ve=ce.index,Ke=1;if(fe.wireframe===!0){if(Ve=P.getWireframeAttribute(ce),Ve===void 0)return;Ke=2}let Je=ce.drawRange,Ze=ce.attributes.position,rt=Je.start*Ke,pt=(Je.start+Je.count)*Ke;Ee!==null&&(rt=Math.max(rt,Ee.start*Ke),pt=Math.min(pt,(Ee.start+Ee.count)*Ke)),Ve!==null?(rt=Math.max(rt,0),pt=Math.min(pt,Ve.count)):Ze!=null&&(rt=Math.max(rt,0),pt=Math.min(pt,Ze.count));let bt=pt-rt;if(bt<0||bt===1/0)return;X.setup(Y,fe,ke,ce,Ve);let _t,mt=ae;if(Ve!==null&&(_t=ze.get(Ve),mt=we,mt.setIndex(_t)),Y.isMesh)fe.wireframe===!0?(Ie.setLineWidth(fe.wireframeLinewidth*Ne()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(Y.isLine){let We=fe.linewidth;We===void 0&&(We=1),Ie.setLineWidth(We*Ne()),Y.isLineSegments?mt.setMode(U.LINES):Y.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else Y.isPoints?mt.setMode(U.POINTS):Y.isSprite&&mt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)In("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let We=Y._multiDrawStarts,zt=Y._multiDrawCounts,Pi=Y._multiDrawCount,ci=Ve?ze.get(Ve).bytesPerElement:1,La=Ue.get(fe).currentProgram.getUniforms();for(let $t=0;$t<Pi;$t++)La.setValue(U,"_gl_DrawID",$t),mt.render(We[$t]/ci,zt[$t])}else if(Y.isInstancedMesh)mt.renderInstances(rt,bt,Y.count);else if(ce.isInstancedBufferGeometry){let We=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,zt=Math.min(ce.instanceCount,We);mt.renderInstances(rt,bt,zt)}else mt.render(rt,bt)};function be(A,J,ce){A.transparent===!0&&A.side===gt&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,Jt(A,J,ce),A.side=ia,A.needsUpdate=!0,Jt(A,J,ce),A.side=gt):Jt(A,J,ce)}this.compile=function(A,J,ce=null){ce===null&&(ce=A),p=V.get(ce),p.init(J),E.push(p),ce.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),A!==ce&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let fe=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let Oe=0;Oe<Ee.length;Oe++){let ke=Ee[Oe];be(ke,ce,Y),fe.add(ke)}else be(Ee,ce,Y),fe.add(Ee)}),p=E.pop(),fe},this.compileAsync=function(A,J,ce=null){let fe=this.compile(A,J,ce);return new Promise(Y=>{function Ee(){if(fe.forEach(function(Oe){Ue.get(Oe).currentProgram.isReady()&&fe.delete(Oe)}),fe.size===0){Y(A);return}setTimeout(Ee,10)}Te.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ce=null;function Fe(A){Ce&&Ce(A)}function je(){tt.stop()}function Ae(){tt.start()}let tt=new rd;tt.setAnimationLoop(Fe),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(A){Ce=A,D.setAnimationLoop(A),A===null?tt.stop():tt.start()},D.addEventListener("sessionstart",je),D.addEventListener("sessionend",Ae),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(J),J=D.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,J,T),p=V.get(A,E.length),p.init(J),E.push(p),ee.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k.setFromProjectionMatrix(ee,Mi,J.reversedDepth),F=this.localClippingEnabled,se=H.init(this.clippingPlanes,F),g=ue.get(A,h.length),g.init(),h.push(g),D.enabled===!0&&D.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&Ye(Ee,J,-1/0,v.sortObjects)}Ye(A,J,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(q,Z),ye=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,ye&&ge.addToRenderList(g,A),this.info.render.frame++,se===!0&&H.beginShadows();let ce=p.state.shadowsArray;K.render(ce,A,J),se===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=g.opaque,Y=g.transmissive;if(p.setupLights(),J.isArrayCamera){let Ee=J.cameras;if(Y.length>0)for(let Oe=0,ke=Ee.length;Oe<ke;Oe++){let Ve=Ee[Oe];it(fe,Y,A,Ve)}ye&&ge.render(A);for(let Oe=0,ke=Ee.length;Oe<ke;Oe++){let Ve=Ee[Oe];lt(g,A,Ve,Ve.viewport)}}else Y.length>0&&it(fe,Y,A,J),ye&&ge.render(A),lt(g,A,J);T!==null&&y===0&&(Le.updateMultisampleRenderTarget(T),Le.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(v,A,J),X.resetDefaultState(),N=-1,S=null,E.pop(),E.length>0?(p=E[E.length-1],se===!0&&H.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,h.pop(),h.length>0?g=h[h.length-1]:g=null};function Ye(A,J,ce,fe){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)ce=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||k.intersectsSprite(A)){fe&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let Ee=x.update(A),Oe=A.material;Oe.visible&&g.push(A,Ee,Oe,ce,pe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||k.intersectsObject(A))){let Ee=x.update(A),Oe=A.material;if(fe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),pe.copy(Ee.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(Oe)){let ke=Ee.groups;for(let Ve=0,Ke=ke.length;Ve<Ke;Ve++){let Je=ke[Ve],Ze=Oe[Je.materialIndex];Ze&&Ze.visible&&g.push(A,Ee,Ze,ce,pe.z,Je)}}else Oe.visible&&g.push(A,Ee,Oe,ce,pe.z,null)}}let Y=A.children;for(let Ee=0,Oe=Y.length;Ee<Oe;Ee++)Ye(Y[Ee],J,ce,fe)}function lt(A,J,ce,fe){let Y=A.opaque,Ee=A.transmissive,Oe=A.transparent;p.setupLightsView(ce),se===!0&&H.setGlobalState(v.clippingPlanes,ce),fe&&Ie.viewport(w.copy(fe)),Y.length>0&&Vt(Y,J,ce),Ee.length>0&&Vt(Ee,J,ce),Oe.length>0&&Vt(Oe,J,ce),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function it(A,J,ce,fe){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[fe.id]===void 0&&(p.state.transmissionRenderTarget[fe.id]=new gi(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Dn:Ei,minFilter:Kt,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let Y=p.state.transmissionRenderTarget[fe.id],Ee=fe.viewport||w;Y.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);let Oe=v.getRenderTarget(),ke=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(Y),v.getClearColor(L),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),ye&&ge.render(ce);let Ke=v.toneMapping;v.toneMapping=ea;let Je=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),p.setupLightsView(fe),se===!0&&H.setGlobalState(v.clippingPlanes,fe),Vt(A,ce,fe),Le.updateMultisampleRenderTarget(Y),Le.updateRenderTargetMipmap(Y),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let rt=0,pt=J.length;rt<pt;rt++){let bt=J[rt],_t=bt.object,mt=bt.geometry,We=bt.material,zt=bt.group;if(We.side===gt&&_t.layers.test(fe.layers)){let Pi=We.side;We.side=Xt,We.needsUpdate=!0,Ci(_t,ce,fe,mt,We,zt),We.side=Pi,We.needsUpdate=!0,Ze=!0}}Ze===!0&&(Le.updateMultisampleRenderTarget(Y),Le.updateRenderTargetMipmap(Y))}v.setRenderTarget(Oe,ke,Ve),v.setClearColor(L,I),Je!==void 0&&(fe.viewport=Je),v.toneMapping=Ke}function Vt(A,J,ce){let fe=J.isScene===!0?J.overrideMaterial:null;for(let Y=0,Ee=A.length;Y<Ee;Y++){let Oe=A[Y],ke=Oe.object,Ve=Oe.geometry,Ke=Oe.group,Je=Oe.material;Je.allowOverride===!0&&fe!==null&&(Je=fe),ke.layers.test(ce.layers)&&Ci(ke,J,ce,Ve,Je,Ke)}}function Ci(A,J,ce,fe,Y,Ee){A.onBeforeRender(v,J,ce,fe,Y,Ee),A.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(v,J,ce,fe,A,Ee),Y.transparent===!0&&Y.side===gt&&Y.forceSinglePass===!1?(Y.side=Xt,Y.needsUpdate=!0,v.renderBufferDirect(ce,J,fe,Y,A,Ee),Y.side=ia,Y.needsUpdate=!0,v.renderBufferDirect(ce,J,fe,Y,A,Ee),Y.side=gt):v.renderBufferDirect(ce,J,fe,Y,A,Ee),A.onAfterRender(v,J,ce,fe,Y,Ee)}function Jt(A,J,ce){J.isScene!==!0&&(J=_e);let fe=Ue.get(A),Y=p.state.lights,Ee=p.state.shadowsArray,Oe=Y.state.version,ke=B.getParameters(A,Y.state,Ee,J,ce),Ve=B.getProgramCacheKey(ke),Ke=fe.programs;fe.environment=A.isMeshStandardMaterial?J.environment:null,fe.fog=J.fog,fe.envMap=(A.isMeshStandardMaterial?Me:me).get(A.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",ie),Ke=new Map,fe.programs=Ke);let Je=Ke.get(Ve);if(Je!==void 0){if(fe.currentProgram===Je&&fe.lightsStateVersion===Oe)return Zn(A,ke),Je}else ke.uniforms=B.getUniforms(A),A.onBeforeCompile(ke,v),Je=B.acquireProgram(ke,Ve),Ke.set(Ve,Je),fe.uniforms=ke.uniforms;let Ze=fe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=H.uniform),Zn(A,ke),fe.needsLights=cf(A),fe.lightsStateVersion=Oe,fe.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),fe.currentProgram=Je,fe.uniformsList=null,Je}function Kn(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Zn(A,J){let ce=Ue.get(A);ce.outputColorSpace=J.outputColorSpace,ce.batching=J.batching,ce.batchingColor=J.batchingColor,ce.instancing=J.instancing,ce.instancingColor=J.instancingColor,ce.instancingMorph=J.instancingMorph,ce.skinning=J.skinning,ce.morphTargets=J.morphTargets,ce.morphNormals=J.morphNormals,ce.morphColors=J.morphColors,ce.morphTargetsCount=J.morphTargetsCount,ce.numClippingPlanes=J.numClippingPlanes,ce.numIntersection=J.numClipIntersection,ce.vertexAlphas=J.vertexAlphas,ce.vertexTangents=J.vertexTangents,ce.toneMapping=J.toneMapping}function qr(A,J,ce,fe,Y){J.isScene!==!0&&(J=_e),Le.resetTextureUnits();let Ee=J.fog,Oe=fe.isMeshStandardMaterial?J.environment:null,ke=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:aa,Ve=(fe.isMeshStandardMaterial?Me:me).get(fe.envMap||Oe),Ke=fe.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Je=!!ce.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Ze=!!ce.morphAttributes.position,rt=!!ce.morphAttributes.normal,pt=!!ce.morphAttributes.color,bt=ea;fe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(bt=v.toneMapping);let _t=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,mt=_t!==void 0?_t.length:0,We=Ue.get(fe),zt=p.state.lights;if(se===!0&&(F===!0||A!==S)){let Ot=A===S&&fe.id===N;H.setState(fe,A,Ot)}let Pi=!1;fe.version===We.__version?(We.needsLights&&We.lightsStateVersion!==zt.state.version||We.outputColorSpace!==ke||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==Ve||fe.fog===!0&&We.fog!==Ee||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==H.numPlanes||We.numIntersection!==H.numIntersection)||We.vertexAlphas!==Ke||We.vertexTangents!==Je||We.morphTargets!==Ze||We.morphNormals!==rt||We.morphColors!==pt||We.toneMapping!==bt||We.morphTargetsCount!==mt)&&(Pi=!0):(Pi=!0,We.__version=fe.version);let ci=We.currentProgram;Pi===!0&&(ci=Jt(fe,J,Y));let La=!1,$t=!1,mn=!1,xt=ci.getUniforms(),ai=We.uniforms;if(Ie.useProgram(ci.program)&&(La=!0,$t=!0,mn=!0),fe.id!==N&&(N=fe.id,$t=!0),La||S!==A){Ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",A.projectionMatrix),xt.setValue(U,"viewMatrix",A.matrixWorldInverse);let Ot=xt.map.cameraPosition;Ot!==void 0&&Ot.setValue(U,de.setFromMatrixPosition(A.matrixWorld)),Ge.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&xt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,$t=!0,mn=!0)}if(Y.isSkinnedMesh){xt.setOptional(U,Y,"bindMatrix"),xt.setOptional(U,Y,"bindMatrixInverse");let Ot=Y.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),xt.setValue(U,"boneTexture",Ot.boneTexture,Le))}Y.isBatchedMesh&&(xt.setOptional(U,Y,"batchingTexture"),xt.setValue(U,"batchingTexture",Y._matricesTexture,Le),xt.setOptional(U,Y,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",Y._indirectTexture,Le),xt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",Y._colorsTexture,Le));let ni=ce.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&he.update(Y,ce,ci),($t||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,xt.setValue(U,"receiveShadow",Y.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(ai.envMap.value=Ve,ai.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&J.environment!==null&&(ai.envMapIntensity.value=J.environmentIntensity),$t&&(xt.setValue(U,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&lf(ai,mn),Ee&&fe.fog===!0&&ne.refreshFogUniforms(ai,Ee),ne.refreshMaterialUniforms(ai,fe,$,O,p.state.transmissionRenderTarget[A.id]),Cr.upload(U,Kn(We),ai,Le)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Cr.upload(U,Kn(We),ai,Le),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&xt.setValue(U,"center",Y.center),xt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),xt.setValue(U,"normalMatrix",Y.normalMatrix),xt.setValue(U,"modelMatrix",Y.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Ot=fe.uniformsGroups;for(let di=0,Kr=Ot.length;di<Kr;di++){let ua=Ot[di];oe.update(ua,ci),oe.bind(ua,ci)}}return ci}function lf(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function cf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,J,ce){let fe=Ue.get(A);fe.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=J,Ue.get(A.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ce,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){let ce=Ue.get(A);ce.__webglFramebuffer=J,ce.__useDefaultFramebuffer=J===void 0};let df=U.createFramebuffer();this.setRenderTarget=function(A,J=0,ce=0){T=A,M=J,y=ce;let fe=!0,Y=null,Ee=!1,Oe=!1;if(A){let ke=Ue.get(A);if(ke.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(U.FRAMEBUFFER,null),fe=!1;else if(ke.__webglFramebuffer===void 0)Le.setupRenderTarget(A);else if(ke.__hasExternalTextures)Le.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(ke.__boundDepthTexture!==Je){if(Je!==null&&Ue.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Oe=!0);let Ke=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[J])?Y=Ke[J][ce]:Y=Ke[J],Ee=!0):A.samples>0&&Le.useMultisampledRTT(A)===!1?Y=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[ce]:Y=Ke,w.copy(A.viewport),R.copy(A.scissor),C=A.scissorTest}else w.copy(ve).multiplyScalar($).floor(),R.copy(Se).multiplyScalar($).floor(),C=W;if(ce!==0&&(Y=df),Ie.bindFramebuffer(U.FRAMEBUFFER,Y)&&fe&&Ie.drawBuffers(A,Y),Ie.viewport(w),Ie.scissor(R),Ie.setScissorTest(C),Ee){let ke=Ue.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+J,ke.__webglTexture,ce)}else if(Oe){let ke=J;for(let Ve=0;Ve<A.textures.length;Ve++){let Ke=Ue.get(A.textures[Ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ve,Ke.__webglTexture,ce,ke)}}else if(A!==null&&ce!==0){let ke=Ue.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,ce)}N=-1},this.readRenderTargetPixels=function(A,J,ce,fe,Y,Ee,Oe,ke=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){Ie.bindFramebuffer(U.FRAMEBUFFER,Ve);try{let Ke=A.textures[ke],Je=Ke.format,Ze=Ke.type;if(!Ge.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-fe&&ce>=0&&ce<=A.height-Y&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(J,ce,fe,Y,Re.convert(Je),Re.convert(Ze),Ee))}finally{let Ke=T!==null?Ue.get(T).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,J,ce,fe,Y,Ee,Oe,ke=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(J>=0&&J<=A.width-fe&&ce>=0&&ce<=A.height-Y){Ie.bindFramebuffer(U.FRAMEBUFFER,Ve);let Ke=A.textures[ke],Je=Ke.format,Ze=Ke.type;if(!Ge.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.bufferData(U.PIXEL_PACK_BUFFER,Ee.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(J,ce,fe,Y,Re.convert(Je),Re.convert(Ze),0);let pt=T!==null?Ue.get(T).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,pt);let bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hu(U,bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ee),U.deleteBuffer(rt),U.deleteSync(bt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,ce=0){let fe=Math.pow(2,-ce),Y=Math.floor(A.image.width*fe),Ee=Math.floor(A.image.height*fe),Oe=J!==null?J.x:0,ke=J!==null?J.y:0;Le.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,ce,0,0,Oe,ke,Y,Ee),Ie.unbindTexture()};let ff=U.createFramebuffer(),uf=U.createFramebuffer();this.copyTextureToTexture=function(A,J,ce=null,fe=null,Y=0,Ee=null){Ee===null&&(Y!==0?(In("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=Y,Y=0):Ee=0);let Oe,ke,Ve,Ke,Je,Ze,rt,pt,bt,_t=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ce!==null)Oe=ce.max.x-ce.min.x,ke=ce.max.y-ce.min.y,Ve=ce.isBox3?ce.max.z-ce.min.z:1,Ke=ce.min.x,Je=ce.min.y,Ze=ce.isBox3?ce.min.z:0;else{let ni=Math.pow(2,-Y);Oe=Math.floor(_t.width*ni),ke=Math.floor(_t.height*ni),A.isDataArrayTexture?Ve=_t.depth:A.isData3DTexture?Ve=Math.floor(_t.depth*ni):Ve=1,Ke=0,Je=0,Ze=0}fe!==null?(rt=fe.x,pt=fe.y,bt=fe.z):(rt=0,pt=0,bt=0);let mt=Re.convert(J.format),We=Re.convert(J.type),zt;J.isData3DTexture?(Le.setTexture3D(J,0),zt=U.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Le.setTexture2DArray(J,0),zt=U.TEXTURE_2D_ARRAY):(Le.setTexture2D(J,0),zt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,J.unpackAlignment);let Pi=U.getParameter(U.UNPACK_ROW_LENGTH),ci=U.getParameter(U.UNPACK_IMAGE_HEIGHT),La=U.getParameter(U.UNPACK_SKIP_PIXELS),$t=U.getParameter(U.UNPACK_SKIP_ROWS),mn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,Je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);let xt=A.isDataArrayTexture||A.isData3DTexture,ai=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let ni=Ue.get(A),Ot=Ue.get(J),di=Ue.get(ni.__renderTarget),Kr=Ue.get(Ot.__renderTarget);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,di.__webglFramebuffer),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let ua=0;ua<Ve;ua++)xt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,Y,Ze+ua),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(J).__webglTexture,Ee,bt+ua)),U.blitFramebuffer(Ke,Je,Oe,ke,rt,pt,Oe,ke,U.DEPTH_BUFFER_BIT,U.NEAREST);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ue.has(A)){let ni=Ue.get(A),Ot=Ue.get(J);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,ff),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,uf);for(let di=0;di<Ve;di++)xt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ni.__webglTexture,Y,Ze+di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ni.__webglTexture,Y),ai?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,Ee,bt+di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,Ee),Y!==0?U.blitFramebuffer(Ke,Je,Oe,ke,rt,pt,Oe,ke,U.COLOR_BUFFER_BIT,U.NEAREST):ai?U.copyTexSubImage3D(zt,Ee,rt,pt,bt+di,Ke,Je,Oe,ke):U.copyTexSubImage2D(zt,Ee,rt,pt,Ke,Je,Oe,ke);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ai?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(zt,Ee,rt,pt,bt,Oe,ke,Ve,mt,We,_t.data):J.isCompressedArrayTexture?U.compressedTexSubImage3D(zt,Ee,rt,pt,bt,Oe,ke,Ve,mt,_t.data):U.texSubImage3D(zt,Ee,rt,pt,bt,Oe,ke,Ve,mt,We,_t):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ee,rt,pt,Oe,ke,mt,We,_t.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ee,rt,pt,_t.width,_t.height,mt,_t.data):U.texSubImage2D(U.TEXTURE_2D,Ee,rt,pt,Oe,ke,mt,We,_t);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ci),U.pixelStorei(U.UNPACK_SKIP_PIXELS,La),U.pixelStorei(U.UNPACK_SKIP_ROWS,$t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,mn),Ee===0&&J.generateMipmaps&&U.generateMipmap(zt),Ie.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&Le.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Le.setTextureCube(A,0):A.isData3DTexture?Le.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Le.setTexture2DArray(A,0):Le.setTexture2D(A,0),Ie.unbindTexture()},this.resetState=function(){M=0,y=0,T=null,Ie.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var q2={5121:Uint8Array,5123:Uint16Array,5126:Float32Array},K2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Z2={POSITION:"position",COLOR_0:"color",TEXCOORD_0:"uv"};function ko(e){let t=new DataView(e).getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,t))),a=28+t,n=new $i,r=new WeakMap,s=i.materials.map(c=>new ra({name:c.name,color:new nt().fromArray(c.pbrMetallicRoughness.baseColorFactor)}));function o(c){let l=i.accessors[c],d=i.bufferViews[l.bufferView],f=q2[l.componentType],u=K2[l.type],m=d.byteStride?d.byteStride/f.BYTES_PER_ELEMENT:u;if(!u||l.byteOffset||d.byteLength!==m*f.BYTES_PER_ELEMENT*l.count)throw Error("Unexpected attribute layout");let b=new f(e,a+(d.byteOffset||0),m*l.count);return m===u?new Be(b,u,!!l.normalized):new jc(new Xc(b,m),u,0,!!l.normalized)}return i.meshes.forEach((c,l)=>c.primitives.forEach((d,f)=>{let u=new ot;for(let[g,p]of Object.entries(d.attributes))u.setAttribute(Z2[g]||g.toLowerCase(),o(p));u.setIndex(o(d.indices));let m=i.accessors[d.attributes.POSITION];u.boundingBox=new It(new G().fromArray(m.min),new G().fromArray(m.max)),u.boundingSphere=u.boundingBox.getBoundingSphere(new Ea);let b=new vt(u,s[d.material]);r.set(b,{meshes:l,primitives:f}),n.add(b)})),{scene:n,parser:{json:i,associations:r}}}function fd(e){let t=new Map,i=(n,r,s)=>[n,r,s].map(o=>Math.round(o*250)).join("/");function a({position:n,indices:r},s,o){for(let c=0;c<r.length;c+=3){let l=3*r[c],d=3*r[c+1],f=3*r[c+2];if(n[d+1]>n[l+1]?[l,d,f]=[f,l,d]:n[l+1]>n[f+1]&&([l,d,f]=[d,f,l]),n[d+1]!==n[l+1]||n[f+1]-n[l+1]<6)continue;let u=n[d]-n[l],m=n[d+2]-n[l+2],b=u*u+m*m;(s?Math.abs(b-.77*.77)>6e-4:b<1.21||b>10)||o(n[l],n[l+1],n[l+2],u,m,n[f+1])}}for(let n of e)a(n,!1,(r,s,o,c,l,d)=>{t.set(i(r,s,o),{dx:c,dz:l,top:d,x:r,z:o})});return function(r){let s=new Map,o=.13;if(a(r,!0,(d,f,u,m,b,g)=>{let p=m/.77,h=b/.77,E=d+o*p,v=u+o*h,_=t.get(i(E,f,v));for(let N=-1;!_&&N<=1;++N)for(let S=-1;!_&&S<=1;++S)_=t.get(i(E+.004*N,f,v+.004*S));if(!_||Math.hypot(E-_.x,v-_.z)>.001)return;let M=p*_.dx+h*_.dz,y=h*_.dx-p*_.dz;if(y<1||Math.abs(M-.64)>.01)return;let T=[M,y,Math.min(g,_.top)];for(let N of[f,g])s.set(i(d,N,u),[-o,...T]),s.set(i(d+m,N,u+b),[.77-o,...T])}),!s.size)return null;let c=r.position,l=new Float32Array(4*c.length/3);for(let d=0;d<c.length;d+=3){let f=s.get(i(c[d],c[d+1],c[d+2]));f&&l.set(f,4*d/3)}return l}}var oi={west:-1e3,north:-1120,width:2e3,height:2200,scale:.8},{west:J2,north:$2,width:Q2,height:em,scale:zr}=oi,li=Q2*zr,Ai=em*zr,Ra=(e,t)=>Math.round((e-J2)*zr)+li*Math.round((t-$2)*zr);function sa(e,t,i,a,n,r,s){let o=e*i+t*a;return o>=r&&o<=s&&Math.abs(e*a-t*i)<=n}function ud(e,t){if(e>=-371.85&&e<=-368.15&&t>=33&&t<=130)return am;if(t<0){let s=e+530.728,o=t+135.555,c=.983138*s-.182864*o;if(c>=6.7&&c<=18.8&&Math.abs(.182864*s+.983138*o)<1.55)return gd;if(sa(e+228.9815,t+226.827,.32875218,-.94441622,1.77,-16.1,16.7))return tm;let l=e+376.721,d=t+195.237;return .439618*l+.898185*d>-12&&.439618*l+.898185*d<8&&Math.abs(.898185*l-.439618*d)<1.2?im:null}if(t>=516.5&&t<=598.1){let s=Math.max(0,Math.min(t-518.98,19.8)),o=Math.max(0,Math.min(1,(t-560)/18.56)),c=-437.51-s*.081+3.92*o-Math.max(0,t-578.56)*.1318;if(Math.abs(e-c)<1.35||t>=551&&t<=561&&e>=-442.45&&e<=-437.9)return hd}if(e>=-46&&e<=62&&t>=26&&t<=134){let s=.951056516*(e-25)-.309016994*(t-78.2),o=-.309016994*(e-25)-.951056516*(t-78.2);if(s>=-64.4&&s<=36.4&&Math.abs(o)<=1.54||o>=15.5&&o<=47&&Math.abs(s+2.05)<=1.12||o>=-47&&o<=-14&&Math.abs(s+.55)<=1.12)return om}if(e>=35&&e<52&&sa(e-41.616873,t-156.970632,.282517,.9592623,1.46,-9.87,17.46))return nm;if(e>397&&e<405&&sa(e-401.09,t-118.45,.12277,-.99243,1.65,-6.3,6.3))return sm;if(e>271&&e<295&&sa(e-284.70717,t-388.2303,-.72412257,-.6896713,2.7,-8.85,12.14))return rm;if(e>=-656&&e<=-544&&t>=435&&t<=583)return sa(e+557.61039,t-441.18358,-.905802,-.423701,1.91,-12.52,4.45)?lm:sa(e+611.35754,t-470.34574,.919093,.39404,1.65,-7.4,5.75)||sa(e+637.86759,t-518.62281,.997405,.072,1.48,-11.2,6.45)||sa(e+642.93517,t-579.56207,.9982,.05998,1.04,-8.1,4.3)?cm:null;if(e<-518||e>-493||t<261||t>285)return null;let i=e+471.8274,a=t-242.3993,n=-.63174296*i+.77517794*a,r=-.77517794*i-.63174296*a;return n>=33.5&&n<45&&r>=2.88&&r<=10.5||n>=45&&n<=53.25&&r>=.95&&r<=12&&(n-48.84)**2+(r-4.365)**2>.8**2?pd:null}var hd={low:30.58,high:32.08},gd={low:45.5,high:47.5},tm={low:46.12,high:47.46},im={low:45.5,high:47.1},am={low:41.84,high:42.62},pd={low:33.25,high:35.35},nm={low:34.02,high:35.94},rm={low:30.4,high:33.25},sm={low:36.25,high:38.2},om={low:37.4,high:38.55},lm={low:31.5,high:32.65},cm={low:30.5,high:32.25},Ho=1/Math.hypot(1,.125),md=[1099,1039.5,980,920.5,861,801.5,727,648].flatMap((e,t)=>Array.from({length:t<6?3:4},(i,a)=>(1117-e)/(15*Ho)+.3*a)),Vo=43+18*4.2/26;function dm(e,t){let i=e-128.14,a=t-148.82,n=(.125*i+a)*Ho,r=(i-.125*a)*Ho;if(n>=-.75&&n<=md[25]+1.49&&Math.abs(r)<.8){let s=0;for(;s<26&&n>=md[s];)s++;return 43.021+s*4.179/26}if(t>181.13&&t<182.58&&e>=132.1&&e<133.75)return 47.2;if(!(t<148.44||t>213.96)){if(e>=133.66&&e<134.85)return 47.2;if(t>=183.14&&e>=130.49&&e<131.23)return Vo;if(e>=131.23&&e<133.66&&(t>183.18&&t<185.5||t>200.6&&t<203.38)){let s=Math.min(8,Math.floor((e-131.23)/.3)+1);return Vo+(47.2-Vo)*s/8}if(e>=134.85&&e<140.62&&(t>151.16&&t<152.7||t>186.48&&t<192.53&&Math.abs(t-189.505)>.27||t>200.74&&t<203.68&&Math.abs(t-202.21)>.27))return 47.2+Math.min(18,Math.floor((e-134.85)/.3)+1)/6}}function fm(e,t,i){if(i<=48.95&&t>137.91&&t<139.34&&e>123.5&&e<133.9)return 43.035;if(e>132.6&&e<133.9&&t>=125.06&&(t<132.27||i<=48.95)){if(t<130.5)return 45.625+Math.ceil((130.5-t)/.34)*2.585/16;if(t<132.11)return 45.625;if(t<139.4)return 43.035+Math.max(0,Math.ceil((137.55-t)/.34))*2.59/16}if(t>123.09&&t<125.06&&e>130.34&&e<133.91)return 48.21;if(e>130.34&&e<131.58&&t>=125.06&&t<147.57)return t<=128.73?48.21:t<132.27?48.21+Math.ceil((t-128.73)/.295)*1.99/12:50.2;if(t>146.13&&t<147.57&&e>=131.58&&e<146.22)return 50.2}var bd=e=>{let t=(a,n)=>{if(a>123.5&&a<128.8&&n<-146.67&&n>=-148.09)return 44.5;if(a>126.9&&a<140.63&&n<-148&&n>-214){let r=dm(a,-n);if(r!==void 0)return r+1.5}return a>=-324&&a<=-279.3&&Math.abs(n+70.98-.019*(a+300))<.72?40.68+Math.max(0,Math.min(.82,(-a-303)*.046)):(e[Ra(a,n)]||174)+1.5},i=(a,n,r=1/0)=>{if(a>123.5&&a<146.23&&n<-123&&n>-148){let o=fm(a,-n,r);if(o!==void 0)return o+1.5}let s=r<=gd.high&&ud(a,n);return s&&r<=s.high?s.low:t(a,n)};return i.ceiling=(a,n,r)=>{if(a>123.5&&a<133.9&&n<-137.91&&n>-139.34&&r<=48.95||a>132.6&&a<133.9&&n<=-132.27&&n>-139.4&&r<=48.95)return 48.95;let s=ud(a,n);return s&&r<=s.high&&t(a,n)>s.high?s.high:$n},i};var vd=`
  uniform sampler2D waterImage;
  uniform mat4 waterCamera;
  uniform float waterY,waterMix,waterTime,waterPool;
`,Go=`
    if(abs(vSite.y-24.39)<.34 && abs(vSite.x+524.)<24. && abs(vSite.z-734.)<12.){
      vec2 en=vec2(vSite.x+540.8384,744.75084-vSite.z);
      vec2 along=vec2(.943718,.330751);
      float s=dot(en,along), t=dot(en,vec2(-along.y,along.x));
      if(s>-.8 && s<39.45 && t>2.94 && t<6.45){
        float cell=floor((s+.77)/.96);
        float crest=4.18+.134*sin(cell*1.761);
        float d=t-crest;
        float elapsed=waterTime*.84;
        float flow=grain(vec2(s*4.5,d*3.2-elapsed*2.4));
        float broken=grain(vec2(s*16.,d*12.-elapsed*6.8)+flow*2.);
        float mist=grain(vec2(s*55.,d*43.-elapsed*20.)+broken*2.);
        float nearLip=1.-smoothstep(16.,47.,dist);
        float churn=mix(flow,.44*flow+.36*broken+.20*mist,nearLip);
        vec3 white=mix(vec3(.39,.57,.73),vec3(.92,1.16,1.29),mist)*(1.-.92*lamps);
        #ifdef WEIR_POOL
          // Leave the spillway aprons dry between sets of wet slots.
          bool wet=(cell>=2. && cell<=5.) || cell==9. || (cell>=11. && cell<=18.)
            || (cell>=21. && cell<=27.) || cell==29. || cell==30. || (cell>=33. && cell<=37.);
          if(wet && d>-.1){
            float froth=smoothstep(.32,.69,churn-.39*abs(d-.21));
            outgoingLight=mix(outgoingLight,white,froth*.71);
          }
        #else
          // Filter individual spray tips against the continuous receiving
          // pool. The adjacent granite has a warm diffuse colour.
          if(diffuseColor.b>diffuseColor.r*1.13 && d>-.23){
            if(vSite.y<24.264 && d>.025 && churn<.68)discard;
            float stream=grain(vec2(s*56.+.64*flow,8.*vSite.y+elapsed*8.));
            float froth=smoothstep(.22,.92,.6*stream+.4*mist+.14*(1.-smoothstep(24.23,24.46,vSite.y)));
            outgoingLight=mix(outgoingLight*.35+vec3(.022,.058,.087)*(1.-lamps),white,froth*.50);
          }
        #endif
      }
    }
`,_d=`
    float ripple=grain(vSite.xz*vec2(.45,1.7))-.5;
    vec2 wind=vSite.xz+vec2(vSite.z*.31,vSite.x*.136);
    float wave=grain(wind*vec2(1.49,8.4)+vec2(.17,.76)*waterTime)-.5;
    ripple+=wave*.95;
    vec3 surfN=normalize(vec3(.062*ripple,1.,.061*(grain(vSite.xz*vec2(.71,.36))-.5)));
    vec3 ray=reflect(eye,surfN);
    float f=.032+.93*pow(1.-clamp(abs(dot(eye,surfN)),0.,1.),4.);
    vec3 reflected=skyFiltered(ray,1.4);
    if(compactMode<.5)reflected=bounceAt(ray,210.,reflected);
    reflected=bounceAt(ray,154.,reflected);
    if(compactMode<.5)reflected=bounceAt(ray,115.,reflected);
    reflected=bounceAt(ray,80.,reflected);
    reflected=bounceAt(ray,39.,reflected);
    reflected=bounceAt(ray,7.,reflected);
    reflected*=mix(.44,.81,smoothstep(0.,.51,abs(ray.y)));
    float live=0.;
    if(captureView<.5 && waterMix>0. && abs(vSite.y-waterY)<.14){
      vec4 q=waterCamera*vec4(vSite,1.);
      vec2 uv=.5+.5*q.xy/max(q.w,.01);
      vec2 edge=min(uv,1.-uv);
      live=waterMix*smoothstep(.01,.077,min(edge.x,edge.y))*step(.01,q.w);
      // Short wave crests broaden the vertical highlights more than the
      // shoreline. The far bank stays sharp, the foreground breaks up.
      float closeWave=1.-smoothstep(11.,94.,dist);
      vec2 chop=vSite.xz-vec2(vSite.z*.39,vSite.x*.18);
      float ripples=grain(chop*vec2(5.9,15.1)+vec2(-.35,1.3)*waterTime+.8*ripple)-.5;
      // Sheltered reflection basins have a much shorter wind fetch than
      // open water. Convolve vertically to spread bright columns without
      // smearing neighbouring banks into one another.
      float strength=mix(1.,.16,waterPool)*(.42+.58*closeWave);
      uv+=vec2((ripple+.51*ripples)*.009,(wave+.68*ripples)*.057+ripple*.018)*strength;
      float lod=mix(2.85+.71*closeWave,1.48+1.51*closeWave,waterPool);
      vec2 spread=vec2(0.,mix(.025+.019*closeWave,.006+.005*closeWave,waterPool));
      vec3 value=.34*textureLod(waterImage,uv,lod).rgb
        +.22*(textureLod(waterImage,uv+spread,lod).rgb+textureLod(waterImage,uv-spread,lod).rgb)
        +.11*(textureLod(waterImage,uv+2.*spread,lod).rgb+textureLod(waterImage,uv-2.*spread,lod).rgb);
      vec3 light=.5*value/max(vec3(.016),1.-value);
      reflected=mix(reflected,light*(.85+strength*(.35*wave+.49*ripples)),live);
      // A thin, shared scattering layer across differently triangulated
      // patches. Preserve some of the bank shadows in the diffuse term.
      vec3 scatter=hazeTint*vec3(.042,.089,.121);
      outgoingLight=mix(outgoingLight,scatter,.83*live);
    }
    if(lightMode<1.5)reflected+=pow(max(0.,dot(ray,sunDir)),130.)*vec3(.82,.77,.69)*(1.-lamps);
    float brightness=dot(reflected,vec3(.2126,.7152,.0722));
    vec3 blueReflection=mix(brightness*vec3(.43,.81,1.45),reflected,.12+.7*live);
    outgoingLight=mix(outgoingLight*(.93+.09*ripple),blueReflection,mix(.12+.74*f,.17+.76*f,live));
`;function xd({renderer:e,world:t,uniforms:i,profile:a,tables:n,invalidate:r}){let s={active:!1,level:null,captures:0,coverage:0,errors:0},o={waterImage:{value:null},waterCamera:{value:new $e},waterY:{value:0},waterTime:{value:0},waterPool:{value:0},waterMix:{value:0}};if(Object.assign(i,o),a.compact||a.constrained)return{stats:s,add(){},update(){},draw(){},reset(){},dispose(){}};let c=new Map,l=new kt,d=new pi,f=new G(0,1,0),u=new ut,m=new ut,b=new G,g=new G,p=new G,h=matchMedia("(prefers-reduced-motion: reduce)"),E,v,_,M,y,T,N,S=-1/0,w=-1/0,R=!1;function C(W){if(c.size)return;let k=[];if(W.traverse(se=>{se.isMesh&&["lagoon","pool","river"].includes(se.material.name)&&k.push(se)}),!!k.some(se=>se.material.name==="pool"))for(let se of k){let F=se.geometry.attributes.position.array,ee=se.geometry.index.array;for(let de=0;de<ee.length;de+=3){let pe=ee[de]*3,_e=ee[de+1]*3,ye=ee[de+2]*3,Ne=F[pe+1];if(Math.abs(Ne-F[_e+1])>.01||Math.abs(Ne-F[ye+1])>.01)continue;let U=Math.abs((F[_e]-F[pe])*(F[ye+2]-F[pe+2])-(F[_e+2]-F[pe+2])*(F[ye]-F[pe]))*.5;if(U<.001)continue;let Pe=Math.round(Ne*5);c.has(Pe)||c.set(Pe,{y:Ne,left:1/0,right:-1/0,near:1/0,far:-1/0,area:0,pool:0});let Te=c.get(Pe);Te.y+=(Ne-Te.y)*U/(Te.area+U),Te.left=Math.min(Te.left,F[pe],F[_e],F[ye]),Te.right=Math.max(Te.right,F[pe],F[_e],F[ye]),Te.near=Math.min(Te.near,F[pe+2],F[_e+2],F[ye+2]),Te.far=Math.max(Te.far,F[pe+2],F[_e+2],F[ye+2]),Te.area+=U,se.material.name==="pool"&&(Te.pool+=U)}}}function L(W){let k=W.position,se=W.matrixWorld.elements,F=Math.tan(W.fov*Math.PI/360),ee=28,de=20,pe=null,_e=0,ye=0;for(let Ne of c.values()){let U=Ne.y,Pe=k.y-U;if(Pe<.22||Pe>65||k.x<Ne.left-130||k.x>Ne.right+130||k.z<Ne.near-130||k.z>Ne.far+130)continue;let Te=0;for(let Ie=0;Ie<de;++Ie){let qe=F*(2*(Ie+.5)/de-1),Ue=qe*se[5]-se[9];if(Ue>=-.005)continue;let Le=-Pe/Ue;if(!(Le>130))for(let me=0;me<ee;++me){let Me=F*W.aspect*(2*(me+.5)/ee-1),ze=Le*(Me*se[0]+qe*se[4]-se[8]),P=Le*(Me*se[2]+qe*se[6]-se[10]),x=k.x+ze,B=k.z+P;if(x<Ne.left||x>Ne.right||B<Ne.near||B>Ne.far)continue;let ne=Ra(x,B);if(n.classes[ne]!==2||n.top[ne]!==Math.ceil(U))continue;let ue=!1;for(let V=3/Le;V<1;V+=4/Le){let H=Ra(k.x+ze*V,k.z+P*V),K=n.classes[H];if((K===1||K===3||K===6)&&n.top[H]>k.y-Pe*V+1.3){ue=!0;break}}ue||Te++}}let Ge=Te*(s.level===U?1.24:1);Ge>_e&&(pe=Ne,_e=Ge,ye=Te)}return s.coverage=ye/(ee*de),_e>18?pe:null}function I(W,k){l.position.copy(W.position),l.position.y=2*k-W.position.y,l.rotation.copy(W.rotation),l.rotation.x*=-1,l.fov=W.fov,l.aspect=W.aspect,l.near=W.near,l.far=W.far,l.zoom=.84,l.updateProjectionMatrix(),l.updateMatrixWorld(),d.set(f,-k-.075).applyMatrix4(l.matrixWorldInverse),u.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let se=l.projectionMatrix.elements;m.set(Math.sign(u.x)/se[0],Math.sign(u.y)/se[5],-1,(1+se[10])/se[14]);let F=u.dot(m);return F<.04?!1:(u.multiplyScalar(2/F),se[2]=u.x,se[6]=u.y,se[10]=u.z+1,se[14]=u.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),o.waterCamera.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),!0)}function z(W){!T&&!R&&(T=setTimeout(()=>{T=null,r()},W))}function O(){s.active=!1,s.level=null,o.waterMix.value=0,o.waterImage.value=null,y&&!N&&(N=setTimeout(()=>{y.dispose(),y=N=null},5e3))}function $(){E=void 0,s.coverage=0,O()}function q(W){let k=h.matches?1:Math.min(1,(W-w)/210),se=Math.max(0,Math.min(1,(s.coverage-.027)*19));o.waterMix.value=k*k*(3-2*k)*se,k<1&&z(17)}function Z(W,k,se,F,ee,de){if(R||!c.size||a.value<.76||W.position.y>128){s.level!==null&&$();return}o.waterTime.value=h.matches?0:F/1e3,s.active&&q(F),W.getWorldDirection(p);let pe=F-S;if(!(b.distanceToSquared(W.position)>16||se!==E||M!==W.aspect)){if(v===ee&&_===W.fov&&b.distanceToSquared(W.position)<4e-4&&p.dot(g)>.999997&&(!s.active||pe<960))return;let Ge=k?105:180;if(pe<Ge){z(Ge-pe+1);return}}let ye=L(W);if(de&&ye){z(17);return}if(S=F,E=se,v=ee,_=W.fov,M=W.aspect,b.copy(W.position),g.copy(p),!ye||!I(W,ye.y)){O();return}clearTimeout(N),N=null;let Ne=a.value>.95?1152:768,U=Math.round(Ne*Math.min(1,M)),Pe=Math.round(Ne*Math.min(1,1/M));return y?(y.width!==U||y.height!==Pe)&&y.setSize(U,Pe):y=new gi(U,Pe,{generateMipmaps:!0,minFilter:Kt}),s.level!==ye.y&&(w=F-16),s.level=o.waterY.value=ye.y,o.waterPool.value=ye.pool/ye.area,q(F),l}function ve(){let W=e.getRenderTarget();i.captureView.value=1;let k=i.facadeMix.value;i.facadeMix.value=0,o.waterImage.value=null;try{e.setRenderTarget(y),e.render(t,l),o.waterImage.value=y.texture,s.captures++,s.active=!0}catch(se){s.errors++,O(),console.warn("Using sky and shoreline reflections",se)}finally{i.facadeMix.value=k,e.setRenderTarget(W),i.captureView.value=0}}function Se(){R=!0,clearTimeout(T),clearTimeout(N),y?.dispose(),c.clear()}return{stats:s,add:C,update:Z,draw:ve,reset:$,dispose:Se}}var yd={"tiles/29eb5c5005aa4b9a.bin":[0,0,1220],"tiles/7a8430eff8d8ad8f.bin":[0,1220,937],"tiles/f686bb19bdb48c7c.bin":[0,2157,155],"tiles/46f064fbc4c2fd1c.bin":[0,2312,1665],"tiles/c4a64714dd0da712.bin":[0,3977,750],"tiles/7b9442d4a9ab38db.bin":[0,4727,4292],"tiles/aa16dc12a6daf062.bin":[0,9019,2414],"tiles/701c043e685897a4.bin":[0,11433,8745],"tiles/98012747426105e8.bin":[0,20178,12170],"tiles/2a5b8c8daef8ff1a.bin":[0,32348,561],"tiles/9e7805645830d813.bin":[0,32909,2410],"tiles/6545a84b4644ca09.bin":[0,35319,4146],"tiles/2e494fcb22d225db.bin":[0,39465,371],"tiles/a35c0cc11f6aec47.bin":[0,39836,4687],"tiles/b5748ee318062f15.bin":[0,44523,1470],"tiles/f60bfe951ef58a4b.bin":[0,45993,12238],"tiles/de482555334c801b.bin":[0,58231,481],"tiles/b2997be861e596cf.bin":[0,58712,19050],"tiles/a702059b6e46cb07.bin":[0,77762,11213],"tiles/89f6d5ae4b5f9fda.bin":[0,88975,16081],"tiles/ea368034d1d7135b.bin":[0,105056,139238],"tiles/1f72110d638228ed.bin":[0,244294,137275],"tiles/df5c3b95b4afdc6f.bin":[0,381569,67732],"tiles/895b47b782f5f4fd.bin":[0,449301,39043],"tiles/c382256cb8f74df8.bin":[0,488344,123302],"tiles/7596ae3280010ad5.bin":[0,611646,78821],"tiles/c8f6e46ec1629d01.bin":[1,0,152850],"tiles/2ec59aad52a3a3b0.bin":[1,152850,65117],"tiles/4b1924ca5ffa80e3.bin":[1,217967,16897],"tiles/81f251bb8bb78bb9.bin":[1,234864,37521],"tiles/cc8489a51be382d0.bin":[1,272385,35888],"tiles/c94dc939fe034ff0.bin":[1,308273,32474],"tiles/af98d0cfb4d06c4f.bin":[1,340747,3793],"tiles/30ce24bf3b505cea.bin":[1,344540,8250],"tiles/2bfaf5df7258b350.bin":[1,352790,696],"tiles/c95acd656259f20d.bin":[1,353486,5010],"tiles/5c4e06621b6f9962.bin":[1,358496,209],"tiles/ca10db01c8caff76.bin":[1,358705,2170],"tiles/00e696d1bb1a7ca0.bin":[1,360875,32319],"tiles/1e7ed71ec152783f.bin":[1,393194,467],"tiles/98fc9bf1e030e2eb.bin":[1,393661,1009],"tiles/f3e82a430a35b246.bin":[1,394670,21429],"tiles/d627dd898023d395.bin":[1,416099,685],"tiles/64bff562fa475239.bin":[1,416784,651],"tiles/2644bf7eeb630436.bin":[1,417435,30722],"tiles/2b2101be5d90acff.bin":[1,448157,4251],"tiles/f84514510e77e9a5.bin":[1,452408,188053],"tiles/b1908a26f612977d.bin":[2,0,187899],"tiles/b3fce6aecf2ec5c7.bin":[2,187899,136725],"tiles/d9ffba7f504ece2c.bin":[2,324624,40647],"tiles/0a849921edbe0b8f.bin":[2,365271,136453],"tiles/57777ef99af61c9b.bin":[2,501724,93756],"tiles/e9469f92c38f5501.bin":[2,595480,126240],"tiles/5746e632ba8b6c7b.bin":[2,721720,11272],"tiles/9204a0826a27c751.bin":[2,732992,9444],"tiles/0610e9d709168caa.bin":[2,742436,20390],"tiles/c188af95a43f5cf8.bin":[2,762826,23058],"tiles/81886a074822f983.bin":[2,785884,1504],"tiles/614ac684ec86406f.bin":[2,787388,293],"tiles/557bca38ccc3db4d.bin":[2,787681,20632],"tiles/dea74a51efbf416b.bin":[3,0,27260],"tiles/09eec4e324429869.bin":[3,27260,44015],"tiles/3754915780856320.bin":[3,71275,18275],"tiles/4df7cfb78656e0d5.bin":[3,89550,22761],"tiles/fa7df0824e341186.bin":[3,112311,19608],"tiles/9c3e3e23497e0e5a.bin":[3,131919,23864],"tiles/0bceaae62bccfcc8.bin":[3,155783,46071],"tiles/2b4195a71a95f494.bin":[3,201854,43470],"tiles/4bcf68a42baf8fe0.bin":[3,245324,52513],"tiles/eb2d18d852dde380.bin":[3,297837,45580],"tiles/26ce6f0e77dc4f0f.bin":[3,343417,19373],"tiles/0ca4a18542142fa3.bin":[3,362790,44118],"tiles/2a62d57e8b6c0fee.bin":[3,406908,48700],"tiles/ca0dfcf5e35e65d8.bin":[3,455608,48687],"tiles/c34fb9ec59623085.bin":[3,504295,46774],"tiles/7bca05c023c2605b.bin":[3,551069,62091],"tiles/b416150fc0db6a2b.bin":[3,613160,54823],"tiles/57e8306e6c3039b1.bin":[3,667983,45907],"tiles/b20bfdcf9eaeef8d.bin":[3,713890,82989],"tiles/5f7df42e86372a6b.bin":[4,0,82957],"tiles/81f893ac0eecc4ef.bin":[4,82957,53150],"tiles/a451b566fac5a25f.bin":[4,136107,13541],"tiles/6d9b175ec1d075ac.bin":[4,149648,65128],"tiles/d18a9e62b3c479d8.bin":[4,214776,127561],"tiles/48224d0d6a17d395.bin":[4,342337,83746],"tiles/14ea9f1a87c0ccbe.bin":[4,426083,69178],"tiles/34ba8a27aadc1393.bin":[4,495261,36278],"tiles/be98cca1142d0d73.bin":[4,531539,86761],"tiles/5d915d7bc6c08676.bin":[4,618300,93846],"tiles/117d5e9efbde7011.bin":[5,0,154338],"tiles/bb648afef7e82d29.bin":[5,154338,65112],"tiles/b3c6207a14690982.bin":[5,219450,3012],"tiles/cc803b835a54705a.bin":[5,222462,25183],"tiles/8745df9cdffeb6b4.bin":[5,247645,27999],"tiles/86b957771d141222.bin":[5,275644,23786],"tiles/4941f4b1e0dfdf99.bin":[5,299430,306],"tiles/38bf39ce4e3d63c6.bin":[5,299736,42361],"tiles/13dee7938138e793.bin":[5,342097,291],"tiles/997c8f4fbedf473d.bin":[5,342388,26826],"tiles/c0df5deed6b4b10e.bin":[5,369214,12742],"tiles/c7e863c5f4300b88.bin":[5,381956,2362],"tiles/2591486f6f45a3f2.bin":[5,384318,273],"tiles/c22236f074a22568.bin":[5,384591,164676],"tiles/67ea6c052313c44e.bin":[5,549267,77315],"tiles/390a5fcd56f0d9f6.bin":[5,626582,99268],"tiles/3bdf819ad53d6bf1.bin":[6,0,190821],"tiles/37f9790fac93a3cd.bin":[6,190821,69217],"tiles/e7e40987d26cd643.bin":[6,260038,68279],"tiles/f0812f986996613a.bin":[6,328317,66778],"tiles/eb3b28928ee9e15b.bin":[6,395095,1332],"tiles/95b7183dbca9136b.bin":[6,396427,6113],"tiles/8fa644a5489413a6.bin":[6,402540,3011],"tiles/6396a0767dfe1dbe.bin":[6,405551,339],"tiles/695f39104bc32fa2.bin":[6,405890,302],"tiles/d38bb0ef72929c48.bin":[6,406192,4782],"tiles/5171c722fcc418af.bin":[6,410974,3379],"tiles/3ffa76ba188c3d2f.bin":[6,414353,205],"tiles/8972aad4db5846d3.bin":[6,414558,5003],"tiles/ac0c52fffa94a314.bin":[6,419561,473],"tiles/f2774583ebfe0822.bin":[6,420034,12117],"tiles/a78e2c2a8df0874d.bin":[6,432151,1658],"tiles/e4939bfdb6c30238.bin":[6,433809,5295],"tiles/e08193462a0c7926.bin":[6,439104,9447],"tiles/9de6f5d1ca65e4fb.bin":[6,448551,44141],"tiles/e492bf078ecab3cf.bin":[6,492692,42080],"tiles/a0ee73a3b18db7d6.bin":[6,534772,18580],"tiles/a168adddad65cb80.bin":[6,553352,16350],"tiles/96a2230dbb4400dd.bin":[6,569702,6415],"tiles/7d88c5bef144d3f0.bin":[6,576117,5240],"tiles/5394382b3b28aac5.bin":[6,581357,9069],"tiles/f2a5dbd89522c93e.bin":[6,590426,7860],"tiles/3cbf32e9b179691c.bin":[6,598286,8579],"tiles/e2b946e26a33414c.bin":[6,606865,10853],"tiles/b83d0b6514e6b4c4.bin":[6,617718,6549],"tiles/bec20223bc05b648.bin":[6,624267,7497],"tiles/ff0a00f95db7b51b.bin":[7,0,285448],"tiles/25c51b51c84638b7.bin":[7,285448,285524],"tiles/0a7b14978f58a6ed.bin":[8,0,274924],"tiles/b81a75b2544d7c1b.bin":[8,274924,260986],"tiles/a2623e08bec261df.bin":[8,535910,264623],"tiles/0d1001b3dae76166.bin":[9,0,137281],"tiles/5739f61b5b08db51.bin":[9,137281,282882],"tiles/6d2b4178dda9a5c0.bin":[9,420163,279543],"tiles/62a16191cf803b5d.bin":[9,699706,467],"tiles/c8ff7c13ad83c4a2.bin":[9,700173,290],"tiles/ed581ec5bc2d837d.bin":[9,700463,1176],"tiles/f746542f5bbb0549.bin":[9,701639,279],"tiles/09dcea5db5c5376a.bin":[9,701918,1042],"tiles/267a0a63c44fdc59.bin":[9,702960,917],"tiles/baec7fedf73a0556.bin":[9,703877,303],"tiles/cb7739bbd24caa1e.bin":[9,704180,1694],"tiles/f0b0720411a23076.bin":[9,705874,1650],"tiles/cc9f83a20cb4efaa.bin":[9,707524,1987],"tiles/4fe3dd0efa62a9f0.bin":[9,709511,10332],"tiles/2e94c8e003d3d731.bin":[9,719843,4288],"tiles/190c1860ee470486.bin":[9,724131,5183],"tiles/002fe2ee1ef605b3.bin":[9,729314,5246],"tiles/af04e7403ade0db2.bin":[9,734560,8696],"tiles/c7af8a3bb795359a.bin":[9,743256,12348],"tiles/de12bc6d185aa32a.bin":[9,755604,6557],"tiles/fc54cc85f8df924a.bin":[9,762161,11918],"tiles/4a3555ab3c1c44da.bin":[9,774079,3138],"tiles/ba392b3b95d72596.bin":[9,777217,290],"tiles/75b4ecd13f822bd5.bin":[9,777507,505],"tiles/61b18e399d5a0f66.bin":[9,778012,429],"tiles/1e3e7b7a1676201a.bin":[9,778441,437],"tiles/f4429a5bd1fc0e6b.bin":[9,778878,142],"tiles/326c5867c2d85b02.bin":[9,779020,785],"tiles/1b90f716aea2e089.bin":[9,779805,124],"tiles/1495f13468c506f6.bin":[9,779929,872],"tiles/4497f4b3315812bf.bin":[9,780801,1217],"tiles/6c431456d6762d03.bin":[9,782018,1249],"tiles/183e7f8c33562df1.bin":[9,783267,979],"tiles/02a06c6ce164942d.bin":[9,784246,758],"tiles/dceb96af8415fc7c.bin":[9,785004,832],"tiles/90e0be697d884dc9.bin":[9,785836,4201],"tiles/1ffd746a6e6fe7f8.bin":[9,790037,7590],"tiles/de0f51334d57cba0.bin":[9,797627,18416],"tiles/63c09c15376a6702.bin":[10,0,9946],"tiles/936258044953a7dc.bin":[10,9946,14114],"tiles/fc3a33ef47beb705.bin":[10,24060,24955],"tiles/83223ea9423d9dcf.bin":[10,49015,325],"tiles/1e2f90c0e320d244.bin":[10,49340,558],"tiles/3aa8d4433abce7cf.bin":[10,49898,645],"tiles/9d6ffba3b798d662.bin":[10,50543,23557],"tiles/b312577f8e0a0c9e.bin":[10,74100,7095],"tiles/4d869d32ce6c32c7.bin":[10,81195,6443],"tiles/c4988f450cdd99b0.bin":[10,87638,401],"tiles/8e2b4be76b3a64cc.bin":[10,88039,19294],"tiles/34c83a4a18794553.bin":[10,107333,66770],"tiles/5ba6d3d44c2d4c6a.bin":[10,174103,7866],"tiles/4beca48237ee0e2a.bin":[10,181969,46723],"tiles/4783f64201c93b88.bin":[10,228692,46577],"tiles/10bedfdb72393e55.bin":[10,275269,53296],"tiles/061e23a9bf8ccfb0.bin":[10,328565,53218],"tiles/01a19e0292ad914c.bin":[10,381783,12719],"tiles/5077b92dd8725df0.bin":[10,394502,119792],"tiles/7fac8a51cf1cb120.bin":[10,514294,141155],"tiles/461978bee5a54e02.bin":[10,655449,141778],"tiles/f9564aa9329aeb6c.bin":[11,0,140431],"tiles/2d4e3ace288ef89d.bin":[11,140431,171878],"tiles/560aaf8eb3fd4a22.bin":[11,312309,141660],"tiles/92f3c75b2101f47e.bin":[11,453969,5992],"tiles/f1065c23e601259f.bin":[11,459961,18057],"tiles/f17dcc1da2e7d65d.bin":[11,478018,24108],"tiles/e932e5d86db98509.bin":[11,502126,75100],"tiles/22f923e835240a3c.bin":[11,577226,13424],"tiles/7db83c0790e7b36a.bin":[11,590650,15576],"tiles/67474f5bf12b270b.bin":[11,606226,27122],"tiles/740fb312a029e60c.bin":[11,633348,78125],"tiles/7659147d82ecfb85.bin":[11,711473,29406],"tiles/9add14e1e58dd100.bin":[11,740879,5999],"tiles/c2e980317c8f5ba4.bin":[11,746878,11965],"tiles/a3503974f8b709f9.bin":[11,758843,6758],"tiles/17256a6721283f37.bin":[11,765601,15268],"tiles/74ffb4dcbc4af269.bin":[12,0,179241],"tiles/f795259a35bd81da.bin":[12,179241,8771],"tiles/d5bbd57eac694a2c.bin":[12,188012,127939],"tiles/98f83865b8fde716.bin":[12,315951,3451],"tiles/dee1973543175122.bin":[12,319402,8914],"tiles/c564ad6f7f8407a7.bin":[12,328316,8037],"tiles/71f3d93d6dbfa9a5.bin":[12,336353,4521],"tiles/efbe35881ffbf278.bin":[12,340874,52826],"tiles/d90b4dfadf1f9bd2.bin":[12,393700,20671],"tiles/14abe3f896d609a3.bin":[12,414371,1610],"tiles/73314cdb8ad010be.bin":[12,415981,14995],"tiles/30a74eb934ad6828.bin":[12,430976,20474],"tiles/ce2181deae20bc96.bin":[12,451450,23020],"tiles/682137688b6064a6.bin":[12,474470,2653],"tiles/360ca26d6f23bc9d.bin":[12,477123,11239],"tiles/e541b3b1e41aaae7.bin":[12,488362,2611],"tiles/7a1f3de63279dc16.bin":[12,490973,36759],"tiles/c96e469ced6874eb.bin":[12,527732,14166],"tiles/2e29b0760c41d517.bin":[12,541898,5548],"tiles/c33916fe091a81a1.bin":[12,547446,816],"tiles/8aaf6e372501cd47.bin":[12,548262,1388],"tiles/f2b3ed803543dd3c.bin":[12,549650,309],"tiles/2025d516fda602c2.bin":[12,549959,147],"tiles/165c4fdca0dcf699.bin":[12,550106,371],"tiles/ef681fc8f0e09436.bin":[12,550477,1689],"tiles/4699ccfaab317605.bin":[12,552166,6329],"tiles/42ea36840aa4b8e5.bin":[12,558495,13280],"tiles/2ac80c9fffa544fa.bin":[12,571775,421],"tiles/d3eb07458c84bea5.bin":[12,572196,871],"tiles/8b648450c3007c62.bin":[12,573067,369],"tiles/8ac6329d0e3a7ca9.bin":[12,573436,408],"tiles/d25a58f34670270f.bin":[12,573844,12379],"tiles/5bd17f780fdb5075.bin":[12,586223,5388],"tiles/ff744e9e01687787.bin":[12,591611,6494],"tiles/fd415622e2f652ee.bin":[12,598105,9379],"tiles/dc9dc70b90c3e7b0.bin":[12,607484,13673],"tiles/b89bc3cce2097ddf.bin":[12,621157,3303],"tiles/b90e13e4dff91e71.bin":[12,624460,63320],"tiles/cc2d44dac5a1ab48.bin":[12,687780,4207],"tiles/a8d47fa52421b225.bin":[12,691987,66497],"tiles/a266028abbbf26d9.bin":[12,758484,45299],"tiles/cc40472ff55f114b.bin":[13,0,64433],"tiles/f02e9372d9ed075a.bin":[13,64433,8627],"tiles/15af49dd2403696a.bin":[13,73060,57018],"tiles/cc54cdd74308f4e6.bin":[13,130078,52489],"tiles/a3692f2ed37ed9e3.bin":[13,182567,52426],"tiles/ffb849df554b7525.bin":[13,234993,44559],"tiles/d091b7ad303374f3.bin":[13,279552,6141],"tiles/b9d308a18ce50633.bin":[13,285693,26311],"tiles/3395808292abfa26.bin":[13,312004,5441],"tiles/c3feb9563301d22e.bin":[13,317445,21659],"tiles/ee5f8c9a6e23add6.bin":[13,339104,7556],"tiles/3f402ed39afc97ea.bin":[13,346660,18712],"tiles/815755c4cb48208d.bin":[13,365372,23062],"tiles/af250f3365841da3.bin":[13,388434,15320],"tiles/10d95e1dd0f68664.bin":[13,403754,77977],"tiles/2c9140c4c49ba512.bin":[13,481731,1795],"tiles/ce224103fa5b6aec.bin":[13,483526,9223],"tiles/d2f10b501bc76962.bin":[13,492749,4482],"tiles/97ebb332d46929d3.bin":[13,497231,5096],"tiles/9fa335a4f9c5d793.bin":[13,502327,44544],"tiles/788a02906e6b5256.bin":[13,546871,937],"tiles/5251200500d0377e.bin":[13,547808,650],"tiles/b2308991be77b9ea.bin":[13,548458,1075],"tiles/fd83f0a5fc5cfd30.bin":[13,549533,2667],"tiles/63ea124146f531c4.bin":[13,552200,3619],"tiles/3a897eaa611d4674.bin":[13,555819,5595],"tiles/b9623f9a367a05e0.bin":[13,561414,3730],"tiles/cd8f5a2fb6484239.bin":[13,565144,51222],"tiles/c74275df9d46bd14.bin":[13,616366,39212],"tiles/8862c770e5aaa1c9.bin":[13,655578,46971],"tiles/19bb60a4e43b80f5.bin":[13,702549,23745],"tiles/346f028c8c0a0078.bin":[13,726294,33530],"tiles/480bd01e1b1da122.bin":[13,759824,20097],"tiles/ba190f3a96b90d28.bin":[13,779921,229],"tiles/9fe5d6749aa92673.bin":[13,780150,287],"tiles/1ac0b2788dd891bc.bin":[13,780437,26094],"tiles/dbe3b50117672c15.bin":[13,806531,11735],"tiles/fc5611f2473a636f.bin":[14,0,33320],"tiles/983b35e9efdfc292.bin":[14,33320,99713],"tiles/c0caa01e5ea04e7b.bin":[14,133033,9942],"tiles/558b6f55ef62dd6b.bin":[14,142975,84778],"tiles/642159ab3af76949.bin":[14,227753,136942],"tiles/907478b3395a212e.bin":[14,364695,138070],"tiles/428faee0cff4b1dc.bin":[14,502765,184108],"tiles/9158c0f62572eada.bin":[14,686873,5249],"tiles/df1ff6a7af476ac8.bin":[14,692122,3457],"tiles/ad75209799cb7db9.bin":[14,695579,1492],"tiles/9cea30219d4da5fc.bin":[14,697071,400],"tiles/6e66eac51e72aff2.bin":[14,697471,7550],"tiles/d86dafa083409285.bin":[14,705021,3755],"tiles/26ab7adcdb6267a9.bin":[14,708776,717],"tiles/2ba3c494f2361191.bin":[14,709493,1414],"tiles/b1e63d0addc8e03c.bin":[14,710907,1540],"tiles/503f180e427dd23e.bin":[14,712447,10541],"tiles/f92a8193eb2fa563.bin":[14,722988,4179],"tiles/65e520f3af916fd4.bin":[14,727167,16543],"tiles/3478c335d548d1c7.bin":[14,743710,1367],"tiles/53a95561041ecd5b.bin":[14,745077,2617],"tiles/c1def77bed09188f.bin":[14,747694,489],"tiles/38bc225c91150faf.bin":[14,748183,11072],"tiles/e7f32f0b4d7c0c31.bin":[14,759255,13954],"tiles/d575f533c98dd9b5.bin":[14,773209,8015],"tiles/6b83c50a73345224.bin":[14,781224,26189],"tiles/ef3822cb6521fa7a.bin":[15,0,19550],"tiles/8a40678d7dd9e217.bin":[15,19550,16068],"tiles/2c01b48f6020ee62.bin":[15,35618,13535],"tiles/a4052d9c28cf6ab1.bin":[15,49153,51603],"tiles/9ed16c8629f5a0b0.bin":[15,100756,997],"tiles/59932e6f46e9b839.bin":[15,101753,55014],"tiles/4e8c943b3a8075fe.bin":[15,156767,16402],"tiles/cb0b1e7a30f9308b.bin":[15,173169,25807],"tiles/c9f09d6d5ef23769.bin":[15,198976,80604],"tiles/043a729fcdccae17.bin":[15,279580,25354],"tiles/174584d06bc4b4c2.bin":[15,304934,33070],"tiles/586de0e0540ea3f8.bin":[15,338004,8843],"tiles/9e9059b77be928f1.bin":[15,346847,6190],"tiles/ddf45a60dfcfe864.bin":[15,353037,22164],"tiles/7bb7d170a4cce349.bin":[15,375201,13612],"tiles/fa0c9bd47fa9ae9c.bin":[15,388813,7893],"tiles/1a553acc32c7376e.bin":[15,396706,280],"tiles/d341cdd9436c3c38.bin":[15,396986,284],"tiles/aa1d7a32891cd0a3.bin":[15,397270,5500],"tiles/a9b19e2a4e864c72.bin":[15,402770,1413],"tiles/cb9b3083fecd0a0d.bin":[15,404183,7510],"tiles/7d5862f434617386.bin":[15,411693,2280],"tiles/540bb3ca50e24d4a.bin":[15,413973,249],"tiles/224187d5a4858671.bin":[15,414222,4657],"tiles/8e5dc916bc5f4521.bin":[15,418879,3551],"tiles/43d2368987a6616c.bin":[15,422430,14686],"tiles/b699badafdaec1ff.bin":[15,437116,364],"tiles/7692fb57e0b04beb.bin":[15,437480,641],"tiles/68256341e1c07957.bin":[15,438121,234],"tiles/0246724868437f2c.bin":[15,438355,2192],"tiles/1151d6c51d2e9f18.bin":[15,440547,3331],"tiles/6a37b378bc6b8698.bin":[15,443878,441],"tiles/e6a10787c1886879.bin":[15,444319,848],"tiles/ac76c11884891061.bin":[15,445167,3744],"tiles/d1f5455763dff569.bin":[15,448911,797],"tiles/fa654d22ce8943c1.bin":[15,449708,325],"tiles/a5bc1938d25424f1.bin":[15,450033,195],"tiles/ab562d93f06d091d.bin":[15,450228,29263],"tiles/43043bb07d8a8d07.bin":[15,479491,3126],"tiles/5b4f6d101130a371.bin":[15,482617,580],"tiles/6caab55cd28c34ea.bin":[15,483197,211],"tiles/1939095fd8150110.bin":[15,483408,316],"tiles/b715d8af31d867f1.bin":[15,483724,33430],"tiles/03b7091d3c58becc.bin":[15,517154,54954],"tiles/6f82ff1d73a63b08.bin":[15,572108,35970],"tiles/30ef70d6bb329cc7.bin":[15,608078,59977],"tiles/5150987100e6bda1.bin":[15,668055,309],"tiles/79aaa10158a84503.bin":[15,668364,31293],"tiles/65e0a1cbf21635c7.bin":[15,699657,17363],"tiles/fbe7daecb60c02be.bin":[15,717020,18993],"tiles/61d820a07cf24e14.bin":[15,736013,18664],"tiles/64f315e8ac3ea959.bin":[15,754677,58921],"tiles/a8be234140f1ed68.bin":[16,0,37712],"tiles/43c03d1e8505766e.bin":[16,37712,32896],"tiles/2f96d12fa39ff052.bin":[16,70608,17903],"tiles/40d606454c2431d2.bin":[16,88511,21591],"tiles/1a417737cdfcbc76.bin":[16,110102,35923],"tiles/c73fb0034c117f32.bin":[16,146025,17246],"tiles/7149b7206ce154ba.bin":[16,163271,14382],"tiles/b98cf68641624c2b.bin":[16,177653,14419],"tiles/88fd283f4c58a887.bin":[16,192072,6171],"tiles/1b53d53aafb26d88.bin":[16,198243,1900],"tiles/f5dfdba8801a9853.bin":[16,200143,27772],"tiles/c9edf7523350d536.bin":[16,227915,20848],"tiles/4cef0c5ee4cdd024.bin":[16,248763,33571],"tiles/ef44232d01532f8a.bin":[16,282334,14107],"tiles/a7942d583ccffc1e.bin":[16,296441,15168],"tiles/f46be174895297ad.bin":[16,311609,273],"tiles/883d4c4c4235a41f.bin":[16,311882,396],"tiles/b27c18e2a417d8a0.bin":[16,312278,255],"tiles/ee74e6e936b022b3.bin":[16,312533,333],"tiles/37d9746efffe5a95.bin":[16,312866,32093],"tiles/3e784792632fda4c.bin":[16,344959,32922],"tiles/5bbcf83f4f49f1da.bin":[16,377881,30523],"tiles/04e3d0b3a1acd998.bin":[16,408404,19647],"tiles/80cfa4d0188b9a8a.bin":[16,428051,31115],"tiles/78bd5d9a5a576d21.bin":[16,459166,7397],"tiles/c99876a7fd276456.bin":[16,466563,10679],"tiles/dda41763d59fb964.bin":[16,477242,2063],"tiles/d0509d82eb58184e.bin":[16,479305,18345],"tiles/d1761d1faf22fac8.bin":[16,497650,16477],"tiles/fd6a7504e2cb5f98.bin":[16,514127,2569],"tiles/9e88c731238bd7a9.bin":[16,516696,21114],"tiles/d555a0f2e71a7a9f.bin":[16,537810,25499],"tiles/9bb22394996cafc3.bin":[16,563309,21050],"tiles/903faad3e46caa27.bin":[16,584359,19330],"tiles/76b9aeab061e41c8.bin":[16,603689,3345],"tiles/58d5e9868fa34a1f.bin":[16,607034,3486],"tiles/7548140b38f8a845.bin":[16,610520,11171],"tiles/525cf8478b0107c6.bin":[16,621691,5755],"tiles/63f2d9df9d678664.bin":[16,627446,18859],"tiles/74a92f538c0a070b.bin":[16,646305,16796],"tiles/c5ef199e5e223ea9.bin":[16,663101,22830],"tiles/f6f67b1b0917ba53.bin":[16,685931,13655],"tiles/b3c4f2a2ce1a25e5.bin":[16,699586,2845],"tiles/d6adb1333882c031.bin":[16,702431,19794],"tiles/b4bee1b5152e35ff.bin":[16,722225,9227],"tiles/9c0ba03502927348.bin":[16,731452,6173],"tiles/91ac10795a31401e.bin":[16,737625,11698],"tiles/e3fff9c931b223a3.bin":[16,749323,23400],"tiles/f1d4d3a00458cdbe.bin":[16,772723,24629],"tiles/005405991ddae576.bin":[16,797352,13534],"tiles/901ae681c04a3569.bin":[16,810886,8939],"tiles/ce37a40086787c22.bin":[17,0,16572],"tiles/d95ef33626d099de.bin":[17,16572,11606],"tiles/fbd986cf91bc6225.bin":[17,28178,452],"tiles/1fa6ae7ad067bd6b.bin":[17,28630,303],"tiles/41171cb310cf9a8a.bin":[17,28933,15370],"tiles/ac6175c94236bd43.bin":[17,44303,9223],"tiles/af82741cf4d25449.bin":[17,53526,19719],"tiles/06763bb949e45b9d.bin":[17,73245,21258],"tiles/cc10a6915cf1c0f0.bin":[17,94503,5020],"tiles/646756ad9a208be8.bin":[17,99523,19167],"tiles/b43459497561853b.bin":[17,118690,2566],"tiles/fcd668177343f859.bin":[17,121256,10857],"tiles/fee410a1f0ccd124.bin":[17,132113,16865],"tiles/8c788bffda313869.bin":[17,148978,72066],"tiles/be578099cb8cb003.bin":[17,221044,80305],"tiles/c573e2f74a589846.bin":[17,301349,71570],"tiles/08c569e97e927bea.bin":[17,372919,8449],"tiles/3e618042eec927a4.bin":[17,381368,6264],"tiles/53963aa8925f1220.bin":[17,387632,24735],"tiles/9b632632414f4abb.bin":[17,412367,38169],"tiles/007f8557193e713a.bin":[17,450536,18474],"tiles/0ce953a3154d1f13.bin":[17,469010,19361],"tiles/3c5fd309b36d6b3a.bin":[17,488371,60802],"tiles/60d7bef8af91dcf1.bin":[17,549173,62774],"tiles/b0cf37bb3f90e44a.bin":[17,611947,79187],"tiles/8c8868af778eaa43.bin":[17,691134,6313],"tiles/5af785e88bf18d9b.bin":[17,697447,1103],"tiles/e5fc4119e3bd449e.bin":[17,698550,2403],"tiles/7789445c6e1b7392.bin":[17,700953,64435],"tiles/4bf3793f74250e2b.bin":[18,0,74416],"tiles/f3a42842e852113c.bin":[18,74416,73790],"tiles/87c6c61bd86d88c7.bin":[18,148206,63931],"tiles/a36f68324a29c885.bin":[18,212137,132252],"tiles/20a1cb30cd4e5de9.bin":[18,344389,133820],"tiles/3784d1f7ba9d902b.bin":[18,478209,146874],"tiles/402d14809c43eabf.bin":[18,625083,82382],"tiles/17c5a2763fa4e552.bin":[18,707465,2033],"tiles/8469dd3ad4b25938.bin":[18,709498,8569],"tiles/b73dc91b9bfc98a8.bin":[18,718067,50961],"tiles/6bf10226198b6c4f.bin":[18,769028,6148],"tiles/7a99948fa0a817f4.bin":[18,775176,15431],"tiles/fab8db710b68ffac.bin":[19,0,33089],"tiles/c27ffdef4130aae4.bin":[19,33089,116685],"tiles/4b24701e7d4db647.bin":[19,149774,23777],"tiles/719c92535823b0ed.bin":[19,173551,16390],"tiles/af8154e434773f8f.bin":[19,189941,118093],"tiles/8d2e700a9431902d.bin":[19,308034,89715],"tiles/f6bbb4db273d5e96.bin":[19,397749,158560],"tiles/95c7ccaa7e3ea273.bin":[19,556309,80758],"tiles/669ca46dd6238671.bin":[19,637067,42528],"tiles/b1a9ee63f3e08c33.bin":[19,679595,24094],"tiles/0102745929decd34.bin":[19,703689,6563],"tiles/6f68dd1cc8d87ed1.bin":[19,710252,2601],"tiles/349d9766e06d2e50.bin":[19,712853,107121],"tiles/29bac099e6594869.bin":[20,0,79929],"tiles/e55a4cf83375ea81.bin":[20,79929,15825],"tiles/99f1d5fb121bbe65.bin":[20,95754,5457],"tiles/d569a535cdde2d94.bin":[20,101211,14112],"tiles/9b1595660c18483a.bin":[20,115323,22338],"tiles/b53e32c95228d4f3.bin":[20,137661,94760],"tiles/90f9ca9300e86d77.bin":[20,232421,65185],"tiles/153884b5efc2abd4.bin":[20,297606,75744],"tiles/0f16aee86afc6139.bin":[20,373350,95703],"tiles/5e563c19bfc13f57.bin":[20,469053,85321],"tiles/494c5564c70df7f9.bin":[20,554374,92609],"tiles/3d7d5acc292d2675.bin":[20,646983,17393],"tiles/f3575094ab459e8d.bin":[20,664376,73725],"tiles/60f30faf0e00b744.bin":[20,738101,13662],"tiles/5c70b59d6985dc56.bin":[21,0,102768],"tiles/85a281592d923f83.bin":[21,102768,90739],"tiles/6a7f3688a6d4aca9.bin":[21,193507,48434],"tiles/fcad31edb46a9854.bin":[21,241941,63748],"tiles/635d40d8c9ac3b8e.bin":[21,305689,71584],"tiles/b830f00e589a9a72.bin":[21,377273,33655],"tiles/f8322c71c42ac7f8.bin":[21,410928,80323],"tiles/0729299497ec8b84.bin":[21,491251,9083],"tiles/2b39ddd522d3c12e.bin":[21,500334,32159],"tiles/ef1a6eb240c9ee9f.bin":[21,532493,9073],"tiles/8c9d9c6ea8a78586.bin":[21,541566,23244],"tiles/6bb022c333a7af04.bin":[21,564810,38503],"tiles/1bcb463d81816e07.bin":[21,603313,18380],"tiles/67b98f6ca53c1b28.bin":[21,621693,43826],"tiles/d551f7d37a7ee604.bin":[21,665519,49695],"tiles/b576b603b420ca31.bin":[21,715214,23988],"tiles/7442b1ee713b8fa0.bin":[21,739202,9699],"tiles/78c7707e86dbdb21.bin":[21,748901,18458],"tiles/eebb615f960b94f3.bin":[21,767359,16483],"tiles/4104e806cad09d81.bin":[21,783842,23415],"tiles/89d9178b394ebc6d.bin":[22,0,24580],"tiles/b151e20ddb5c4ec6.bin":[22,24580,29270],"tiles/78e4d5a2bad43552.bin":[22,53850,45457],"tiles/c936446ed281f3a4.bin":[22,99307,11928],"tiles/ae19b510dfd318ed.bin":[22,111235,18915],"tiles/41858af23ae92480.bin":[22,130150,8763],"tiles/ca8d6c27480be82f.bin":[22,138913,14238],"tiles/bcd89437928a42fd.bin":[22,153151,15434],"tiles/24bb134d8470706b.bin":[22,168585,27386],"tiles/db01986ad1115002.bin":[22,195971,12269],"tiles/813456a132c51bac.bin":[22,208240,174249],"tiles/6067b0d9a55b30d9.bin":[22,382489,28184],"tiles/c81f07439dc314b7.bin":[22,410673,4202],"tiles/d689a6dbb0ef33c6.bin":[22,414875,10929],"tiles/370f4209302b1a4c.bin":[22,425804,8437],"tiles/e57196109a4a2ade.bin":[22,434241,71528],"tiles/9e5e5f1c834c32d4.bin":[22,505769,46680],"tiles/1ca192b4ce478831.bin":[22,552449,86373],"tiles/b05263dcb5ebfce8.bin":[22,638822,96381],"tiles/faca324322f00040.bin":[22,735203,26302],"tiles/cbcb667a8c51b3a2.bin":[22,761505,32084],"tiles/21db54044ba31f56.bin":[22,793589,1654],"tiles/08c09d02499d63a5.bin":[22,795243,3739],"tiles/7535ce6077be5380.bin":[23,0,25831],"tiles/4d9aa52e7c7fe227.bin":[23,25831,2056],"tiles/108847bb74bbf008.bin":[23,27887,46056],"tiles/1567fd7bcd0700c1.bin":[23,73943,1473],"tiles/7a16febeeba6a0d1.bin":[23,75416,995],"tiles/00b03890bc50b470.bin":[23,76411,1913],"tiles/259b0946f74736ee.bin":[23,78324,5481],"tiles/0e199751d45e0024.bin":[23,83805,1882],"tiles/13b83673e25f01f4.bin":[23,85687,981],"tiles/90d827f5919dbe3a.bin":[23,86668,2216],"tiles/f717178be5ef3be0.bin":[23,88884,91971],"tiles/f9e3a662ffda88d7.bin":[23,180855,18322],"tiles/6f93881915b59a2a.bin":[23,199177,76894],"tiles/00bf244b2e25d331.bin":[23,276071,297],"tiles/4856acb7f3d7765b.bin":[23,276368,70871],"tiles/30796f51908f8e2f.bin":[23,347239,32107],"tiles/9772eb8086812de6.bin":[23,379346,9243],"tiles/66767930ba929818.bin":[23,388589,27800],"tiles/899debaf2e24d2a3.bin":[23,416389,89931],"tiles/066c72807612385f.bin":[23,506320,38032],"tiles/ca37dde823754029.bin":[23,544352,9208],"tiles/89512eb2aa081c17.bin":[23,553560,5687],"tiles/df9770bdd9f461db.bin":[23,559247,28984],"tiles/29372d539aae8d0f.bin":[23,588231,56372],"tiles/5d3538b770855377.bin":[23,644603,30612],"tiles/6cb7d218b89970b6.bin":[23,675215,30163],"tiles/66f691b94ba76092.bin":[23,705378,96911],"tiles/27fa8f82468974df.bin":[23,802289,3602],"tiles/a2f8d09382ea1906.bin":[23,805891,510],"tiles/21d4f59ba1403eab.bin":[23,806401,606],"tiles/bd835b67bfaf42d7.bin":[23,807007,414],"tiles/11a879d179cf490d.bin":[23,807421,1163],"tiles/8c1928f43aed75e6.bin":[23,808584,1959],"tiles/5d2c078ae4b4faf4.bin":[23,810543,279],"tiles/1987167a791c9ce2.bin":[23,810822,694],"tiles/9ecbf24b486bfb6d.bin":[23,811516,1472],"tiles/018286c2731ceefd.bin":[23,812988,625],"tiles/3178aae4857052f9.bin":[23,813613,144],"tiles/8eab14b1da34a62b.bin":[23,813757,718],"tiles/1c7bdffb6c6e4a36.bin":[24,0,12925],"tiles/93458de86ea879b7.bin":[24,12925,7275],"tiles/fa9cf1deef6c938c.bin":[24,20200,919],"tiles/0f0f1538b9b1d967.bin":[24,21119,16579],"tiles/e9fd91073bfe9141.bin":[24,37698,5649],"tiles/1ff96b06cfe810dd.bin":[24,43347,8009],"tiles/cf31fd63745cb18e.bin":[24,51356,7290],"tiles/020a1b8a2500334c.bin":[24,58646,4285],"tiles/6c7ac538d2c52037.bin":[24,62931,15933],"tiles/59b7f8eb7c03568c.bin":[24,78864,7299],"tiles/2a3f1b25b1ec6cc0.bin":[24,86163,599],"tiles/e6b547f948349aa5.bin":[24,86762,1788],"tiles/8a4fe42112ba2da6.bin":[24,88550,11359],"tiles/5906289b5aa4d67f.bin":[24,99909,14954],"tiles/bf31c4bb415afd18.bin":[24,114863,4989],"tiles/67aea27212f93b34.bin":[24,119852,22906],"tiles/8c719cf967964f68.bin":[24,142758,6679],"tiles/d1911aac44a13c70.bin":[24,149437,30121],"tiles/581520708f746c20.bin":[24,179558,67245],"tiles/20c9f42095f6e33e.bin":[24,246803,13488],"tiles/e0060311feced819.bin":[24,260291,26914],"tiles/6d1caae6a4e749dc.bin":[24,287205,61101],"tiles/3a8da4749053ae59.bin":[24,348306,13744],"tiles/7f641b9d6ecd436c.bin":[24,362050,1217],"tiles/ac537f96c77fe8c5.bin":[24,363267,18035],"tiles/6ff4ff5d7f5db91f.bin":[24,381302,18314],"tiles/8800fb2bd8b2eb20.bin":[24,399616,10776],"tiles/c3946cf51385e390.bin":[24,410392,20194],"tiles/171ab26373805094.bin":[24,430586,20713],"tiles/096a8c4327b6bc98.bin":[24,451299,36570],"tiles/df0152102a283470.bin":[24,487869,29861],"tiles/bddfed360e13f3f3.bin":[24,517730,25603],"tiles/da17287a8ae9b676.bin":[24,543333,42101],"tiles/6e1791b926878897.bin":[24,585434,25071],"tiles/5be656ec0fcd9c4c.bin":[24,610505,5691],"tiles/03e4f04ebf1573cb.bin":[24,616196,312],"tiles/e595224f36c9d49e.bin":[24,616508,293],"tiles/9ea3c1a76f0007b9.bin":[24,616801,147],"tiles/467bbd3283e7aa5b.bin":[24,616948,17581],"tiles/3d1c96101aa755cc.bin":[24,634529,343],"tiles/4933fbdadab07b1b.bin":[24,634872,37672],"tiles/9aead9ac2ecba006.bin":[24,672544,13479],"tiles/4becf1f9b3aa35b7.bin":[24,686023,146],"tiles/a4aa47f715d6f41b.bin":[24,686169,317],"tiles/cfb2694a841aef58.bin":[24,686486,9179],"tiles/486e45f736ce3f77.bin":[24,695665,28672],"tiles/1697a407d3b2eb9d.bin":[24,724337,52319],"tiles/0b9bd2fd96e92af0.bin":[24,776656,10593],"tiles/532abd4def39dec2.bin":[24,787249,11173],"tiles/696189a05445d5ee.bin":[25,0,23119],"tiles/da0ee841dd601c20.bin":[25,23119,26873],"tiles/8dd16f453ad6bec3.bin":[25,49992,6364],"tiles/f7435be773157d7a.bin":[25,56356,93734],"tiles/baa64fce4acafaf7.bin":[25,150090,62501],"tiles/0208ad71fdcbf59c.bin":[25,212591,49389],"tiles/20d0257597bbfc43.bin":[25,261980,10712],"tiles/e55946d56da29666.bin":[25,272692,11447],"tiles/de2ab81dde6e927b.bin":[25,284139,214],"tiles/4d982d71dd859d35.bin":[25,284353,9769],"tiles/7bf968216a6f5760.bin":[25,294122,824],"tiles/c872ba72dab8914f.bin":[25,294946,95051],"tiles/f0ef268339b8e444.bin":[25,389997,16342],"tiles/bd6cdeb34a3640d0.bin":[25,406339,41204],"tiles/225ea8b5b8b7e158.bin":[25,447543,47736],"tiles/f734459ac8ed827f.bin":[25,495279,22966],"tiles/c307d1b3d0998dec.bin":[25,518245,43426],"tiles/fd2654837bb8ebf2.bin":[25,561671,47950],"tiles/e9be2a3f1232d75f.bin":[25,609621,54351],"tiles/15e847e531d6ca22.bin":[25,663972,24616],"tiles/4a982b51046ce18a.bin":[25,688588,8044],"tiles/a08c27756ccd682e.bin":[25,696632,7843],"tiles/ffe1c79b84e61003.bin":[25,704475,32286],"tiles/1516f4ab38b54247.bin":[25,736761,33358],"tiles/53496e1764eb5147.bin":[25,770119,42227],"tiles/f670cdc4be02c655.bin":[26,0,55304],"tiles/b99f69d70d314d9b.bin":[26,55304,30460],"tiles/be8c15934a105947.bin":[26,85764,342],"tiles/1470337cdb292801.bin":[26,86106,33939],"tiles/78d761f97821b600.bin":[26,120045,44826],"tiles/1c9b5b86047d2e2a.bin":[26,164871,51929],"tiles/3deb4686d54ca115.bin":[26,216800,17869],"tiles/9a627b862cc97e83.bin":[26,234669,6029],"tiles/77e047747fb03c85.bin":[26,240698,21780],"tiles/522317d2608a305b.bin":[26,262478,16765],"tiles/a8e321cba954f292.bin":[26,279243,19684],"tiles/3a8ce57ee6bfa27e.bin":[26,298927,19082],"tiles/ae7bd1dccbe066f4.bin":[26,318009,23793],"tiles/384e9a890a736d36.bin":[26,341802,23617],"tiles/f5527a20fb669dd7.bin":[26,365419,43881],"tiles/738e10fe11e5f39c.bin":[26,409300,20585],"tiles/5e5e9e4efa165930.bin":[26,429885,24069],"tiles/0aedacfdba0e6dd8.bin":[26,453954,20551],"tiles/8098029d59f2aa77.bin":[26,474505,21235],"tiles/7f97134c6c30364f.bin":[26,495740,33816],"tiles/48a89a31388ec402.bin":[26,529556,26440],"tiles/a83aa5f41c1938d9.bin":[26,555996,12330],"tiles/8bc61c9b99317967.bin":[26,568326,103049],"tiles/c64e80d500126a2e.bin":[26,671375,107475],"tiles/9a62117f22a130d1.bin":[27,0,151841],"tiles/7648b0a7816c47a1.bin":[27,151841,70011],"tiles/3f77cb733b51564f.bin":[27,221852,147889],"tiles/20362f381340e441.bin":[27,369741,33182],"tiles/fcedf650932f200b.bin":[27,402923,5546],"tiles/076215eaea04ecf3.bin":[27,408469,15664],"tiles/a802334cde865cf9.bin":[27,424133,87277],"tiles/b5f4a0c4c09e64ec.bin":[27,511410,15608],"tiles/7e1bb8d5582009e2.bin":[27,527018,35660],"tiles/fdd970d03482a723.bin":[27,562678,30744],"tiles/a799c30202aab7ac.bin":[27,593422,1650],"tiles/418da1e3b2294081.bin":[27,595072,6824],"tiles/a66cb0004cf53ce1.bin":[27,601896,8677],"tiles/197e3b70e25a0274.bin":[27,610573,26064],"tiles/430461cd5cf22e2e.bin":[27,636637,21996],"tiles/b4432a957fbe855b.bin":[27,658633,2642],"tiles/34825c7fc87491d8.bin":[27,661275,19772],"tiles/cb6fa2466afa46ef.bin":[27,681047,11594],"tiles/c62d14662f887352.bin":[27,692641,28946],"tiles/ba1fa67adb44e631.bin":[27,721587,36955],"tiles/6165911652de74e4.bin":[27,758542,20061],"tiles/f6f2d28b7bef81b1.bin":[27,778603,40571],"tiles/08b6b734b2a66e0e.bin":[28,0,23754],"tiles/dc2d3806938c4f39.bin":[28,23754,34231],"tiles/edec893310e0cf2a.bin":[28,57985,53993],"tiles/b873c33560a55d5c.bin":[28,111978,23524],"tiles/b55a8ed0e5ba695a.bin":[28,135502,27619],"tiles/34228d8095b64230.bin":[28,163121,46203],"tiles/c274b5a6f01eeaa1.bin":[28,209324,35408],"tiles/bdc3c11274b55f7d.bin":[28,244732,40251],"tiles/1ed270f8ec012249.bin":[28,284983,31161],"tiles/3cf04844ffa6395b.bin":[28,316144,48065],"tiles/c05d19f13da27bf1.bin":[28,364209,93984],"tiles/48374db52beeb695.bin":[28,458193,82513],"tiles/e343448e5e42d2d4.bin":[28,540706,34753],"tiles/bbec4e84351e8d9f.bin":[28,575459,95602],"tiles/f2b9ee2ccb186b35.bin":[28,671061,17856],"tiles/0bf834fbd7bc94ed.bin":[28,688917,28744],"tiles/5b10f89f2598acf2.bin":[28,717661,9580],"tiles/32d4434db621ea8c.bin":[28,727241,45297],"tiles/0e50de8c84d218a0.bin":[29,0,138699],"tiles/55f7c2e56179b4a2.bin":[29,138699,139575],"tiles/457750c7e10e20f5.bin":[29,278274,101749],"tiles/e7a290416835f713.bin":[29,380023,109261],"tiles/3e3f3b4a5c2a5e6d.bin":[29,489284,99742],"tiles/d6c65eaa6bbcf1c1.bin":[29,589026,115940],"tiles/a633a8b593343fca.bin":[29,704966,108751],"tiles/b4075b9d0bf41063.bin":[30,0,144463],"tiles/37883c491e0dafd3.bin":[30,144463,126983],"tiles/58d6077cb84dc320.bin":[30,271446,154363],"tiles/709090b3dde4140a.bin":[30,425809,152074],"tiles/629c172708357630.bin":[30,577883,74859],"tiles/cf7844eb493ec86a.bin":[30,652742,4934],"tiles/e321ef95231a6b33.bin":[30,657676,70159],"tiles/5b42fe6bac61fadd.bin":[31,0,100660],"tiles/1455f0ddda70f39a.bin":[31,100660,165043],"tiles/28aeb2190151f01d.bin":[31,265703,146160],"tiles/fca70a9b2b138ea5.bin":[31,411863,14773],"tiles/8cbc190cf98c03a8.bin":[31,426636,144385],"tiles/32249a53a89a0c4a.bin":[31,571021,144483],"tiles/38da97756caf28fc.bin":[31,715504,1040],"tiles/a41a76190aa3996d.bin":[31,716544,27362],"tiles/855465d2df1e29c6.bin":[32,0,135065],"tiles/4cde5c8d85e7faae.bin":[32,135065,9825],"tiles/79ef6df6b8b8c6cd.bin":[32,144890,134986],"tiles/bcf3c11b4ffaff29.bin":[32,279876,136011],"tiles/0113fc815491b520.bin":[32,415887,137210],"tiles/cb95a4a2916b89ce.bin":[32,553097,3112],"tiles/9a04ae4282f652c4.bin":[32,556209,148254],"tiles/f73ce7d79371dfb9.bin":[33,0,169524],"tiles/9e20dbdb2fcf3a5f.bin":[33,169524,11073],"tiles/dfa3f6e30de99f57.bin":[33,180597,46262],"tiles/01e9c604f76e845b.bin":[33,226859,54261],"tiles/5adb0ac9a61e7b9a.bin":[33,281120,1015],"tiles/37ea535d76c2ab2a.bin":[33,282135,6139],"tiles/82639f9b6f16ed89.bin":[33,288274,897],"tiles/d187aec1409ed40d.bin":[33,289171,13846],"tiles/ea750193f18a9573.bin":[33,303017,22391],"tiles/e85f825c50a8fe5e.bin":[33,325408,20500],"tiles/4ba40f9b185c628a.bin":[33,345908,5587],"tiles/c4b30ea10b1e8259.bin":[33,351495,68312],"tiles/1c52ec0206b91ab0.bin":[33,419807,92350],"tiles/cd97e0fe891c834c.bin":[33,512157,2452],"tiles/e336b6834c024e90.bin":[33,514609,3297],"tiles/b416582bc79d145c.bin":[33,517906,92817],"tiles/c01102185bf3bb67.bin":[33,610723,628],"tiles/5c0e06b33c45b8f5.bin":[33,611351,925],"tiles/da6352d4fd7a0c0f.bin":[33,612276,13908],"tiles/fcff82668a571bf2.bin":[33,626184,5810],"tiles/21a9540028e910f0.bin":[33,631994,17138],"tiles/1f55a710a5d7a14e.bin":[33,649132,39331],"tiles/cf6796b7e7a66925.bin":[33,688463,47151],"tiles/44f322e22353fdff.bin":[33,735614,37396],"tiles/04b05a55b9a105ca.bin":[34,0,54513],"tiles/77d21185f172b7da.bin":[34,54513,99272],"tiles/175f77fdcf1ff6e4.bin":[34,153785,142104],"tiles/ad50a4b3d543024d.bin":[34,295889,142441],"tiles/7540730b3636b710.bin":[34,438330,232357],"tiles/feba8bc33a4f97cb.bin":[34,670687,6418],"tiles/5df73e3fbcfaea46.bin":[34,677105,191],"tiles/fc049603f8c40347.bin":[34,677296,11723],"tiles/36951da6d9237324.bin":[34,689019,2402],"tiles/352636a4cece7e27.bin":[34,691421,36794],"tiles/6599418cc142f0bc.bin":[34,728215,17757],"tiles/4bf1b0357724466a.bin":[34,745972,5492],"tiles/01ef173049541968.bin":[34,751464,21718],"tiles/c3f6afd136e7e94e.bin":[34,773182,24626],"tiles/28a0dea916657b82.bin":[35,0,33982],"tiles/ebfb8f180dbd415f.bin":[35,33982,14728],"tiles/aebfc7db2c7be714.bin":[35,48710,44300],"tiles/dabe9fcb20fbe8d2.bin":[35,93010,4120],"tiles/9f50fc87fcf74ebc.bin":[35,97130,161],"tiles/0f5a21721c34173b.bin":[35,97291,47507],"tiles/06a76c9402e62f05.bin":[35,144798,2448],"tiles/d31c952347b91da7.bin":[35,147246,19722],"tiles/d6bac6cd3437f39f.bin":[35,166968,5211],"tiles/23f7175233f82b90.bin":[35,172179,99733],"tiles/9cf6514177b65c31.bin":[35,271912,121572],"tiles/525698c580b8b691.bin":[35,393484,5077],"tiles/a021bc6e0517e9f4.bin":[35,398561,10732],"tiles/9ae08f8e8a6af074.bin":[35,409293,5774],"tiles/f2ea33d5204a02e1.bin":[35,415067,19567],"tiles/05876b63464acea5.bin":[35,434634,14357],"tiles/43afc54abd0bd705.bin":[35,448991,8857],"tiles/7fda51aff75360ec.bin":[35,457848,5247],"tiles/42498d4a98a52a59.bin":[35,463095,10283],"tiles/8f74fb1bc5733644.bin":[35,473378,21737],"tiles/0e83fdd9816e328f.bin":[35,495115,6699],"tiles/f9e8eabfdbb7da90.bin":[35,501814,9180],"tiles/2753ff5eba147c85.bin":[35,510994,5433],"tiles/67a0a264e8c0c639.bin":[35,516427,8842],"tiles/4a9740d93bd20bc5.bin":[35,525269,14584],"tiles/152d071fdc59e29d.bin":[35,539853,17076],"tiles/975c65c19e6c035d.bin":[35,556929,37682],"tiles/a46e8cd51be08360.bin":[35,594611,665],"tiles/298a0aad6d0d9212.bin":[35,595276,192733],"tiles/deb1ee68c847a40b.bin":[35,788009,3293],"tiles/33a3ae70696bf9c1.bin":[35,791302,11621],"tiles/022dc6ba20ac33d8.bin":[35,802923,6195],"tiles/26a70ad5363c393d.bin":[35,809118,9088],"tiles/bf354c1b31d68179.bin":[36,0,2249],"tiles/6e056eb2c3abd351.bin":[36,2249,22862],"tiles/37468c9cbedfd867.bin":[36,25111,22664],"tiles/87589a760cb418d1.bin":[36,47775,9891],"tiles/c52827b1eab4ced3.bin":[36,57666,1594],"tiles/af2eb2d3690305e5.bin":[36,59260,139972],"tiles/428db8920f770b65.bin":[36,199232,121499],"tiles/8fa927e7f543f357.bin":[36,320731,40631],"tiles/d3e4e1ecb7412e5d.bin":[36,361362,227049],"tiles/c72029ffdb4a4c5e.bin":[37,0,341243],"tiles/06fc0881fd942c6a.bin":[37,341243,57952],"tiles/405f5b908f348767.bin":[37,399195,19888],"tiles/cd485a0fabc9ca00.bin":[37,419083,15374],"tiles/f9b658c932e33918.bin":[37,434457,6416],"tiles/a59b472138744f1b.bin":[37,440873,20680],"tiles/e2747d380ac6cdcc.bin":[37,461553,17875],"tiles/ee3ca09874288139.bin":[37,479428,1636],"tiles/e2bcde83d2af8283.bin":[37,481064,4902],"tiles/c1650306ecd6f443.bin":[37,485966,40306],"tiles/4a26c8ab0ee9fee8.bin":[37,526272,193071],"tiles/91b7548eac1387bc.bin":[38,0,193898],"tiles/28979fec12c05a5e.bin":[38,193898,48817],"tiles/4a8ae4e2ef1e61f0.bin":[38,242715,196388],"tiles/b40b49b2cb4c9e48.bin":[38,439103,194226],"tiles/4737444febdf3b7d.bin":[38,633329,8566],"tiles/5b04ef7668980cae.bin":[38,641895,83814],"tiles/f7b3bdd9990c467e.bin":[39,0,156117],"tiles/dcbba03dcecad4bb.bin":[39,156117,11298],"tiles/4f92af51923055cc.bin":[39,167415,16444],"tiles/8da9d6052d841f66.bin":[39,183859,14779],"tiles/1912b219026ece39.bin":[39,198638,160],"tiles/ce187a401821cc13.bin":[39,198798,1055],"tiles/c313f608ab1c0642.bin":[39,199853,2133],"tiles/ba42a32bb5ab927c.bin":[39,201986,329],"tiles/987c74dc7bd66a48.bin":[39,202315,537],"tiles/207ca9f20358bf9f.bin":[39,202852,432],"tiles/754b45219913192e.bin":[39,203284,5188],"tiles/0b679763d5959226.bin":[39,208472,636],"tiles/066162b6e554bb95.bin":[39,209108,303],"tiles/232bf6fb47226d09.bin":[39,209411,7671],"tiles/59f39179cadbbaf8.bin":[39,217082,631],"tiles/ed79507784e7f1e0.bin":[39,217713,41048],"tiles/9c48c2a7f92d74c3.bin":[39,258761,37204],"tiles/2c18c57804157a09.bin":[39,295965,3339],"tiles/011f7644651fad74.bin":[39,299304,7695],"tiles/3e2b377acc2e4225.bin":[39,306999,2264],"tiles/43b0e51b7d03f6ec.bin":[39,309263,7910],"tiles/ed776de210e7e368.bin":[39,317173,7983],"tiles/918c4dfd29f5b93f.bin":[39,325156,11723],"tiles/31bd3e16c7248094.bin":[39,336879,10823],"tiles/736c77a4034c384f.bin":[39,347702,168405],"tiles/d8340290dd0e70a9.bin":[39,516107,10261],"tiles/290dd4432f30a465.bin":[39,526368,10119],"tiles/0d4b61a32334a009.bin":[39,536487,166977],"tiles/216d36efe3aa87a0.bin":[40,0,180415],"tiles/f7ec2ce0e5e20a72.bin":[40,180415,180021],"tiles/854307db16a4964f.bin":[40,360436,2140],"tiles/227cf085bb0aa3f3.bin":[40,362576,3873],"tiles/ff453ae87055b94b.bin":[40,366449,14803],"tiles/81797912724a09bc.bin":[40,381252,25302],"tiles/2889832352d9351e.bin":[40,406554,67754],"tiles/bfd3ea83a9b838be.bin":[40,474308,8440],"tiles/f8bac96470a55794.bin":[40,482748,9631],"tiles/371ad789a6a2650a.bin":[40,492379,17651],"tiles/df1bfe687ed40407.bin":[40,510030,15880],"tiles/2f94b8c02f15c92a.bin":[40,525910,20582],"tiles/7d37b7477bc010b1.bin":[40,546492,41700],"tiles/b7b4c2577a5bdcc7.bin":[40,588192,54047],"tiles/28651d16692c5c68.bin":[40,642239,9672],"tiles/b43bd1d92e93299c.bin":[40,651911,54606],"tiles/abbfdc376c4b930d.bin":[40,706517,82418],"tiles/7242fb2b2b86f9e6.bin":[41,0,58717],"tiles/10407ed395d661e9.bin":[41,58717,8109],"tiles/3f9593596d5504e5.bin":[41,66826,9200],"tiles/dcb36f9ea60538a7.bin":[41,76026,25026],"tiles/5ad15e92caa15d77.bin":[41,101052,34319],"tiles/aa3b63f6fb3ed21b.bin":[41,135371,17090],"tiles/8abb270974c12089.bin":[41,152461,73868],"tiles/1e8ef2bf538512ad.bin":[41,226329,37982],"tiles/c213bac04dda8ddc.bin":[41,264311,79591],"tiles/f7a63b2988f8c37b.bin":[41,343902,111783],"tiles/e530c574c76e1ac0.bin":[41,455685,53223],"tiles/8777b70b690c6057.bin":[41,508908,93468],"tiles/33891446c10c8e32.bin":[41,602376,254],"tiles/a4cdd77c81f43217.bin":[41,602630,10959],"tiles/3c87ca25187662a8.bin":[41,613589,374],"tiles/79ba3ac325a86b01.bin":[41,613963,8112],"tiles/0acdf8acee68cae1.bin":[41,622075,213],"tiles/3a55587317b7d2c5.bin":[41,622288,952],"tiles/a1a10003c2b196d0.bin":[41,623240,550],"tiles/e9c31f8d7bdc79f1.bin":[41,623790,276],"tiles/6674a25e73b0f04c.bin":[41,624066,192],"tiles/d81f44bc223999c7.bin":[41,624258,401],"tiles/56f5ca36d7804b58.bin":[41,624659,399],"tiles/8a0dae76f7dea390.bin":[41,625058,165403],"tiles/7f05d8e74431435e.bin":[41,790461,10727],"tiles/c95c16cdfc2ea9d6.bin":[41,801188,710],"tiles/0950f08a2be76fd1.bin":[41,801898,333],"tiles/a51c273a80c7edec.bin":[42,0,30818],"tiles/6cf2d962722f6853.bin":[42,30818,8134],"tiles/445e21d2609cbd0c.bin":[42,38952,151565],"tiles/8cb40f172e8d5d83.bin":[42,190517,154882],"tiles/02a9aab385b4761f.bin":[42,345399,91312],"tiles/bff5c87be436ac58.bin":[42,436711,68889],"tiles/bde610d5715f501f.bin":[42,505600,55934],"tiles/7799ff031217a471.bin":[42,561534,140322],"tiles/9273e6c96ba2a042.bin":[42,701856,10726],"tiles/6e10847b5cd35b72.bin":[42,712582,86413],"tiles/c28188d644d1dc1a.bin":[43,0,32342],"tiles/6f5ceac6fbc2c62d.bin":[43,32342,95958],"tiles/c12cca61b4204b25.bin":[43,128300,87711],"tiles/442923fe56fb58f4.bin":[43,216011,146585],"tiles/51ddfb97fe689bde.bin":[43,362596,21371],"tiles/800d6966296e950e.bin":[43,383967,25346],"tiles/69cf5e868268c587.bin":[43,409313,33253],"tiles/b29072191913f347.bin":[43,442566,94707],"tiles/ab112ad578f6ea8b.bin":[43,537273,5654],"tiles/1fef7cfdc0907714.bin":[43,542927,34728],"tiles/d8e8ad069fce9644.bin":[43,577655,10187],"tiles/6f8a7d306a6a0d2c.bin":[43,587842,4422],"tiles/f14dfdd3e2ec1a4e.bin":[43,592264,13986],"tiles/40d8901132e23227.bin":[43,606250,33893],"tiles/336b85fcf565446a.bin":[43,640143,3186],"tiles/e2a6b307dd139947.bin":[43,643329,34786],"tiles/189a17202347a5e2.bin":[43,678115,21800],"tiles/6f97431ec1d25731.bin":[43,699915,15552],"tiles/00e90567c67d2072.bin":[43,715467,9506],"tiles/34a40ec05eb02917.bin":[43,724973,18484],"tiles/99989e9160497e6d.bin":[43,743457,48724],"tiles/3ecceae7f8b2a70e.bin":[43,792181,130],"tiles/0e19449121d169f5.bin":[43,792311,20685],"tiles/093e17f90890f56d.bin":[44,0,57100],"tiles/1c71d99615e3c9c9.bin":[44,57100,9639],"tiles/22f4fe81e98ff5ad.bin":[44,66739,16346],"tiles/048d4dc789c3e8e9.bin":[44,83085,35112],"tiles/7074613fa34cb30c.bin":[44,118197,5985],"tiles/b494311a04082c76.bin":[44,124182,745],"tiles/e7430439bd48d006.bin":[44,124927,17963],"tiles/fa1e85aacd38088c.bin":[44,142890,30680],"tiles/bf36d8def2cc683a.bin":[44,173570,2707],"tiles/c065f647b21f615d.bin":[44,176277,33547],"tiles/e99a9766e09ad467.bin":[44,209824,55137],"tiles/9d375a949bc25dec.bin":[44,264961,129850],"tiles/e7bc212310968a4a.bin":[44,394811,3842],"tiles/c67a6d4b50889ce3.bin":[44,398653,3255],"tiles/b76d33eeca7bfea7.bin":[44,401908,1561],"tiles/80c3f31a8875412b.bin":[44,403469,6870],"tiles/cd6e857fd767a255.bin":[44,410339,8706],"tiles/a83979474e71ef33.bin":[44,419045,15438],"tiles/1adf899af75ea283.bin":[44,434483,10920],"tiles/7babefdd38236b62.bin":[44,445403,12049],"tiles/9b7868b30a3fc392.bin":[44,457452,222],"tiles/6c0a6c5879b028d5.bin":[44,457674,24607],"tiles/86a337b471f95409.bin":[44,482281,349],"tiles/ab4319594094b240.bin":[44,482630,500],"tiles/e409e3fe162d1418.bin":[44,483130,26612],"tiles/cfa4c25501095e96.bin":[44,509742,42358],"tiles/2b5b5b21eb825c98.bin":[44,552100,2133],"tiles/433c010b1082579e.bin":[44,554233,1129],"tiles/8c967b1730744491.bin":[44,555362,10886],"tiles/ee9196de632e4275.bin":[44,566248,861],"tiles/37ca1def403f5a0c.bin":[44,567109,967],"tiles/41c6a085d07ac5ff.bin":[44,568076,120],"tiles/86d9bcb679aa78f4.bin":[44,568196,182051],"tiles/4564e228ef345b0a.bin":[45,0,105641],"tiles/8fa82711271fbc3a.bin":[45,105641,101401],"tiles/13a231d2f3032a22.bin":[45,207042,94091],"tiles/c0be90d5009f7fb3.bin":[45,301133,84293],"tiles/0934d8f5599c3e36.bin":[45,385426,2914],"tiles/ad5e655444024d40.bin":[45,388340,135540],"tiles/2e225ee8e2ef1605.bin":[45,523880,31703],"tiles/f885261108a555c1.bin":[45,555583,134304],"tiles/499e870f764d6468.bin":[45,689887,108230],"tiles/42231927a169e7fa.bin":[46,0,72852],"tiles/faf4176817ecdaf0.bin":[46,72852,126],"tiles/b366fa394fb3de32.bin":[46,72978,188],"tiles/1edef147d8654d8e.bin":[46,73166,170208],"tiles/ca37ca526a2d9eac.bin":[46,243374,343],"tiles/48734434df44aafd.bin":[46,243717,280],"tiles/4958a77a8b053344.bin":[46,243997,322],"tiles/a2149001a7ef96c7.bin":[46,244319,4605],"tiles/3f778f65f8089d0d.bin":[46,248924,9262],"tiles/833a5f9546a93c1f.bin":[46,258186,230],"tiles/e4d621019bbcba33.bin":[46,258416,15008],"tiles/60dfc0274d164093.bin":[46,273424,7291],"tiles/be24d4af52a3d2c6.bin":[46,280715,2384],"tiles/56a369ff81b048ff.bin":[46,283099,11736],"tiles/42ac18500458ebf6.bin":[46,294835,6171],"tiles/b2a4080e1ee2d749.bin":[46,301006,13225],"tiles/4a07ba1d8b37a0d1.bin":[46,314231,20209],"tiles/f032aff2db050292.bin":[46,334440,35094],"tiles/8401b0145f7a1379.bin":[46,369534,12679],"tiles/d3b996ace3f35335.bin":[46,382213,1961],"tiles/c8d72e868d450712.bin":[46,384174,77771],"tiles/4660d5f8877109e0.bin":[46,461945,1559],"tiles/967c40ed9c3601ce.bin":[46,463504,44314],"tiles/c08fe6adbd7e2a28.bin":[46,507818,473],"tiles/68b95fc39340d749.bin":[46,508291,9136],"tiles/e2b22bf3030b39f4.bin":[46,517427,31613],"tiles/e6fa91705c62459c.bin":[46,549040,10208],"tiles/21237daf500316b0.bin":[46,559248,79015],"tiles/f694fa87878b9919.bin":[46,638263,31881],"tiles/0ecd6243f75d1913.bin":[46,670144,64902],"tiles/0d1e18fcba8c6f36.bin":[46,735046,24e3],"tiles/1e2396dadc6819eb.bin":[46,759046,915],"tiles/8969e55fbbf9a2f0.bin":[46,759961,12115],"tiles/9ec76285b3ec99e7.bin":[46,772076,917],"tiles/4d7bfd840cd2ba5d.bin":[46,772993,8359],"tiles/64c4e2c0fd337742.bin":[46,781352,1454],"tiles/97e8f128ea5955d2.bin":[46,782806,3009],"tiles/86463d102da1c42a.bin":[46,785815,259],"tiles/c0ba50e38f861f80.bin":[46,786074,3710],"tiles/11c72e8fe4a57603.bin":[46,789784,2556],"tiles/78aba856dde5a549.bin":[46,792340,3833],"tiles/e8eb4b4e47ee5a91.bin":[46,796173,2402],"tiles/e1dca15d97064300.bin":[46,798575,16333],"tiles/72d3cdd3ada21df6.bin":[46,814908,1476],"tiles/46c9899db9fe6657.bin":[46,816384,2018],"tiles/c5c100af7c3cb0b2.bin":[47,0,21645],"tiles/2309bea4b6b33e53.bin":[47,21645,8155],"tiles/a51e0773ac07a7e5.bin":[47,29800,9827],"tiles/20c80ccd32d9ebeb.bin":[47,39627,22813],"tiles/5e85d01473ea6d8b.bin":[47,62440,10651],"tiles/dfd3120de16d4438.bin":[47,73091,3532],"tiles/996d14684bac7059.bin":[47,76623,1543],"tiles/2c6016eaf5114c05.bin":[47,78166,1187],"tiles/8f5b0950449db98b.bin":[47,79353,601],"tiles/17c6996888739992.bin":[47,79954,523],"tiles/a164e1f90ce89c9d.bin":[47,80477,2042],"tiles/845e631184cb50ff.bin":[47,82519,2638],"tiles/89d584adc5a10b88.bin":[47,85157,1340],"tiles/144b80ced74d55b7.bin":[47,86497,289],"tiles/771c6b85ddde8645.bin":[47,86786,481],"tiles/99219e08bf2c5eec.bin":[47,87267,274],"tiles/61afdcd2e5afff03.bin":[47,87541,147],"tiles/c950d24c0f667212.bin":[47,87688,194],"tiles/2b445d1bde9d9147.bin":[47,87882,13966],"tiles/94c597ddf7605c26.bin":[47,101848,7988],"tiles/13153c66a796af5c.bin":[47,109836,6843],"tiles/dab524bef34fad30.bin":[47,116679,4438],"tiles/05dc630a60eb326d.bin":[47,121117,19513],"tiles/5d6dd510e418115e.bin":[47,140630,10152],"tiles/d01dd21ec0165f11.bin":[47,150782,883],"tiles/2dbabb4ccc3bc659.bin":[47,151665,12535],"tiles/3d07ec31890c48eb.bin":[47,164200,8668],"tiles/df8b02b966d31e13.bin":[47,172868,4928],"tiles/0bd34b8483f44c5a.bin":[47,177796,11873],"tiles/ae5377bb4e77ef5d.bin":[47,189669,3557],"tiles/0ad91d40954ec5b8.bin":[47,193226,554],"tiles/07011c4e04d9c3e2.bin":[47,193780,210],"tiles/584005ba3659681e.bin":[47,193990,400],"tiles/af05763719d4b597.bin":[47,194390,6183],"tiles/35c430d434bf5d7e.bin":[47,200573,270],"tiles/5ccc25451577200a.bin":[47,200843,2410],"tiles/c4d0756b94e8e736.bin":[47,203253,8362],"tiles/1bee37af905978fc.bin":[47,211615,5054],"tiles/d4c859367134c772.bin":[47,216669,9415],"tiles/5ea417214448f781.bin":[47,226084,3943],"tiles/80255013182a2f09.bin":[47,230027,2443],"tiles/6197694863f1d6fa.bin":[47,232470,397],"tiles/4d99ce693dbb1098.bin":[47,232867,5175],"tiles/ad24c7901d46f703.bin":[47,238042,7247],"tiles/87eeea2ea221e3e9.bin":[47,245289,1438],"tiles/0ebc155a0682c269.bin":[47,246727,4750],"tiles/08d13e2423acd0b8.bin":[47,251477,11230],"tiles/c7da5774534c390a.bin":[47,262707,19156],"tiles/79cbe504a4f449bd.bin":[47,281863,22328],"tiles/2ebf202e414f92e6.bin":[47,304191,9202],"tiles/939aa782c9eae7c5.bin":[47,313393,9523],"tiles/f509d28e8a44eeb0.bin":[47,322916,9966],"tiles/8c865b61004031a0.bin":[47,332882,4629],"tiles/56e88791f889862a.bin":[47,337511,16910],"tiles/16baec64a03b5cb0.bin":[47,354421,5458],"tiles/42d00a5457e67d9f.bin":[47,359879,12372],"tiles/6e416d9f1d751344.bin":[47,372251,21593],"tiles/0cb5ecd152adfb06.bin":[47,393844,27197],"tiles/820f4d23020c8d68.bin":[47,421041,6001],"tiles/001f890c7dab0e61.bin":[47,427042,7623],"tiles/2e44ae924785c76e.bin":[47,434665,16202],"tiles/cb035d8391711f8f.bin":[47,450867,17233],"tiles/4eb22a30688cd583.bin":[47,468100,5287],"tiles/063e0a758323f658.bin":[47,473387,165172],"tiles/4e7213e0bf0d671b.bin":[47,638559,680],"tiles/4aa0d3b40845ab56.bin":[47,639239,284],"tiles/fbed4e35ad7a03d9.bin":[47,639523,23816],"tiles/93d8080b0237cfab.bin":[47,663339,382],"tiles/2ecd273208b3d857.bin":[47,663721,19624],"tiles/ce2805b1219b5ef2.bin":[47,683345,506],"tiles/bff537d234d0c19e.bin":[47,683851,2074],"tiles/5797412b5d87bfc5.bin":[47,685925,7693],"tiles/4e26627b0299b225.bin":[47,693618,44595],"tiles/a9fbf3e2216f683b.bin":[47,738213,420],"tiles/d4eeae33e102b964.bin":[47,738633,416],"tiles/79d42eba650634fb.bin":[47,739049,35969],"tiles/fd83f7b3b002bb9f.bin":[47,775018,34623],"tiles/2782e4b8177ceece.bin":[47,809641,428],"tiles/cb4b103f889b92f8.bin":[47,810069,419],"tiles/e60d3eaff22f6409.bin":[48,0,27010],"tiles/ee3bdce71ccad330.bin":[48,27010,6834],"tiles/816a150f998797de.bin":[48,33844,1788],"tiles/c0a278a60a466bef.bin":[48,35632,13611],"tiles/1e0619be30f4665b.bin":[48,49243,19386],"tiles/7582012a03b1b2f0.bin":[48,68629,886],"tiles/456c7a8e9f5d2e05.bin":[48,69515,5367],"tiles/32c613f34e7a3fe3.bin":[48,74882,43405],"tiles/9a0dc1efe16a260d.bin":[48,118287,30233],"tiles/4b9fd39b4dbb152a.bin":[48,148520,19035],"tiles/560b1fadd8e3b877.bin":[48,167555,6898],"tiles/82320c485eb0472d.bin":[48,174453,13188],"tiles/de98727a25602f38.bin":[48,187641,25526],"tiles/12b51bd2f9770e1c.bin":[48,213167,40518],"tiles/733f261acfb0641a.bin":[48,253685,46070],"tiles/e744cc04da91e116.bin":[48,299755,28966],"tiles/c4608eba5c5168e8.bin":[48,328721,49478],"tiles/731f2cd1d11f1194.bin":[48,378199,15449],"tiles/31ddf066ec99c58e.bin":[48,393648,4080],"tiles/cb2d4d0357ba99b3.bin":[48,397728,32143],"tiles/486bc6dcdd8565e6.bin":[48,429871,69458],"tiles/c3453e762762fcf1.bin":[48,499329,64056],"tiles/41549b857fb343fd.bin":[48,563385,17774],"tiles/6189165c8158ef7d.bin":[48,581159,33176],"tiles/f7315e9a328da8cd.bin":[48,614335,35973],"tiles/8bd7664ce35934ac.bin":[48,650308,17734],"tiles/9243f523f9961c3a.bin":[48,668042,11570],"tiles/1e415a28d6e31b29.bin":[48,679612,477],"tiles/0e0d664416317d07.bin":[48,680089,1903],"tiles/219fad39979eaad7.bin":[48,681992,12928],"tiles/4dcffd942261821f.bin":[48,694920,53906],"tiles/c98504010fc497ed.bin":[48,748826,817],"tiles/3dedad7d6e8568a7.bin":[48,749643,1988],"tiles/36d9b99d82c79bf3.bin":[48,751631,2957],"tiles/6c7b4ff530b3c7bd.bin":[48,754588,3248],"tiles/61a319e17362c678.bin":[48,757836,727],"tiles/35a5231dc1e68ff5.bin":[48,758563,34273],"tiles/58672f05bd1681e4.bin":[48,792836,11652],"tiles/c46be1f12fa887ce.bin":[49,0,71521],"tiles/6d02aef1c3096d87.bin":[49,71521,5490],"tiles/b8eb6e283e0a2c5e.bin":[49,77011,97535],"tiles/18b01afb818ff90b.bin":[49,174546,17747],"tiles/2caa82acdff51056.bin":[49,192293,17391],"tiles/eb34dd86ab840473.bin":[49,209684,26312],"tiles/25cc323421439186.bin":[49,235996,50445],"tiles/e73a5b5d595b2429.bin":[49,286441,6219],"tiles/7217483f387413e6.bin":[49,292660,11803],"tiles/c654e76cdce5cb3d.bin":[49,304463,1486],"tiles/2b7b3736c1c7a73f.bin":[49,305949,20573],"tiles/27a98e4af848b7d8.bin":[49,326522,1305],"tiles/0866aca279532a94.bin":[49,327827,983],"tiles/0cc022ac2fb73ed2.bin":[49,328810,1319],"tiles/cd7763510a3b9b3e.bin":[49,330129,1026],"tiles/553778b1431e2ea0.bin":[49,331155,3334],"tiles/b2d8c0e5faeb7906.bin":[49,334489,2082],"tiles/3b18d6db24a89f60.bin":[49,336571,909],"tiles/a0461ebff51138ea.bin":[49,337480,142],"tiles/12cc013cdc83491c.bin":[49,337622,139911],"tiles/1061e123bfd45490.bin":[49,477533,29903],"tiles/3b15535ee51fa50d.bin":[49,507436,7031],"tiles/07c55572db959c4c.bin":[49,514467,325],"tiles/cc2e1c23c7af2d84.bin":[49,514792,1759],"tiles/79fc2daafee9af63.bin":[49,516551,4462],"tiles/11bd0894e04c3d63.bin":[49,521013,652],"tiles/6a71aa2754ddd983.bin":[49,521665,429],"tiles/89fe0e680caae831.bin":[49,522094,3205],"tiles/a05f75ada3ba1334.bin":[49,525299,1392],"tiles/832f9ef69368d544.bin":[49,526691,2305],"tiles/2e4c2fbe661c50ef.bin":[49,528996,155],"tiles/26510c7a33d878e6.bin":[49,529151,6556],"tiles/6a16b5bd312c79db.bin":[49,535707,10931],"tiles/a35ee1813b37b10a.bin":[49,546638,12641],"tiles/ceb0cd26e1a02741.bin":[49,559279,22811],"tiles/ff7c77bcf5c70dc2.bin":[49,582090,1923],"tiles/8a4f0764a88b876d.bin":[49,584013,4475],"tiles/d1df6dcb95334cbb.bin":[49,588488,4133],"tiles/111a50dbca095545.bin":[49,592621,21245],"tiles/56deed804cdcd651.bin":[49,613866,11849],"tiles/52a3ebcacaeb77f5.bin":[49,625715,3495],"tiles/99f6be7dc4643c51.bin":[49,629210,12546],"tiles/bb952b9140aac825.bin":[49,641756,4851],"tiles/22a7ffd970c69a8f.bin":[49,646607,2530],"tiles/143fc5a103a7c5be.bin":[49,649137,7280],"tiles/7aef6441fd5a7eef.bin":[49,656417,4394],"tiles/7dcf4f52f6be9a14.bin":[49,660811,4240],"tiles/b4cec8a5f2f95727.bin":[49,665051,1414],"tiles/077564315c833a64.bin":[49,666465,1274],"tiles/f9e8f563a3baec42.bin":[49,667739,3395],"tiles/e03ea1e42d104c42.bin":[49,671134,504],"tiles/ebb86c6ef703adba.bin":[49,671638,1507],"tiles/3d2baf651a7e5f49.bin":[49,673145,652],"tiles/f7ca034ec009020f.bin":[49,673797,5571],"tiles/d2535be704fe0b2b.bin":[49,679368,1351],"tiles/d6c5864c553c5ef0.bin":[49,680719,1419],"tiles/7370ca4c30ad13aa.bin":[49,682138,15151],"tiles/fc9cf5ab055e22ba.bin":[49,697289,9411],"tiles/6debaa74441603bc.bin":[49,706700,18252],"tiles/b273bea504a81a26.bin":[49,724952,2448],"tiles/6805b1980a10c2de.bin":[49,727400,11116],"tiles/07c2a6bfe6b109a2.bin":[49,738516,8079],"tiles/ef2bc72bc632af67.bin":[49,746595,5553],"tiles/ffc26881eff5d1fd.bin":[49,752148,508],"tiles/0055f7b191ca0ac3.bin":[49,752656,398],"tiles/aad383f3deb579ac.bin":[49,753054,363],"tiles/9cee3ba0b4691e4c.bin":[49,753417,1204],"tiles/5f64e33168794410.bin":[49,754621,694],"tiles/2310f80aaf9f6e71.bin":[49,755315,361],"tiles/d204e7a87aa3364f.bin":[49,755676,556],"tiles/e3fc9861b868b491.bin":[49,756232,147],"tiles/4ccbb1d1a8684c0a.bin":[49,756379,678],"tiles/5b87ec03733ad434.bin":[49,757057,4361],"tiles/6018c5eb60b8ffd5.bin":[49,761418,3434],"tiles/ed654e3c8b7dafa1.bin":[49,764852,10330],"tiles/4ca05c89838b791d.bin":[49,775182,2656],"tiles/614fb5d1dc5f764d.bin":[49,777838,10635],"tiles/5812b8233935a711.bin":[49,788473,425],"tiles/4bcb158c27fdc29c.bin":[49,788898,1822],"tiles/e5382e787829d175.bin":[49,790720,149],"tiles/1ed8ad44b3af4c1d.bin":[50,0,67288],"tiles/7053e49b23f53e01.bin":[50,67288,5201],"tiles/d326d0443fdc9ccf.bin":[50,72489,3071],"tiles/4917538b2a90dba7.bin":[50,75560,93695],"tiles/97f32bca063f58f9.bin":[50,169255,437],"tiles/6fdcf38f73a3a762.bin":[50,169692,235],"tiles/5f1ebc34f570ec48.bin":[50,169927,221],"tiles/77c476de97ed5629.bin":[50,170148,370],"tiles/19d48303c8beae8e.bin":[50,170518,355],"tiles/4cd95bce5865eae4.bin":[50,170873,273],"tiles/0060099b69c646f2.bin":[50,171146,13178],"tiles/c0eccd524b48b0ab.bin":[50,184324,6326],"tiles/da9280625951e32e.bin":[50,190650,3507],"tiles/b52b2d1a330cb811.bin":[50,194157,215],"tiles/9f517e8ef53723f1.bin":[50,194372,29096],"tiles/4858d432fa8b7004.bin":[50,223468,23898],"tiles/a1cfcea4c8001d0c.bin":[50,247366,19321],"tiles/b65412fcb053d2f6.bin":[50,266687,221],"tiles/373e24d210bbc7b4.bin":[50,266908,23993],"tiles/60a5ffce778b1ef2.bin":[50,290901,415],"tiles/1925a15289868b6e.bin":[50,291316,870],"tiles/c6ddefd6d415fc16.bin":[50,292186,588],"tiles/5af2ffdf779febee.bin":[50,292774,13355],"tiles/60f3d05a865f0b53.bin":[50,306129,15832],"tiles/b222797955a669aa.bin":[50,321961,14688],"tiles/1bf2e6be99fed56e.bin":[50,336649,10961],"tiles/54c3eb973dad8be4.bin":[50,347610,8409],"tiles/a7b766230c5eb325.bin":[50,356019,10804],"tiles/f0a557c241a8663b.bin":[50,366823,15145],"tiles/3b394ad2dc13013f.bin":[50,381968,6730],"tiles/6cac3fe500a5e62d.bin":[50,388698,18461],"tiles/a0bb1574f3ac4dec.bin":[50,407159,20349],"tiles/19b7d0b12c1200f2.bin":[50,427508,15930],"tiles/33a1234bdaf0389b.bin":[50,443438,14581],"tiles/b5b6a193cfcbf69f.bin":[50,458019,22777],"tiles/c229003077ec83d6.bin":[50,480796,10189],"tiles/07e3c6ef38ef04e4.bin":[50,490985,14899],"tiles/4ced0c43e4a2192e.bin":[50,505884,23407],"tiles/f728c0567f549baf.bin":[50,529291,8956],"tiles/e13d01f15dc98e34.bin":[50,538247,15821],"tiles/381b26c1c30b50de.bin":[50,554068,13286],"tiles/82e7b9231d839fb7.bin":[50,567354,913],"tiles/2b42ed1bcafecff0.bin":[50,568267,27862],"tiles/74c0854c9cad4d4f.bin":[50,596129,15286],"tiles/87f99b51823fed93.bin":[50,611415,11257],"tiles/fc04a8c81d9e42f7.bin":[50,622672,792],"tiles/70ad5ed4079d452b.bin":[50,623464,1194],"tiles/1c8c30bb4770272b.bin":[50,624658,8359],"tiles/d6dc8a7555498de9.bin":[50,633017,3703],"tiles/74bd4e11cb26a18c.bin":[50,636720,4996],"tiles/3744bd78b73be20a.bin":[50,641716,1367],"tiles/223f07f93668e278.bin":[50,643083,14638],"tiles/c868b26058c7404e.bin":[50,657721,17177],"tiles/c4d8a06eafee524e.bin":[50,674898,11485],"tiles/1ee604608962190c.bin":[50,686383,433],"tiles/69c6899a81531517.bin":[50,686816,465],"tiles/b809fd7bd001993f.bin":[50,687281,7670],"tiles/ec4b53091b2b7b22.bin":[50,694951,6658],"tiles/a95ec4eefe80dbd1.bin":[50,701609,357],"tiles/7b8b71e4490836b9.bin":[50,701966,652],"tiles/ae7a7714373e9563.bin":[50,702618,1184],"tiles/c19c9618396d60bd.bin":[50,703802,253],"tiles/582d8f27fc0be99e.bin":[50,704055,845],"tiles/586a24c3d53f4731.bin":[50,704900,682],"tiles/97298d9d8e7379af.bin":[50,705582,424],"tiles/52cff42a29ba1fc9.bin":[50,706006,3969],"tiles/82d7ae63796c91e0.bin":[50,709975,3992],"tiles/3c6d7732fc41a5eb.bin":[50,713967,238],"tiles/d0dd8b9005ac2c55.bin":[50,714205,6985],"tiles/1b7498300652afb1.bin":[50,721190,76803],"tiles/46be8ac73e352534.bin":[50,797993,407],"tiles/f87675609d5a9522.bin":[50,798400,149],"tiles/4025d79f81987863.bin":[50,798549,978],"tiles/4e226d5821078a6b.bin":[50,799527,1133],"tiles/b7c9c25fb856b14c.bin":[50,800660,1235],"tiles/2818341cd4444733.bin":[50,801895,535],"tiles/0dec6bc93b63e49d.bin":[50,802430,13462],"tiles/9929534453bd7661.bin":[51,0,80900],"tiles/696fec7a3d741414.bin":[51,80900,150930],"tiles/0536b4c979cfaf5c.bin":[51,231830,149137],"tiles/71571962b6cddbde.bin":[51,380967,147008],"tiles/7731448612dfdca1.bin":[51,527975,146105],"tiles/5f45e4d4b852d495.bin":[51,674080,8062],"tiles/ed850bf8e4967ef5.bin":[51,682142,28265],"tiles/2ce2c5749a078254.bin":[51,710407,6764],"tiles/5d99386a2de076fa.bin":[51,717171,11317],"tiles/93869ae86b61f767.bin":[51,728488,447],"tiles/7bb8397075ebfca3.bin":[51,728935,1159],"tiles/67848448b8ca5807.bin":[51,730094,147],"tiles/dcdd7cf90d78600d.bin":[51,730241,14549],"tiles/c4dc0ec6e3ef24ec.bin":[51,744790,1127],"tiles/2f48a20d930a4284.bin":[51,745917,1171],"tiles/5e73bf0d21b59ce5.bin":[51,747088,8732],"tiles/ce78b278065ecf00.bin":[51,755820,7045],"tiles/27e4b99b74be3a7e.bin":[51,762865,7829],"tiles/3be1a85801d77990.bin":[51,770694,4310],"tiles/845b08f65c3ddc40.bin":[52,0,52761],"tiles/bd74a1cf0bf85df1.bin":[52,52761,23054],"tiles/0a020d1b50610665.bin":[52,75815,16341],"tiles/24ac8f656abbdf5c.bin":[52,92156,14436],"tiles/c618e50e538d7181.bin":[52,106592,42938],"tiles/388927df0039a1e6.bin":[52,149530,13102],"tiles/ab2abea0731a359a.bin":[52,162632,20171],"tiles/0b2cdbe398624dba.bin":[52,182803,13893],"tiles/c70e6954b16e8bbf.bin":[52,196696,32551],"tiles/23e8427c0529923d.bin":[52,229247,32104],"tiles/b491a80a5b52362b.bin":[52,261351,149718],"tiles/712de419909fb2c1.bin":[52,411069,143197],"tiles/7fa1743d36a112bf.bin":[52,554266,19126],"tiles/efe7b38e6bc28fbf.bin":[52,573392,21938],"tiles/bb8b26c6fc91c876.bin":[52,595330,266],"tiles/508066806b2aff95.bin":[52,595596,68593],"tiles/5c421c8897efcff7.bin":[52,664189,45149],"tiles/e5632611ffac48f7.bin":[53,0,144914],"tiles/e0b62c399e0477e0.bin":[53,144914,43392],"tiles/72823d54b62ebc06.bin":[53,188306,53321],"tiles/5055d2cfa7a5a2c4.bin":[53,241627,31385],"tiles/349361b38a7ad182.bin":[53,273012,1892],"tiles/8a3cb8823effb2df.bin":[53,274904,143374],"tiles/19c312541d5d2bb6.bin":[53,418278,83966],"tiles/95b0e55addf0a69a.bin":[53,502244,61353],"tiles/a561960372769dbc.bin":[53,563597,3061],"tiles/6c5be812d6189687.bin":[53,566658,12577],"tiles/004c6b1db6f3f61a.bin":[53,579235,7219],"tiles/7260b0db701406c4.bin":[53,586454,1127],"tiles/8a27be43527eb649.bin":[53,587581,183],"tiles/5a91b054e420e8a9.bin":[53,587764,25870],"tiles/5cd0f2afb988b894.bin":[53,613634,9738],"tiles/e6953d4244062e37.bin":[53,623372,458],"tiles/dd3416a8f80279c3.bin":[53,623830,28193],"tiles/c6a49d895fe1292e.bin":[53,652023,23739],"tiles/d50c029bc25da8e8.bin":[53,675762,1496],"tiles/ddd86a778b09b1c1.bin":[53,677258,14536],"tiles/4c9415b2562216a0.bin":[53,691794,22295],"tiles/dc4433ecd87f0fc4.bin":[53,714089,18662],"tiles/0095f54ce815d9f3.bin":[53,732751,12201],"tiles/a4612e0ee4cb652c.bin":[53,744952,21652],"tiles/a6655e25ac846a32.bin":[53,766604,453],"tiles/8bcd1e11cdd99ff1.bin":[53,767057,158],"tiles/698291f33ca102fd.bin":[53,767215,36326],"tiles/3850cc472caa95f8.bin":[54,0,34118],"tiles/0eef6f9d31a0880f.bin":[54,34118,5740],"tiles/f7f525c0524c0847.bin":[54,39858,720],"tiles/b30dc228dae54ad4.bin":[54,40578,3990],"tiles/cb5c5360e496e0f9.bin":[54,44568,1657],"tiles/dd641e5c235fcc67.bin":[54,46225,3568],"tiles/5cb3b2312de843c4.bin":[54,49793,440],"tiles/da183dcb0f6c006f.bin":[54,50233,1983],"tiles/6962d244eaf59c88.bin":[54,52216,473],"tiles/c0470cfbf556a7f2.bin":[54,52689,2256],"tiles/d9c8e69bde63be06.bin":[54,54945,387],"tiles/f59719add6f95882.bin":[54,55332,5130],"tiles/2779356dff1aefc2.bin":[54,60462,1944],"tiles/60633ae12b053010.bin":[54,62406,2754],"tiles/7ffabe1b76b16139.bin":[54,65160,3595],"tiles/a59d8526b93bb6fc.bin":[54,68755,882],"tiles/faa4d2dcb1aaf249.bin":[54,69637,11488],"tiles/6eaa1538a8d3545e.bin":[54,81125,2227],"tiles/219c4827187002d7.bin":[54,83352,14192],"tiles/c5cd29af3d9f5919.bin":[54,97544,2834],"tiles/9fb5d5dbc0e9308a.bin":[54,100378,9528],"tiles/b87a4e7173d8fd06.bin":[54,109906,3466],"tiles/a1844e865ad3c045.bin":[54,113372,20451],"tiles/f6a5b54093857c65.bin":[54,133823,3430],"tiles/5dc59b87ddfda0e8.bin":[54,137253,10377],"tiles/c6678d6552089ef8.bin":[54,147630,7170],"tiles/13a97d7285c9c7e8.bin":[54,154800,15555],"tiles/22cb69f7570ded11.bin":[54,170355,7398],"tiles/aac5273ebf828643.bin":[54,177753,9679],"tiles/58c0884b026ed39b.bin":[54,187432,10179],"tiles/2707af0476e3c449.bin":[54,197611,3058],"tiles/f219f54c4f4b0a99.bin":[54,200669,1335],"tiles/03df72a6e6d99d52.bin":[54,202004,4379],"tiles/d06b73124d56b186.bin":[54,206383,907],"tiles/b5dcc1f2b0dbea37.bin":[54,207290,2478],"tiles/fbf76e9bb0fce052.bin":[54,209768,14803],"tiles/7f96e91992776ae6.bin":[54,224571,5957],"tiles/3c67e2ff6b4749bb.bin":[54,230528,5801],"tiles/a9d9f4c8245c9c58.bin":[54,236329,697],"tiles/ff1122c6261f0cea.bin":[54,237026,2408],"tiles/d230e86e65a8094c.bin":[54,239434,4174],"tiles/13a5b5ca82a3d252.bin":[54,243608,15617],"tiles/5b5f90e61936eb1e.bin":[54,259225,10918],"tiles/fd38fd8a60e75302.bin":[54,270143,4788],"tiles/58ed9dcf1e1ca30f.bin":[54,274931,31110],"tiles/8e149104b9f29a83.bin":[54,306041,7162],"tiles/b77a90a75a637a6b.bin":[54,313203,92607],"tiles/77fb9e4d6c3488b7.bin":[54,405810,5560],"tiles/66ed8c3eddb13c28.bin":[54,411370,5817],"tiles/97448f788da79de3.bin":[54,417187,43016],"tiles/c9050362d4ca4795.bin":[54,460203,5991],"tiles/22024aa273044167.bin":[54,466194,972],"tiles/970081ed66c0e7fe.bin":[54,467166,452],"tiles/0ade7ffff9faa5d1.bin":[54,467618,3762],"tiles/9fc2d814a2bc18b3.bin":[54,471380,1800],"tiles/9bb40cf8f3e45191.bin":[54,473180,3445],"tiles/5aa98b8fc866016b.bin":[54,476625,463],"tiles/cefa638299531ccc.bin":[54,477088,3302],"tiles/28ab7e3bb119b0c9.bin":[54,480390,473],"tiles/07fb7c53b360f7d0.bin":[54,480863,2942],"tiles/8632df7135261a0b.bin":[54,483805,3711],"tiles/403ad40273462c55.bin":[54,487516,251],"tiles/4bbac220e89a794c.bin":[54,487767,521],"tiles/ca8bc641e6961a2d.bin":[54,488288,13336],"tiles/1ce91c4cf90d6405.bin":[54,501624,721],"tiles/a504f6d065bcbced.bin":[54,502345,218],"tiles/7c3d05386ed93733.bin":[54,502563,39897],"tiles/9166ddef0ab21d1a.bin":[54,542460,8338],"tiles/708891e9ec24857e.bin":[54,550798,377],"tiles/73b012b6eba07ce6.bin":[54,551175,291],"tiles/4a609c7007833af6.bin":[54,551466,319],"tiles/1e3fbef74de65015.bin":[54,551785,289],"tiles/58b230451d2c94b7.bin":[54,552074,2089],"tiles/6d6d92a649265763.bin":[54,554163,2029],"tiles/152977aaca670acb.bin":[54,556192,2501],"tiles/3b963d185772760b.bin":[54,558693,11875],"tiles/8c31e9747be053d4.bin":[54,570568,8624],"tiles/70f699ec83c60815.bin":[54,579192,7082],"tiles/d314fa533a278908.bin":[54,586274,11097],"tiles/f0a94a6eb20dc485.bin":[54,597371,11810],"tiles/298fd5b4592638c5.bin":[54,609181,5096],"tiles/3ead4832bf1f8545.bin":[54,614277,204574],"tiles/74440de01c33a635.bin":[55,0,149975],"tiles/cdf6b2e3194cdedc.bin":[55,149975,197213],"tiles/c68a1288fd31b0b3.bin":[55,347188,3010],"tiles/96502f03b513ae81.bin":[55,350198,1968],"tiles/296b5a005f121fc7.bin":[55,352166,78098],"tiles/48209b0970a916c0.bin":[55,430264,59984],"tiles/5944f54c466661c0.bin":[55,490248,3963],"tiles/8986965052da24d0.bin":[55,494211,2426],"tiles/c5e457a87f1867e5.bin":[55,496637,13425],"tiles/b836b0675d50c1a9.bin":[55,510062,13442],"tiles/684ec3e49779ca87.bin":[55,523504,179],"tiles/8f18fd76772e5318.bin":[55,523683,3179],"tiles/f44dbe0b426f34ba.bin":[55,526862,4284],"tiles/58002ff10f1a7d3e.bin":[55,531146,19433],"tiles/420fdbbe9abd9dfd.bin":[55,550579,257],"tiles/9a7b92771a8c87d4.bin":[55,550836,593],"tiles/e8e068e29fb014fd.bin":[55,551429,4109],"tiles/d8cea16e608778be.bin":[55,555538,424],"tiles/bac520dcb2329f1b.bin":[55,555962,2730],"tiles/169071a19fc58a63.bin":[55,558692,1397],"tiles/0cd629c727a66311.bin":[55,560089,8287],"tiles/9803e2ccdc5c545e.bin":[55,568376,876],"tiles/bd1e8e0e1d64466c.bin":[55,569252,4600],"tiles/b4a5c897ff8f3b81.bin":[55,573852,16537],"tiles/af6604dac930b994.bin":[55,590389,266],"tiles/0c4fc198e1c5449b.bin":[55,590655,1951],"tiles/4a1d2f15ee0989b0.bin":[55,592606,2799],"tiles/022a90d5afaa3225.bin":[55,595405,5443],"tiles/40a11b212dbbbd77.bin":[55,600848,966],"tiles/d2a8a235c625697d.bin":[55,601814,497],"tiles/4e052fd31afde389.bin":[55,602311,12637],"tiles/3151ba36a91a5190.bin":[55,614948,5606],"tiles/65f75982d4ef0443.bin":[55,620554,11336],"tiles/56a4428527b16b6f.bin":[55,631890,7153],"tiles/52eee849e472ee12.bin":[55,639043,2300],"tiles/5c8ad19860b6f580.bin":[55,641343,22018],"tiles/dff72922d9a37030.bin":[55,663361,17738],"tiles/897e2ae1cdb8cad0.bin":[55,681099,5827],"tiles/8c821ef706aed7df.bin":[55,686926,14442],"tiles/81c0e63ac43ad353.bin":[55,701368,11805],"tiles/6b8decddc493edf6.bin":[55,713173,10709],"tiles/ca9dd7fc28d630bb.bin":[55,723882,6311],"tiles/53f637bab8f0cf12.bin":[55,730193,22516],"tiles/dbf0bedb1fd3fb86.bin":[55,752709,1943],"tiles/8b4ea062b56e16e3.bin":[55,754652,3461],"tiles/1a306c159b65ed83.bin":[55,758113,2277],"tiles/973d1907628ddaf5.bin":[55,760390,33437],"tiles/0925c97d12b4e093.bin":[55,793827,3163],"tiles/665425b21eb3bd36.bin":[55,796990,11411],"tiles/03bf25b01199794b.bin":[55,808401,7995],"tiles/9ec665997534b408.bin":[56,0,6702],"tiles/f0a754e351c520a6.bin":[56,6702,4398],"tiles/b0abcc55efeeb160.bin":[56,11100,2646],"tiles/f2234c499e32da04.bin":[56,13746,941],"tiles/b2802b82b294677c.bin":[56,14687,1568],"tiles/7fac34ad3dc45891.bin":[56,16255,3702],"tiles/73eafc992777c6ba.bin":[56,19957,2965],"tiles/c4dfeb4953cda33c.bin":[56,22922,1578],"tiles/c6695db9fd3f14c8.bin":[56,24500,149],"tiles/13698dcc98ac1af9.bin":[56,24649,50204],"tiles/86ed4285d01a9fac.bin":[56,74853,2080],"tiles/9098bb30e67e70e6.bin":[56,76933,51525],"tiles/d95153467d3f9bf3.bin":[56,128458,397],"tiles/7d83ac2bb37e15ea.bin":[56,128855,546],"tiles/1d5907243ed71d61.bin":[56,129401,890],"tiles/829ffd13013e0048.bin":[56,130291,254],"tiles/416e01ee623cf9f9.bin":[56,130545,302],"tiles/fc3f9b09ed5c3855.bin":[56,130847,8804],"tiles/1e0c68fa6e929101.bin":[56,139651,2710],"tiles/f4c4ba8a877a09eb.bin":[56,142361,4267],"tiles/2e5ed55c14a5c88a.bin":[56,146628,4686],"tiles/3e0ef5f10e3202c3.bin":[56,151314,17982],"tiles/903b10a3d3585102.bin":[56,169296,1873],"tiles/fda43f47432f4c28.bin":[56,171169,670],"tiles/d737ded55df7d35f.bin":[56,171839,260],"tiles/b7c18af14bce6079.bin":[56,172099,715],"tiles/000221993fcfeab5.bin":[56,172814,607],"tiles/888860573b67194f.bin":[56,173421,11939],"tiles/d74b1b1fe57bc45b.bin":[56,185360,2447],"tiles/1ede8783048053c5.bin":[56,187807,6879],"tiles/fee6b41c2dcf1d6b.bin":[56,194686,2967],"tiles/481327ab49bb1bd8.bin":[56,197653,1011],"tiles/a73f821e5bd60164.bin":[56,198664,262],"tiles/46566534b14997d9.bin":[56,198926,23507],"tiles/59747a85bededb29.bin":[56,222433,7475],"tiles/bd2948b718e8137e.bin":[56,229908,320],"tiles/35f8cd213b0db04b.bin":[56,230228,403],"tiles/182cab51882f9a7b.bin":[56,230631,407],"tiles/05e89e1aba68b1b5.bin":[56,231038,21692],"tiles/2fa03c67fe8c6f75.bin":[56,252730,17168],"tiles/b49ade07ba1709d2.bin":[56,269898,17973],"tiles/47337e32881fa51b.bin":[56,287871,17861],"tiles/db9a8f8ac56b364d.bin":[56,305732,9832],"tiles/9c3a076918dbbcc2.bin":[56,315564,343],"tiles/f52cc55cde2503f7.bin":[56,315907,504],"tiles/ab73eb5380562f93.bin":[56,316411,198],"tiles/ba486d5144ad7d91.bin":[56,316609,4179],"tiles/e57cea9656a0b15b.bin":[56,320788,262],"tiles/3317a94a4f8fabe4.bin":[56,321050,320],"tiles/8d5e1351fa0d1b27.bin":[56,321370,16398],"tiles/41d6f1b7ff204f0f.bin":[56,337768,24019],"tiles/6e9e53ef5f3d84cc.bin":[56,361787,835],"tiles/56fbe81a34d57db0.bin":[56,362622,10838],"tiles/bf07e97977de29d4.bin":[56,373460,20984],"tiles/44632e10da6fdf83.bin":[56,394444,9214],"tiles/eefbdb78879e73f4.bin":[56,403658,13094],"tiles/c5919a4308631bc5.bin":[56,416752,18587],"tiles/02a038f5c95e3182.bin":[56,435339,4125],"tiles/9b6f742ecd24a5f5.bin":[56,439464,23579],"tiles/bc7f16b2698d1bc2.bin":[56,463043,10090],"tiles/9d6a7e9a3cd48764.bin":[56,473133,27578],"tiles/008978ec388ce8d4.bin":[56,500711,4785],"tiles/3084e8547e1661f3.bin":[56,505496,3320],"tiles/a844e7df21e9c65d.bin":[56,508816,11729],"tiles/0a43d827f98ea935.bin":[56,520545,256],"tiles/200fcfcc275738f9.bin":[56,520801,198],"tiles/b3ac9ef44417747e.bin":[56,520999,283],"tiles/4bafb9c2c10fc289.bin":[56,521282,398],"tiles/97f2d6da1e4e738c.bin":[56,521680,1831],"tiles/f8c2d61e12c13de7.bin":[56,523511,4960],"tiles/3b123e0939ef2c88.bin":[56,528471,5575],"tiles/11c2a71f2f66e024.bin":[56,534046,5395],"tiles/ee09344eaa955581.bin":[56,539441,3351],"tiles/c5b4a8c6130d1650.bin":[56,542792,2474],"tiles/f206303f3e05dbab.bin":[56,545266,2931],"tiles/42f876e429acb604.bin":[56,548197,2353],"tiles/68c69c08061cc2f5.bin":[56,550550,7461],"tiles/3f63b78128bd1301.bin":[56,558011,1057],"tiles/c0f7f81f3bf818cb.bin":[56,559068,4229],"tiles/f466ab81dd7966f6.bin":[56,563297,12594],"tiles/ae75fabe5c82d889.bin":[56,575891,6960],"tiles/e2a50f44310c29cb.bin":[56,582851,10302],"tiles/9466daf63409bbb5.bin":[56,593153,8836],"tiles/8dd221d287235d44.bin":[56,601989,3897],"tiles/15dad9631fa161b7.bin":[56,605886,2571],"tiles/1d5e0bdbcdea8de6.bin":[56,608457,371],"tiles/aa576a58ad90ea34.bin":[56,608828,1368],"tiles/4c0102b1e443ef88.bin":[56,610196,899],"tiles/b8e0dbc0883f1bda.bin":[56,611095,11134],"tiles/05e5f16f057e50de.bin":[56,622229,31416],"tiles/df08f5d53ea05ffb.bin":[56,653645,9958],"tiles/26f20c1a1dfae57d.bin":[56,663603,17241],"tiles/a7abc59b5af9bac3.bin":[56,680844,13537],"tiles/e4c8c4ec3ec0518d.bin":[56,694381,2286],"tiles/0a9564638d261482.bin":[56,696667,2841],"tiles/9ab296653aed046c.bin":[56,699508,21318],"tiles/9e1bdc3ef8db8931.bin":[56,720826,16348],"tiles/c3ddc274123f6206.bin":[56,737174,10070],"tiles/9de687f4d01b2a45.bin":[56,747244,4667],"tiles/3a1f180644788847.bin":[56,751911,25662],"tiles/f975a109640e0826.bin":[56,777573,25562],"tiles/5f97d0d18b91da67.bin":[56,803135,900],"tiles/6dbb2b412e383978.bin":[56,804035,4758],"tiles/e0b3a8f72fbe60f1.bin":[56,808793,2823],"tiles/71f88af111802a2e.bin":[56,811616,348],"tiles/4a08b56aa206dce7.bin":[56,811964,756],"tiles/f2127911f7d7f046.bin":[56,812720,380],"tiles/d5c898a041908474.bin":[56,813100,1504],"tiles/8286017baaad0357.bin":[56,814604,295],"tiles/b9ebdb7fbd7a246b.bin":[56,814899,632],"tiles/42d9e6a28969958d.bin":[56,815531,943],"tiles/5d168d1314f595e8.bin":[56,816474,1007],"tiles/cf6f5e015f54cb52.bin":[56,817481,145],"tiles/8199f575377bf78c.bin":[56,817626,485],"tiles/f994fcb38363a532.bin":[56,818111,334],"tiles/d11b1e3f4de58162.bin":[57,0,10974],"tiles/9738500436681065.bin":[57,10974,5822],"tiles/1eec4453834ef1d1.bin":[57,16796,811],"tiles/6fd7e154023c2b53.bin":[57,17607,9275],"tiles/dad01fdc11b67467.bin":[57,26882,4084],"tiles/de0c7c8004a15a12.bin":[57,30966,2797],"tiles/92120c2e4a54f006.bin":[57,33763,7445],"tiles/4a3520e71a2e55b2.bin":[57,41208,783],"tiles/484d470927650d89.bin":[57,41991,340],"tiles/9d0988f5a4bf1728.bin":[57,42331,10454],"tiles/bf65b3a8651366fa.bin":[57,52785,4173],"tiles/4f6ba3cb149d6752.bin":[57,56958,376],"tiles/64dc830cbfad28f7.bin":[57,57334,332],"tiles/9003ecbb405400c8.bin":[57,57666,150],"tiles/b2c664e2813a8790.bin":[57,57816,412],"tiles/7ee9dedeb7997309.bin":[57,58228,271],"tiles/74ad196dab7e35ec.bin":[57,58499,379],"tiles/d170299e28abc790.bin":[57,58878,274],"tiles/12c51906eaf28081.bin":[57,59152,14772],"tiles/f85588cd7b28c559.bin":[57,73924,13866],"tiles/bf4fd797555b9abe.bin":[57,87790,487],"tiles/c5fa5fd7fd74ef7a.bin":[57,88277,10297],"tiles/28169f7da7855329.bin":[57,98574,2705],"tiles/6783c05031dd925b.bin":[57,101279,17201],"tiles/12bd20ff06652d98.bin":[57,118480,444],"tiles/e877d7e0c86e4e16.bin":[57,118924,7688],"tiles/99f42eb863075abe.bin":[57,126612,147],"tiles/0888821c061e9b36.bin":[57,126759,1509],"tiles/ee423415171c80e7.bin":[57,128268,150],"tiles/531f4d1905246fd3.bin":[57,128418,148],"tiles/84bc4fcd14cd75df.bin":[57,128566,8845],"tiles/e6583a2a971a5b11.bin":[57,137411,8537],"tiles/1143e7fbfcbc8fa3.bin":[57,145948,6211],"tiles/299006eceb90f8ab.bin":[57,152159,5644],"tiles/a79ef7a18e59bc87.bin":[57,157803,2445],"tiles/b4c38544e91ab305.bin":[57,160248,4127],"tiles/77bc100dbc93dc42.bin":[57,164375,10972],"tiles/82db317ea125d144.bin":[57,175347,2089],"tiles/53ad189d1bfb6d60.bin":[57,177436,4457],"tiles/db83a4a3f947c551.bin":[57,181893,9202],"tiles/a9c170cc3763c1ff.bin":[57,191095,13228],"tiles/a4c381c905a61d32.bin":[57,204323,5579],"tiles/78cfdf96c623d5e2.bin":[57,209902,22501],"tiles/72a37b3a3afd480d.bin":[57,232403,19497],"tiles/e76adf854332ee83.bin":[57,251900,10945],"tiles/7d0bdde040d9efc8.bin":[57,262845,10121],"tiles/418937d1989dbcc8.bin":[57,272966,20174],"tiles/96ef0fdaa03a6254.bin":[57,293140,11038],"tiles/e82e5ffcd677ebae.bin":[57,304178,30178],"tiles/bea807fa51ff7dd9.bin":[57,334356,23237],"tiles/901a02f43f8b54cd.bin":[57,357593,17871],"tiles/836c66648d2eddae.bin":[57,375464,1444],"tiles/1c16f31fa7952f98.bin":[57,376908,13493],"tiles/30248e2a713b4432.bin":[57,390401,12909],"tiles/e82ad71a64557bee.bin":[57,403310,17861],"tiles/45ec332673cd0d6f.bin":[57,421171,1584],"tiles/2f8919497110540a.bin":[57,422755,13509],"tiles/cb41d1e322c17435.bin":[57,436264,22873],"tiles/cb14afc58fd1f836.bin":[57,459137,5098],"tiles/31dc0c3d1ae310a3.bin":[57,464235,10453],"tiles/ca12459c2bc7a063.bin":[57,474688,10678],"tiles/cfea277c2362670b.bin":[57,485366,29191],"tiles/fe552b9bf1a09899.bin":[57,514557,1268],"tiles/a54f44f866f2a421.bin":[57,515825,44034],"tiles/b277ac52fcb6c57b.bin":[57,559859,20108],"tiles/64fe90f842408102.bin":[57,579967,11177],"tiles/dfbfb425543b1f20.bin":[57,591144,32226],"tiles/9faf9a892999de82.bin":[57,623370,30889],"tiles/954c3b1ea147c183.bin":[57,654259,14228],"tiles/1d2ee4f064fcfccf.bin":[57,668487,258],"tiles/ebb152b82abd5daf.bin":[57,668745,248],"tiles/75607992546a4367.bin":[57,668993,256],"tiles/80f7b1443105f209.bin":[57,669249,59973],"tiles/bc189f1d94f29af5.bin":[57,729222,33613],"tiles/f607bc95edf526c8.bin":[57,762835,38311],"tiles/b9af9573faaf1b6e.bin":[57,801146,566],"tiles/824a9983981b10eb.bin":[57,801712,596],"tiles/18965479ea86965c.bin":[57,802308,13059],"tiles/8987b6a093953052.bin":[58,0,14084],"tiles/be6a1543b678cd3a.bin":[58,14084,1660],"tiles/4088548f3ef199aa.bin":[58,15744,12158],"tiles/d96b6eb17571d5cd.bin":[58,27902,17867],"tiles/74ffc7878341dfd1.bin":[58,45769,30279],"tiles/e17b8bb869632e9b.bin":[58,76048,7897],"tiles/833a05b9cc908b60.bin":[58,83945,26284],"tiles/0cb6a6bcac3d9d82.bin":[58,110229,1076],"tiles/c0954ef63503fe7f.bin":[58,111305,33064],"tiles/b404e0250c7f61dc.bin":[58,144369,23499],"tiles/bbf7affc8fac485c.bin":[58,167868,445],"tiles/52f456e14f09f17e.bin":[58,168313,10933],"tiles/89d3132718f0d189.bin":[58,179246,2352],"tiles/1cfd466bd05dd8e3.bin":[58,181598,542],"tiles/e297025f2c4eb7d4.bin":[58,182140,9169],"tiles/14219cfd4572e7a5.bin":[58,191309,3631],"tiles/79c49be3749066c0.bin":[58,194940,1041],"tiles/53c7e723528ed14f.bin":[58,195981,21833],"tiles/96802be4777117aa.bin":[58,217814,13350],"tiles/028b2847f99cbf02.bin":[58,231164,2616],"tiles/4c47a8905bfcfc36.bin":[58,233780,687],"tiles/ebfc861d365e8bd3.bin":[58,234467,117405],"tiles/54c4b718f7ce0bf6.bin":[58,351872,1195],"tiles/d39d0f8db6f47cb1.bin":[58,353067,161],"tiles/736d476cc5e5ec00.bin":[58,353228,3889],"tiles/214717609358dcb6.bin":[58,357117,7270],"tiles/0938f71e07568866.bin":[58,364387,2563],"tiles/634054ca743cd9d0.bin":[58,366950,2660],"tiles/f6d0a50f4ebe6526.bin":[58,369610,2823],"tiles/d4904d8521fdda50.bin":[58,372433,4404],"tiles/783840786a83ecb1.bin":[58,376837,3933],"tiles/244a114fd29e9ee4.bin":[58,380770,2658],"tiles/c4b22f5c324751ba.bin":[58,383428,423],"tiles/09b1fa7527748912.bin":[58,383851,3793],"tiles/9fe3c6293e444f79.bin":[58,387644,1113],"tiles/c1927633ae51dad1.bin":[58,388757,266],"tiles/2b8d617263e82e2d.bin":[58,389023,25682],"tiles/68dc26869df937b5.bin":[58,414705,5566],"tiles/9698a97b0d00ad5f.bin":[58,420271,14098],"tiles/2954582d0e5e9ab2.bin":[58,434369,18071],"tiles/f0d5bd421361da07.bin":[58,452440,7236],"tiles/11c11679987447d5.bin":[58,459676,22548],"tiles/aac1036ab02b968f.bin":[58,482224,7174],"tiles/b83ba084749492bc.bin":[58,489398,4439],"tiles/9b2ed4b757aaff66.bin":[58,493837,4151],"tiles/6e8f44e925c0400d.bin":[58,497988,440],"tiles/9843d5cd2b1eb0cb.bin":[58,498428,459],"tiles/97465724cf05a2de.bin":[58,498887,372],"tiles/e5643eefdd05f09d.bin":[58,499259,198],"tiles/16f54203d9abade9.bin":[58,499457,251],"tiles/81509567c6605cb2.bin":[58,499708,455],"tiles/9b8f9db058eaeadd.bin":[58,500163,1243],"tiles/fff2b6084dafbdb1.bin":[58,501406,1015],"tiles/0db163d4d73c398c.bin":[58,502421,328],"tiles/e30801ac560630d7.bin":[58,502749,394],"tiles/2b1888c18db202b2.bin":[58,503143,10044],"tiles/1240839822336d93.bin":[58,513187,13510],"tiles/31b937feeec2c333.bin":[58,526697,9233],"tiles/08c8f277d20feab5.bin":[58,535930,6125],"tiles/bf1f7e679dd3681f.bin":[58,542055,3812],"tiles/71cc657ac2037815.bin":[58,545867,1633],"tiles/4027e25720ce8f3f.bin":[58,547500,337],"tiles/49b5f920b064bb70.bin":[58,547837,270],"tiles/601c6a43bb786af4.bin":[58,548107,405],"tiles/a88f76a269becc1d.bin":[58,548512,296],"tiles/b98df210e548b975.bin":[58,548808,276],"tiles/894235b6ad823552.bin":[58,549084,198],"tiles/123453356ac5fa7f.bin":[58,549282,205],"tiles/e8c49b4059b97fee.bin":[58,549487,305],"tiles/75195fb022906a5a.bin":[58,549792,299],"tiles/a6d6f88eb0e8269d.bin":[58,550091,392],"tiles/2f2a6681c7f935fb.bin":[58,550483,276],"tiles/2fb2e6607530beff.bin":[58,550759,277],"tiles/4f4f3a21f289c6e4.bin":[58,551036,251],"tiles/007fc4914f86e19b.bin":[58,551287,271],"tiles/434c8ff3753add2e.bin":[58,551558,337],"tiles/4af235ad300fd953.bin":[58,551895,454],"tiles/066d29007d34dd0e.bin":[58,552349,3201],"tiles/4eac9ab0edcebe75.bin":[58,555550,1673],"tiles/121abdef58c19834.bin":[58,557223,12938],"tiles/c793b4af63c2be02.bin":[58,570161,381],"tiles/0f6999357f16ad23.bin":[58,570542,151],"tiles/3692ee57076b6caa.bin":[58,570693,245],"tiles/fd859adfa56ce85e.bin":[58,570938,354],"tiles/0bb66b943103d028.bin":[58,571292,377],"tiles/3baff5d5530ed6cb.bin":[58,571669,360],"tiles/c187f728607e48a3.bin":[58,572029,160],"tiles/2b7cc413ff8d16c2.bin":[58,572189,168],"tiles/83582b74565eb6a5.bin":[58,572357,540],"tiles/5200e6f511b02bb3.bin":[58,572897,304],"tiles/aec4421364487292.bin":[58,573201,272],"tiles/0c80c64e618262f8.bin":[58,573473,1817],"tiles/628253f5e44590f2.bin":[58,575290,2355],"tiles/fe3e75e0955eee05.bin":[58,577645,875],"tiles/40bfb7add59325c0.bin":[58,578520,1007],"tiles/5140797140ec7d49.bin":[58,579527,606],"tiles/6f1db5295d4ae033.bin":[58,580133,1104],"tiles/72837312c8648e4d.bin":[58,581237,143],"tiles/9520bad848faa50b.bin":[58,581380,255],"tiles/08d8d8bebd00f508.bin":[58,581635,575],"tiles/fb3c94242101edfd.bin":[58,582210,973],"tiles/0a51082cd14d473d.bin":[58,583183,899],"tiles/e0cef6fc613f626a.bin":[58,584082,180],"tiles/c0360efb15d1f811.bin":[58,584262,1857],"tiles/ec1fbdc817444df5.bin":[58,586119,4087],"tiles/206e9600a41b9736.bin":[58,590206,7718],"tiles/89db3bb3fd40c238.bin":[58,597924,6015],"tiles/a3e66ab8d7cc2c7f.bin":[58,603939,8244],"tiles/d2ba6186500019ea.bin":[58,612183,6750],"tiles/3293dd3758a91f2a.bin":[58,618933,9973],"tiles/2ae43c90f377a597.bin":[58,628906,8006],"tiles/4d1c28e4e13114a9.bin":[58,636912,5391],"tiles/d198f6c765a95dba.bin":[58,642303,4598],"tiles/668fe1fbf64d45cc.bin":[58,646901,415],"tiles/d15fb6d8123f99df.bin":[58,647316,237],"tiles/4466648ef1baa4fc.bin":[58,647553,7763],"tiles/ef5b73c7613c82e2.bin":[58,655316,2524],"tiles/ed8a92976d46077d.bin":[58,657840,275],"tiles/2c51cef4c225f3e6.bin":[58,658115,205],"tiles/73d192cb86c8a930.bin":[58,658320,307],"tiles/c817f9d2b081ce6f.bin":[58,658627,618],"tiles/87cd227e75b16759.bin":[58,659245,9150],"lawn/-9_-5.bin":[59,0,1927],"lawn/-9_-4.bin":[59,1927,35002],"lawn/-9_-3.bin":[59,36929,36068],"lawn/-9_-2.bin":[59,72997,22184],"lawn/-9_-1.bin":[59,95181,5145],"lawn/-9_9.bin":[59,100326,2842],"lawn/-8_-6.bin":[59,103168,1251],"lawn/-8_-5.bin":[59,104419,77905],"lawn/-8_-4.bin":[59,182324,36757],"lawn/-8_-3.bin":[59,219081,61938],"lawn/-8_-2.bin":[59,281019,35747],"lawn/-8_-1.bin":[59,316766,44470],"lawn/-8_0.bin":[59,361236,42201],"lawn/-8_1.bin":[59,403437,5520],"lawn/-8_4.bin":[59,408957,37947],"lawn/-8_5.bin":[59,446904,28034],"lawn/-8_6.bin":[59,474938,37195],"lawn/-8_7.bin":[59,512133,66699],"lawn/-8_8.bin":[59,578832,100970],"lawn/-8_9.bin":[59,679802,24507],"lawn/-7_-6.bin":[59,704309,22717],"lawn/-7_-5.bin":[60,0,114046],"lawn/-7_-4.bin":[60,114046,83368],"lawn/-7_-3.bin":[60,197414,77699],"lawn/-7_-2.bin":[60,275113,71430],"lawn/-7_-1.bin":[60,346543,26637],"lawn/-7_0.bin":[60,373180,69944],"lawn/-7_1.bin":[60,443124,48142],"lawn/-7_2.bin":[60,491266,9228],"lawn/-7_3.bin":[60,500494,30816],"lawn/-7_4.bin":[60,531310,46038],"lawn/-7_5.bin":[60,577348,32059],"lawn/-7_6.bin":[60,609407,46392],"lawn/-7_7.bin":[60,655799,81311],"lawn/-7_8.bin":[61,0,94472],"lawn/-7_9.bin":[61,94472,33951],"lawn/-6_-6.bin":[61,128423,45799],"lawn/-6_-5.bin":[61,174222,160948],"lawn/-6_-4.bin":[61,335170,158638],"lawn/-6_-3.bin":[61,493808,91992],"lawn/-6_-2.bin":[61,585800,37029],"lawn/-6_-1.bin":[61,622829,7263],"lawn/-6_0.bin":[61,630092,14769],"lawn/-6_1.bin":[61,644861,4097],"lawn/-6_2.bin":[61,648958,62930],"lawn/-6_3.bin":[61,711888,38525],"lawn/-6_4.bin":[61,750413,30439],"lawn/-6_5.bin":[62,0,50862],"lawn/-6_6.bin":[62,50862,68462],"lawn/-6_7.bin":[62,119324,70763],"lawn/-6_8.bin":[62,190087,38072],"lawn/-6_9.bin":[62,228159,34650],"lawn/-5_-7.bin":[62,262809,1325],"lawn/-5_-6.bin":[62,264134,87754],"lawn/-5_-5.bin":[62,351888,137886],"lawn/-5_-4.bin":[62,489774,130233],"lawn/-5_-3.bin":[62,620007,70076],"lawn/-5_-2.bin":[62,690083,26774],"lawn/-5_-1.bin":[62,716857,48136],"lawn/-5_0.bin":[62,764993,40874],"lawn/-5_1.bin":[63,0,38356],"lawn/-5_2.bin":[63,38356,57533],"lawn/-5_3.bin":[63,95889,9675],"lawn/-5_4.bin":[63,105564,71701],"lawn/-5_5.bin":[63,177265,36047],"lawn/-5_6.bin":[63,213312,30468],"lawn/-5_7.bin":[63,243780,55140],"lawn/-5_8.bin":[63,298920,52967],"lawn/-5_9.bin":[63,351887,22679],"lawn/-4_-7.bin":[63,374566,75745],"lawn/-4_-6.bin":[63,450311,111939],"lawn/-4_-5.bin":[63,562250,126989],"lawn/-4_-4.bin":[63,689239,105351],"lawn/-4_-3.bin":[64,0,50704],"lawn/-4_-2.bin":[64,50704,36776],"lawn/-4_-1.bin":[64,87480,24033],"lawn/-4_0.bin":[64,111513,21905],"lawn/-4_1.bin":[64,133418,31765],"lawn/-4_2.bin":[64,165183,43295],"lawn/-4_3.bin":[64,208478,67693],"lawn/-4_4.bin":[64,276171,57096],"lawn/-4_5.bin":[64,333267,23973],"lawn/-4_6.bin":[64,357240,27315],"lawn/-4_7.bin":[64,384555,34737],"lawn/-4_8.bin":[64,419292,60144],"lawn/-4_9.bin":[64,479436,18233],"lawn/-3_-8.bin":[64,497669,14414],"lawn/-3_-7.bin":[64,512083,129768],"lawn/-3_-6.bin":[64,641851,45756],"lawn/-3_-5.bin":[64,687607,34694],"lawn/-3_-4.bin":[65,0,105409],"lawn/-3_-3.bin":[65,105409,75255],"lawn/-3_-2.bin":[65,180664,36249],"lawn/-3_-1.bin":[65,216913,48943],"lawn/-3_0.bin":[65,265856,33027],"lawn/-3_1.bin":[65,298883,3099],"lawn/-3_3.bin":[65,301982,5761],"lawn/-3_4.bin":[65,307743,45299],"lawn/-3_5.bin":[65,353042,8368],"lawn/-3_6.bin":[65,361410,27516],"lawn/-3_7.bin":[65,388926,74261],"lawn/-3_8.bin":[65,463187,43930],"lawn/-3_9.bin":[65,507117,4165],"lawn/-2_-11.bin":[65,511282,5042],"lawn/-2_-10.bin":[65,516324,85647],"lawn/-2_-9.bin":[65,601971,119498],"lawn/-2_-8.bin":[66,0,151350],"lawn/-2_-7.bin":[66,151350,161421],"lawn/-2_-6.bin":[66,312771,112885],"lawn/-2_-5.bin":[66,425656,10092],"lawn/-2_-4.bin":[66,435748,65420],"lawn/-2_-3.bin":[66,501168,65845],"lawn/-2_-2.bin":[66,567013,8294],"lawn/-2_-1.bin":[66,575307,29484],"lawn/-2_0.bin":[66,604791,15372],"lawn/-2_1.bin":[66,620163,10054],"lawn/-2_2.bin":[66,630217,24457],"lawn/-2_3.bin":[66,654674,18157],"lawn/-2_4.bin":[66,672831,37946],"lawn/-2_5.bin":[66,710777,61568],"lawn/-2_6.bin":[67,0,76145],"lawn/-2_7.bin":[67,76145,62974],"lawn/-2_8.bin":[67,139119,9749],"lawn/-1_-11.bin":[67,148868,53473],"lawn/-1_-10.bin":[67,202341,56055],"lawn/-1_-9.bin":[67,258396,108790],"lawn/-1_-8.bin":[67,367186,142821],"lawn/-1_-7.bin":[67,510007,133283],"lawn/-1_-6.bin":[67,643290,162325],"lawn/-1_-5.bin":[68,0,132351],"lawn/-1_-4.bin":[68,132351,60290],"lawn/-1_-3.bin":[68,192641,6931],"lawn/-1_-2.bin":[68,199572,11643],"lawn/-1_-1.bin":[68,211215,47038],"lawn/-1_0.bin":[68,258253,44157],"lawn/-1_1.bin":[68,302410,58389],"lawn/-1_2.bin":[68,360799,61642],"lawn/-1_3.bin":[68,422441,6873],"lawn/-1_4.bin":[68,429314,25634],"lawn/-1_5.bin":[68,454948,71540],"lawn/-1_6.bin":[68,526488,79356],"lawn/-1_7.bin":[68,605844,25835],"lawn/0_-11.bin":[68,631679,31158],"lawn/0_-10.bin":[68,662837,103721],"lawn/0_-9.bin":[69,0,95174],"lawn/0_-8.bin":[69,95174,124241],"lawn/0_-7.bin":[69,219415,132938],"lawn/0_-6.bin":[69,352353,82383],"lawn/0_-5.bin":[69,434736,52632],"lawn/0_-4.bin":[69,487368,60245],"lawn/0_-3.bin":[69,547613,47699],"lawn/0_-2.bin":[69,595312,10698],"lawn/0_-1.bin":[69,606010,66960],"lawn/0_0.bin":[69,672970,52687],"lawn/0_1.bin":[69,725657,27708],"lawn/0_2.bin":[69,753365,15851],"lawn/0_3.bin":[70,0,58067],"lawn/0_4.bin":[70,58067,67260],"lawn/0_5.bin":[70,125327,40684],"lawn/0_6.bin":[70,166011,46433],"lawn/0_7.bin":[70,212444,1078],"lawn/1_-11.bin":[70,213522,2880],"lawn/1_-10.bin":[70,216402,114499],"lawn/1_-9.bin":[70,330901,127883],"lawn/1_-8.bin":[70,458784,99849],"lawn/1_-7.bin":[70,558633,43018],"lawn/1_-6.bin":[70,601651,30402],"lawn/1_-5.bin":[70,632053,42772],"lawn/1_-4.bin":[70,674825,51655],"lawn/1_-3.bin":[70,726480,39267],"lawn/1_-2.bin":[70,765747,2689],"lawn/1_-1.bin":[70,768436,32720],"lawn/1_1.bin":[71,0,25107],"lawn/1_2.bin":[71,25107,11171],"lawn/1_3.bin":[71,36278,82314],"lawn/1_4.bin":[71,118592,9612],"lawn/1_5.bin":[71,128204,33121],"lawn/1_6.bin":[71,161325,5550],"lawn/2_-10.bin":[71,166875,58774],"lawn/2_-9.bin":[71,225649,116084],"lawn/2_-8.bin":[71,341733,132390],"lawn/2_-7.bin":[71,474123,128879],"lawn/2_-6.bin":[71,603002,107015],"lawn/2_-5.bin":[71,710017,94605],"lawn/2_-4.bin":[72,0,49084],"lawn/2_-3.bin":[72,49084,60911],"lawn/2_-2.bin":[72,109995,24049],"lawn/2_-1.bin":[72,134044,11657],"lawn/2_2.bin":[72,145701,26327],"lawn/2_3.bin":[72,172028,78733],"lawn/2_4.bin":[72,250761,41688],"lawn/2_5.bin":[72,292449,16079],"lawn/3_-8.bin":[72,308528,107157],"lawn/3_-7.bin":[72,415685,152682],"lawn/3_-6.bin":[72,568367,120997],"lawn/3_-5.bin":[72,689364,110727],"lawn/3_-4.bin":[73,0,73095],"lawn/3_-3.bin":[73,73095,69539],"lawn/3_-2.bin":[73,142634,31363],"lawn/3_0.bin":[73,173997,3964],"lawn/3_2.bin":[73,177961,39568],"lawn/3_3.bin":[73,217529,45039],"lawn/3_4.bin":[73,262568,39978],"lawn/4_-8.bin":[73,302546,70004],"lawn/4_-7.bin":[73,372550,124629],"lawn/4_-6.bin":[73,497179,124075],"lawn/4_-5.bin":[73,621254,121202],"lawn/4_-4.bin":[74,0,82881],"lawn/4_-3.bin":[74,82881,89806],"lawn/4_-2.bin":[74,172687,78432],"lawn/4_-1.bin":[74,251119,52065],"lawn/4_0.bin":[74,303184,62336],"lawn/4_1.bin":[74,365520,8943],"lawn/4_2.bin":[74,374463,68612],"lawn/4_3.bin":[74,443075,60095],"lawn/4_4.bin":[74,503170,24256],"lawn/5_-8.bin":[74,527426,2683],"lawn/5_-7.bin":[74,530109,38775],"lawn/5_-6.bin":[74,568884,102337],"lawn/5_-5.bin":[74,671221,126648],"lawn/5_-4.bin":[75,0,95890],"lawn/5_-3.bin":[75,95890,29536],"lawn/5_-2.bin":[75,125426,60134],"lawn/5_-1.bin":[75,185560,80523],"lawn/5_0.bin":[75,266083,100173],"lawn/5_1.bin":[75,366256,56295],"lawn/5_2.bin":[75,422551,67963],"lawn/5_3.bin":[75,490514,62230],"lawn/5_4.bin":[75,552744,9991],"lawn/6_-7.bin":[75,562735,3941],"lawn/6_-6.bin":[75,566676,52626],"lawn/6_-5.bin":[75,619302,91071],"lawn/6_-4.bin":[76,0,111036],"lawn/6_-3.bin":[76,111036,7018],"lawn/6_-2.bin":[76,118054,1615],"lawn/6_-1.bin":[76,119669,58184],"lawn/6_0.bin":[76,177853,45178],"lawn/6_1.bin":[76,223031,34471],"lawn/6_2.bin":[76,257502,17107],"lawn/6_3.bin":[76,274609,28812],"lawn/6_4.bin":[76,303421,3206],"lawn/7_-5.bin":[76,306627,8484],"lawn/7_-4.bin":[76,315111,59870],"lawn/7_-3.bin":[76,374981,29578],"lawn/7_-2.bin":[76,404559,12057],"lawn/7_-1.bin":[76,416616,23670],"lawn/7_1.bin":[76,440286,24337],"lawn/7_2.bin":[76,464623,23080],"lawn/8_-4.bin":[76,487703,32793],"lawn/8_-2.bin":[76,520496,2811],"lawn/8_-1.bin":[76,523307,17594],"lawn/8_0.bin":[76,540901,7660],"lawn/8_1.bin":[76,548561,6239],"regions/8cddffe8fddc826d.geo":[77,0,3595],"regions/9a17e2437ec90a40.geo":[77,3595,2118],"regions/c74d5446b04566ab.geo":[77,5713,9834],"regions/4d7dd6915592a2dc.geo":[77,15547,10376],"regions/02c0379d1e7f05f4.geo":[77,25923,3091],"regions/7dc9f613efde4eb1.geo":[77,29014,1979],"regions/93753f4f9414069c.geo":[77,30993,1374],"regions/42cd66b7a80c1a9f.geo":[77,32367,5390],"regions/d5d6121bc14758dd.geo":[77,37757,14455],"regions/2723a841363f3e10.geo":[77,52212,93909],"regions/e65c9c6a618703dc.geo":[77,146121,248595],"regions/c014744f3ea30d43.geo":[77,394716,139988],"regions/daf88603fefe824c.geo":[77,534704,23170],"regions/e34bed8d3cfcb51c.geo":[77,557874,105692],"regions/bbb752fccc889cb4.geo":[77,663566,77187],"regions/9fb23ac220ddad56.geo":[77,740753,13921],"regions/aa56594ca51797ec.geo":[78,0,99486],"regions/2ea8d8296ed70b06.geo":[78,99486,80646],"regions/7935908042cc6dcb.geo":[78,180132,91572],"regions/34b1e9b8795c0ea1.geo":[78,271704,3083],"regions/e38ccee3aba2a2b1.geo":[78,274787,23854],"regions/6ac6604d4c0772dc.geo":[78,298641,96466],"regions/c4760ff020e91dd0.geo":[78,395107,105589],"regions/8d37f66d8c0955b4.geo":[78,500696,182904],"regions/86caf251974c7777.geo":[78,683600,46176],"regions/83a7e416344a8b48.geo":[79,0,252920],"regions/f332100129bb65a0.geo":[79,252920,317120],"regions/3d64ec282ac5d0f3.geo":[80,0,382851],"regions/20175b23260883f5.geo":[80,382851,2728],"regions/7f2cd3ca30d8877d.geo":[80,385579,15517],"regions/69bf942013526f60.geo":[80,401096,9231],"regions/4c0d73afe9bb0871.geo":[80,410327,4152],"regions/a1fd74f2f694ff25.geo":[80,414479,163635],"regions/45e3c122d2c6c9a8.geo":[81,0,584407],"regions/8dc08b50a93e6311.geo":[82,0,528237],"regions/b43eda55d65550c2.geo":[82,528237,3095],"regions/ba87cab4d6838687.geo":[82,531332,127303],"regions/5f820a7987cf4653.geo":[82,658635,100295],"regions/27bff03c5c9b4b50.geo":[83,0,196029],"regions/a5b39f35cb94009c.geo":[83,196029,103566],"regions/8a7b06076d2c60c0.geo":[84,0,985265],"regions/14da5a31a8450f81.geo":[85,0,238250],"regions/017105371b1cdfc3.geo":[85,238250,131791],"regions/35fffd772ee3e2c9.geo":[85,370041,50629],"regions/3a3c36cef20ac696.geo":[85,420670,378809],"regions/6f6484c4a7d64552.geo":[86,0,61105],"regions/40dfcfacd98295a7.geo":[86,61105,97627],"regions/0444554c6b036f4c.geo":[86,158732,5994],"regions/6648fac009308b80.geo":[86,164726,44096],"regions/e280e111d62b95b3.geo":[86,208822,86471],"regions/559dde0a0132153c.geo":[86,295293,10617],"regions/1d43cc4d107f18f8.geo":[86,305910,74595],"regions/d5fe20a009f63728.geo":[86,380505,40313],"regions/8d9f4ae03cb2e03e.geo":[86,420818,22577],"regions/3a576caff2e37d70.geo":[86,443395,147412],"regions/4a8633ea2f19903f.geo":[86,590807,65108],"regions/a99b895f2f2f3973.geo":[86,655915,21358],"regions/b38c19c1171bf092.geo":[86,677273,58840],"regions/9bdea903b38285ac.geo":[86,736113,26884],"regions/6fb810653d20a20e.geo":[86,762997,7730],"regions/9fb9968103014f74.geo":[86,770727,39382],"regions/9fb9d118687d670b.geo":[87,0,51606],"regions/d4506c2d9781ea57.geo":[87,51606,22674],"regions/2de3e91e26577dcf.geo":[87,74280,102106],"regions/e440a72e670fbaa0.geo":[87,176386,163691],"regions/2a290739218dcad7.geo":[87,340077,53369],"regions/eb0bc07efba5407e.geo":[87,393446,62992],"regions/edfce71f606dc828.geo":[87,456438,96487],"regions/855b765c1212b031.geo":[87,552925,54169],"regions/03be43f33f7a6baf.geo":[87,607094,56233],"regions/975f59817fc06ef3.geo":[87,663327,47800],"regions/e38155b3b39813de.geo":[87,711127,13273],"regions/04872d18b7bebe73.geo":[87,724400,1112],"regions/318fe5f79c91a625.geo":[87,725512,12803],"regions/f3bac1c832585d9e.geo":[87,738315,45776],"regions/de093a296d87048d.geo":[87,784091,16816],"regions/987e2c50ab4d0643.geo":[88,0,34575],"regions/74497b88abc48292.geo":[88,34575,24707],"regions/b7f3d26a31720cc0.geo":[88,59282,3006],"regions/6f680770f176cfb6.geo":[88,62288,163883],"regions/b91cf3b97ef39441.geo":[88,226171,119178],"regions/d0ce2c120fb37335.geo":[88,345349,22399],"regions/f2a88bebadc2793b.geo":[88,367748,1755],"regions/ccb6aafe0ee8e443.geo":[88,369503,2906],"regions/1788c2162463c26b.geo":[88,372409,2093],"regions/584de7e58d57c9f1.geo":[88,374502,2291],"regions/8522542ac5281eb7.geo":[88,376793,111980],"regions/cd1ca194234f1e4e.geo":[88,488773,244818],"regions/a146c9bb47bea047.geo":[88,733591,42513],"regions/3b26dfeeadf8e7e4.geo":[88,776104,7307],"regions/5a8db5cff41c7b6c.geo":[88,783411,19977],"regions/3aae1a2817ac3ab5.geo":[89,0,36673],"regions/73011ec29c897848.geo":[89,36673,412427],"regions/dc66419925a9c127.geo":[89,449100,53660],"regions/b308b7f5edf47187.geo":[89,502760,18142],"regions/a5916590681ae6ba.geo":[89,520902,5671],"regions/0da1cbbbdeec6590.geo":[89,526573,1022],"regions/f0c26f093b83b76f.geo":[89,527595,25414],"regions/2f233af9346000ed.geo":[89,553009,138712],"regions/31e602360e6317d9.geo":[89,691721,62476],"regions/2df6de81fb547ba1.geo":[89,754197,30712],"regions/1a3f6af02b602cf5.geo":[89,784909,16428],"regions/27b941c3926d051e.geo":[89,801337,11471],"regions/7f84080e20df2a80.geo":[89,812808,5742],"regions/86cf8d95834ec9f0.geo":[90,0,4930],"regions/61f7f1bac6cba905.geo":[90,4930,11491],"regions/994ba833f8574a2d.geo":[90,16421,11284],"regions/1c34aa0d05d7922a.geo":[90,27705,7156],"regions/727fd46c225b48d3.geo":[90,34861,7058],"regions/851d648d80f27aa5.geo":[90,41919,42529],"regions/21fb365febfec424.geo":[90,84448,8260],"trees/ground/-5_-4.bin":[91,0,1237],"trees/ground/-5_-3.bin":[91,1237,172566],"trees/ground/-5_-2.bin":[91,173803,331255],"trees/ground/-5_-1.bin":[92,0,802311],"trees/ground/-5_0.bin":[93,0,258578],"trees/ground/-5_2.bin":[93,258578,18458],"trees/ground/-5_3.bin":[93,277036,45386],"trees/ground/-5_4.bin":[93,322422,60260],"trees/ground/-5_5.bin":[93,382682,45238],"trees/ground/-4_-4.bin":[93,427920,16574],"trees/ground/-4_-3.bin":[93,444494,103997],"trees/ground/-4_-2.bin":[94,0,273868],"trees/ground/-4_-1.bin":[94,273868,275896],"trees/ground/-4_0.bin":[94,549764,45231],"trees/ground/-4_1.bin":[94,594995,33563],"trees/ground/-4_2.bin":[94,628558,87296],"trees/ground/-4_3.bin":[95,0,354553],"trees/ground/-4_4.bin":[95,354553,55563],"trees/ground/-4_5.bin":[95,410116,33175],"trees/ground/-3_-4.bin":[95,443291,69091],"trees/ground/-3_-3.bin":[95,512382,108701],"trees/ground/-3_-2.bin":[95,621083,63093],"trees/ground/-3_-1.bin":[96,0,172235],"trees/ground/-3_0.bin":[96,172235,292943],"trees/ground/-3_1.bin":[96,465178,147030],"trees/ground/-3_2.bin":[97,0,221654],"trees/ground/-3_3.bin":[97,221654,117536],"trees/ground/-3_4.bin":[97,339190,43530],"trees/ground/-3_5.bin":[97,382720,31685],"trees/ground/-2_-6.bin":[97,414405,3703],"trees/ground/-2_-5.bin":[97,418108,38544],"trees/ground/-2_-4.bin":[97,456652,109014],"trees/ground/-2_-3.bin":[97,565666,98699],"trees/ground/-2_-2.bin":[97,664365,77598],"trees/ground/-2_-1.bin":[98,0,100896],"trees/ground/-2_0.bin":[98,100896,152006],"trees/ground/-2_1.bin":[98,252902,24097],"trees/ground/-2_2.bin":[98,276999,94794],"trees/ground/-2_3.bin":[98,371793,38650],"trees/ground/-2_4.bin":[98,410443,50038],"trees/ground/-2_5.bin":[98,460481,14739],"trees/ground/-1_-7.bin":[98,475220,17620],"trees/ground/-1_-6.bin":[98,492840,82603],"trees/ground/-1_-5.bin":[98,575443,123822],"trees/ground/-1_-4.bin":[98,699265,116354],"trees/ground/-1_-3.bin":[99,0,50085],"trees/ground/-1_-2.bin":[99,50085,30458],"trees/ground/-1_-1.bin":[99,80543,33892],"trees/ground/-1_0.bin":[99,114435,81716],"trees/ground/-1_1.bin":[99,196151,36817],"trees/ground/-1_2.bin":[99,232968,29234],"trees/ground/-1_3.bin":[99,262202,58487],"trees/ground/-1_4.bin":[99,320689,35786],"trees/ground/0_-7.bin":[99,356475,9774],"trees/ground/0_-6.bin":[99,366249,90231],"trees/ground/0_-5.bin":[99,456480,88391],"trees/ground/0_-4.bin":[99,544871,68407],"trees/ground/0_-3.bin":[99,613278,42263],"trees/ground/0_-2.bin":[99,655541,35168],"trees/ground/0_-1.bin":[99,690709,32329],"trees/ground/0_0.bin":[100,0,163742],"trees/ground/0_1.bin":[100,163742,30309],"trees/ground/0_2.bin":[100,194051,42671],"trees/ground/0_3.bin":[100,236722,36060],"trees/ground/0_4.bin":[100,272782,1770],"trees/ground/1_-6.bin":[100,274552,49180],"trees/ground/1_-5.bin":[100,323732,89369],"trees/ground/1_-4.bin":[100,413101,89046],"trees/ground/1_-3.bin":[100,502147,74697],"trees/ground/1_-2.bin":[100,576844,37003],"trees/ground/1_-1.bin":[100,613847,27496],"trees/ground/1_0.bin":[100,641343,23666],"trees/ground/1_1.bin":[100,665009,37163],"trees/ground/1_2.bin":[100,702172,43376],"trees/ground/1_3.bin":[100,745548,9544],"trees/ground/2_-5.bin":[101,0,67071],"trees/ground/2_-4.bin":[101,67071,113803],"trees/ground/2_-3.bin":[101,180874,94832],"trees/ground/2_-2.bin":[101,275706,61631],"trees/ground/2_-1.bin":[101,337337,42678],"trees/ground/2_0.bin":[101,380015,27722],"trees/ground/2_1.bin":[101,407737,47030],"trees/ground/2_2.bin":[101,454767,26973],"trees/ground/3_-5.bin":[101,481740,2761],"trees/ground/3_-4.bin":[101,484501,77783],"trees/ground/3_-3.bin":[101,562284,103106],"trees/ground/3_-2.bin":[101,665390,41153],"trees/ground/3_-1.bin":[101,706543,60853],"trees/ground/3_0.bin":[102,0,57335],"trees/ground/3_1.bin":[102,57335,36432],"trees/ground/3_2.bin":[102,93767,27404],"trees/ground/4_-4.bin":[102,121171,1584],"trees/ground/4_-3.bin":[102,122755,31755],"trees/ground/4_-2.bin":[102,154510,26290],"trees/ground/4_-1.bin":[102,180800,34566],"trees/ground/4_0.bin":[102,215366,27828],"trees/ground/4_1.bin":[102,243194,15519]};var Bi=new Map,Or=new Map,hm=new URL("../assets/",import.meta.url),pm=(navigator.maxTouchPoints?14:30)*1024*1024,Wo=0;async function mm(e){if(Bi.has(e)){let i=Bi.get(e);return Bi.delete(e),Bi.set(e,i),i}if(Or.has(e))return Or.get(e);let t=(async()=>{let i=await fetch(new URL("p"+e+".bin",hm));if(!i.ok)throw new Error("Detail tile "+e+" unavailable");let a=await i.arrayBuffer();for(Bi.set(e,a),Wo+=a.byteLength;Wo>pm&&Bi.size>1;){let n=Bi.keys().next().value;Wo-=Bi.get(n).byteLength,Bi.delete(n)}return a})();Or.set(e,t);try{return await t}finally{Or.delete(e)}}async function wt(e,t={}){let i=new URL(e,document.baseURI),a=i.pathname.split("/assets/").pop(),n=yd[a];if(!n)return fetch(e,t);let[r,s,o]=n,c=await mm(r);if(t.signal?.aborted)throw new DOMException("Cancelled","AbortError");if(c.byteLength<o+s)throw new Error("Incomplete tile");return new Response(new Uint8Array(c,s,o),{headers:{"Content-Length":String(o),"Content-Type":"application/octet-stream"}})}async function oa(e){let t=await wt("./assets/"+e);if(!t.ok)throw Error("Missing "+e);return new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Xo(e,t){let i=t?131072:li*Ai;if(e.byteLength!==i)throw Error("Unexpected lighting table size");let a=new Uint8Array(e),n=t?new Do(a,32,32,32):new Ta(a,li,Ai,Sa);return n.generateMipmaps=!t,n.minFilter=t?Wt:Kt,n.magFilter=Wt,n.needsUpdate=!0,n}function wd(e,t){let i=[0,15,39,83,125,174,221,245,255],a=t?[[1,16,47,96,141,190,228,244,251],[4,18,49,97,141,189,227,243,250],[6,21,51,97,141,187,224,240,247]]:[[2,15,40,90,139,188,227,245,253],[5,17,41,89,136,184,223,240,249],[7,19,41,86,130,176,214,231,240]],n=t?[[.965,.049,-.014],[.019,.964,.017],[-.016,.071,.945]]:[[.9508,.0619,-.0127],[.0228,.9589,.0183],[-.0122,.0839,.9283]],[r,s,o]=a.map(l=>{let d=new Float32Array(256);for(let f=1;f<i.length;f++){let u=i[f-1],m=i[f];for(let b=u;b<=m;b++)d[b]=l[f-1]+(b-u)/(m-u)*(l[f]-l[f-1])}return d}),c=new Uint8ClampedArray(e.slice(0));for(let l=0;l<c.length;l+=4){let d=r[c[l]],f=s[c[l+1]],u=o[c[l+2]];for(let m=0;m<3;m++)c[l+m]=n[m][0]*d+n[m][1]*f+n[m][2]*u}return Xo(c.buffer,!0)}var gm=[{source:1,direction:[.94,.115,.32],energy:2.95,color:[1,.592,.336],fill:.44,exposure:1.13,sky:[.85,.74,.77],fog:[.53,.53,.6],haze:265e-6,lamps:.1},{source:0,direction:[.83,.51,.21],energy:4.8,color:[1,.907,.81],fill:.78,exposure:1.15,sky:[.91,1.05,1.48],fog:[.62,.7,.82],haze:2e-4,lamps:0},{source:0,direction:[-.1,.93,.35],energy:6.5,color:[1,.98,.91],fill:.91,exposure:.88,sky:[.72,1.24,1.71],fog:[.73,.84,.95],haze:177e-6,lamps:0},{source:0,fill:.588,sky:[.985,1.019,1.09],fog:[.347,.429,.557],haze:131e-6,lamps:0},{source:2,fill:.445,sky:[.76,.65,.58],fog:[.018,.048,.09],haze:177e-6,lamps:1}],jo=new WeakMap;function Md(e,t,i=!1){let a=jo.get(e);if(!a)return!1;let n=t.position,r=n.y<(a.local?138:110),s=r!==a.local||a.compact!==i,o=i?83:26,c=e.target.position;if(!s&&(!r||c.distanceToSquared(n)<o*o))return!1;let l=e.shadow,d=r?i?236:124:1350,f=2*d/l.mapSize.x,u=a.direction;if(r){c.copy(n);let m=new G(u.z,0,-u.x).normalize(),b=new G().crossVectors(u,m);for(let g of[m,b]){let p=c.dot(g);c.addScaledVector(g,Math.round(p/f)*f-p)}}else c.set(0,0,0);return e.position.copy(c).addScaledVector(u,2350),e.target.updateMatrixWorld(!0),e.updateMatrixWorld(!0),s&&(Object.assign(l.camera,{left:-d,right:d,top:d,bottom:-d,near:r?1300:5,far:r?3400:4700}),l.camera.updateProjectionMatrix(),l.normalBias=r?.85*f:.56,l.bias=r?-.9*f/2100:-13e-5,a.range.value=r?d-o-5:0),a.local=r,a.compact=i,!0}async function Sd(e=matchMedia("(pointer:coarse)").matches){let t=new Nr,i=async R=>{let C="./assets/"+R+".webp"+(R==="sunset"?"?v=11":"");if(typeof createImageBitmap=="function"){let L=await wt(C);if(!L.ok)throw Error("Missing "+R);try{let I=/^(afternoon|night|sunset)/.test(R),z=await createImageBitmap(await L.blob(),{imageOrientation:I?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"});return new Aa(z)}catch{}}return t.loadAsync(C)},a=R=>e||navigator.connection?.saveData?i(R+"-mobile").catch(()=>i(R)):i(R).catch(()=>i(R+"-mobile"));function n(R){let C=new Ta(new Uint8Array([...R,255]),1,1);return C.needsUpdate=!0,C}let[r,s,o,c,l,d,f]=await Promise.all([wt("./assets/lighting.json?v=11").then(R=>R.json()),Promise.all(["afternoon","sunset","night"].map(R=>a(R).catch(()=>null))),i("materials"),oa("agx.bin"),oa("occlusion.bin?v=42.1"),i("cladding"),a("luminance").catch(()=>n([0,0,0]))]),u=s.find(Boolean)||n([132,165,194]);s.forEach((R,C)=>{s[C]=R||(C===2?n([18,24,41]):u),s[C].wrapS=An});for(let R of[d,f])R.flipY=!1,R.colorSpace=Bt,R.anisotropy=e?2:4;o.flipY=!1,o.anisotropy=e?2:4;let m=wd(c,!1),b=wd(c,!0),g=Xo(c,!0),p={displayLUT:{value:m},occlusion:{value:Xo(l,!1)},detailAtlas:{value:o},surfaceAtlas:{value:o},surfaceBlend:{value:0},reliefAtlas:{value:o},wallBase:{value:o},reliefBlend:{value:0},compactMode:{value:e?1:0},shadowRange:{value:0},cladding:{value:d},windowLights:{value:f},cloudMap:{value:null},sunDir:{value:new G},skySpin:{value:new Qe},skyTint:{value:new G},hazeTint:{value:new G},hazeDensity:{value:0},exposureScale:{value:1},lamps:{value:0},lightMode:{value:0}},h={relief:0,surfaces:0,cladding:d.image.width,luminance:f.image.width},E=new Set,v,_,M=!1;function y(R,C,L,I){let{city:z,quality:O=1,maxSize:$=0,stats:q}=I;if(q&&(q.textureTiers=h),C||e||O<.75||$<4096||navigator.deviceMemory<6||/2g|3g/.test(navigator.connection?.effectiveType)){v=void 0,clearTimeout(_);return}let Z=R.yaw*Math.PI/180,ve=Math.max(1,50/R.fov),Se=R.x+Math.sin(Z)*230*ve,W=R.z-Math.cos(Z)*230*ve,k=z&&R.pitch>-43&&(Math.abs(Se)>660||Math.abs(W)>785||R.y>285||R.y>130&&(R.fov<40||R.light===4)),se=[];R.y<96*Math.min(ve,1.55)&&se.push("surfaces"),k&&(R.light===4&&se.push("luminance"),se.push("cladding"));let F=se.find(ee=>!E.has(ee));M||F===v||(clearTimeout(_),v=F,F&&(_=setTimeout(async()=>{M=!0,E.add(F);try{let ee=await i(F+"-hd");if(ee.flipY=!1,ee.anisotropy=8,F==="surfaces")ee.format=Sa,await I.prewarmTexture?.(ee),p.surfaceAtlas.value=ee,T(p.surfaceBlend,L);else{ee.colorSpace=Bt,await I.prewarmTexture?.(ee);let de=F==="cladding"?p.cladding:p.windowLights;de.value.dispose(),de.value=ee}h[F]=ee.image.width}catch{}finally{M=!1,v=void 0,L()}},480)))}function T(R,C){let L=performance.now();function I(){let z=Math.min(1,(performance.now()-L)/260);R.value=z*z*(3-2*z),C(),z<1&&setTimeout(I,32)}I()}let N=!1;function S(R,C=e,L=()=>{},I={}){p.compactMode.value=C?1:0;let z=C||navigator.connection?.saveData;if(y(R,z,L,I),N||R.y>(z?110:155))return;N=!0;let O=z?i("relief-mobile"):i("relief").catch(()=>i("relief-mobile"));Promise.allSettled([O,oa("wallbase.bin")]).then(async([$,q])=>{if($.status!=="fulfilled")return;let Z=$.value;if(Z.flipY=!1,Z.anisotropy=z?2:4,await I.prewarmTexture?.(Z),p.reliefAtlas.value=Z,h.relief=Z.image.width,q.status==="fulfilled"&&q.value.byteLength===li*Ai/4){let ve=new Ta(new Uint8Array(q.value),li/2,Ai/2,Sa);ve.magFilter=ve.minFilter=Wt,ve.needsUpdate=!0,p.wallBase.value=ve}else p.wallBase.value=null;T(p.reliefBlend,L)})}function w(R,C,L){let I=gm[R],z=r[I.source],O=p.sunDir.value;O.fromArray(I.direction||z.direction).normalize();let $=I.source===1?2.656:2.516,q=I.source===1?.04:.352,Z=new G(Math.cos($)*Math.cos(q),Math.sin(q),Math.sin($)*Math.cos(q)),ve=new Oi().setFromUnitVectors(O,Z);if(O.x>0){let W=new Oi().setFromAxisAngle(new G(0,1,0),Math.atan2(O.z,O.x)-$);ve.setFromUnitVectors(O.clone().applyQuaternion(W),Z).multiply(W)}I.direction||ve.identity(),p.displayLUT.value=R===4?b:R===3?g:m,p.skySpin.value.setFromMatrix4(new $e().makeRotationFromQuaternion(ve)),p.lightMode.value=R===4?2:R===0?1:0,p.cloudMap.value=s[I.source],p.exposureScale.value=I.exposure??z.exposure,p.lamps.value=I.lamps,p.skyTint.value.fromArray(I.sky),p.hazeTint.value.fromArray(I.fog),p.hazeDensity.value=I.haze,C.position.copy(O).multiplyScalar(2350),C.target.position.set(0,0,0),C.target.updateMatrixWorld(!0);let Se=jo.get(C);jo.set(C,{direction:O.clone(),range:p.shadowRange,local:Se?.local}),C.color.fromArray(I.color||z.color),C.intensity=I.energy??z.energy,L.intensity=Math.PI*I.fill,L.color.fromArray(z.ambient),L.groundColor.fromArray(z.ambient).multiplyScalar(.27),L.groundColor.r*=1.38,L.groundColor.b*=.73}return{uniforms:p,apply:w,refine:S}}var ln=`
  uniform sampler2D cloudMap;
  uniform highp sampler3D displayLUT;
  uniform mat3 skySpin;
  uniform vec3 skyTint, sunDir, hazeTint;
  uniform float lightMode, lamps, exposureScale, hazeDensity;
  uniform float captureView;
  vec3 displayRGB(vec3 rgb) {
    // The mirror pass stores compressed scene-linear radiance in RGBA8.
    // Grade only the final view, so the Low-E tint and Fresnel act on light.
    if(captureView>.5){
      vec3 radiance=max(vec3(0.),rgb);
      return radiance/(radiance+.5);
    }
    vec3 logRGB=log2(1.+128.*exposureScale*max(rgb,vec3(0.)))/12.;
    return texture(displayLUT,(logRGB*31.+.5)/32.).rgb;
  }
  vec3 skyFiltered(vec3 d,float mip) {
    vec3 p=skySpin*d;
    float facing=max(0.,dot(sunDir,d));
    // Limit the pitch correction to the sunward half of the sky so the
    // opposite horizon retains the original cloud pattern.
    float height=mix(clamp(.07+.89*d.y,-1.,1.),p.y,smoothstep(.14,.94,facing));
    vec2 uv=vec2(atan(p.z,p.x)*.15915494+.5,asin(clamp(height,-1.,1.))*.31830989+.5);
    vec3 hdr=(exp2(textureLod(cloudMap,uv,mip).rgb*10.)-1.)/64.;
    float horizon=1.-smoothstep(-.13,.22,d.y);
    // The source environment includes ground below its own horizon.
    // Soften it into haze and keep the solar reflection out of the air.
    vec3 sky=hdr*skyTint;
    if(lightMode>.5 && lightMode<1.5){
      // Barely sunlit haze opposite the rising sun.
      sky=mix(sky,vec3(1.14,.641,.502),.57*exp(-abs(d.y-.025)*7.)*(1.-facing));
    }
    float glow=pow(facing,35.);
    if(lightMode<1.5){
      vec3 sun=vec3(1.,.62,.31);
      sky+=sun*(glow*.14+pow(facing,500.)*.48+smoothstep(.999934,.999979,facing)*10.);
      sky*=mix(vec3(1.),vec3(1.04,.97,.924),glow);
      sky=mix(sky,hazeTint+glow*sun*.44,horizon*.27*(1.-smoothstep(.91,1.,facing)));
    }
    return mix(hazeTint,sky,smoothstep(-.32,.015,d.y));
  }
  vec3 skyAt(vec3 d){ return skyFiltered(d,0.); }
  vec3 aerial(vec3 color,vec3 eye,float metres){
    // Match the onset of the distant city scatter in the source material.
    float depth=max(metres-65.,0.);
    float slope=mix(.134,.28,lamps);
    float fog=1.-exp(-(slope*depth+(1.-slope)*max(0.,depth-920.))*hazeDensity);
    float forward=pow(max(0.,dot(sunDir,eye)),9.);
    vec3 hue=hazeTint+(1.-lamps)*vec3(.10,.063,.065)*forward;
    return mix(color,hue,fog);
  }
`;var bm="SCG1";function Yo(e){let t=new DataView(e.buffer,e.byteOffset,e.length),i=t.getUint32(8,!0),a=20+t.getUint32(12,!0);if(t.getUint32(0,!0)!==1179937895||i>e.length||a+8>i)throw Error("Invalid campus geometry header");let n=JSON.parse(new TextDecoder().decode(e.subarray(20,a))),r=[],s=i,o=new Set;function c(l,d,f){let u=n.accessors[l],m=n.bufferViews[u.bufferView],b=a+8+(m.byteOffset||0);if(u.componentType!==d||u.byteOffset||m.byteStride||o.has(u.bufferView)||m.byteLength!==u.count*f||b+m.byteLength>i)throw Error("Unsupported geometry layout");return o.add(u.bufferView),[b,u.count]}for(let l of n.meshes)for(let d of l.primitives){let[f,u]=c(d.attributes.POSITION,5126,12),[m,b]=c(d.indices,5123,2);if(!u||u>65535)throw Error("Unsupported vertex count");r.push({xyz:f,count:u,faces:m,indices:b,correction:s}),s+=u*2}return{length:i,meshes:r,tail:s}}function vm(e){let t=new Uint16Array(e.length),i=new Uint16Array(e.length),a=new Uint32Array(2048);for(let n=0;n<e.length;n++)t[n]=n;for(let n=0;n<32;n+=11){a.fill(0);for(let s=0;s<e.length;s++){let o=e[s];a[(o^(o>>31|2147483648))>>>n&2047]++}let r=0;for(let s=0;s<a.length;s++)r+=a[s],a[s]=r;for(let s=e.length-1;s>=0;s--){let o=e[t[s]],c=(o^(o>>31|2147483648))>>>n&2047;i[--a[c]]=t[s]}[t,i]=[i,t]}return t}function qo(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(new TextDecoder().decode(t.subarray(0,4))!==bm)throw Error("Unknown campus geometry version");let i=t.subarray(4),{length:a,meshes:n,tail:r}=Yo(i);if(i.length!==r)throw Error("Truncated campus geometry");let s=new ArrayBuffer(a);new Uint8Array(s).set(i.subarray(0,a));for(let{xyz:o,count:c,faces:l,indices:d,correction:f}of n){let u=new Int32Array(s,o,c*3),m=new Uint16Array(c),b=new Int32Array(c);for(let h=0;h<3;h++){let E=o+h*4*c,v=0;for(let _=0;_<c;_++){let M=E+_,y=i[M]|i[M+c]<<8|i[M+2*c]<<16|i[M+3*c]<<24;v=v+(y>>>1^-(y&1))|0,b[_]=v}if(h===0){let _=vm(b);for(let M=0;M<c;M++){let y=f+M;m[_[M]]=M+(i[y]|i[y+c]<<8)}}for(let _=0;_<c;_++)u[m[_]*3+h]=b[_]}let g=new Uint16Array(s,l,d),p=0;for(let h=0;h<d;h++){let E=i[l+h]|i[l+d+h]<<8;g[h]=m[p-E],E===0&&p++}}return s}async function Br(e,t,i=qo){let a=await wt(new URL("../assets/"+e+".geo?v=42.1",import.meta.url),{priority:e==="surround"?"low":"high"});if(!a.ok)throw Error("Missing geometry: "+e);let n=a.body,r=Number(a.headers.get("Content-Length"));if(t&&r){let c=0;n=n.pipeThrough(new TransformStream({transform(l,d){c+=l.byteLength,t(Math.min(99,Math.round(100*c/r))),d.enqueue(l)}}))}let s=n.pipeThrough(new DecompressionStream("gzip")),o=await i(await new Response(s).arrayBuffer());return t?.(100),o}var _m=[[1,.341,.106],[1,.52,.214],[1,.696,.492],[.767,.864,1]],xm=[[1,.454,.206],[.98,.714,.39],[.5,.78,1],[1,.827,.659],[.956,.18,.062],[.826,.929,1]];function Ed(e,t){if(e.byteLength%8)throw Error("Invalid lamp data");let i=new DataView(e),a=li/2,n=Ai/2,r=oi.scale/2,s=new Uint8ClampedArray(a*n*4),o=[],c=[],l=[],d=[],f=g=>(i.getUint16(g,!0)-32768)/8;for(let g=0;g<i.byteLength;g+=8){let p=f(g),h=f(g+2),E=f(g+4),v=i.getUint8(g+6)/255,_=i.getUint8(g+7),M=_>>4,y=(M===3?xm:_m)[_&15];if(!y||M>3)throw Error("Invalid lamp colour");if(M!==2){let C=o.length/3;for(let L=0;L<4;L++)o.push(p,h,E),c.push(...y,Math.sqrt(v)),d.push(L&1?1:-1,L&2?1:-1);l.push(C,C+1,C+2,C+2,C+1,C+3)}if(M===3)continue;let T=(p-oi.west)*r,N=(E-oi.north)*r,S=M===1?4:9,w=1/(S*S*r*r),R=Math.ceil(S*r*2.4);for(let C=Math.max(0,Math.floor(N)-R);C<=Math.min(n-1,N+R);C++)for(let L=Math.max(0,Math.floor(T)-R);L<=Math.min(a-1,T+R);L++){let I=(C*a+L)*4,z=((C-N)**2+(L-T)**2)*w,O=255*v*Math.exp(-z);if(M===2)s[I+3]+=O*4;else for(let $=0;$<3;$++)s[I+$]+=O*y[$]*(M===1?2.3:1)}}let u=new Ta(new Uint8Array(s.buffer),a,n);u.generateMipmaps=!0,u.minFilter=Kt,u.magFilter=Wt,u.needsUpdate=!0,t.lampField={value:u};let m=new ot;m.setAttribute("position",new Be(new Float32Array(o),3)),m.setAttribute("radiance",new Be(new Float32Array(c),4)),m.setAttribute("corner",new Be(new Float32Array(d),2)),m.setIndex(l);let b=new vt(m,new si({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 radiance;
      attribute vec2 corner;
      varying vec4 lightColor;
      varying vec2 disc;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        // Preserve a small luminous core at aerial distances.
        float size=min(-p.z*.055,1.7+.0038*abs(p.z));
        p.xy+=corner*size*(.6+.65*radiance.a);
        disc=corner;
        lightColor=radiance;
        gl_Position=projectionMatrix*p;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec4 lightColor;
      varying vec2 disc;
      ${ln}
      void main(){
        #include <logdepthbuf_fragment>
        float r2=dot(disc,disc);
        float opacity=(.52*exp(-5.*r2)+1.85*exp(-51.*r2))*lightColor.a*lamps;
        gl_FragColor=vec4(displayRGB(lightColor.rgb*3.8),min(1.,opacity));
      }
    `}));return b.renderOrder=110,b}var jt=160,kr=8,ym=["草叶","新梢","花序"],Ad=e=>e<4||e===14?0:e<9?1:2,wm=(e,t)=>e.score-t.score,Mm=[[149e3,121e3,49e4],[156e3,243e3,266e3],[34e3,36e3,42500]],Sm=[[18500,9300],[22500,7200],[11e3,4200]];async function Vi(e,t,i=!0){if(!e)return;let a=new ot,n=i?new Zt(a,t,1):new vt(a,t);i&&n.setColorAt(0,t.color),n.receiveShadow=!0;try{await e(n)}catch{}finally{i&&n.dispose(),a.dispose()}}function cn(e){let t;do t=e.next();while(!t.done);return t.value}var Vr,Td=0;async function ki(e,t){for(;;){if(t.throwIfAborted(),performance.now()>=Td){Vr||(Vr=new Promise(a=>{let n;function r(){clearTimeout(s),cancelAnimationFrame(n),Vr=null,Td=performance.now()+2.1,a()}let s=setTimeout(r,80);n=requestAnimationFrame(r)})),await Vr;continue}let i=e.next();if(i.done)return i.value}}function*Ko(e,t){let i=new Float32Array(e.length);for(let a=0;a<t.length;a+=3){let n=3*t[a],r=3*t[a+1],s=3*t[a+2],o=e[s]-e[r],c=e[s+1]-e[r+1],l=e[s+2]-e[r+2],d=e[n]-e[r],f=e[n+1]-e[r+1],u=e[n+2]-e[r+2],m=c*u-l*f,b=l*d-o*u,g=o*f-c*d;i[n]+=m,i[n+1]+=b,i[n+2]+=g,i[r]+=m,i[r+1]+=b,i[r+2]+=g,i[s]+=m,i[s+1]+=b,i[s+2]+=g,(a&4095)===0&&(yield)}for(let a=0;a<i.length;a+=3){let n=1/(Math.sqrt(i[a]**2+i[a+1]**2+i[a+2]**2)||1);i[a]*=n,i[a+1]*=n,i[a+2]*=n,(a&8191)===0&&(yield)}return i}function*Em(e,t){let i=new DataView(e);if(i.getUint32(0)!==1430728753)throw Error("Invalid ground foliage library");let a=[],n=8;for(let r=0;r<i.getUint32(4,!0);r++){let s=i.getUint8(n),o=i.getUint8(n+1),c=i.getUint16(n+2,!0),l=i.getUint16(n+4,!0);if(!c||!l||s>14||o>=t[0].length)throw Error("Invalid plant prototype");n+=6;let d=new Int16Array(e,n,c*3);n+=c*6;let f=new Uint16Array(e,n,l*3);n+=l*6;let u=new Uint8Array(e,n,c*3);n+=c*3+(c&1);let m=new Float32Array(d.length),b=new Float32Array(u.length),g=new Uint16Array(f.length);for(let _=0;_<3;_++){for(let M=0;M<c;M++)m[3*M+_]=d[_*c+M]/2e4,b[3*M+_]=(u[_*c+M]/255)**2,(M&8191)===8191&&(yield);for(let M=0;M<l;M++)g[3*M+_]=f[_*l+M]}let p=new ot;p.setAttribute("position",new Be(m,3)),p.setAttribute("color",new Be(b,3)),p.setIndex(new Be(g,1));let h=yield*Ko(m,g);p.setAttribute("normal",new Be(h,3));let E=Ad(s),v=p.attributes.normal;for(let _=0;_<c;_++){let M=v.getY(_)<0?-1:1;v.setXYZ(_,v.getX(_)*M,v.getY(_)*M+(E?.32:.7),v.getZ(_)*M);let y=Math.min(1,Math.max(0,m[3*_+1]*(E?16:24))),T=E===2?.8+.2*y:.48+.52*y;for(let N=0;N<3;++N)b[3*_+N]*=T;(_&4095)===4095&&(yield)}p.normalizeNormals(),a.push({g:p,species:s,kind:E,layer:o,triangles:l}),yield}if(n!==e.byteLength)throw Error("Unexpected foliage data");return a}function Tm(e,t){let{position:i,color:a,normal:n}=e.attributes,r=e.index.array,s=[],o=i.clone(),c=0;for(;c<r.length;){let d=c,f=r[d],u=f;do u=Math.max(u,r[c],r[c+1],r[c+2]),c+=3;while(c<r.length&&r[c]<=u);if(u-f!==6&&u-f!==8){for(let b=d;b<c;b++)s.push(r[b]);continue}if(t&&Math.imul(f,2654435761)>>>0>858993459)continue;let m=u-f===8?f+2:f;for(let b of[0,2]){let g=f*3+b,p=(i.array[3*m+b]-i.array[3*m+3+b])*(t?1.64:.76),h=(i.array[g]+i.array[g+3])*.5;o.array[g]=h+p,o.array[g+3]=h-p}s.push(f,f+1,u)}let l=new ot;return l.setAttribute("position",o),l.setAttribute("color",a),l.setAttribute("normal",n),l.setIndex(s),l}function*Am(e,t,i){let a=new DataView(e).getUint32(4,!0);if(e.byteLength!==8+a*12||new TextDecoder().decode(new Uint8Array(e,0,4))!=="GR02")throw Error("Invalid understorey tile");let n=new Uint16Array(e,8,a*3),r=new Uint8Array(e,8+a*6),s=new Map;for(let o=0;o<a;o++){let c=Math.min(19,Math.floor(n[o]/400)),d=Math.min(19,Math.floor(n[a+o]/400))*20+c,f=s.get(d);f||s.set(d,f=[]),f.push(o),(o&4095)===4095&&(yield)}return{tx:t,tz:i,n:a,pos:n,attributes:r,buckets:s,size:e.byteLength}}function Rd({group:e,mobile:t,invalidate:i,fetchAsset:a}){let n=new Ft({name:"坡向草簇与枝梢",side:gt,vertexColors:!0}),r;function s(W){r=Vi(W,n)}let o=t?Sm:Mm,c=[],l=o[0].map(()=>[]),d=new Uint32Array(96),f=new Map,u=new Map,m=new Map,b=new Ct,g=new It,p=new $e,h=new yt,E=new G,v=new G,_=new G,M=new AbortController,y=new G(1/0,1/0,1/0),T=null,N=!0,S=null,w=!1,R=new Set,C=matchMedia("(prefers-reduced-motion: reduce)"),L=0,I=[];function z(W,k,se,F){let ee=W.index.count/3,de=Math.floor(o[k][se]/ee),pe=new Zt(W,n,de),_e=new bi(new Float32Array(de),1).setUsage(Nt);W.setAttribute("plantedAt",_e),pe.name=ym[k]+" · "+F+"/"+se,pe.instanceMatrix.setUsage(Nt),pe.setColorAt(0,n.color),pe.instanceColor.setUsage(Nt),pe.count=0,pe.visible=!1,pe.frustumCulled=!1,pe.receiveShadow=!0,e.add(pe);let ye={mesh:pe,triangles:ee,kind:k,layer:se,born:performance.now()};return c.push(ye),ye}function*O(W){let k=yield*Em(W,o);for(let F of k){let{g:ee,species:de,kind:pe,layer:_e}=F,ye=F.batch=z(ee,pe,_e,de);!pe&&!t&&_e&&(ye.far=z(Tm(ee,_e===2),pe,_e,de),ye.far.mesh.name+=" · 叶形"),yield}let se=performance.now();for(let{batch:F,species:ee,layer:de}of k)F.born=se,l[de][ee]=F}async function $(W){if(!(R.has(W)||m.get(W)>performance.now())){R.add(W);try{if(W==="index"){let k=await wt(new URL("../assets/trees/ground/index.txt",import.meta.url),{signal:M.signal});if(!k.ok)throw Error("Missing ground cell list");let se=await k.text();if(w)return;T=new Set(se.trim().split(/\s+/))}else{let k=await a(W,M.signal);if(await r,w||(await ki(O(k),M.signal),w))return}N=!0,i()}catch{R.delete(W),m.set(W,performance.now()+3e4)}}}async function q(W,k,se){let F=new AbortController;u.set(W,F);try{let ee=await a("ground/"+W+".bin",F.signal);if(w||F.signal.aborted)return;let de=await ki(Am(ee,k,se),F.signal);if(w||F.signal.aborted)return;for(de.arrival=performance.now(),f.set(W,de);f.size>(t?4:7);)f.delete(f.keys().next().value);N=!0,i()}catch{F.signal.aborted||m.set(W,performance.now()+3e4)}finally{u.get(W)===F&&u.delete(W)}}function Z(W,k,se){var Le;let{x:F,y:ee,z:de}=W.position;if(ee>113||k<.18||navigator.connection?.saveData||w){for(let{mesh:me}of c)me.visible=!1;for(let me of u.values())me.abort();u.clear(),f.clear(),S=null;return}if(!T){$("index");return}let pe=performance.now();L>pe&&i(),se?y.copy(W.position):se=y.distanceToSquared(W.position)<25;let _e=(t?12:24)*(.58+.42*k);if(!N&&S&&S.hedges===se&&Math.abs(S.view-W.fov*W.aspect)<1&&Math.hypot(F-S.x,ee-S.y,de-S.z)<.29&&Math.abs(k-S.quality)<.075&&Math.abs(W.quaternion.dot(S.direction))>.9997)return;N=!1,S={x:F,y:ee,z:de,quality:k,hedges:se,view:W.fov*W.aspect,direction:W.quaternion.clone()};let ye=new Map,Ne=_e+10;h.setFromProjectionMatrix(p.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));for(let me=Math.floor((F-Ne)/jt);me<=Math.floor((F+Ne)/jt);me++)for(let Me=Math.floor((de-Ne)/jt);Me<=Math.floor((de+Ne)/jt);Me++){let ze=me+"_"+Me;T.has(ze)&&(g.min.set(Math.max(F-Ne,me*jt)-3,ee-Ne,Math.max(de-Ne,Me*jt)-3),g.max.set(Math.min(F+Ne,(me+1)*jt)+3,ee+Ne,Math.min(de+Ne,(Me+1)*jt)+3),h.intersectsBox(g)&&ye.set(ze,[me,Me]))}for(let[me,Me]of u)ye.has(me)||(u.delete(me),Me.abort());let U=[...ye].sort(([,me],[,Me])=>Math.hypot((me[0]+.5)*jt-F,(me[1]+.5)*jt-de)-Math.hypot((Me[0]+.5)*jt-F,(Me[1]+.5)*jt-de));for(let[me,[Me,ze]]of U)if(f.has(me)){let P=f.get(me);f.delete(me),f.set(me,P)}else!u.has(me)&&u.size<2&&!(m.get(me)>performance.now())&&q(me,Me,ze);let Pe=[[],[],[]],Te=0;W.getWorldDirection(_),E.set(1,0,0).applyQuaternion(W.quaternion),v.set(0,1,0).applyQuaternion(W.quaternion);let Ge=Math.tan(Math.PI*W.fov/360),Ie=Ge*W.aspect,qe=1/0;for(let[me,Me]of f){if(!ye.has(me))continue;se&&!Me.garden&&(Me.garden=pe);let{n:ze,tx:P,tz:x,pos:B,buckets:ne,attributes:ue}=Me,V=F-P*jt,H=de-x*jt;for(let K=Math.max(0,Math.floor((V-_e)/kr));K<=Math.min(19,Math.floor((V+_e)/kr));K++)for(let ge=Math.max(0,Math.floor((H-_e)/kr));ge<=Math.min(19,Math.floor((H+_e)/kr));ge++){let he=ne.get(ge*20+K);if(he)for(let ae of he){let we=B[ae]/50-V,Re=B[ae+ze]/50-H,X=B[ae+ze*2]/200-ee,oe=we*we+X*X+Re*Re;if(oe>_e*_e)continue;let xe=ue[ae],D=Ad(xe);if(D?!Me.garden:ue[ze+ae]===1)continue;let Q=we*_.x+X*_.y+Re*_.z,re=D?.54:1.36*(ue[ze+ae]/72)+.32,le=Math.max(Math.abs(we*E.x+X*E.y+Re*E.z)-Ie*Q,Math.abs(we*v.x+X*v.y+Re*v.z)-Ge*Q);if(Q<-re||le>re*1.5)continue;let ie=Math.sqrt(oe);if(qe=Math.min(qe,ie),!l[0].length)continue;let te=(Math.imul(1103515245,ae+517)>>>0)/4294967296,j=Math.max(0,le)/re,be=ie*(D?.61+.58*te:.69+.43*te)+j*j*(D?2:9);if(be<_e){let Ce=I[Le=Te++]??(I[Le]={});Ce.tile=Me,Ce.i=ae,Ce.species=xe,Ce.d=ie,Ce.score=be,Pe[D].push(Ce)}}}}qe<1/0&&!l[0].length&&$("understory.bin"),!t&&qe<21&&l[0].length&&!l[2].length&&$("understory-hd.bin");for(let{mesh:me}of c)me.count=0;let Ue=t?.42+.58*k:k*k;for(let me=0;me<Pe.length;me++){let Me=Pe[me];if(!Me.length)continue;if(Me.length>750){d.fill(0);let x=d.length/_e;for(let V of Me)d[Math.floor(V.score*x)]+=l[0][V.species].triangles;let B=o[me][0]*Ue,ne=0;for(;ne<d.length&&B>=0;)B-=d[ne++];let ue=0;for(let V of Me)V.score*x<ne&&(Me[ue++]=V);Me.length=ue}Me.sort(wm);let ze=Me.length,P=_e;for(let x=0;x<l.length&&l[x].length;x++){let B=Math.floor(o[me][x]*Ue),ne=Math.min(P,_e*(t?[1,.52]:[1,.9,.81])[x]),ue=0,V=0;for(let H=0;H<ze;H++){let K=Me[H],ge=l[x][K.species];if(ge?.far&&(H>V||K.score>4.1||ue+ge.triangles>B*.52)?ue+=ge.far.triangles:(ue+=ge?.triangles??0,V=H+1),ue>B||K.score>=ne){ne=Math.min(ne,K.score),ze=H;break}}P=ne;for(let H=0;H<ze;H++){let{tile:{tx:K,tz:ge,n:he,pos:ae,attributes:we,arrival:Re,garden:X},i:oe,d:xe,score:D,species:Q}=Me[H],re=l[x][Q];if(!re)continue;let le=re.far&&H>=V,{mesh:ie}=le?re.far:re,te=Math.max(0,Math.min(1,(_e-xe)/2.7,(ne-D)/((me?.1:.16)*ne)));if(te<.025)continue;let j=te*te*(3-2*te),be=we[he+oe]/72*(me?j:1),Ce=we[2*he+oe]/120*j;b.scale.set(be,Ce,be),b.position.set(K*jt+ae[oe]/50,ae[2*he+oe]/200,ge*jt+ae[he+oe]/50),b.rotation.set((we[3*he+oe]-64)/60,we[5*he+oe]*.024543693,-(we[4*he+oe]-64)/60,"YZX"),b.updateMatrix();let Fe=ie.count++;ie.setMatrixAt(Fe,b.matrix);let je=C.matches?0:Math.max(Re,re.born,me?X:0);ie.geometry.attributes.plantedAt.setX(Fe,je?je*.001+.075*(oe*13%37)/36:0),je&&(L=Math.max(L,je+325));let Ae=oe*13%37/36-.5,tt=me===1?.61:me===2?1:.92;ie.instanceColor.setXYZ(Fe,(1+.32*Ae)*tt*(me?1:.86),(1+.22*Ae)*tt,(1-.07*Ae)*tt*(me?1:.75))}}}for(let me=0;me<Te;me++)I[me].tile=null;L>pe&&i();for(let{mesh:me}of c)if(me.visible=me.count>0,!!me.visible)for(let Me of[me.instanceMatrix,me.instanceColor,me.geometry.attributes.plantedAt])Me.clearUpdateRanges(),Me.addUpdateRange(0,me.count*Me.itemSize),Me.needsUpdate=!0}function ve(){w=!0,M.abort();for(let W of u.values())W.abort();f.clear()}function Se(){let W=[0,0,0];for(let{kind:k,mesh:se,layer:F}of c)!F&&se.visible&&(W[k]+=se.count);return W}return{material:n,update:Z,dispose:ve,counts:Se,warm:s}}function*Rm(e,t=!1){let i=e instanceof Uint8Array?e:new Uint8Array(e),a=new DataView(i.buffer,i.byteOffset,i.byteLength);if(i.length<40||a.getUint32(0,!1)!==1396854321)throw Error("Invalid banyan header");let n=[4,8,12].map(l=>a.getFloat32(l,!0));if(!n.every(Number.isFinite))throw Error("Invalid banyan origin");let r=16;function*s(l){let d=a.getUint32(r,!0),f=a.getUint32(r+4,!0),u=a.getUint32(r+8,!0);if(r+=12,!d&&!f&&!u&&!l)return null;if(!d||!f||f%3||r+9*d+f*4+u>i.length||l!==!!u)throw Error("Invalid banyan section");let m=new Float32Array(3*d),b=new Float32Array(3*d),g=d<65535?new Uint16Array(f):new Uint32Array(f);for(let _=0;_<3;_++){let M=0;for(let y=0;y<d;y++)M=M+i[r+y]+(i[r+y+d]<<8)&65535,m[y*3+_]=n[_]+(M<<16>>16)*.001,(y&16383)===16383&&(yield);r+=2*d}for(let _=0;_<3;_++){for(let M=0;M<d;M++)b[M*3+_]=(i[r+M]/255)**2,(M&16383)===16383&&(yield);r+=d}let p=0;for(let _=0;_<f;_++){let M=r+_;if(p+=i[M]|i[M+f]<<8|i[M+2*f]<<16|i[M+3*f]<<24,p<0||p>=d)throw Error("Invalid banyan index");g[_]=p,(_&16383)===16383&&(yield)}r+=f*4;let h=l?new Float32Array(3*d):null,E=l?new Float32Array(2*d):null;if(l){let _=[0,0,-1,.39,0,1,1,.39,-.77,.71,.77,.71],M=0;for(let y=0;y<u;y++){let T=i[r++];if(T!==4&&T!==6||M+T>d)throw Error("Invalid banyan leaf");for(let N=0;N<T*2;N++)E[M*2+N]=_[N];for(let N=0;N<3;N++){let S=M*3+N,w=m[S];for(let R=0;R<T;R++)h[S+R*3]=w}M+=T,(y&2047)===2047&&(yield)}if(M!==d)throw Error("Incomplete banyan leaves")}let v={positions:m,colors:b,indices:g,anchors:h,count:u,veins:E};return t&&(v.normals=yield*Ko(m,g)),v}let o=yield*s(!1),c=yield*s(!0);if(r!==i.length)throw Error("Trailing banyan data");return{wood:o,leaves:c}}function Cd({world:e,compact:t,surfaceDetail:i,uniforms:a,invalidate:n,shadows:r,prewarm:s}){let o=new G(-439,39,407),c=new AbortController,l=new yt,d=new $e,f={center:o,radius:20},u=matchMedia("(prefers-reduced-motion: reduce)"),m={level:0,leaves:0,triangles:0,errors:0,shadowLeaves:0},b=t?null:new zn({depthPacking:Nn}),g={value:1};b&&(b.customProgramCacheKey=()=>"fig:canopy-depth",b.onBeforeCompile=C=>{C.uniforms.shadowSize=g,C.vertexShader=`attribute vec3 anchor; uniform float shadowSize;
`+C.vertexShader.replace("#include <begin_vertex>","vec3 transformed=anchor+(position-anchor)*shadowSize;")});let p=new Ft({name:"fig-wood",vertexColors:!0,side:gt});i(p,"timber",a);let h=p.onBeforeCompile;p.customProgramCacheKey=()=>"fig-bark",p.onBeforeCompile=(C,L)=>{h(C,L),C.fragmentShader=C.fragmentShader.replace("outgoingLight=displayRGB(",`vec2 barkUV=vec2(dot(vSite.xz,vec2(.71,.84)),vSite.y);
       barkUV.x+=.072*grain(barkUV*vec2(1.7,.53));
       float ridges=grain(barkUV*vec2(24.,1.13));
       float pits=grain(barkUV*vec2(104.,7.));
       float cracks=grain(barkUV*vec2(98.,10.)+ridges*3.1);
       outgoingLight*=vec3(.93,1.19,1.26)*(.44+.53*ridges+.24*pits+.27*cracks);
       outgoingLight=displayRGB(`)};let E=["base","mid","near","fine","full"].map((C,L)=>({name:C,amount:L?0:1,growth:{value:1},attempts:0}));function v(C){let L=new Ft({name:"fig-leaves",vertexColors:!0,side:gt});i(L,"plain",a);let I=L.onBeforeCompile;return L.customProgramCacheKey=()=>"fig-leaves",L.onBeforeCompile=(z,O)=>{I(z,O),z.uniforms.crownScale=C.growth,z.uniforms.figWind={value:u.matches?0:1},z.vertexShader=`varying vec2 leafUV; attribute vec3 anchor; uniform float crownScale, uClock, figWind;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
            leafUV=uv;
            vec3 blade=position-anchor;
            transformed=anchor+blade*crownScale;
            float wave=sin(dot(anchor,vec3(.83,.72,.52))+uClock*1.72);
            transformed.xz += vec2(.135,.077)*wave*length(blade)*figWind;
          `),z.fragmentShader=`varying vec2 leafUV;
`+z.fragmentShader.replace("outgoingLight=displayRGB(",`float rib=abs(leafUV.x), tip=leafUV.y;
          float size=length(fwidth(leafUV));
          if(dist<38.){
            float side=abs(fract((tip-.24*rib)*8.)-.5);
            float edge=max(.013,size*.5);
            float vein=1.-smoothstep(.009,.019+edge,rib);
            vein+=.45*(1.-smoothstep(.025,.068+edge,side));
            float leafTex=grain(leafUV*vec2(32.,78.));
            float pattern=.8+.36*leafTex+.52*vein;
            outgoingLight*=mix(pattern,1.,smoothstep(.025,.16,size));
          }
          // Dappled transmitted light gathers at the exposed outer crown.
          // The mass of overlapping leaf clusters shades the inner boughs.
          vec3 crown=(vSite-vec3(-439.,41.6,407.))/vec3(12.,6.,11.);
          float sunny=smoothstep(-.52,.88,dot(crown,sunDir));
          float sky=smoothstep(-.48,.64,crown.y);
          float rim=sunny*.56+sky*.44;
          outgoingLight*=mix(vec3(1.),vec3(1.24,1.42,.35)*(.36+1.52*rim),1.-lamps);
          outgoingLight+=diffuseColor.rgb*vec3(1.38,1.45,.27)*
            (.005+rim*rim*rim*(.40+.11*pow(max(0.,dot(eye,sunDir)),3.)))*(1.-lamps);
          if(lamps>0.){
            vec2 lightUV=siteUV(vSite.xz);
            vec4 spill=textureLod(lampField,lightUV,1.).rgba;
            outgoingLight+=diffuseColor.rgb*(spill.rgb*.77+vec3(1.6,1.08,.48)*spill.a)*lamps*edgeFade(lightUV);
          }
          outgoingLight=displayRGB(`)},L}let _=v(E[0]),M=Promise.all([Vi(s,p,!1),Vi(s,_,!1)]),y=0;function T(C,L){let I=new ot;I.computeBoundingSphere(),I.boundingSphere.set(o,f.radius),I.setIndex(new Be(C.indices,1)),I.setAttribute("position",new Be(C.positions,3)),I.setAttribute("color",new Be(C.colors,3)),I.setAttribute("normal",new Be(C.normals,3));let z=p;C.anchors&&(I.setAttribute("uv",new Be(C.veins,2)),I.setAttribute("anchor",new Be(C.anchors,3)),z=L===E[0]?_:v(L),L.count=C.count);let O=new vt(I,z);return O.name="banyan/"+L.name+(C.anchors?"/leaves":"/wood"),O.visible=!1,O.receiveShadow=!0,b&&C.anchors&&(O.customDepthMaterial=b),e.add(O),O}async function N(C){if(C.busy||C.leaves)return;C.busy=!0;let L=C.task=new AbortController;try{let I=new URL("../assets/banyan-"+C.name+".bin?v=1",import.meta.url),z=await wt(I,{signal:L.signal,priority:C.name==="base"?"auto":"low"});if(!z.ok)throw Error("Missing banyan data");let O=await new Response(z.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(L.signal.aborted)return;let{wood:$,leaves:q}=await ki(Rm(O,!0),L.signal);if(await M,L.signal.aborted)return;C.leaves=T(q,C),C.lastVisible=performance.now(),C.attempts=0,$&&(C.wood=T($,C)),b&&$&&r&&a.shadowRange.value>0?r():n()}catch(I){if(L.signal.aborted)return;m.errors++,C.attempts<2&&(C.timer=setTimeout(()=>{C.busy=!1,n()},2e3*2**C.attempts++)),console.warn("Banyan detail unavailable",C.name,I)}}function S(C){if(!b)return;let L=0;for(let I of E){if(!I.leaves)continue;let z=C&&I.leaves.visible;I.leaves.castShadow=z,I.wood&&(I.wood.castShadow=z),z&&(L+=I.count)}g.value=L?Math.sqrt(.14+.86*172800/L):1,m.shadowLeaves=L}function w(C,L){if(c.signal.aborted)return;let I=performance.now(),z=u.matches?1:Math.min(.35,(I-y)/270);y=I;let O=C.position.distanceTo(o)*Math.min(1.4,C.fov/54)/(.75+.25*L),$=t?[1/0,94,L>=.55?39:0,L>=.82?21:0,0]:[1/0,168,66,L>=.55?51:0,L>=.72?40:0];l.setFromProjectionMatrix(d.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let q=l.intersectsSphere(f);m.inView=q;let Z=0;m.triangles=m.leaves=m.level=0;for(let[W,k]of E.entries()){let se=(W?q:q||O<70)&&O<$[W]*(k.amount?1.12:1);if(!se&&k.busy&&!k.leaves&&(clearTimeout(k.timer),k.task?.abort(),k.busy=!1,k.attempts=0),se&&(!W||E[W-1].leaves)&&N(k),!!k.leaves){if(W?(!q||$[W]&&O>$[W]*1.7)&&(k.amount=0):k.amount=+se,W&&k.amount!==+se&&(k.amount=Math.min(1,Math.max(0,k.amount+(se?z:-z))),n()),k.leaves.visible=k.amount>0,k.wood&&(k.wood.visible=k.leaves.visible),!k.leaves.visible){W&&(O>175||I-k.lastVisible>(t?450:1e3))?(k.wood&&(k.wood.removeFromParent(),k.wood.geometry.dispose(),k.wood=null),k.leaves.removeFromParent(),k.leaves.geometry.dispose(),k.leaves.material.dispose(),k.leaves=null,k.busy=!1):W&&!k.expire&&(k.expire=setTimeout(()=>{k.expire=null,n()},t?475:1030));continue}k.expire&&(clearTimeout(k.expire),k.expire=null),k.lastVisible=I,Z+=k.count*k.amount*k.amount,m.level=W+1,m.leaves+=k.count,m.triangles+=(k.leaves.geometry.index.count+(k.wood?.geometry.index.count||0))/3}}let ve=Z/172800,Se=ve?Math.sqrt((.86+.14*ve)/ve):1;for(let W of E)W.growth.value=W.amount*Se;b&&r&&a.shadowRange.value>0&&m.shadowLeaves!==m.leaves&&E.every(W=>!W.leaves||W.amount===0||W.amount===1)&&r()}function R(){c.abort(),b?.dispose();for(let C of E){C.task?.abort(),clearTimeout(C.expire),clearTimeout(C.timer);for(let L of[C.leaves,C.wood])L&&(L.removeFromParent(),L.geometry.dispose());C.leaves?.material.dispose()}E[0].leaves||_.dispose(),p.dispose()}return{stats:m,update:w,dispose:R,castCrown:S}}function Cm(e,t,i){let a=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(a.buffer,a.byteOffset,a.byteLength);if(a.length<8||n.getUint32(0,!1)!==1397772337||n.getUint32(4,!0)!==t.length)throw Error("Invalid walker library");let r=8,s=t.map(o=>{let c=n.getUint32(r,!0),l=n.getUint32(r+4,!0),d=r+8;if(r=d+c*9+l*2,!c||c>65535||!l||l!==o[i]*3||r>a.length)throw Error("Invalid walker geometry");function f(){let u=d,m=new Float32Array(c*3),b=new Float32Array(c*3),g=new Uint16Array(l);for(let h=0;h<3;h++){let E=0;for(let v=0;v<c;v++)E=E+a[u+v]+(a[u+v+c]<<8)&65535,m[3*v+h]=(E<<16>>16)*1e-4;u+=2*c}for(let h=0;h<3;h++){for(let E=0;E<c;E++)b[3*E+h]=(a[u+E]/255)**2;u+=c}let p=0;for(let h=0;h<l;h++){if(p=p+a[u+h]+(a[u+l+h]<<8)&65535,p>=c)throw Error("Walker index outside mesh");g[h]=p}return{positions:m,colors:b,indices:g}}return{decode:f}});if(r!==a.length)throw Error("Trailing walker data");return s}function Pm(e){let t=new ot,i=[0,.018,0],a=[.025,.022,.018,.51],n=[];for(let o=0;o<=20;o++){let c=o*Math.PI*.1;i.push(.197*Math.cos(c),.018,.31*Math.sin(c)),a.push(.025,.022,.018,0),o&&n.push(0,o+1,o)}t.setAttribute("position",new Be(new Float32Array(i),3)),t.setAttribute("color",new Be(new Float32Array(a),4)),t.setIndex(n);let r=new ra({vertexColors:!0,transparent:!0,depthWrite:!1}),s=new Zt(t,r,e);return s.count=0,s.frustumCulled=!1,s.name="people/contact",s}function Pd({world:e,compact:t,surfaceDetail:i,uniforms:a,invalidate:n,shadows:r}){let s={instances:0,mid:0,near:0,triangles:0,errors:0},o=new AbortController,c=new yt,l=new $e,d=new Ct,f=new Ft({name:"walkers",vertexColors:!0,side:gt});i(f,"plain",a);let u={},m={index:0,mid:0,near:0},b,g,p,h,E=!!navigator.connection?.saveData;async function v(T){if(!u[T]){u[T]={};try{let N=T==="index"?"people.json":"people-"+T+".bin",S=await wt(new URL("../assets/"+N+"?v=42.1",import.meta.url),{signal:o.signal,priority:"low"});if(!S.ok)throw Error("Missing "+N);if(T==="index"){if(b=await S.json(),o.signal.aborted)return;g=b.flatMap((w,R)=>w.instances.map(([C,L,I,z,O])=>(d.position.set(C,L,I),d.rotation.y=z,d.scale.setScalar(O),d.updateMatrix(),{index:R,matrix:d.matrix.clone(),feet:w.soles.map(([$,q])=>d.matrix.clone().multiply(new $e().makeTranslation($,0,q))),center:new G(C,L+.84*O,I),distance:1/0,near:!1}))),s.instances=g.length,h=Pm(g.length*2),e.add(h)}else{let w=await new Response(S.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(o.signal.aborted)return;u[T].library=Cm(w,b,T)}o.signal.aborted||n()}catch(N){o.signal.aborted||(s.errors++,console.warn("Walker resources unavailable",T,N),m[T]<2&&(u[T].retry=setTimeout(()=>{delete u[T],o.signal.aborted||n()},2e3*2**m[T]++)))}}}function _(T,N,S){if(T.mesh)return T.mesh;let{positions:w,colors:R,indices:C}=T.decode(),L=new ot;L.setIndex(new Be(C,1)),L.setAttribute("position",new Be(w,3)),L.setAttribute("color",new Be(R,3)),L.computeVertexNormals();let I=new Zt(L,f,b[N].instances.length);return I.name="people/"+S+"/"+N,I.instanceMatrix.setUsage(Nt),I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1,I.count=0,I.visible=!1,e.add(I),T.mesh=I,I}function M(T,N){if(o.signal.aborted)return;if(!g){T.position.y<198&&v("index");return}let S=Math.min(1.75,Math.max(.85,54/T.fov)),w=(t?91:143)*(.7+.3*N)*S,R=(t?22:32)*Math.max(1,S),C=t?4:7;c.setFromProjectionMatrix(l.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let L=[];for(let z of g)z.distance=T.position.distanceTo(z.center),z.distance<w&&c.planes.every(O=>O.distanceToPoint(z.center)>-1.25)&&(z.rank=z.distance*(z.near?.86:1),L.push(z));if(L.length&&v("mid"),!u.mid?.library)return;L.sort((z,O)=>z.rank-O.rank),!E&&L[0]?.rank<R*1.5&&v("near");for(let z of["mid","near"])for(let O of u[z]?.library||[])O.next=[];s.triangles=s.mid=s.near=0;for(let z of L){z.near=!!u.near?.library&&z.rank<R&&s.near<C;let O=z.near?"near":"mid";s[O]++,s.triangles+=b[z.index][O],u[O].library[z.index].next.push(z)}let I=!1;for(let z of["mid","near"])for(let[O,$]of(u[z]?.library||[]).entries()){let q=$.next;if(!q.length&&!$.mesh)continue;let Z=_($,O,z);q.length===Z.count&&!q.some((ve,Se)=>$.previous[Se]!==ve)||(Z.count=q.length,Z.visible=!!Z.count,q.forEach((ve,Se)=>Z.setMatrixAt(Se,ve.matrix)),Z.instanceMatrix.needsUpdate=!0,$.previous=q,I=!0)}if(I){h.count=0;for(let z of L)if(!(z.rank>44))for(let O of z.feet)h.setMatrixAt(h.count++,O);h.visible=!!h.count,h.instanceMatrix.needsUpdate=!0}I&&!p&&(p=setTimeout(()=>{p=void 0,o.signal.aborted||r()},180))}function y(){o.abort(),clearTimeout(p);for(let T of Object.values(u))clearTimeout(T.retry);for(let T of["mid","near"])for(let{mesh:N}of u[T]?.library||[])N&&(N.removeFromParent(),N.geometry.dispose(),N.dispose());h&&(h.removeFromParent(),h.geometry.dispose(),h.material.dispose(),h.dispose()),f.dispose()}return{material:f,update:M,stats:s,dispose:y}}function Um(e){let t=new DataView(e),i=0;function a(){return i+=4,t.getUint32(i-4,!0)}if(a()!==826493014)throw Error("Invalid fleet");let n=a(),r=a();if(!r||!n||n>r||r>4096)throw Error("Invalid fleet counts");function s(){let l=a(),d=a();if(!l||!d||d%3||i+l*14+d*4>e.byteLength)throw Error("Invalid vehicle dimensions");let f=new Float32Array(l*3),u=new Int16Array(e,i,l*3);i+=6*l;let m=new Int8Array(e,i,l*3).slice();i+=3*l;let b=new Float32Array(l*3),g=new Uint8Array(e,i,l*3);i+=3*l;for(let M=0;M<3;M++)for(let y=0;y<l;y++)f[3*y+M]=u[l*M+y]*5e-4,b[3*y+M]=(g[l*M+y]/255)**2;let p=new Uint8Array(e,i,l).slice(),h=new Uint8Array(e,i+l,l).slice();i+=2*l;let E=new Uint8Array(e,i,4*d);i+=4*d,i=i+3&-4;let v=l>65534?new Uint32Array(d):new Uint16Array(d),_=0;for(let M=0;M<d;M++){let y=E[M]|E[d+M]<<8|E[2*d+M]<<16|E[3*d+M]<<24;if(_+=y>>>1^-(y&1),_<0||_>=l)throw Error("Invalid vehicle index");v[M]=_}return{position:f,normal:m,color:b,finishId:p,bodyPaint:h,indices:v}}let o=[],c=0;for(let l=0;l<n;l++){let d=!!a(),f=a();if(c+=f,!f||c>r)throw Error("Invalid vehicle group");let u=new Float32Array(e,i,f*15).slice();if(i+=f*60,!u.every(Number.isFinite))throw Error("Invalid vehicle pose");o.push({bus:d,count:f,rows:u,mid:s(),near:s()})}if(r!==c||i!==e.byteLength)throw Error("Incorrect fleet length");return o}function Ud({world:e,compact:t,surfaceDetail:i,uniforms:a,invalidate:n,shadows:r}){let s=new Ft({name:"vehicle",vertexColors:!0,side:gt});i(s,"vehicle",a);let o=s.onBeforeCompile;s.onBeforeCompile=(w,R)=>{o(w,R),w.vertexShader=`attribute float bodyPaint; attribute vec3 vehiclePaint;
`+w.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
         if(bodyPaint>.5) vColor.rgb=vehiclePaint;`)},s.customProgramCacheKey=()=>"vehicle-instanced";let c={total:0,visible:0,near:0,triangles:0,errors:0},l=[],d=[],f=new AbortController,u=new yt,m=new $e,b=new G,g=new G,p=new G(1/0,0,0),h=!1,E=!1,v=0,_=0,M;function y(w,R){let C=new ot;C.setIndex(new Be(w.indices,1)),C.setAttribute("position",new Be(w.position,3)),C.setAttribute("normal",new Be(w.normal,3,!0)),C.setAttribute("color",new Be(w.color,3)),C.setAttribute("finishId",new Be(w.finishId,1)),C.setAttribute("bodyPaint",new Be(w.bodyPaint,1));let L=new bi(new Float32Array(R*3),3).setUsage(Nt);C.setAttribute("vehiclePaint",L);let I=new Zt(C,s,R);return I.name="校园车辆",I.instanceMatrix.setUsage(Nt),I.frustumCulled=!1,I.visible=!1,I.castShadow=I.receiveShadow=!0,I.count=0,d.push(I),e.add(I),I}async function T(){E=!0;try{let w=await wt(new URL("../assets/vehicles.bin?v=42.1",import.meta.url),{signal:f.signal,priority:"low"});if(!w.ok)throw Error("Fleet unavailable");let R=await new Response(w.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(h)return;for(let{bus:C,count:L,rows:I,mid:z,near:O}of Um(R)){let $=y(z,L),q=y(O,L);q.geometry.computeBoundingBox();for(let Z=0;Z<I.length;Z+=15){let ve=new $e().set(...I.subarray(Z,Z+12),0,0,0,1),Se=new It().copy(q.geometry.boundingBox).applyMatrix4(ve);l.push({bus:C,box:Se,transform:ve,paint:I.subarray(Z+12,Z+15),lo:$,hi:q,selected:null})}}c.total=l.length,n()}catch(w){h||(c.errors++,console.warn("Vehicle load failed",w))}}function N(w,R=1){if(h)return;let C=w.position;if(!E&&C.y<(t?140:190)&&T(),!l.length)return;w.getWorldDirection(g);let L=w.aspect*w.fov;if(p.distanceToSquared(C)<1&&g.dot(b)>.998&&Math.abs(R-_)<.05&&Math.abs(L-v)<.25)return;p.copy(C),b.copy(g),_=R,v=L,u.setFromProjectionMatrix(m.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));let I=(.63+.37*R)*Math.min(1.5,Math.max(.84,54/w.fov)),z=(t?96:168)*I;for(let Z of u.planes)Z.constant+=1.05+.065*z;let O=!1,$=[];for(let Z of l){let ve=Z.box.distanceToPoint(C),Se=u.intersectsBox(Z.box);if(ve>z*(Z.selected?1.1:1)||!Se&&ve>15){Z.selected&&(O=!0),Z.selected=null;continue}$.push({item:Z,distance:ve,score:ve+(Se?0:15)-(Z.selected===Z.hi?2:0)})}$.sort((Z,ve)=>Z.score-ve.score);for(let Z of d)Z.count=0;c.triangles=c.near=0;let q=(t?145e3:335e3)*(.66+.34*R);for(let{item:Z,distance:ve}of $){let Se=(t?20:32)*Math.max(1,I)*(Z.bus?1.35:1),W=ve<Se*(Z.selected===Z.hi?1.18:1)&&(c.triangles+Z.hi.geometry.index.count/3<=q||!c.triangles),k=W?Z.hi:Z.lo;if(c.triangles>=q&&ve>24){Z.selected&&(O=!0),Z.selected=null;continue}Z.selected!==k&&(O=!0),Z.selected=k,W&&c.near++,c.triangles+=k.geometry.index.count/3,k.setMatrixAt(k.count,Z.transform),k.geometry.attributes.vehiclePaint.setXYZ(k.count,...Z.paint),k.count++}c.visible=0;for(let Z of d)Z.visible=Z.count>0,Z.visible&&(Z.instanceMatrix.needsUpdate=!0,Z.geometry.attributes.vehiclePaint.needsUpdate=!0,c.visible+=Z.count);O&&!M&&(M=setTimeout(()=>{M=null,h||r()},180))}function S(){h=!0,f.abort(),clearTimeout(M);for(let w of d)w.removeFromParent(),w.geometry.dispose(),w.dispose();s.dispose(),l.length=d.length=0}return{material:s,stats:c,update:N,dispose:S}}var Id=e=>{let t="surface42";return new URL("../assets/trees/"+e+"?v="+t,import.meta.url)},Ld=e=>Math.max(0,Math.min(1,e)),Dd=Math.PI*2,Lm=[1,.89,.86,.96,.92,.82,1,.84];async function dn(e,t){let i=/^(specimen-|variant-|mountains|understory-hd)/.test(e),a=await wt(Id(e),{signal:t,priority:i?"low":"auto"});if(!a.ok)throw Error("Missing "+e);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function kn(e,t){let i=Id(e),a,n;if(typeof createImageBitmap=="function"){let r=await wt(i,{signal:t,priority:e==="canopies.webp"?"auto":"low"});if(!r.ok)throw Error("Missing tree texture "+e);n=await r.blob();try{let s=await createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});a=new Aa(s),a.flipY=!1,a.addEventListener("dispose",()=>s.close())}catch{}}if(!a){t.throwIfAborted();let r=n?URL.createObjectURL(n):i.href;try{a=await new Nr().loadAsync(r)}finally{n&&URL.revokeObjectURL(r)}}return a.colorSpace=Bt,a.anisotropy=2,a}function Nd(e){e.vertexShader=`attribute vec4 planting; varying float treeFade, treeDetail;
`+e.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      treeFade = planting.w;
      treeDetail = planting.z;
      #ifndef TREE_BRANCH
        vMapUv += planting.xy;
      #endif
    `),e.fragmentShader=`varying float treeFade, treeDetail;
`+e.fragmentShader.replace("#include <map_fragment>",`
        #ifdef TREE_BRANCH
          // Zero UV identifies the tapered, solid stem and root segments.
          vec4 leaf = texture2D(map, vMapUv);
          if (vMapUv.y > .001) diffuseColor *= leaf;
          else {
            float bark=grain(vec2((vSite.x+vSite.z)*105., vSite.y*18.));
            diffuseColor.rgb *= 1.68 + (bark-.5)*.54;
          }
        #else
          #include <map_fragment>
          // Oblique aerial views see a continuous sunlit canopy, including
          // the upper surfaces of the trees behind the first row of cards.
          vec3 ray = normalize(cameraPosition - vSite);
          float sunny = smoothstep(-.65,.55,dot(ray,sunDir));
          float above = smoothstep(.07,.54,ray.y);
          float open = mix(sunny,1.,above);
          float high = vMapUv.y < .5 ? .82 : smoothstep(.27,.96,fract(vMapUv.y*4.));
          vec3 tint=vec3(.44+.89*open,.52+1.02*open,.33+.30*open)*(.59+.66*high);
          // Outside the core the terrain does not store canopy occlusion.
          // Match the diffuse response of overlapping ridge crowns to the
          // smaller on-campus stands, for both the dense and sparse LODs.
          if(treeDetail>.2&&treeDetail<.3)
            tint*=vec3(.47,.525,.85)+vec3(.125,.105,.04)*smoothstep(.46,.98,sunDir.y);
          else if(treeDetail>.1&&treeDetail<.2)
            tint*=vec3(.76,.84,1.08);
          diffuseColor.rgb*=mix(vec3(1.),tint,1.-lamps);
        #endif
      `).replace("#include <alphatest_fragment>",`
        // Opposite sides of the same threshold switch ownership of a
        // pixel. Fading both LODs with MSAA alpha would leave the same
        // samples uncovered in both, showing sky through solid crowns.
        #if defined(ALPHA_TO_COVERAGE) && !defined(TREE_SINGLE_SAMPLE)
          float feather = clamp(fwidth(diffuseColor.a), .12, .51);
        #endif
        float cut = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        float weight = 1.;
        #ifndef TREE_BRANCH
          // Complementary masks retain the skyline while the dense forest
          // replaces the sparse one. Ordinary campus trees use neither mask.
          if (cut >= treeFade || (treeDetail>.1 && treeDetail<.2 && cut<forestBlend)) discard;
          float elevation = normalize(cameraPosition - vSite).y;
          weight *= vMapUv.y < .5 ? smoothstep(.18, .65, elevation)
                                   : 1. - smoothstep(.78, .987, elevation);
        #else
          // Source geometry owns the high end of the same mask.
          if (cut < 1.-treeFade || cut >= 1.-treeDetail) discard;
        #endif
        #if defined(ALPHA_TO_COVERAGE) && !defined(TREE_SINGLE_SAMPLE)
          diffuseColor.a = weight * smoothstep(alphaTest, alphaTest + feather, diffuseColor.a);
          if (diffuseColor.a < .035) discard;
        #else
          // Single-sample displays cannot resolve fractional coverage.
          if (diffuseColor.a < alphaTest || weight <= cut) discard;
        #endif
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)}function Im(e){let t=`varying float treeFade, plantingScale; varying vec2 bladeUV, crownLight;
`;e.vertexShader=`attribute vec4 planting; uniform vec3 sunDir;
`+t+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      bladeUV = uv;
      treeFade = planting.w;
      plantingScale = planting.y;
      vec3 shell=vec3(position.x,position.y-planting.x,position.z)*planting.y;
      vec3 facing=mat3(instanceMatrix)*shell;
      crownLight=vec2(dot(sunDir,facing)/max(.28,length(facing)),shell.y);
      `),e.fragmentShader=t+e.fragmentShader.replace("#include <alphatest_fragment>",`
        float cut=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        if(cut<1.-treeFade)discard;
        float height=0.;
        if(bladeUV.y<0.){
          vec2 p=vec2(dot(vSite.xz,vec2(.69,.85)),vSite.y);
          p.x+=.08*grain(p*vec2(2.3,.75));
          float bark=grain(p*vec2(31.,2.4)), fine=grain(p*vec2(134.,16.));
          float pits=grain(vSite.xz*47.+vSite.y*26.);
          float split=smoothstep(.21,.47,bark*.63+fine*.37);
          height=.006*bark+.002*fine+.0025*split+.001*pits;
          diffuseColor.rgb*=vec3(1.02,1.05,1.15)*(.47+.47*split+.16*fine+.25*pits);
        }else{
          float rib=abs(bladeUV.x);
          float veins=abs(fract((bladeUV.y-.19*rib)*8.)-.5);
          float span=length(fwidth(bladeUV));
          float vein=1.-smoothstep(.01,.03+span,rib);
          vein+=.46*(1.-smoothstep(.03,.09+span,veins));
          float speckle=grain(bladeUV*vec2(28.,70.));
          if(span>.0001)diffuseColor.rgb*=mix(.83+.31*speckle+.48*vein,1.,smoothstep(.02,.17,span));
        }
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(bladeUV.y<0.){
          vec3 tx=-dFdx(vViewPosition),ty=-dFdy(vViewPosition);
          vec3 ax=cross(ty,normal),ay=cross(normal,tx);
          float det=dot(tx,ax);
          vec3 slope=dFdx(height)*ax+dFdy(height)*ay;
          normal=normalize(normal-sign(det)*slope/max(1.e-7,abs(det)));
        }`).replace("outgoingLight=displayRGB(",`
        if(bladeUV.y>=0.){
          // The depth map cannot resolve every overlapping twig. Suppress
          // ambient light under each crown and only transmit on its lit rim.
          float sunFace=smoothstep(-.42,.65,crownLight.x);
          float skyShare=smoothstep(-.73,.81,crownLight.y);
          float exposed=.07+.65*sunFace+.28*skyShare;
          float back=pow(max(0.,dot(eye,sunDir)),2.);
          float shrub=step(.95,plantingScale);
          vec3 tint=mix(vec3(1.35,1.26,.86),vec3(.86,.84,.78),shrub);
          outgoingLight*=mix(vec3(1.),tint*(.15+1.15*exposed)*(1.-.44*back),1.-lamps);
          outgoingLight+=diffuseColor.rgb*vec3(1.12,1.10,.61)*(.022+.106*sunFace)*skyShare*(1.-lamps);
        }else{
          outgoingLight+=diffuseColor.rgb*vec3(.066,.064,.07)*(1.-lamps);
        }
        if(lamps>0.){
          vec2 lightUV=siteUV(vSite.xz);
          vec4 spill=texture2D(lampField,lightUV);
          outgoingLight+=diffuseColor.rgb*(spill.rgb*.78+vec3(2.,1.1,.48)*spill.a)*lamps*edgeFade(lightUV);
        }
        outgoingLight=displayRGB(`)}function Hr(e,t,i,a,n,r,s){let o=r==="specimen";t(e,r==="floor"||o?"plain":"foliage",i);let c=e.onBeforeCompile;e.customProgramCacheKey=()=>"surface:plant:"+r,e.onBeforeCompile=(l,d)=>{c(l,d),o?Im(l):r!=="floor"&&!d.getContext().getContextAttributes()?.antialias&&(l.fragmentShader=`#define TREE_SINGLE_SAMPLE
`+l.fragmentShader),l.uniforms.treeClock=a,l.uniforms.woodRange=n,r==="canopy"&&(l.uniforms.forestBlend=s,l.fragmentShader=`uniform float forestBlend;
`+l.fragmentShader,l.vertexShader=`uniform float forestBlend;
`+l.vertexShader);let f=r==="floor"?`
      float sprout=plantedAt<=0.||treeClock<=0.?1.:smoothstep(0.,.24,treeClock-plantedAt);
      transformed*=sprout;
      float tip=clamp(transformed.y*8.,0.,1.);
      transformed.xz += tip*vec2(.017,.009)*sin(treeClock*2. + dot(origin.xz,vec2(.38,.51))+dot(position.xz,vec2(2.9,-1.8)));
    `:`
      vec3 separation = cameraPosition-origin;
      float meters = length(separation);
      ${r==="canopy"?`
        // A subset of the woodland expands gently as its neighbouring
        // stems fade out. This keeps distant coverage through the handoff.
        if(planting.z>.2&&planting.z<.3)treeFade*=forestBlend;
        float outer = smoothstep(.52,1.,meters/woodRange);
        if (planting.z > .5) {
          transformed.xz *= 1.+.44*outer;
          transformed.y *= 1.+.12*outer;
        } else if (planting.z < -.5) {
          treeFade *= 1.-outer;
        }
      `:""}
      float tip=clamp(position.y*.126,0.,1.);
      float wave=sin(treeClock*1.48+dot(origin.xz,vec2(.36,.23))+position.y*.32);
      ${r==="branch"||o?"wave += .43*sin(treeClock*3.4 + dot(position, vec3(4.2,1.4,2.8)));":""}
      transformed.xz += vec2(.076,.043) * wave*tip*tip*(1.-smoothstep(40.,110.,meters));
      ${o?"transformed.xz+=vec2(.012,.008)*max(0.,bladeUV.y)*sin(treeClock*4.1+dot(position,vec3(7.,6.,8.)));":""}
      if (treeFade <= 0.) transformed = vec3(0.);
    `;l.vertexShader=`uniform float treeClock,woodRange;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 origin=instanceMatrix[3].xyz;
`+f),r==="floor"&&(l.vertexShader=`attribute float plantedAt;
`+l.vertexShader,l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("outgoingLight=displayRGB(aerial(",`
          if (lamps>0.) {
            vec2 uvGrass=siteUV(vSite.xz);
            outgoingLight+=diffuseColor.rgb*texture2D(lampField,uvGrass).rgb*lamps*edgeFade(uvGrass)*.68;
          }
          outgoingLight=displayRGB(aerial(`))}}function $o(e,t){let i=Math.imul(Math.round(e*128),2654435761)^Math.imul(Math.round(t*128),2246822507);return i^=i>>>16,i=Math.imul(i,2146121005),i^=i>>>15,(i>>>0)/4294967296}function*Zo(e,t=!1,i=0,a=1/0){let n=new DataView(e).getUint32(4,!0);if(e.byteLength!==8+10*n||new TextDecoder().decode(new Uint8Array(e,0,4))!==(t?"MNT1":"RT02"))throw Error("Invalid vegetation records");let r=new Uint16Array(e,8,n*3),s=new Uint8Array(e,8+n*6),o=[],c=new Set;for(let l=i;l<Math.min(n,a);l++){let d=(r[l]-32768)/(t?4:32),f=(r[n+l]-32768)/(t?4:32),u=r[n*2+l]/(t?64:100),m=s[n*3+l]&15,b=0;if(m===8&&(b=-2),s[n*3+l]&16){let g=Math.floor(d/11)*1024+Math.floor(f/11);b=c.has(g)?-1:1,c.add(g)}o.push({row:l,x:d,y:u,z:f,kind:m===8?4:m,angle:s[n*2+l]*Dd/256,width:s[l]/(t?8:64),height:s[n+l]/(t?32:64),layer:b}),(l&2047)===2047&&(yield)}return o}function Dm(e){let t=[];return e.traverse(i=>{if(!i.isMesh||!/^city_(leaf|wood|grove)$/.test(i.material.name))return;let{index:a,attributes:n}=i.geometry,r=n.position.array;for(let s=0;s+23<a.count;s+=3){if(a.array[s]!==a.array[s+9]||a.array[s+12]!==a.array[s+21])continue;let o=3*a.array[s],c=3*a.array[s+12],l=3*a.array[s+1],d=r[o],f=r[o+2],u=(r[c+1]-r[o+1])/1.15;if(r[c]!==d||r[c+2]!==f||u<=0)continue;s+=21;let m=Math.min(u*.92,Math.hypot(r[l]-d,r[l+2]-f));t.push({x:d,y:r[c+1]-u,z:f,width:m/3.66,height:u/8.94,angle:$o(f,d)*Dd,kind:Math.floor($o(d,f)*6),layer:0})}}),t}function Nm(){let e=new ot,t=[],i=[],a=[],n=[];for(let r=0;r<3;r++){let s=t.length/3;for(let o of[-1,1])for(let c of[-1,1]){let l=r===0?0:o*5.78,d=r===1?0:(r===2?-c:o)*5.78;t.push(l,r===2?6.26:4.5+c*5.78,d),i.push(l*.14,r===2?1.85:.74+c*.26,d*.14),a.push(.125+o*5.78/48,.875+c*5.78/48-(r===2?.5:0))}n.push(s,s+1,s+2,s+2,s+1,s+3)}e.setIndex(n);for(let[r,s,o]of[["position",t,3],["normal",i,3],["uv",a,2]])e.setAttribute(r,new Be(new Float32Array(s),o));return e.normalizeNormals(),e}function*Jo(e,t,i,a,n=!1,r=null){let s=n?1320:228,o=new Map;for(let l of t){let d=Math.floor(l.x/s)*2048+Math.floor(l.z/s)+(l.layer<0?1048576:0);o.has(d)||o.set(d,[]),o.get(d).push(l),(l.row&4095)===4095&&(yield)}let c=new Ct;for(let l of o.values()){let d=Nm(),f=l.length,u=new Zt(d,i,f),m=new bi(new Float32Array(f*4),4);n||m.setUsage(Nt),d.setAttribute("planting",m);for(let b=0;b<f;b++){let g=l[b],p=$o(g.x,g.z);c.position.set(g.x,g.y,g.z),c.rotation.y=g.angle;let h=g.width*(r?1.12:Math.abs(g.layer)===1?1.1:1);c.scale.set(h,g.height,h),c.updateMatrix(),u.setMatrixAt(b,c.matrix),u.instanceColor||u.setColorAt(0,i.color);let E=(r?1.04:n?.71:.89)*(.82+.18*p)*Lm[g.kind];u.instanceColor.setXYZ(b,E*(.86+.14*p),E,E*.9),m.setXYZW(b,g.kind%4*.25,-Math.floor(g.kind/4)*.25,r?.25:n?.125:g.layer,1),n||(g.mesh=u,g.index=b)}u.name=n?"城市林带":"校园植栽",u.receiveShadow=!0,u.computeBoundingSphere(),u.boundingSphere.radius+=9,e.add(u),r&&(u.visible=!1,r.push(u)),n||a.push({mesh:u,rows:l,local:l[0].layer<0}),yield}}function*Fm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),i=new DataView(t.buffer,t.byteOffset,t.byteLength);if(t.length<24)throw Error("Invalid tree specimen");let a=i.getUint32(0)-1414678832;if(a<1||a>3)throw Error("Invalid tree specimen");let n=a===2,r=a===3?5:8,s=i.getUint32(4,!0),o=i.getUint32(8,!0),c=i.getUint32(12,!0),l=i.getUint32(16,!0),d=i.getUint32(20,!0);if(d>=8||!o||o%3||(n?d!==7||c||l||!s||s>=65535||t.length!==24+s*13+o*2:!c||c>=l||l>s||(l-c)%r||(s-l)%5||t.length!==24+s*12+o))throw Error("Invalid specimen dimensions");let f=0,u=0,m=new Float32Array(s*3),b=new Int8Array(s*3),g=new Uint8Array(s*3);for(let y=0;y<3;y++){let T=0;for(let N=0;N<s;N++){let S=N*3+y,w=24+y*s+N;T=T+t[w]+(t[w+3*s]<<8)&65535,m[S]=(n?i.getInt16(24+2*(y*s+N),!0):T<<16>>16)/2048,b[S]=t[w+6*s],g[S]=t[w+9*s],y===1&&(f=Math.max(f,m[S])),u=Math.max(u,Math.abs(m[S])),(N&16383)===16383&&(yield)}}let p=new Int8Array(s*2),h=[0,0,-127,41,0,41,127,41,-91,89,0,89,91,89,0,127],E=[0,0,-127,66,0,66,127,66,0,127];if(n)for(let y=0;y<s;y++)p[y*2+1]=t[24+s*12+y]?0:-127,(y&16383)===16383&&(yield);else{for(let y=0;y<c;y++)p[y*2+1]=-127;for(let y=c;y<l;y+=r)p.set(r===5?E:h,y*2),(y-c)%(r*2048)===0&&(yield);for(let y=l;y<s;y+=5)p.set(E,y*2)}let v=s<65535?new Uint16Array(o):new Uint32Array(o),_=new Int8Array(t.buffer,t.byteOffset+24+12*s,o),M=0;for(let y=0;y<o;y++){if(n?M=i.getUint16(24+13*s+y*2,!0):M+=_[y],M<0||M>=s)throw Error("Invalid specimen index");v[y]=M,(y&32767)===32767&&(yield)}return{height:f,extent:u,kind:d,positions:m,normals:b,colors:g,uv:p,indices:v,royal:n,leaves:(l-c)/r,petals:n?0:(s-l)/5}}function zm(e,t){let i=new DataView(e),a=i.getUint32(4,!0),n=i.getUint32(8,!0);if(i.getUint32(0)!==1414682161||a!==t||n<8||n>256||i.byteLength!==12+a*15)throw Error("Invalid tree variant index");let r=new Uint8Array(e,12,a);if(r.some(o=>o>=n))throw Error("Invalid tree variant id");let s=(o,c)=>i.getInt16(12+a+2*(o*a+c),!0);return{ids:r,size:n,place(o,c){let l=c.row;o.position.set(c.x+s(0,l)/65536,c.y+s(2,l)/65536,c.z+s(1,l)/65536),o.rotation.y=s(6,l)*Math.PI/32767,o.scale.set(s(3,l)/8192,s(5,l)/8192,s(4,l)/8192),o.updateMatrix()}}}function Fd(e,t,i,a){e.setAttribute("planting",new bi(new Float32Array(i*4),4));let n=new Zt(e,t,i);return n.name=a,n.instanceMatrix.setUsage(Nt),n.frustumCulled=!1,n.receiveShadow=!0,n.visible=!1,n.count=0,n}function*Om(e,t,i,a){if(new TextDecoder().decode(new Uint8Array(e,0,4))!=="BR02")throw Error("Invalid tree library");let n=new DataView(e),r=4,s=[];for(let o=0;o<8;o++){let c=n.getUint32(r,!0),l=n.getUint32(r+4,!0);r+=8;let d=new ot,f=new Int16Array(e,r,c*3),u=new Float32Array(f.length);for(let b=0;b<u.length;++b)u[b]=f[b]/2048;d.setAttribute("position",new Be(u,3)),d.setAttribute("normal",new Be(new Int8Array(e,r+c*6,c*3),3,!0)),d.setAttribute("color",new Be(new Uint8Array(e,r+c*9,c*3),3,!0)),d.setAttribute("uv",new Be(new Uint16Array(e,r+c*12,c*2),2,!0)),d.setIndex(new Be(new Uint16Array(e,r+c*16,l),1)),r+=c*16+l*2;let m=Fd(d,i,a,"枝组近景 "+o);t.add(m),s.push(m),yield}return s}function Bm(e,t,i){let a=new ot;a.computeBoundingSphere(),a.boundingSphere.radius=e.extent*Math.sqrt(3);for(let[s,o]of[["position",e.positions],["normal",e.normals],["color",e.colors],["uv",e.uv]])a.setAttribute(s,new Be(o,s==="uv"?2:3,s!=="position"));a.setIndex(new Be(e.indices,1));let n=Fd(a,t,i,"原株 "+e.kind),r=e.height;return n.userData.crownY=r*(e.kind===7?.85:.71),n.userData.invRadius=1/(r*(e.kind===7?.23:.33)),n}function km(){let e=new zn({depthPacking:Nn});return e.customProgramCacheKey=()=>"tree:canopy-depth",e.onBeforeCompile=t=>{t.vertexShader=`attribute vec4 planting;
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv+=planting.xy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if(planting.w<0.)transformed=vec3(0.);`),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>","diffuseColor.a=texture2D(map,vMapUv,-.6).a;").replace("#include <alphatest_fragment>","if(diffuseColor.a<.48)discard;")},e}function zd(e,t,i={}){let{mobile:a=matchMedia("(pointer:coarse)").matches,invalidate:n=()=>{},shadows:r,prewarm:s,prewarmTexture:o}=i,c=new $i,l=[];c.name="校园树冠";let d={side:gt,vertexColors:!0,alphaTest:.19,alphaToCoverage:!0},f=new Ft({...d,vertexColors:!1,name:"树冠与枝干"}),u=a?null:km(),m=new Ft({...d,name:"枝组与叶幕",alphaTest:.25});m.defines={...m.defines,TREE_BRANCH:1};let b=new Ft({name:"生长型原株",side:gt,vertexColors:!0}),g=Rd({group:c,mobile:a,invalidate:n,fetchAsset:dn}),p={value:0},h={value:a?180:310},E={value:0},v=matchMedia("(prefers-reduced-motion: reduce)"),_=new Ct,M=new G,y=new yt,T=new $e,N=new It,S={center:new G,radius:0},w=a?16:48,R=a?1:24,C=new Map,L=new Map,I=new Map,z={roots:0,city:0,hinterland:0,near:0,atlas:0,specimens:0,specimenTriangles:0,specimenErrors:0,cachedSpecimens:0,cancelled:0,variants:0,pendingSpecimens:0,shrubs:0,royalPalms:0},O=new Map,$=new AbortController,q=[],Z=!1,ve=!1,Se=!1,W,k,se,F,ee=[],de=!0,pe,_e,ye,Ne,U=0,Pe=a,Te=new Map,Ge=X=>pe?pe.ids[X.row]:X.kind;function Ie(){a||!r||_e||(_e=setTimeout(()=>{_e=void 0,Se||r()},140))}let qe=new WeakSet,Ue=[],Le=[],me=!1,Me=!1,ze,P=0;function x(X){if(!X||qe.has(X)||Se)return;qe.add(X);let oe=Dm(X);z.city+=oe.length;let xe=c.children.length;cn(Jo(c,oe,f,l,!0)),Ue.push(...c.children.slice(xe))}function B(X,oe,xe){if(a||!Ue.length)return;if(!me&&oe>=.75&&X.y>55&&!navigator.connection?.saveData&&(me=!0,dn("mountains.bin",$.signal).then(Q=>{Se||(cn(Zo(Q,!0,0,0)),ze=Q,n())}).catch(()=>{})),ze){let Q=cn(Zo(ze,!0,P,P+3072));cn(Jo(c,Q,f,l,!0,Le)),P+=Q.length,P===new DataView(ze).getUint32(4,!0)?(ze=null,z.hinterland=P):n()}let D=!!z.hinterland&&oe>=(Me?.6:.75);if(Me=D,p.value!==Number(D)){let Q=v.matches?1:Math.min(.32,xe/325);p.value=Ld(p.value+(D?Q:-Q));for(let re of Ue)re.visible=p.value<1;for(let re of Le)re.visible=p.value>0;p.value!==Number(D)&&n()}}function ne(X){let oe=!!(X&&u&&f.map&&l.length&&!Se);if(u)for(let{mesh:xe}of l)xe.castShadow=oe;for(let xe of C.values())xe.castShadow=oe&&xe.visible;return z.crownShadows=oe,oe}let ue;function V(X,oe){Hr(f,X,oe,E,h,"canopy",p),Hr(m,X,oe,E,h,"branch"),Hr(b,X,oe,E,h,"specimen"),Hr(g.material,X,oe,E,h,"floor"),navigator.connection?.saveData||(g.warm(s),ue=Vi(s,b))}async function H(){ve=!0;let X;try{if(X=await kn("canopies-hd.webp",$.signal),Se||await o?.(X),Se)return;let oe=f.map;f.map=X,oe?.dispose(),z.atlas=X.image.width,n()}catch{}finally{X&&f.map!==X&&X.dispose()}}async function K(){Z=!0;try{a||dn("variants.bin",$.signal).then(xe=>zm(xe,z.roots)).catch(()=>null).then(xe=>{Se||(Pe=!0,pe=xe,z.variants=pe?.size??8,W=null,n())});let X=async()=>{let xe=a?await kn("leaves.webp",$.signal):await kn("leaves-hd.webp",$.signal).catch(()=>kn("leaves.webp",$.signal));if(Se)return xe.dispose();m.map=xe,m.needsUpdate=!0,await Promise.all([Vi(s,m),o?.(xe)])},[oe]=await Promise.all([dn("branches.bin",$.signal),X()]);if(Se||(Pe&&(z.variants=pe?.size??8),q=await ki(Om(oe,c,m,w),$.signal),Se))return;W=null,n()}catch{}}async function ge(X,oe){let xe=new AbortController;L.set(X,xe);try{let D=await dn((X<8?"specimen-":"variant-")+X+".bin",xe.signal);if(Se||xe.signal.aborted||!ee.some(le=>le.fine&&Ge(le.t)===X))return;let Q=await ki(Fm(D),xe.signal);if(await ue,Se||xe.signal.aborted||!ee.some(le=>le.fine&&Ge(le.t)===X))return;if(Q.kind!==oe)throw Error("Mismatched tree species");let re=Bm(Q,b,R);c.add(re),C.set(X,re)}catch(D){!Se&&!xe.signal.aborted&&(++z.specimenErrors,I.set(X,performance.now()+3e4),console.warn("Tree specimen unavailable",X,D))}finally{if(L.get(X)!==xe)return;L.delete(X),Se||(W=null,n())}}function he(X,oe){let xe=X.position,D=Math.tan(Math.PI*X.fov/360),Q=1/Math.sqrt(1+D*D*(1+X.aspect**2)),re=(a?34:78)*(.72+.28*oe),le=[];y.setFromProjectionMatrix(T.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse));for(let{mesh:ie,rows:te,local:j}of l){let be=ie.boundingSphere.distanceToPoint(xe);if(ie.visible=!j||be<h.value,!(be>re*1.08||xe.y>154||oe<.18))for(let Ce of te){let Fe=Ce.x-xe.x,je=Ce.z-xe.z,Ae=Ce.y+Ce.height*4.8-xe.y,tt=Fe*Fe+je*je+Ae*Ae,Ye=re*(Ce.layer===-2?.44:1);if(tt>Ye*Ye*1.1664)continue;let lt=O.has(Ce);if(!lt&&tt>Ye*Ye)continue;let it=Math.sqrt(tt),Vt=Fe*M.x+Ae*M.y+je*M.z;if(Vt<it*Q-7.2*Ce.height||(S.center.set(Ce.x,Ce.y+4.8*Ce.height,Ce.z),S.radius=Math.max(5.5*Ce.height,5*Ce.width),!y.intersectsSphere(S)))continue;let Ci=Math.max(0,Vt/Math.max(.01,it)),Jt=O.get(Ce)?.fine>0||L.has(Ge(Ce));le.push({t:Ce,score:it*(Ce.layer===-2?1.48:1)*(lt?.91:1),distance:it*(Jt?.83:1)*(1.28-.28*Ci)/(a?1:Math.max(.9,Math.min(1.38,.46+.54*Ce.height)))})}}if(le.sort((ie,te)=>ie.score-te.score),le.length=Math.min(le.length,Math.ceil(w*(.68+.32*oe))),le.length&&!Z&&!navigator.connection?.saveData&&K(),Pe&&q.length&&!navigator.connection?.saveData){let ie=window.CAMPUS_TIER==="standard"?0:a?+(oe>=.55):oe>=.95?7:oe>=.75?4:oe>=.55?2:1,te=(a?14:46)*(.48+.52*oe)*Math.min(1.3,54/X.fov),j=le.filter(({t:Ye,distance:lt})=>{if(lt>=te||Ye.layer===-2&&(!pe||lt>=te*.47))return!1;if(S.center.set(Ye.x,Ye.y+Ye.height*(Ye.kind===7?8:6.3),Ye.z),S.radius=Math.max((Ye.kind===3?3.4:4.85)*Ye.width,3*Ye.height),y.intersectsSphere(S))return!0;let it=.85*Ye.width;return N.min.set(Ye.x-it,Ye.y-.25,Ye.z-it),N.max.set(Ye.x+it,Ye.y+9.7*Ye.height,Ye.z+it),y.intersectsBox(N)}).sort((Ye,lt)=>Ye.distance-lt.distance).slice(0,R),be=new Set;for(let Ye of j){let lt=Ge(Ye.t),it=a?1:lt>=8&&lt<14?.09:Ye.t.layer===-2||Ye.t.kind===7?.3:1;it>ie+.001||(ie-=it,Ye.fine=!0,be.add(lt))}for(let[Ye,lt]of L)be.has(Ye)||(lt.abort(),L.delete(Ye),z.cancelled++);let Ce=navigator.connection,Fe=Ce?.downlink<=2.5||Ce?.rtt>=250||["slow-2g","2g","3g"].includes(Ce?.effectiveType),je=Fe?330:a?165:105,Ae=performance.now(),tt=1/0;clearTimeout(Ne);for(let Ye of Te.keys())be.has(Ye)||Te.delete(Ye);for(let Ye of j){if(!Ye.fine)continue;let lt=Ge(Ye.t);if(C.has(lt)||L.has(lt))continue;Te.has(lt)||Te.set(lt,Ae+je);let it=Math.max(Te.get(lt),I.get(lt)||0);if(Ae<it){tt=Math.min(tt,it);continue}L.size>=(a||Fe?1:3)||ge(lt,Ye.t.kind)}Number.isFinite(tt)&&(Ne=setTimeout(()=>{Se||(W=null,n())},Math.ceil(tt-Ae)+1))}if(f.map&&!a&&oe>.68&&xe.y<184&&!ve&&!navigator.connection?.saveData&&H(),O.size){for(let[ie,te]of O)if(Math.hypot(ie.x-xe.x,ie.y-xe.y,ie.z-xe.z)>re+17||y.planes.some(j=>j.normal.x*ie.x+j.normal.y*(ie.y+4.8*ie.height)+j.normal.z*ie.z+j.constant<-Math.max(5.5*ie.height,5*ie.width))){te.goal=te.opacity=0;let j=ie.mesh.geometry.attributes.planting;j.setW(ie.index,1),j.addUpdateRange(ie.index*4+3,1),j.needsUpdate=!0,te.fine&&Ie(),O.delete(ie)}}ee=le,de=!0}function ae(X){if(!q.length||!de)return;let oe=v.matches?1:Math.min(.3,X/158),xe=v.matches?1:Math.min(.24,X/224),D=0;for(let j of O.values())j.goal=j.want=0,j.fine&&D++;for(let{t:j,fine:be}of ee){if(!O.has(j)){if(O.size>=w)continue;O.set(j,{opacity:0,fine:0,want:0,goal:1})}let Ce=O.get(j);Ce.goal=1,be&&C.has(Ge(j))&&(Ce.want=1)}let Q=!1;for(let j of q)j.count=0;for(let j of C.values())j.count=0;z.specimens=z.specimenTriangles=z.shrubs=z.royalPalms=0;for(let[j,be]of O){let Ce=be.goal-be.opacity,Fe=be.opacity=Math.abs(Ce)<=oe?be.goal:be.opacity+Math.sign(Ce)*oe;Fe!==be.goal&&(Q=!0);let je=j.mesh.geometry.attributes.planting;if(be.want!==be.fine){if(!be.want||be.fine||D<R){be.fine||++D;let it=be.want-be.fine;be.fine=Math.abs(it)<=xe?be.want:be.fine+xe*Math.sign(it),be.fine=Math.min(be.fine,Fe)}be.want!==be.fine&&(Q=!0)}let Ae=u&&Fe===1&&be.fine?-1:1-Fe,tt=je.getW(j.index);if(Ae!==tt&&(Ae<0!=tt<0&&Ie(),je.setW(j.index,Ae),je.addUpdateRange(j.index*4+3,1),je.needsUpdate=!0),!Fe){O.delete(j);continue}_.position.set(j.x,j.y,j.z),_.rotation.y=j.angle,_.scale.set(j.width,j.height,j.width),_.updateMatrix();let Ye=j.mesh.instanceColor,lt=(it,Vt,Ci)=>{let Jt=it.count++;it.setMatrixAt(Jt,_.matrix),it.instanceColor||it.setColorAt(0,m.color),it.instanceColor.setXYZ(Jt,Ye.getX(j.index),Ye.getY(j.index),Ye.getZ(j.index)),it.geometry.attributes.planting.setXYZW(Jt,it.userData.crownY||0,it.userData.invRadius||0,Ci,Vt)};if(be.fine<Fe&&lt(q[j.kind],Fe,be.fine),be.fine){let it=Ge(j),Vt=C.get(it);pe&&pe.place(_,j),lt(Vt,be.fine,0),Vt.userData.lastUsed=performance.now(),++z.specimens,j.layer===-2&&++z.shrubs,it>=8&&it<14&&++z.royalPalms,z.specimenTriangles+=Vt.geometry.index.count/3}}let re=performance.now(),le=[...C].filter(([,j])=>!j.count&&re-(j.userData.lastUsed||0)>0).sort((j,be)=>(be[1].userData.lastUsed||0)-(j[1].userData.lastUsed||0)),ie=a?1:3,te=1/0;for(let[j,[be,Ce]]of le.entries()){if(ee.some(je=>je.fine&&Ge(je.t)===be))continue;let Fe=(Ce.userData.lastUsed||0)+(a?530:1080);if(j<ie&&re<Fe){te=Math.min(te,Fe);continue}Ce.removeFromParent(),Ce.geometry.dispose(),Ce.dispose(),C.delete(be)}z.cachedSpecimens=C.size,clearTimeout(ye),Number.isFinite(te)&&(ye=setTimeout(()=>{Se||(de=!0,n())},Math.ceil(te-re)+1));for(let j of[...q,...C.values()])j.visible=j.count>0,j.visible&&(j.geometry.attributes.planting.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0);z.near=O.size,de=Q||ee.some(({t:j})=>!O.has(j)),de&&n()}function we(X,oe=1,xe=!0){if(Se)return;let D=Ld(oe),Q=performance.now(),re=U?Math.max(1,Q-U):16;U=Q,B(X.position,D,re),E.value=v.matches?0:performance.now()*.001,X.getWorldDirection(M);let le=X.aspect*X.fov;(!W||Math.abs(le-F)>1||W.distanceToSquared(X.position)>.09||k.dot(M)<.9999||Math.abs(se-D)>.07)&&(W=X.position.clone(),k=M.clone(),se=D,F=le,h.value=(a?192:628)*(.57+.43*D),he(X,D)),ae(re),z.pendingSpecimens=L.size,window.CAMPUS_TIER!=="standard"&&g.update(X,D,xe),z.ground=g.counts()}function Re(){Se=!0,clearTimeout(_e),clearTimeout(Ne),$.abort(),clearTimeout(ye);for(let X of L.values())X.abort();u?.dispose(),g.dispose();for(let X of c.children)X.geometry.dispose(),X.dispose();for(let X of[f,m,b,g.material])X.map?.dispose(),X.dispose();c.clear(),l.length=0,O.clear(),C.clear()}return c.userData={stats:z,style:V,update:we,dispose:Re,addCity:x,castCrowns:ne},c.userData.ready=Promise.all([kn("canopies.webp",$.signal),dn("roots.bin",$.signal)]).then(async([X,oe])=>{if(Se)return X.dispose();f.map=X,z.atlas=X.image.width,f.needsUpdate=!0;let xe=await ki(Zo(oe),$.signal);if(z.roots=xe.length,await ki(Jo(c,xe,f,l),$.signal),u)for(let{mesh:D}of l)D.customDepthMaterial=u;W=null,x(t)}),c}function Vm(e,t){let i=new Float32Array(e.length);for(let a=0;a<t.length;a+=3){let n=t[a]*3,r=t[a+1]*3,s=t[a+2]*3,o=e[s]-e[r],c=e[s+1]-e[r+1],l=e[s+2]-e[r+2],d=e[n]-e[r],f=e[n+1]-e[r+1],u=e[n+2]-e[r+2],m=c*u-l*f,b=l*d-o*u,g=o*f-c*d;for(let p=a;p<a+3;p++){let h=t[p]*3;i[h]+=m,i[h+1]+=b,i[h+2]+=g}}for(let a=0;a<i.length;a+=3){let n=i[a],r=i[a+1],s=i[a+2],o=1/(Math.sqrt(n*n+r*r+s*s)||1);i[a]*=o,i[a+1]*=o,i[a+2]*=o}return i}function Od(e,t,i=!1){let{meshes:a}=Yo(new Uint8Array(e)),n=t?194:42;return a.map(({xyz:r,count:s,faces:o,indices:c})=>{if(!i&&c<1700)return null;let l=new Float32Array(e,r,s*3),d=new Uint16Array(e,o,c),f=i?Vm(l,d):null;if(c<1700)return{normal:f};let u=new Map,m=new Uint16Array(c/3),b=[],g,p;for(let _=0;_<c;_+=3){let M=d[_]*3,y=d[_+1]*3,T=d[_+2]*3,N=Math.floor((l[M]+l[y]+l[T])/(3*n))*8192+Math.floor((l[M+2]+l[y+2]+l[T+2])/(3*n));N!==g&&(p=u.get(N),g=N),p||(p={slot:b.length,at:0,size:0,x:1/0,y:1/0,z:1/0,X:-1/0,Y:-1/0,Z:-1/0},b.push(p),u.set(N,p)),m[_/3]=p.slot,p.size+=3,p.x=Math.min(p.x,l[M],l[y],l[T]),p.X=Math.max(p.X,l[M],l[y],l[T]),p.y=Math.min(p.y,l[M+1],l[y+1],l[T+1]),p.Y=Math.max(p.Y,l[M+1],l[y+1],l[T+1]),p.z=Math.min(p.z,l[M+2],l[y+2],l[T+2]),p.Z=Math.max(p.Z,l[M+2],l[y+2],l[T+2])}if(b.length<=2||b.length>65535)return f?{normal:f}:null;let h=new Float32Array(b.length*6),E=new Uint16Array(c),v=0;for(let _ of b){_.at=v;let M=_.slot*6;h[M]=v,h[M+1]=_.size,h[M+2]=(_.x+_.X)*.5,h[M+3]=(_.y+_.Y)*.5,h[M+4]=(_.z+_.Z)*.5,h[M+5]=Math.hypot(_.X-_.x,_.Y-_.y,_.Z-_.z)*.5+.04,v+=_.size}for(let _=0;_<c;_+=3){let M=b[m[_/3]],y=M.at;E[y]=d[_],E[y+1]=d[_+1],E[y+2]=d[_+2],M.at+=3}return{bounds:h,sorted:E,normal:f}})}function Bd(e){let t=new Uint8Array(e),i=new DataView(t.buffer,t.byteOffset,t.byteLength);if(t.length<12||i.getUint32(0,!0)!==861160275)throw Error("Invalid campus tile");let a=i.getUint32(4,!0),n=i.getUint32(8,!0);if(!a||!n||n%3||a>108e3||n>108e3||12+a*24+n*4!==t.length)throw Error("Unexpected tile length");let r=12;function s(g,p,h,E,v){let _=0;for(let M=0,y=p;M<E;M++,y+=h){let T=r+M,N=t[T]|t[T+E]<<8|t[T+2*E]<<16|t[T+3*E]<<24;if(_=_+(N>>>1^-(N&1))|0,g===f&&(_<0||_>=a))throw Error("Bad tile index");g[y]=_*v}r+=E*4}let o=new Float32Array(a*3),c=new Float32Array(a*2),l=new Uint16Array(a*3),d=new Uint8Array(a),f=a<65535?new Uint16Array(n):new Uint32Array(n),u=new Int32Array(o.buffer);for(let g=0;g<3;g++)s(u,g,3,a,1);for(let g=0;g<2;g++)s(c,g,2,a,1/128);for(let g=0;g<a;g++){for(let p=0;p<3;p++)l[3*g+p]=Math.round(65535*(t[r+p*a+g]/255)**2);if(d[g]=t[r+a*3+g],d[g]>10)throw Error("Bad tile material")}r+=a*4,s(f,0,1,n,1);let m=new Float32Array(o.length);for(let g=0;g<n;g+=3){let p=f[g]*3,h=f[g+1]*3,E=f[g+2]*3,v=o[h]-o[p],_=o[h+1]-o[p+1],M=o[h+2]-o[p+2],y=o[E]-o[p],T=o[E+1]-o[p+1],N=o[E+2]-o[p+2],S=_*N-M*T,w=M*y-v*N,R=v*T-_*y;for(let C=g;C<g+3;++C){let L=f[C]*3;m[L]+=S,m[L+1]+=w,m[L+2]+=R}}let b=new Int8Array(o.length);for(let g=0;g<m.length;g+=3){let p=m[g],h=m[g+1],E=m[g+2],v=Math.sqrt(p*p+h*h+E*E);if(v===0){b[g+1]=127;continue}let _=127/v;b[g]=Math.round(p*_),b[g+1]=Math.round(h*_),b[g+2]=Math.round(E*_)}return{positions:o,colors:l,uv:c,kind:d,indices:f,normal:b}}function kd(){let e,t=!1,i=!1,a=0,n=new WeakMap,r=new Map;function s(){e?.terminate(),e=void 0;for(let o of r.values())o.reject(Error("Mesh worker stopped"));r.clear()}try{e=new Worker(new URL("./decode-worker.js",import.meta.url),{type:"module"}),e.onmessage=({data:{id:o,value:c,error:l,clusters:d}})=>{let f=r.get(o);f&&(r.delete(o),l||(t=!0),d&&n.set(c,d),l?f.reject(Error(l)):f.resolve(c))},e.onmessageerror=e.onerror=s}catch{s()}return{groups:n,async decode(o,c=!1,l){let d=!1,f=async()=>{if(c)return Bd(o);let m=d&&!o.byteLength?await Br(l):qo(o);return n.set(m,Od(m,l==="surround",!0)),m};if(!e)return f();let u=a++;return new Promise((m,b)=>{r.set(u,{resolve:m,reject:b}),d=t&&!c&&o instanceof ArrayBuffer&&(l==="regions/shell"||l==="surround"),e.postMessage({id:u,buffer:o,tile:c,name:l},d?[o]:[])}).catch(m=>{if(r.delete(u),!e&&!i)return f();throw m})},stop(){i=!0,s()}}}function Qo(e=""){let t=window.CAMPUS_TIER==="standard",i=/swiftshader|llvmpipe|software rasterizer/i.test(e),a=i||navigator.connection?.saveData||navigator.deviceMemory<=3||navigator.hardwareConcurrency<=3,n=t||!!a||matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&Math.min(screen.height,screen.width)<=900,r=!n&&(navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4||/Intel.*(?:UHD|HD Graphics)/i.test(e)),s=t?[.38,.48,.6,.72]:a?[.36,.5,.65]:n?[.41,.57,.73,.88]:[.46,.62,.8,1],o=i?0:t&&a?1:s.length-1,c=0,l=0,d=0,f=0,u=0,m=t?1e3/(a?28:42):n?1e3/30:1e3/50;return{compact:n,standard:t,laptop:r,software:i,constrained:!!a,get canRefine(){return!t&&!a&&o+c<s.length-1},refineStill(){this.canRefine&&c++},get value(){return s[o+c]},ratio(g,p){let h=i?18e4:t?a?55e4:navigator.maxTouchPoints?79e4:1152e3:a?72e4:n?15e5:r?14e5:375e4,E=devicePixelRatio||1,v=r?E:n?Math.min(E,2):Math.min(1.65,Math.max(1.12,E)),_=Math.min(v,Math.sqrt(h/(g*p)),(n?1792:2880)/Math.max(g,p));return t?_*(.61+.39*s[o]/.72):_*(.54+.46*s[o+c]/s[s.length-1])},sample(g,p){if(p&&c)return c=0,l=g,f=d=0,!0;let h=l?g-l:0;if(l=p?g:0,!p||h<=0||h>1e3||g-u<1300)return f=0,d=0,!1;d+=Math.min(h,100),++f;let E=o>0&&(f>=20||f>=6&&d/f>90)&&d/f>m*1.18,v=o<s.length-1&&f>=85&&d/f<m*.9;return(E||v||f>=90)&&(d=0,f=0),!E&&!v?!1:(o+=E?-1:1,u=g,!0)}}}function Hm(e,t){return e*34+t*(e>65534?12:6)}function Gm(e,t){return{capacity:(t?10:e?28:112)*1048576,nearRadius:t?12:e?22:52,plantingRadius:e||t?0:27,nearBudget:t?28e4:e?42e4:18e5,regular:t?125e3:e?235e3:115e4}}function el({world:e,link:t={},material:i,decode:a,compact:n,invalidate:r,shadows:s,regions:o=null}){let c=new URL(o?"../assets/regions/":"../assets/tiles/",import.meta.url),l=new Map,d=new Map,f=new Map,u=new yt,m=new $e,b=new G,g=new G(1/0,0,0),p=new G,h=new G,E=matchMedia("(prefers-reduced-motion: reduce)"),v={ready:!1,selected:0,active:0,nearRadius:0,nearby:0,nearbyActive:0,nearbySkipped:0,cached:0,pending:0,triangles:0,bytes:0,evictions:0,cancelled:0,errors:0,visibleBytes:0,retiredBytes:0,demotions:0,offscreen:0,outOfRange:0,deferred:0,tiers:[0,0,0,0]},_=!!navigator.connection?.saveData||!!t.software,M=new Map,y=new Set,T=(_?.8:n?2.5:5)*1048576;Object.assign(v,{packedBytes:0,reused:0,fadingOut:0,fading:0});function N(H,K){if(!(K.size>T||ee))for(M.has(H)&&(v.packedBytes-=M.get(H).size),M.delete(H),M.set(H,K),v.packedBytes+=K.size;v.packedBytes>T;){let[ge,he]=M.entries().next().value;v.packedBytes-=he.size,M.delete(ge)}}function S(H,K,ge,he){if(E.matches)return!1;let ae=Math.min(1,Math.max(0,(ge-(H.since??-1/0))/(he?260:180))),we=he?180:260,Re=ge-(1-ae)*we,X=!1;return K.traverse(oe=>{let xe=oe.geometry?.attributes.appear;xe&&(xe.array.fill(Math.max(.001,Re/1e3)*(he?-1:1)),xe.needsUpdate=!0,X=!0)}),X&&(H.since=Re,H.end=Re+we,F=Math.max(F,H.end+18),he?y.add(H):y.delete(H)),X}let w=_?1:t.slow?o?1:2:n?2:o?3:4,R=_?140:n?420:800,C=(_?.35:n?2:8)*1048576,L,I=1/0,z=_?1e5:n?245e3:66e4,{capacity:O,nearRadius:$,plantingRadius:q,nearBudget:Z,regular:ve}=o?{capacity:(_?9:n?19:48)*1048576,nearRadius:0,plantingRadius:0,nearBudget:z,regular:z}:Gm(n,_);v.nearRadius=$,v.plantingRadius=q;let Se=[],W=new Set,k=[],se=new Set,F=0,ee=!1,de=!0,pe=0,_e=0,ye=0,Ne=0,U,Pe,Te=0,Ge=!1,Ie=new AbortController;async function qe(){try{let H=await wt(new URL("index.json?v=42.1",c),{signal:Ie.signal});if(!H.ok)throw Error("Missing index");let K=await H.json();if(K.version!==(o?1:3))throw Error("Unsupported index");Se=K.tiles.filter(([,ge])=>ge!==2||q).map(([ge,he,ae,we,Re,X,oe,xe,D,Q,re])=>({id:ge,tier:he,tris:Q,size:re,bytes:o?48*D+12*Q:Hm(D,Q),center:new G((ae+X)*.5,(we+oe)*.5,(Re+xe)*.5),radius:.5*Math.hypot(X-ae,oe-we,xe-Re),box:new It(new G(ae,we,Re),new G(X,oe,xe)),retry:0,attempts:0})),v.ready=!0,de=!0,r()}catch(H){ee||(v.errors++,Ge=!0,r(),console.warn("Using resident campus only",H))}}function Ue(){n||Pe||(Pe=setTimeout(()=>{Pe=null,ee||s()},205))}function Le(H){let K=d.get(H);K&&(K.visible&&Ue(),K.removeFromParent(),o?o.remove(K):K.geometry.dispose(),y.delete(H),Te-=H.bytes,d.delete(H),v.evictions++)}function me(H){let K=0,ge=1/0;for(let he of d.keys())W.has(he)||(K+=he.bytes);for(let he of d.keys())W.has(he)||(he.expiry<=H||K>C&&!y.has(he)?(K-=he.bytes,Le(he)):ge=Math.min(ge,he.expiry));ge!==I&&(clearTimeout(L),I=ge,isFinite(ge)&&(L=setTimeout(()=>{I=0,ee||r()},Math.max(1,Math.ceil(ge-H)))))}function Me(){clearTimeout(U);let H=1/0;for(let K of W)K.attempts&&K.attempts<=2&&!l.has(K)&&!k.includes(K)&&(H=Math.min(H,K.retry));Number.isFinite(H)&&(U=setTimeout(()=>{ee||(de=!0,r())},Math.max(1,Math.ceil(H-performance.now()))))}function ze(H){let K=new AbortController;l.set(H,K);let ge=!1,he=setTimeout(()=>{ge=!0,K.abort()},15e3);(async()=>{let ae=M.get(H);if(ae)v.reused++;else{let X=await wt(new URL(H.id+(o?".geo?v=42.1":".bin?v=42.1"),c),{signal:K.signal,priority:H.near||o&&H.distance<70?"high":H.tier&&!o?"low":"auto"});if(!X.ok)throw Error("HTTP "+X.status);ae=await X.blob()}if(K.signal.aborted||!W.has(H))return;let we=await new Response(ae.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(K.signal.aborted||!W.has(H))return;let Re=o?await o.parse(we):await a(we,!0);!K.signal.aborted&&W.has(H)&&!ee?(N(H,ae),f.set(H,Re),H.attempts=0):o&&o.remove(Re)})().catch(()=>{ee||!W.has(H)||K.signal.aborted&&!ge||(v.errors++,H.retry=performance.now()+Math.min(6e4,2e3*2**H.attempts++))}).finally(()=>{clearTimeout(he),l.get(H)===K&&(l.delete(H),K.signal.aborted&&W.has(H)&&(de=!0),ee||(P(),Me(),r()))})}function P(){for(;l.size<w&&f.size<w&&k.length;){let H=k.shift();W.has(H)&&!d.has(H)&&!l.has(H)&&!f.has(H)&&H.retry<=performance.now()&&ze(H)}v.pending=l.size+f.size+k.length}function x(H,K,ge){for(let Q of d.keys()){if(Te+H.bytes<=O)break;W.has(Q)||Le(Q)}if(o){o.add(K),S(H,K,ge,!1),e.add(K),d.set(H,K),Te+=H.bytes,Ue();return}let he=new ot,{positions:ae,indices:we,colors:Re,kind:X,uv:oe}=K,xe=new Float32Array(X.length);E.matches||(xe.fill(ge/1e3),H.since=ge,H.end=ge+260,F=Math.max(F,ge+285)),he.setIndex(new Be(we,1)),he.setAttribute("position",new Be(ae,3)),he.setAttribute("color",new Be(Re,3,!0)),he.setAttribute("uv",new Be(oe,2)),he.setAttribute("finishId",new Be(X,1)),he.setAttribute("appear",new Be(xe,1)),he.setAttribute("normal",new Be(K.normal,3,!0)),he.boundingBox=H.box,he.computeBoundingSphere();let D=new vt(he,i);D.receiveShadow=!0,D.castShadow=!n,D.name=["mid/","close/","beds/"][H.tier]+H.id,e.add(D),d.set(H,D),Te+=H.bytes,Ue()}let B=!1;function ne(H,K,ge,he){de=!1;let ae=H.position;g.copy(ae),p.copy(h),Ne=ge,pe=H.aspect,_e=H.fov,ye=H.userData.drawHeight,u.setFromProjectionMatrix(m.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse)),b.set(K.vx||0,K.vy||0,K.vz||0).multiplyScalar(t.slow?1.15:n?.83:.62).add(ae);let we=[],Re=Math.tan(H.fov*Math.PI/360),X=Math.max(.72,Math.min(1.95,.5095/Re)),oe=Math.min(1.28,Math.max(.84,Math.sqrt((H.userData.drawHeight||900)/(n?1180:900)))),xe=X*oe*(.66+.34*ge)*(_?.76:1),D=Math.min(1,ae.distanceTo(b)/21),Q=t.software?.75:t.slow?.38:t.laptop?.29:n?.15:0,re=Math.round(ve*(.5+.5*ge)*(1-Q*D));v.nearby=v.nearbySkipped=v.offscreen=v.outOfRange=v.deferred=0;let le=Math.max(0,Math.min(1,(ae.y-44)/80))*ge,ie=new G(0,1,0).applyQuaternion(H.quaternion),te=new G(1,0,0).applyQuaternion(H.quaternion),j=new G,be=n?[140+48*le,63+42*le,0,285+135*le]:[270+132*le,146+115*le,46,440+270*le],Ce=Math.min(1,ae.distanceTo(b)/21);for(let Ae of Se){if(!u.intersectsBox(Ae.box)){v.offscreen++;continue}let tt=Ae.box.distanceToPoint(ae);Ae.distance=tt,Ae.near=!o&&tt<=(Ae.tier===2?q:$),j.subVectors(Ae.center,ae);let Ye=Math.max(.01,j.dot(h)),lt=Math.max((Math.abs(j.dot(te))-Ae.radius*.6)/(Ye*Re*H.aspect),(Math.abs(j.dot(ie))-Ae.radius*.6)/(Ye*Re),0),it=Math.min(1,lt*lt),Vt=Math.min(tt,Ae.box.distanceToPoint(b)+2),Ci=xe*be[Ae.tier]*(1-it*(n?.21:.12))*(1-.18*Ce),Jt=W.has(Ae),Kn=B?Math.min(Ci,n?48:96):Ci;if(!Ae.near&&Vt>Kn*(Jt?1.18:1)){v.outOfRange++;continue}Ae.near&&v.nearby++;let Zn=!o&&Ae.tier?Ae.tier===2?8:17:0,qr=t.slow&&!Jt&&!M.has(Ae)?Math.min(14,Ae.size/12e3):0;Ae.score=Vt*(1+.58*it)+Zn+qr-(Jt?5:0),we.push(Ae)}we.sort((Ae,tt)=>Number(tt.near)-Number(Ae.near)||Ae.score-tt.score||Ae.size-tt.size),W=new Set,k=[];let Fe=0,je=0;for(let Ae of we){if(je+Ae.bytes>O||Fe+Ae.tris>(Ae.near?Z:re)){Ae.near&&v.nearbySkipped++,v.deferred++;continue}if(je+=Ae.bytes,Fe+=Ae.tris,W.add(Ae),d.has(Ae)){let tt=d.get(Ae);d.delete(Ae),d.set(Ae,tt),y.has(Ae)&&S(Ae,tt,he,!1),tt.visible||(tt.visible=!0,Ue())}else!f.has(Ae)&&!l.has(Ae)&&Ae.retry<=he&&k.push(Ae)}for(let Ae of se)if(!W.has(Ae)){if(o&&f.has(Ae)&&o.remove(f.get(Ae)),f.delete(Ae),d.has(Ae)){let tt=d.get(Ae);(!u.intersectsBox(Ae.box)||!S(Ae,tt,he,!0))&&(tt.visible=!1),Ae.expiry=he+R,v.demotions++,Ue()}l.has(Ae)&&(l.get(Ae).abort(),l.delete(Ae),v.cancelled++)}se=W,me(he),P(),Me()}function ue(H,K,ge,he,ae=!1){B!==ae&&(de=!0,B=ae),H.getWorldDirection(h),(de||g.distanceToSquared(H.position)>.025||p.dot(h)<.999985||Math.abs(Ne-ge)>.08||pe!==H.aspect||_e!==H.fov||ye!==H.userData.drawHeight||se.size&&!K.vx&&!K.vy&&!K.vz&&b.distanceToSquared(g)>.001)&&ne(H,K,ge,he);for(let X of y)he<X.end&&u.intersectsBox(X.box)||(d.get(X).visible=!1,y.delete(X),Ue());(he>=I||I===1/0&&d.size>W.size)&&me(he);let we=performance.now(),Re=0;for(let[X,oe]of f)if(f.delete(X),!!W.has(X)&&(x(X,oe,he),++Re>=(n?1:2)||performance.now()-we>2.5))break;P(),(f.size||he<F)&&r(),v.fadingOut=y.size,v.backlog=f.size,v.fading=0,v.selected=W.size,v.active=v.nearbyActive=0,v.triangles=v.bedTriangles=v.visibleBytes=0,v.tiers.fill(0),v.cached=d.size,v.bytes=Te;for(let X of W)d.has(X)&&(X.end>he&&v.fading++,v.active++,v.visibleBytes+=X.bytes,v.tiers[X.tier]++,X.near&&v.nearbyActive++,v.triangles+=X.tris,X.tier===2&&(v.bedTriangles+=X.tris));return v.retiredBytes=Te-v.visibleBytes,globalThis.campusStats&&(v.activeIds=[...W].filter(X=>d.has(X)).map(X=>X.id)),Ge||Se.length>0&&[...W].every(X=>d.has(X)||X.tier===2||X.tier&&!X.near||X.attempts)}function V(){ee=!0,M.clear(),v.packedBytes=0,Ie.abort();for(let H of l.values())H.abort();for(let H of d.keys())Le(H);if(clearTimeout(U),clearTimeout(Pe),clearTimeout(L),o)for(let H of f.values())o.remove(H);f.clear()}return{start:qe,update:ue,stats:v,dispose:V}}var Wm=`
  varying vec3 vSite;
  ${vd}
  uniform sampler2D campusField, lampField;
  uniform sampler2D occlusion,detailAtlas;
  uniform sampler2D siteNoise;
  uniform float layerBias;
  uniform sampler2D reliefAtlas, wallBase;
  uniform float reliefBlend, compactMode;

  // Red is signed brightness variation. The last two components store
  // the signed tangent-plane slope used by the near-field shading.
  vec3 materialAt(vec2 xy,vec2 tile) {
    vec2 dx=dFdx(xy),dy=dFdy(xy);
    float footprint=max(length(dx),length(dy));
    float inset=clamp(footprint*.68,.001,.24);
    vec2 local=clamp(fract(xy),vec2(inset),vec2(1.-inset));
    vec2 uv=(tile+local)*.5;
    float fade=1.-smoothstep(.16,.46,footprint);
    float detail=reliefBlend*(1.-smoothstep(.012,.092,footprint));
    float coarse=0.;
    if(detail<1.)coarse=textureGrad(detailAtlas,uv,dx*.5,dy*.5).r-.5;
    if(detail<=0.)return vec3(coarse*fade,0.,0.);
    vec3 r=textureGrad(reliefAtlas,uv,dx*.5,dy*.5).rgb;
    float y=dot(r,vec3(.299,.587,.114));
    return vec3(mix(coarse,y-.5,detail)*fade,(r.rb-y)*detail);
  }
  // A single R8 sampler adds four 2K source finishes. Differentiate
  // before wrapping so a repeated course never sees a false mip seam.
  uniform sampler2D surfaceAtlas;
  uniform float surfaceBlend;
  float surfaceGrain(vec2 xy,vec2 tile,float fallback){
    if(surfaceBlend<=0.)return fallback;
    vec2 dx=dFdx(xy),dy=dFdy(xy);
    float footprint=max(length(dx),length(dy));
    float weight=surfaceBlend*(1.-smoothstep(.006,.05,footprint));
    if(weight<=0.)return fallback;
    vec2 inset=clamp(.76*(abs(dx)+abs(dy)),vec2(.0006),vec2(.13));
    vec2 uv=(tile+clamp(fract(xy),inset,1.-inset))*.5;
    float value=textureGrad(surfaceAtlas,uv,.5*dx,.5*dy).r-.5;
    return mix(fallback,value,weight);
  }
  float textureDetail(vec2 xy,vec2 tile){return materialAt(xy,tile).x;}
  float grain(vec2 p) {
    vec2 uv=p/256.;
    return textureGrad(siteNoise,fract(uv),dFdx(uv),dFdy(uv)).r;
  }
  float seed(vec2 p){
    vec3 a=fract(vec3(p.xyx)*.1031);
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  vec2 siteUV(vec2 xz){return (xz+vec2(${1.25-oi.west},${1.25-oi.north}))/vec2(${oi.width}.,${oi.height}.);}
  float edgeFade(vec2 uv){
    vec2 edge=min(uv,1.-uv);
    return smoothstep(.0,.038,min(edge.x,edge.y));
  }
  // Trace the outgoing ray against the site's roof and canopy height
  // field. Reflected elevations follow the actual parallax of the drone.
  // Fixed LOD for the probe avoids divergent derivatives at roof edges.
  vec3 bounceAt(vec3 ray,float depth,vec3 fallback){
    vec3 p=vSite+ray*depth;
    vec2 uv=siteUV(p.xz);
    vec2 proxy=textureLod(campusField,uv,0.).rg;
    float wall=smoothstep(.66,.91,proxy.g);
    float tree=smoothstep(.25,.47,proxy.g)*(1.-wall);
    float cover=smoothstep(-1.4,2.4,proxy.r*255.-p.y)*edgeFade(uv);
    float strata=.8+.2*cos(p.y*1.57);
    vec3 tone=mix(vec3(.116,.109,.092),vec3(.225,.258,.271)*strata,wall);
    tone=mix(tone,vec3(.029,.071,.038),tree);
    if(lightMode>.5){
      tone*=lightMode>1.5 ? vec3(.105,.15,.23) : vec3(.58,.45,.41);
      tone+=textureLod(lampField,uv,1.).rgb*lamps*.166;
    }
    return mix(fallback,tone,cover*.82);
  }
  // Integrate a periodic window or brick mask over the pixel footprint.
  // Its mean coverage stays constant when thin details recede below one pixel.
  vec2 intervalIntegral(vec2 a,vec2 w){
    return floor(a)*w+min(fract(a),w);
  }
  float pane(vec2 p,vec2 extent){
    vec2 a=max(vec2(.006),1.16*fwidth(p));
    vec2 start=fract(p)-(.5-extent)-.5*a;
    vec2 w=2.*extent;
    vec2 mask=clamp((intervalIntegral(start+a,w)-intervalIntegral(start,w))/a,0.,1.);
    mask=mix(mask,w,smoothstep(vec2(.55),vec2(1.55),a));
    return mask.x*mask.y;
  }
  vec3 occupancy(vec2 bay){
    float cluster=seed(floor(bay/vec2(3.,1.)));
    float shade=seed(floor(bay));
    float on=smoothstep(.45,.76,cluster*.56+shade*.44);
    vec3 bulb=mix(vec3(1.,.57,.276),vec3(.65,.82,1.),smoothstep(.61,.95,shade));
    float strength=lamps*2.15;
    return strength*bulb*mix(on*(.38+cluster*.87),.24,smoothstep(.75,2.,length(fwidth(bay))));
  }
  uniform sampler2D facadeImage;
  uniform vec4 facadePlane;
  uniform mat4 facadeCamera;
  uniform float facadeMix;
  // The 3D White Noise node uses the lookup3 finalizer on the three float
  // bit patterns. Keep panel and blind variation fixed in building space.
  uint paneHashStep(uint a,uint b,uint shift){
    return (a^b)-((b<<shift)|(b>>(32u-shift)));
  }
  float paneNoise(vec3 cell){
    if(compactMode>.5)return seed(cell.xy+cell.z*.71);
    uvec3 v=floatBitsToUint(cell)+uvec3(0xdeadbf08u);
    v.z=paneHashStep(v.z,v.y,14u);
    v.x=paneHashStep(v.x,v.z,11u);
    v.y=paneHashStep(v.y,v.x,25u);
    v.z=paneHashStep(v.z,v.y,16u);
    v.x=paneHashStep(v.x,v.z,4u);
    v.y=paneHashStep(v.y,v.x,14u);
    v.z=paneHashStep(v.z,v.y,24u);
    return float(v.z)/4294967296.;
  }
  vec3 glazing(vec3 current,vec3 direct,vec3 tint,vec4 film,vec3 eye,vec3 wn,vec2 aligned,float dist){
    // Cross(world up, normal) matches the horizontal axis of the Blender
    // node graph even on oblique wings. The preview has no panel UV.
    vec3 tangent=vec3(wn.z,0.,-wn.x);
    vec2 wall=vec2(dot(vSite,tangent),vSite.y);
    vec2 bay=dot(abs(aligned),vec2(1.))>.00001 ? aligned : wall*vec2(.602,.255);
    float pixel=length(fwidth(bay));
    float nearView=1.-smoothstep(.055,.37,pixel);
    float tone=mix(.5,paneNoise(floor(vec3(bay,dot(wn,vSite)))),nearView);
    // Different panel spans produce different curvatures. Differentiate
    // the master's sine-shaped camber rather than warping an entire window.
    vec2 density=clamp(fwidth(bay)/max(vec2(.00001),fwidth(wall)),vec2(.05),vec2(3.));
    vec2 phase=fract(bay)*3.14159;
    vec2 slope=3.14159*density*cos(phase)*sin(phase.yx);
    float amplitude=mix(.0052,.00145,clamp((density.x-.55)/1.3,0.,1.));
    vec2 warp=-.82*amplitude*(tone-.44)*slope*nearView;
    vec3 micro=normalize(wn+tangent*warp.x+vec3(0.,warp.y,0.));
    float incidence=clamp(abs(dot(micro,eye)),0.,1.);
    float g=sqrt(1.295225+incidence*incidence);
    float rs=(g-incidence)/(g+incidence);
    float rp=(incidence*(g+incidence)-1.)/(incidence*(g-incidence)+1.);
    float fresnel=.5*rs*rs*(1.+rp*rp);
    vec3 ray=reflect(eye,micro);
    // Simple Principled materials have no interior or Low-E node group.
    bool basic=abs(film.a-43./255.)<.0009;
    bool railing=film.a<.08;
    float filmStrength=film.a*(1.+(tone-.5)*(basic ? .06 : .42));
    float f=mix(filmStrength,1.,fresnel);
    vec3 reflected=skyFiltered(ray,1.4+1.7*tone)*mix(.106,1.,smoothstep(-.16,.22,ray.y));
    if(compactMode<.5)reflected=bounceAt(ray,127.,reflected);
    reflected=bounceAt(ray,64.,reflected);
    reflected=bounceAt(ray,31.,reflected);
    reflected=bounceAt(ray,14.,reflected);
    float live=0.;
    if(facadeMix>.0 && dist<132.){
      float planeError=abs(dot(facadePlane,vec4(vSite,1.)));
      float parallel=abs(dot(facadePlane.xyz,wn));
      // Use the same cached render for stepped upper floors. Project a
      // point along the reflected ray for parallax on the offset panes.
      float weight=(1.-smoothstep(.42,clamp(dist*.18,1.8,6.),planeError))
                   *smoothstep(.991,.9997,parallel);
      if(weight>.001){
        vec4 positionInMirror=facadeCamera*vec4(vSite+ray*24.,1.);
        vec2 uv=positionInMirror.xy/max(.01,positionInMirror.w)*.5+.5;
        vec2 edge=min(uv,1.-uv);
        live=facadeMix*weight*smoothstep(.005,.068,min(edge.x,edge.y))
             *step(.1,positionInMirror.w)*(1.-smoothstep(74.,132.,dist));
        // Convert the roughness lobe to a screen footprint. The master's
        // dust mask adds up to .043 roughness in long vertical streaks.
        float streak=grain(wall*vec2(4.44,.342));
        float dust=.043*smoothstep(.57,.94,streak)*nearView;
        vec2 range=film.r<.50 ? vec2(.029,.054) : vec2(.038,.082);
        if(film.a>.19)range=vec2(.030,.066);
        if(film.a<.12)range=vec2(.055,.103);
        float rough=mix(range.x,range.y,tone)+dust;
        if(basic)rough=.104+.65*dust;
        vec2 pixels=vec2(textureSize(facadeImage,0));
        float lod=log2(1.+max(pixels.x,pixels.y)*rough*rough*.86);
        vec3 encoded=textureLod(facadeImage,uv,lod).rgb;
        vec3 scene=.5*encoded/max(vec3(.022),1.-encoded);
        reflected=mix(reflected,scene,live);
      }
    }
    reflected+=(1.-lamps)*vec3(.83,.64,.45)*pow(max(0.,dot(sunDir,ray)),150.);
    vec3 transmission=mix(film.rgb*(1.+.106*(tone-.5)),vec3(.979,.993,1.),fresnel);
    if(railing)return reflected*transmission*vec3(.36,.53,.61)+tint*.055;
    // Doors and office windows have independent physical panel and room
    // grids. First set the blinds 46 cm back, then reveal deeper partitions.
    vec2 offset=vec2(dot(eye,tangent),eye.y);
    vec2 interior=wall+.46*offset/max(.27,incidence);
    vec2 rooms=interior*vec2(.29,.25);
    float visible=1.-smoothstep(.07,.28,length(fwidth(rooms)));
    float room=paneNoise(vec3(floor(rooms),0.));
    vec3 behind=mix(tint*.064+.003,tint*.194+.012,mix(.5,room,visible));
    float y=fract(rooms.y);
    // The master's blinds only start above 3.8 m in object space. Look
    // up the building's sill elevation instead of using a common sea level.
    vec2 baseUV=siteUV(vSite.xz)-vec2(1.25/2000.,1.25/2200.);
    float base=textureLod(wallBase,baseUV,0.).r*63.75+14.;
    float aboveLobby=mix(1.,smoothstep(3.72,3.88,vSite.y-base),reliefBlend*step(15.,base));
    float veil=step(1.59-room,y)*aboveLobby;
    float slats=sin(interior.y*51.)*(1.-smoothstep(.02,.115,fwidth(interior.y)));
    behind=mix(behind,vec3(.168,.172,.162),mix(.053*aboveLobby,veil*(.413+.078*slats),visible));
    // The blue-grey laminate has a separate interior attenuation node
    // and a dimmer soffit colour, in addition to its exterior coating.
    bool laminated=abs(film.a-35./255.)<.0009;
    vec3 innerFilm=laminated ? vec3(.38,.52,.68) : vec3(1.);
    vec3 soffit=laminated ? vec3(.225,.199,.167) : vec3(.405,.35,.284);
    behind=mix(behind,soffit,.37*step(.935,y)*step(room,.12)*visible);
    float divider=(wall.x+1.24*offset.x/max(.23,incidence))*.287;
    float reveal=step(fract(divider),.062)*visible;
    behind*=mix(vec3(.913,.957,.972),vec3(.392,.427,.468),reveal)*vec3(.834,.92,.925);
    behind*=.74*mix(.68,1.,clamp((incidence-.09)/.7,0.,1.))*mix(.878,1.053,tone);
    behind*=innerFilm;
    vec3 panel=mix(behind*mix(1.,.13,lamps),reflected*transmission,f);
    if(basic){
      // The uncoated windows use Principled with a median metallic of
      // about 0.4. The specular hue comes from the glass itself.
      vec3 specular=mix(vec3(.04),tint,.40);
      specular=mix(specular,vec3(1.),pow(1.-incidence,5.));
      panel=.35*current*(1.-fresnel)+reflected*specular;
    }
    // Suppress horizon leaks from the height proxy under the soffit.
    float openSky=smoothstep(.10,.81,ray.y)+smoothstep(.87,.98,dot(sunDir,ray));
    float covered=(1.-smoothstep(40.,230.,dist))*(1.-clamp(openSky,0.,1.))*(1.-fresnel);
    // On folded walls the secondary panes use the height proxy. The sun
    // shadow map distinguishes exposed facets from recessed ones.
    vec3 luma=vec3(.213,.715,.072);
    float exposed=smoothstep(.13,.66,dot(direct,luma)/max(.009,dot(tint,luma)))*(1.-live)*(1.-lamps);
    covered*=1.-exposed;
    panel*=mix(vec3(1.),vec3(.292,.40,.453),covered*(1.-lamps)*(1.-.94*live));
    // Indirect light beneath deep reveals falls off faster than the sky
    // approximation. Preserve bright reflected windows and the sun itself.
    float shade=(1.-smoothstep(.022,.088,dot(panel,luma)));
    float recess=shade*(1.-smoothstep(30.,64.,dist))*(1.-lamps);
    float absorption=basic ? .52 : mix(.43,.275,smoothstep(.64,.86,film.g));
    panel*=1.-absorption*recess*(.6+.4*covered)*(1.-exposed);
    if(lamps>0. && !basic){
      float falloff=.56+.67*smoothstep(.19,.94,y);
      panel+=occupancy(rooms)*(.094+.91*pane(rooms,vec2(.454,.348)))
        *mix(1.,falloff,visible)*(1.-veil*visible*.39)*(1.-.48*reveal)*innerFilm;
    }
    // The low daylight sky and adjacent masonry both illuminate exposed lites.
    panel+=vec3(.027,.033,.042)*exposed*(.68+.48*tone);
    return panel;
  }
  vec3 wallTint(vec3 light,vec3 albedo,vec2 xy,vec3 wn,float dist){
    // Some raised beds in the source are part of the same object as
    // their retaining walls. Use the horizontal lawn finish on their tops.
    if(abs(wn.y)>.78 && albedo.g>1.09*albedo.r && albedo.g>1.8*albedo.b){
      vec3 blades=materialAt(vSite.xz/3.65,vec2(0.));
      float fleck=grain(vSite.xz*1.57)-.5;
      float relief=dot(blades.yz,sunDir.xz);
      return light*vec3(.855,.99,1.37)*(1.04+1.52*blades.x-.75*relief+.42*fleck);
    }
    vec3 map=materialAt(xy/4.4,vec2(1.));
    // Keep plaster finer than the cast concrete used for piers and soffits.
    float plaster=smoothstep(.37,.73,dot(albedo,vec3(.213,.715,.072)));
    float cement=surfaceGrain(xy/4.4,vec2(1.,0.),map.x);
    float renderCoat=surfaceGrain(xy/3.08,vec2(0.),map.x);
    map.x=mix(map.x,mix(cement,renderCoat,plaster),.86);
    float side=1.-smoothstep(.26,.72,abs(wn.y));
    float nearby=1.-smoothstep(40.,138.,dist);
    float foot=0.;
    if(reliefBlend>0. && nearby>0.){
      vec2 uv=siteUV(vSite.xz)-vec2(1.25/2000.,1.25/2200.);
      float height=textureLod(wallBase,uv,0.).r*63.75+14.;
      foot=(1.-smoothstep(-.1,1.21,vSite.y-height))*reliefBlend*edgeFade(uv);
    }
    float streak=grain(xy*vec2(9.6,.57));
    float drip=nearby*smoothstep(.56,.96,streak)*(.057+.21*map.x);
    float grainLight=dot(map.yz,vec2(dot(vec2(wn.z,-wn.x),sunDir.xz),sunDir.y));
    float textureLight=(.66-.18*plaster)*map.x-.4*grainLight;
    return light*(.969+mix(.36,1.,side)*textureLight-side*(.23*foot+drip));
  }
  // The stone indices, physical joint width and vertical phase come from
  // the Blender panel graph. Integrate both edges across the pixel footprint.
  vec3 dressedStone(vec3 light,vec2 course,vec2 xy,vec3 wn){
    if(abs(wn.y)>=.42)return light;
    vec2 fw=clamp(fwidth(course),vec2(.0004),vec2(1.));
    vec2 a=fract(course)-.005-.5*fw;
    vec2 b=vec2(.99);
    vec2 keep=clamp((intervalIntegral(a+fw,b)-intervalIntegral(a,b))/fw,0.,1.);
    vec2 d=fract(course+.5)-.5;
    float visible=1.-smoothstep(.18,.91,max(fw.x,fw.y));
    vec2 edge=sign(d)*(1.-smoothstep(vec2(.0015),vec2(.0085)+fw,abs(d)));
    vec2 tangent=vec2(wn.z,-wn.x);
    float bevel=dot(edge*min(.009/fw,vec2(1.)),vec2(dot(tangent,sunDir.xz),sunDir.y));
    float variation=.083*(seed(floor(course))-.5)*visible;
    float deposits=grain(xy*vec2(3.26,.273))-.5;
    float streaks=grain(xy*vec2(.53,.0456))-.5;
    return light*(.993+variation+.235*deposits+.18*streaks
          -.57*(1.-keep.x*keep.y)+.22*bevel*visible*(1.-lamps));
  }
  vec3 stoneNoise(vec3 light,vec2 scale,vec2 xy,vec3 wn){
    vec2 q=mix(xy,vSite.xz,step(.72,abs(wn.y)))*scale.x;
    float mottling=.66*(grain(q)-.5)+.33*(grain(q*2.07)-.5)
                      +.25*(grain(q*4.21)-.5);
    return light*(.965+.73*scale.y*mottling);
  }
  // Estimate the solid angle of a canopy or arcade independently of trees.
  // Only reduce diffuse fill. A lit column at the opening keeps its sun.
  float obstruction(vec2 point,float rise){
    vec2 u=siteUV(point);
    vec2 roof=textureLod(campusField,u,0.).rg;
    return smoothstep(.64,.95,roof.g)*smoothstep(.5*rise,1.25*rise,roof.r*255.-vSite.y);
  }
  float arcade(vec3 n){
    vec2 p=vSite.xz+n.xz*2.;
    // A nearly horizontal slab has no stable projected normal. Derivative
    // noise used to swing the obstruction samples across the entire arcade.
    vec2 d=dot(n.xz,n.xz)<.01 ? vec2(.70710678) : normalize(n.xz);
    vec2 side=vec2(d.y,-d.x);
    float front=obstruction(p,2.);
    float towards=obstruction(p+4.8*d,4.);
    float close=obstruction(p+3.7*side,3.)+obstruction(p-3.7*side,3.);
    float block=.32*front+.21*towards+.175*close;
    if(n.y<-.45)block+=.19;
    if(n.y>.75)block+=.08*obstruction(p-4.8*d,4.);
    return smoothstep(.03,.97,block);
  }
  vec3 pavers(vec3 light,vec2 uv,vec2 xy,float size){
    // size 0: interlocking pavers, 1: slab, 2: vertical stone panels.
    vec2 px=fwidth(uv);
    float footprint=max(px.x,px.y);
    float visible=1.-smoothstep(.28,1.,footprint);
    vec2 brick=uv;
    if(size<.5){
      if(abs(uv.x)>7000.){
        // West bank: 2 red courses per 7. Lakeside: 3 per 10.
        float fraction=uv.x>0. ? 1./7. : .15;
        float offset=uv.x>0. ? (uv.y+2.5)/7. : (uv.y+3.5)/10.;
        float period=pane(vec2(.5,offset),vec2(.5,fraction));
        light*=mix(vec3(1.),vec3(1.36,.62,.55),period);
      }
      brick.x+=.5*mod(floor(uv.y),2.);
    }
    vec2 joint=size<.5 ? vec2(.013,.025) : size<1.5 ? vec2(.0036,.0072) : vec2(.002,.0038);
    vec2 width=clamp(px*1.12,vec2(.001),vec2(2.));
    // Keep the footprint integration close to zero. Subtracting two
    // integrals at the course IDs (+/- 10,000) destroys narrow grout lines.
    vec2 start=fract(brick)-joint-.5*width;
    vec2 w=1.-2.*joint;
    vec2 kept=clamp((intervalIntegral(start+width,w)-intervalIntegral(start,w))/width,0.,1.);
    float groove=1.-kept.x*kept.y;
    float batch=seed(floor(brick))-.5;
    vec3 aggregate=materialAt(xy/3.42,vec2(1.));
    if(size<1.5)aggregate.x=surfaceGrain(xy/3.25,vec2(0.,1.),aggregate.x);
    // Bevel shading follows the authored bond, even on rotated paths.
    // The opposing lips cancel as soon as the joint becomes subpixel.
    vec2 ax=dFdx(uv),ay=dFdy(uv);
    vec3 sx=dFdx(vSite),sy=dFdy(vSite);
    vec3 tu=sx*ay.y-sy*ax.y,tv=sy*ax.x-sx*ay.x;
    vec2 direct=vec2(dot(tu,sunDir),dot(tv,sunDir))/
      max(vec2(length(tu),length(tv)),vec2(.000001))*sign(ax.x*ay.y-ax.y*ay.x);
    vec2 fromEdge=fract(brick+.5)-.5;
    vec2 bevel=1.-smoothstep(joint,joint*2.65+width,abs(fromEdge));
    bevel*=clamp(fromEdge/(joint+.5*width),-1.,1.)*joint/(joint+width);
    float lip=-dot(bevel,direct)*.42*visible*(1.-lamps);
    float edge=(size<.5 ? .62 : .69);
    float variance=(size<.5 ? .38 : .212)*batch*visible;
    float grit=aggregate.x*.78-dot(aggregate.yz,size<1.5 ? sunDir.xz : direct)*.33+lip;
    // Pale fines and accumulated dust soften the warmer brick pigment.
    float red=size<.5 ? smoothstep(.09,.47,(light.r-light.g)/max(.01,light.r)) : 0.;
    float clay=size>1.5 ? smoothstep(.25,.69,(light.r-light.b)/max(.01,light.r)) : 0.;
    vec3 finish=light*(.965+variance+grit-edge*groove*visible)*mix(vec3(1.),vec3(.92,1.06,1.23),red);
    return mix(finish,finish*vec3(1.06,.94,1.12)+vec3(.052,.036,.039)*(1.-lamps),clay);
  }
  vec3 trimReflect(vec3 light, vec3 tint, vec3 eye, vec3 wn, float dist){
    vec3 ray=reflect(eye,wn);
    float fresnel=pow(1.-clamp(abs(dot(wn,eye)),0.,1.),3.);
    vec3 refl=bounceAt(ray,18.,skyFiltered(ray,3.4)*mix(.17,.61,smoothstep(-.23,.22,ray.y)));
    float glint=pow(max(0.,dot(sunDir,ray)),57.)*(1.-smoothstep(80.,290.,dist));
    // Pale brushed aluminium returns light from the reveals beside it.
    float pale=smoothstep(.34,.64,min(tint.r,min(tint.g,tint.b)));
    float nearby=(1.-smoothstep(40.,100.,dist))*(1.-lamps);
    light+=pale*nearby*(1.-smoothstep(.2,.75,abs(wn.y)))*(.11*vec3(1.,.91,.76)+light*.26);
    return mix(light*.93,refl*(.26+.74*tint),.083+.27*fresnel)
        + (1.-lamps)*glint*vec3(.29,.23,.17);
  }
`,Xm=`
  #include <shadowmap_pars_fragment>
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    uniform float shadowRange;
    // A 0.0125-radian sun is used by the master. Estimate blocker distance
    // on the actual depth map. Use the existing PCF at contacts and on phones.
    // Offsets remain fixed to the light axes while the observer strafes.
    float penumbra(sampler2D depths,vec2 dims,vec4 coord,float pcf,vec3 surfaceNormal){
      vec3 uv=coord.xyz/coord.w;
      vec3 right=normalize(vec3(sunDir.z,0.,-sunDir.x));
      vec3 up=cross(sunDir,right);
      float cosine=dot(surfaceNormal,sunDir);
      vec2 slope=vec2(dot(surfaceNormal,right),dot(surfaceNormal,up))*
        sign(cosine)/max(.14,abs(cosine));
      float nearest=unpackRGBAToDepth(texture2D(depths,uv.xy));
      float gap=clamp((uv.z-nearest)*2100.,0.,64.);
      // Search both sides so that the lit half of a shadow edge also softens.
      for(int i=0;i<4;i++){
        vec2 delta=vec2(i<2 ? 1.:-1.,(i==0||i==2) ? 1.:-1.)*2.5/dims;
        float z=unpackRGBAToDepth(texture2D(depths,uv.xy+delta));
        gap=max(gap,min(64.,(uv.z-z)*2100.+dot(delta,slope)*248.));
      }
      if(gap<9.)return pcf;
      float r=.00625*gap/248.;
      vec2 disk=vec2(1.,0.);
      float lit=0.;
      for(int i=0;i<12;i++){
        vec2 delta=disk*(r*sqrt((float(i)+.5)/12.));
        float compare=uv.z+(dot(delta,slope)*248.-.09*max(1.,length(slope)))/2100.;
        lit+=texture2DCompare(depths,uv.xy+delta,compare);
        disk=mat2(-.73737,.67549,-.67549,-.73737)*disk;
      }
      return mix(pcf,lit/12.,.83*smoothstep(9.,25.,gap));
    }
    float sunVisibility(sampler2D depthMap, vec2 dims, float intensity, float bias, float radius, vec4 coord, vec3 n){
      if(shadowRange<=0.)return getShadow(depthMap,dims,intensity,bias,radius,coord);
      // The orthographic map covers distance perpendicular to the sun.
      // Recesses behind fins can be far from the eye yet near its centre
      // in light space. Keep the handoff stable when the shadow cache moves.
      vec3 offset=vSite-cameraPosition;
      float radius2=dot(offset,offset);
      float depth=dot(offset,sunDir);
      float across2=max(0.,radius2-depth*depth);
      float t=smoothstep(.52,1.,across2/(shadowRange*shadowRange));
      float lamp=1.;
      if(t<1.){
        // Slope-scaled depth bias covers the PCF filter's footprint on
        // grazing surfaces without making small shadows float at noon.
        float incidence=abs(dot(inverseTransformDirection(n,viewMatrix),sunDir));
        float slope=sqrt(max(0.,1.-incidence*incidence))/max(incidence,.16);
        lamp=getShadow(depthMap,dims,intensity,bias*clamp(1.52*slope,1.,7.),radius,coord);
        if(compactMode<.5 && captureView<.5 && incidence>.11 && radius2<3600.)
          lamp=penumbra(depthMap,dims,coord,lamp,inverseTransformDirection(n,viewMatrix));
      }
      if(t>0.){
        vec3 samplePoint=vSite+sunDir*12.;
        vec2 uv=siteUV(samplePoint.xz);
        float top=textureLod(campusField,uv,1.).r*255.;
        float shade=smoothstep(1.6,9.,top-samplePoint.y)*edgeFade(uv);
        // Include taller, more distant casters beyond the local shadow map.
        vec3 p=vSite+sunDir*36.;
        vec2 s=siteUV(p.xz);
        float ridge=smoothstep(2.,10.,textureLod(campusField,s,1.).r*255.-p.y)*edgeFade(s);
        lamp=mix(lamp,1.-.71*max(shade,ridge),t);
      }
      return lamp;
    }
    #define getShadow(a,b,c,d,e,f) sunVisibility(a,b,c,d,e,f,normal)
  #endif
`,Vd={plain:"",rubber:`
    outgoingLight*=vec3(.55,.79,1.12)*(.95+.10*grain(vSite.xz*1.7));
    outgoingLight+=(1.-lamps)*vec3(.031,.017,.021);
  `,ground:`
    float broad=grain(vSite.xz*.062);
    float patches=grain(vSite.xz*.35);
    vec3 blades=materialAt(vSite.xz/3.65,vec2(0.));
    float relief=dot(blades.yz,sunDir.xz);
    outgoingLight*=mix(vec3(.61,.68,.60),vec3(1.17,1.14,1.025),.44*broad+.56*patches)
        +blades.x*1.06-.61*relief;
  `,pavement:`
    vec3 grains=materialAt(vSite.xz/5.6,vec2(1.,0.));
    float wear=grain(vSite.xz*.31);
    float slope=dot(grains.yz,sunDir.xz);
    outgoingLight*=.849+.248*wear+grains.x*.96-.63*slope;
    float grazing=pow(1.-min(1.,abs(eye.y)),4.);
    outgoingLight+=vec3(.021,.022,.023)*grazing*(1.-lamps)*(.78+.36*wear+.5*grains.x);
  `,tile:`
    vec3 joints=materialAt(vSite.xz/3.36,vec2(0.,1.));
    joints.x=surfaceGrain(vSite.xz/3.25,vec2(0.,1.),joints.x);
    float moisture=.865+.19*grain(vSite.xz*.32);
    outgoingLight*=moisture+joints.x*1.18-.49*dot(joints.yz,sunDir.xz);
    outgoingLight*=vec3(.998,1.037,1.105);
    // The concrete source mixes pale aggregate into the pavement finish.
    float skirt=pow(1.-min(1.,abs(eye.y)),3.);
    outgoingLight+=vec3(.032,.039,.051)*skirt*(1.-lamps);
  `,roof:`
    float variation=grain(vSite.xz*.11);
    float seam=textureDetail(vSite.xz/4.4,vec2(1.));
    outgoingLight*=vec3(.978,1.055,1.135)*(.965+.19*variation+.52*seam);
  `,metal:`
    outgoingLight=trimReflect(outgoingLight,diffuseColor.rgb,eye,wn,dist);
  `,paver:`
    outgoingLight=pavers(outgoingLight,vPattern,vSite.xz,0.);
  `,slab:`
    outgoingLight=pavers(outgoingLight,vPattern,vSite.xz,1.);
  `,ashlar:`
    vec2 xy=vec2(axis,vSite.y);
    outgoingLight=dressedStone(wallTint(outgoingLight,diffuseColor.rgb,xy,wn,dist),vPattern,xy,wn);
  `,litTrim:`
    outgoingLight+=diffuseColor.rgb*vPattern.x;
  `,speckle:`
    outgoingLight=stoneNoise(outgoingLight,vPattern,vec2(axis,vSite.y),wn);
  `,pitch:`
    // Grass cut in opposing directions has a much subtler relief than meadow.
    outgoingLight*=vec3(1.19,1.16,1.72)*(.94+.12*grain(vSite.xz*.86));
    outgoingLight=mix(outgoingLight,vec3(.101,.199,.061)*(1.-lamps),.16);
  `,pitchPaint:`
    outgoingLight*=1.+1.38*smoothstep(35.,115.,dist);
  `,tilewall:`
    vec2 xy=vec2(axis,vSite.y);
    outgoingLight=pavers(wallTint(outgoingLight,diffuseColor.rgb,xy,wn,dist),vPattern,xy,2.);
  `,detail:`
    // All triangles of a given fitting share the same per-vertex finish ID.
    // Compact materials can therefore occupy one draw without losing glass,
    // brick bonds or metallic edges. Uniform branches skip unrelated samples.
    vec2 xy=vec2(axis,vSite.y);
    #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
      // Match the resident layers' depth order. Road paint and horizontal
      // inlays share the neutral wall finish, but sit above the paving.
      float offset=vFinish<.5 ? (abs(wn.y)>.74 ? 6. : 1.) :
                   vFinish<1.5 ? -1. : vFinish<2.5 ? 3. :
                   vFinish<4.5 ? 1. : vFinish<5.5 ? -1. : 0.;
      gl_FragDepth-=offset*.00000018;
    #endif
    if(vFinish<.5){
      outgoingLight=wallTint(outgoingLight,diffuseColor.rgb,xy,wn,dist);
    }else if(vFinish<1.5){
      outgoingLight=glazing(outgoingLight,reflectedLight.directDiffuse,diffuseColor.rgb,vCoating,eye,wn,vec2(0.),dist);
    }else if(vFinish<2.5){
      outgoingLight=trimReflect(outgoingLight,diffuseColor.rgb,eye,wn,dist);
    }else if(vFinish<4.5){
      outgoingLight=pavers(outgoingLight,vPattern,vSite.xz,vFinish-3.);
    }else if(vFinish<5.5){
      outgoingLight=pavers(wallTint(outgoingLight,diffuseColor.rgb,xy,wn,dist),vPattern,xy,2.);
    }else if(vFinish<6.5){
      float fibre=grain(xy*vec2(1.6,53.))-.5;
      outgoingLight*=.978+.86*surfaceGrain(xy/2.46,vec2(1.),.39*fibre);
    }else if(vFinish<7.5){
      // Sunlight through thin planted leaves, including their reverse faces.
      float translucent=pow(max(dot(eye,sunDir),0.),4.)*(1.-lamps);
      outgoingLight*=.79+.22*grain(vSite.xz*12.);
      // Petals in the model have light coming through their reverse side.
      float flower=smoothstep(.18,.54,diffuseColor.r-diffuseColor.b);
      outgoingLight+=flower*diffuseColor.rgb*vec3(.46,.32,.23)*(1.-lamps);
      outgoingLight+=diffuseColor.rgb*(.018+.19*translucent);
      float foliage=smoothstep(.012,.096,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
      outgoingLight*=1.-.18*foliage;
    }else if(vFinish<8.5){
      outgoingLight+=diffuseColor.rgb*vPattern.x;
    }else if(vFinish<9.5){
      outgoingLight=dressedStone(wallTint(outgoingLight,diffuseColor.rgb,xy,wn,dist),vPattern,xy,wn);
    }else{
      outgoingLight=stoneNoise(outgoingLight,vPattern,xy,wn);
    }
  `,vehicle:`
    // Paint, glass and headlights stay in a common batch with the axles.
    if(vFinish>8.5){
      outgoingLight+=diffuseColor.rgb*lamps*1.35;
    }else if(vFinish>1.5){
      vec3 ray=reflect(eye,wn);
      float grazing=pow(1.-clamp(abs(dot(eye,wn)),0.,1.),4.);
      vec3 reflected=bounceAt(ray,32.,skyFiltered(ray,1.4)*mix(.095,.85,smoothstep(-.12,.21,ray.y)));
      reflected=bounceAt(ray,9.,reflected);
      if(vFinish>7.5){
        outgoingLight=mix(outgoingLight*.55,reflected*vec3(.71,.81,.89),.135+.52*grazing);
      } else {
        outgoingLight=mix(outgoingLight,reflected,.048+.24*grazing);
        outgoingLight+=pow(max(0.,dot(ray,sunDir)),130.)*vec3(.82,.77,.69)*(1.-lamps);
      }
    }
  `,water:_d,glass:`
    outgoingLight=glazing(outgoingLight,reflectedLight.directDiffuse,diffuseColor.rgb,vCoating,eye,wn,vPanel,dist);
    #if defined(FOLDED_GLAZING) && NUM_DIR_LIGHTS > 0
      // A secondary reflection within the actual sawtooth section. Intersect
      // the reflected ray with the finite neighbouring panel, so that the
      // orange return changes width and disappears as the drone passes it.
      if(!gl_FrontFacing && vFold.z>0. && lamps<1.){
        vec3 u=vec3(-wn.z,0.,wn.x);
        vec3 ray=reflect(eye,wn);
        float along=dot(ray,u);
        float normalRay=max(.001,dot(ray,wn));
        float denom=vFold.y*normalRay-vFold.z*along;
        float t=vFold.x/max(.0001,denom);
        float y=vSite.y+t*vFold.z*ray.y;
        float hit=smoothstep(.0,.04,t)*(1.-smoothstep(.92,1.,t))*
          (1.-smoothstep(vFold.w-.12,vFold.w,y));
        vec3 normalTile=normalize(u*vFold.z-wn*vFold.y);
        float sun=max(.0,dot(normalTile,sunDir));
        vec3 ceramic=vec3(.61,.107,.046)*(.18+directionalLights[0].color*.319*sun);
        ceramic*=.92+.12*grain(vec2(t*1.8,y)*3.);
        outgoingLight=mix(outgoingLight,ceramic,hit*.81);
      }
    #endif
    if(vCoating.a<.08)diffuseColor.a=.176+.63*pow(1.-min(abs(dot(wn,eye)),1.),4.);
  `,city:`
    // The source tower atlas encodes each building's own glazing and rooms.
    vec3 finish=texture2D(cladding,vTowerUV).rgb;
    float windowMask=1.-smoothstep(.08,.18,dot(finish,vec3(.213,.715,.072)));
    vec3 env=min(skyAt(reflect(eye,wn)),vec3(1.55));
    float grazing=pow(1.-clamp(abs(dot(eye,wn)),0.,1.),3.);
    outgoingLight=outgoingLight*finish + env*(.04+.2*grazing)*windowMask;
    outgoingLight+=texture2D(windowLights,vTowerUV).rgb*(.05+12.5*lamps);
  `,granite:`
    // The engraved block uses a much finer aggregate than the wall panels.
    vec2 sampleXY=vec2(axis,vSite.y);
    float flecks=grain(sampleXY*93.)-.5;
    outgoingLight*=vec3(1.53,1.65,1.85)*(.98+.43*flecks);
  `,stone:`
    outgoingLight=wallTint(outgoingLight,diffuseColor.rgb,abs(wn.y)>.995 ? vSite.xz : vec2(axis,vSite.y),wn,dist);
  `,clay:`
    // Folded ceramic panels already have their true seams in the model.
    // Glaze scatters light even on faces turned away from direct sun.
    vec2 xy=vec2(axis,vSite.y);
    float patina=textureDetail(xy/3.89,vec2(1.));
    float irregular=grain(xy*vec2(.525,7.71))-.5;
    float oblique=pow(1.-clamp(abs(dot(wn,eye)),0.,1.),3.);
    outgoingLight+=diffuseColor.rgb*vec3(.071,.104,.128)*(1.-lamps);
    outgoingLight*=.974+patina*.255+irregular*.09;
    float sunlit=smoothstep(.01,.38,dot(wn,sunDir));
    float cavity=arcade(wn)*(1.-sunlit);
    outgoingLight*=1.-.72*cavity;
    outgoingLight+=vec3(.052,.037,.033)*(1.-lamps)*sunlit;
    outgoingLight+=vec3(.020,.014,.011)*oblique*(1.-lamps);
  `,timber:`
    vec2 grainXY=abs(wn.y)>.65 ? vSite.xz : vec2(axis,vSite.y);
    float fibre=grain(grainXY*vec2(1.47,48.));
    float grainLight=grain(grainXY*vec2(.47,5.));
    float wood=surfaceGrain(grainXY/2.46,vec2(1.),(fibre-.5)*.31);
    outgoingLight*=1.+.86*wood+.123*(grainLight-.5);
  `,foliage:`
    // Canopy cards already contain bounced and direct light from the bake.
    outgoingLight*=vec3(.58,.50,.65);
    // Back-lit leaves transmit light even on the shaded side of a crown.
    float transmission=pow(max(0.,dot(eye,sunDir)),3.);
    outgoingLight+=diffuseColor.rgb*(1.-lamps)*(.045+.15*transmission);
    // Warm reflected lamp light on foliage bordering paths.
    if(lightMode>.5){
      vec2 uvSite=siteUV(vSite.xz);
      vec4 spill=texture2D(lampField,uvSite);
      outgoingLight+=diffuseColor.rgb*(spill.rgb*.78+vec3(2.,1.1,.48)*spill.a)*lamps*edgeFade(uvSite);
    }
  `},tl=new Map;for(let[e,t]of Object.entries({ground:"grass forest_floor lawn meadow city_terrain turf stripe hedge salvia marigold city_garden",water:"river lagoon pool city_river",pavement:"asphalt trail city_road city_avenue city_path city_concrete",tile:"path sidewalk courtyard streetBrick bridge pearl flint",metal:"fixture metal screen jade joint city_rail city_metal city_glass flagGold brass",stone:"furniture wall sandstone curb riprap city_ivory city_sand city_slate city_bank",clay:"terracotta city_clay",timber:"wood",glass:"glass balustrade",granite:"granite",roof:"roof city_roof",city:"city_wall",rubber:"track",slab:"slab",paver:"paver",tilewall:"tilewall",ashlar:"ashlar",speckle:"speckle",litTrim:"litTrim",pitch:"pitch",pitchPaint:"pitchPaint",detail:"detail"}))for(let i of t.split(" "))tl.set(i,e);function Vn(e,t,i){Vd[t]===void 0&&(t="plain");let a=["glass","city","stone","granite","clay","timber","metal","tilewall","ashlar","speckle","detail","vehicle"].includes(t),n=["ground","pavement","tile","water","paver","slab"].includes(t),r=["grass","meadow","lawn"].includes(e.name),s=e.name==="city_terrain"||e.name==="city_garden",o=e.name==="turf"||e.name==="stripe";e.name==="balustrade"&&(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0),e.customProgramCacheKey=()=>r?"grass":o?"turf":s?"fringe":t,e.onBeforeCompile=c=>{t==="foliage"&&Nd(c),c.vertexShader=`varying vec3 vSite;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            vSite=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
          #else
            vSite=(modelMatrix*vec4(transformed,1.)).xyz;
          #endif
        `),["paver","slab","tilewall","detail","speckle","litTrim","ashlar"].includes(t)&&(c.vertexShader=`varying vec2 vPattern;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPattern=uv;`),c.fragmentShader=`varying vec2 vPattern;
`+c.fragmentShader),t==="vehicle"&&(c.vertexShader=`attribute float finishId; varying float vFinish;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFinish=finishId;`),c.fragmentShader=`varying float vFinish;
`+c.fragmentShader),t==="detail"&&(c.vertexShader=`attribute float appear,finishId; uniform float uClock; varying vec4 vCoating; varying float vReveal,vFinish;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
           vFinish=finishId;
           vec2 packedFilm=uv*128.;
           vCoating=vec4(floor(packedFilm.x/256.),mod(packedFilm.x,256.),
                         floor(packedFilm.y/256.),mod(packedFilm.y,256.))/255.;
           vReveal=appear<0. ? 1.-smoothstep(0.,.18,uClock+appear) : appear>0. ? smoothstep(0.,.26,uClock-appear) : 1.;`),c.fragmentShader=`varying float vReveal,vFinish; varying vec4 vCoating;
`+c.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
           float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
           if(vReveal<=threshold)discard;`)),t==="glass"&&(c.vertexShader=`attribute vec4 _coating; varying vec4 vCoating; varying vec2 vPanel;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCoating=_coating; vPanel=uv;`),c.fragmentShader=`varying vec4 vCoating; varying vec2 vPanel;
`+c.fragmentShader),e.defines?.FOLDED_GLAZING&&(c.vertexShader=`attribute vec4 _fold; varying vec4 vFold;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFold=_fold;`),c.fragmentShader=`varying vec4 vFold;
`+c.fragmentShader),t==="city"&&(c.vertexShader=`varying vec2 vTowerUV;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTowerUV=uv;`),c.fragmentShader=`varying vec2 vTowerUV; uniform sampler2D cladding, windowLights;
`+c.fragmentShader),Object.assign(c.uniforms,i);let l={line:10,pitchPaint:14,pitch:5,litTrim:6,stripe:5,track:3,turf:2,glass:1,metal:4,screen:3,ink:7,engraving:5,roof:2,wood:2,terracotta:2,granite:2,stone:2,pool:2,bluecourt:3,redcourt:2,sidewalk:3,slab:3,paver:3,tilewall:1,detail:2,curb:5,path:2,streetBrick:3,pearl:4,flint:3,asphalt:1,bridge:4,city_road:2,city_path:3};c.uniforms.layerBias={value:(l[e.name]??0)*18e-8};let d=`
      vec3 delta=vSite-cameraPosition;
      float dist=length(delta);
      vec3 eye=delta/max(.001,dist);
      ${a?`
        vec3 wn=inverseTransformDirection(normal,viewMatrix);
        float axis=abs(wn.y)<.995 && abs(wn.x)>abs(wn.z) ? vSite.z : vSite.x;
      `:""}
      vec2 aoUV=siteUV(vSite.xz)-vec2(.625/2000.,.625/2200.);
      float ao=texture2D(occlusion,aoUV).r;
      float coverage=edgeFade(aoUV);
      outgoingLight*=1.-coverage*(1.-ao)*${t==="foliage"?"0.18":n?"0.61":t==="roof"?"0.43":"0.35"};
      ${["stone","tilewall","detail","ashlar","speckle","paver","slab","tile","metal"].includes(t)?`
        if(dist<144. && compactMode<.5){
          float shade=arcade(${a?"wn":"vec3(0.,1.,0.)"});
          float strength=(1.-smoothstep(65.,144.,dist))*coverage;
          vec3 bounce=min(outgoingLight,reflectedLight.indirectDiffuse);
          // Warm reflected light from the pavement remains under a roof.
          float enclosed=smoothstep(.18,.82,shade);
          outgoingLight-=bounce*(.035+vec3(.65,.686,.733)*enclosed)*strength;
          ${t==="speckle"?`
          // Sky sheen on polished granite, excluding vertical reveals
          // and stone inside covered corridors.
          float up=max(wn.y,0.);
          float grazing=1.-min(1.,abs(eye.y));
          outgoingLight+=vec3(.059,.064,.07)*grazing*grazing*up*up
            *ao*(1.-enclosed)*(1.-lamps)*strength;
          `:""}
        }
        `:""}
      ${Vd[t]}
      ${t==="water"?`#define WEIR_POOL
`+Go:t==="detail"?Go:""}
      ${t==="plain"||t==="stone"?`
        // The preview groups the enamel lettering with stone. Use the same
        // linear paint range for both, restoring reflected daylight on the
        // shaded faces with no change to direct sun or night exposure.
        vec3 paint = diffuseColor.rgb;
        float enamel = smoothstep(.68,.79,paint.r)
          * (1.-smoothstep(.16,.21,paint.g)) * smoothstep(.055,.095,paint.g)
          * (1.-smoothstep(.028,.055,paint.b));
        outgoingLight += reflectedLight.indirectDiffuse * vec3(.64,.75,.57)
          * enamel * (1.-lamps) * (1.-smoothstep(.025,.23,reflectedLight.directDiffuse.r));
      `:""}
      ${s?`
        // Terrain vertex colours mix vegetation with roads, buildings
        // and open water. Only correct the green end of that gradient.
        vec3 land=diffuseColor.rgb;
        float planted=smoothstep(.012,.036,land.g-max(land.r,land.b));
        outgoingLight*=mix(vec3(1.),vec3(.76,.82,1.11),planted*(1.-lamps));
      `:""}
      ${o?"outgoingLight*=vec3(.76,.91,1.48);":""}
      ${r?`
        outgoingLight*=vec3(1.23,1.11,1.26)*(1.-.20*coverage*(1.-ao));
        // Low-angle sheen on the tips of short grass remains visible once
        // the camera no longer resolves individual blades.
        float glancing=1.-min(1.,abs(eye.y));
        outgoingLight+=vec3(.032,.039,.046)*glancing*glancing*ao
          *(1.-lamps)*smoothstep(3.,12.,dist)*(.58+.84*patches);
      `:""}
      ${n?`
        vec2 uvSite=siteUV(vSite.xz);
        vec3 field=texture2D(campusField,uvSite,1.15).rgb;
        float inside=edgeFade(uvSite);
        float occluded=smoothstep(1.65,11.,field.r*255.-vSite.y);
        outgoingLight*=1.-inside*occluded*.10;
        if(lightMode>.5){
          vec3 pool=texture2D(lampField,uvSite).rgb;
          float patches=.83+.29*grain(vSite.xz*2.71);
          outgoingLight+=diffuseColor.rgb*pool*vec3(1.,.88,.77)*inside*lamps*patches*${t==="pavement"?"3.2":["tile","slab","paver"].includes(t)?"0.95":"0.56"};
        }
      `:""}
      ${a&&t!=="city"&&t!=="glass"?`
        if(lamps>0.){
          vec2 uvSite=siteUV(vSite.xz);
          vec3 bounced=texture2D(lampField,uvSite,3.).rgb;
          float floorY=textureLod(wallBase,uvSite,0.).r*63.75+14.;
          float low=mix(.85,1.-smoothstep(2.,16.,vSite.y-floorY),reliefBlend*step(15.,floorY));
          outgoingLight+=diffuseColor.rgb*bounced*lamps*edgeFade(uvSite)*.6*low;
        }`:""}
      // Keep sunlit plaster and metal neutral as their area grows in aerial views.
      ${["ashlar","tilewall","stone","metal","speckle","roof","detail","city","tile"].includes(t)?`float pale=smoothstep(.23,.54,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b));
          float openAir=smoothstep(18.,126.,dist);
          outgoingLight*=1.+vec3(.06,.134,.228)*pale*openAir*(1.-lamps);`:""}
      ${["slab","metal","tile","stone","timber","paver","detail","tilewall"].includes(t)?`
        // Diffuse spill from the four slots under the Lynn gallery, in site metres.
        vec3 hall=abs(vSite-vec3(-437.2,33.5,556.3));
        if(all(lessThan(hall,vec3(6.2,5.4,22.9)))){
          vec3 soft=1.-smoothstep(vec3(4.,3.95,17.7),vec3(6.2,5.4,22.9),hall);
          vec4 dz=(vSite.z-vec4(542.08,548.77,556.39,569.81))*vec4(.25,.35,.34,.18);
          vec4 dx=(vSite.x+vec4(438.45,438.36,433.66,438.17))*.28;
          float bounce=dot(1./(1.+dx*dx+dz*dz),vec4(.79,.82,.84,1.));
          outgoingLight+=diffuseColor.rgb*soft.x*soft.y*soft.z*
            (vec3(.26,.24,.22)*(1.-lamps)+vec3(.48,.39,.32)*bounce);
        }`:""}
      outgoingLight=displayRGB(aerial(outgoingLight,eye,dist));
      ${t==="water"?`
        // Warm sky grades must not turn the lake, river or pools green.
        float waterValue=dot(outgoingLight,vec3(.2126,.7152,.0722));
        float glint=smoothstep(.46,.96,waterValue);
        vec3 tint=mix(vec3(.69,1.,1.335),vec3(.92,1.,1.07),glint);
        outgoingLight=mix(tint*waterValue,outgoingLight,.57);
        outgoingLight.g=max(outgoingLight.g,outgoingLight.r*mix(1.12,1.02,glint));
        outgoingLight.b=max(outgoingLight.b,outgoingLight.g*mix(1.19,1.045,glint));
      `:""}
      #include <opaque_fragment>
    `;c.fragmentShader=ln+Wm+c.fragmentShader.replace("#include <shadowmap_pars_fragment>",Xm).replace("#include <opaque_fragment>",d).replace("#include <logdepthbuf_fragment>",`#include <logdepthbuf_fragment>
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
 gl_FragDepth-=layerBias;
#endif`).replace("#include <colorspace_fragment>","")}}function jm(e,t,i){let a=[],n=[],r=[],s=[],o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,c,l;for(let f=0;f<e;f++){(!(f%2)||!i||o()<.35)&&(c=o()*.25-.125,l=o()*.25-.125);let u=o()*Math.PI*2,m=Math.cos(u),b=Math.sin(u),g=.0023+o()*.003,p=.028+.047*o(),h=p*(.25+.85*o()),E=.72+o()*.57,v=a.length/3;for(let _ of[-1,1])a.push(c+_*g*m,-.008,l+_*g*b),r.push(-.4*b,.91,.4*m),n.push(.55*E,.6*E,.47*E);if(i){let _=u+.42*o();for(let M of[-1,1])a.push(c-.26*b*h+M*g*.7*Math.cos(_),p*.62,l+.26*m*h+M*g*.7*Math.sin(_)),r.push(-.37*b+M*.15*m,.92,.37*m+M*.15*b),n.push(1.36*E,1.31*E,.91*E);s.push(v,v+1,v+3,v,v+3,v+2,v+2,v+3,v+4)}else s.push(v,v+1,v+2);a.push(c-b*h,p,l+m*h),r.push(-.24*b,.97,.24*m),n.push(2.12*E,1.73*E,1.24*E)}let d=new ot;for(let[f,u]of[["position",a],["color",n],["normal",r]])d.setAttribute(f,new Be(new Float32Array(u),3));return d.setIndex(s),d}function Hd({world:e,compact:t,uniforms:i,surfaceDetail:a,invalidate:n,constrained:r,prewarm:s}){let o={patches:0,blades:0,cached:0,errors:0};if(r)return{stats:o,update(){},dispose(){}};let c=[],l=new Map,d=new Map,f=new Map,u=1/0,m,b=0,g=matchMedia("(prefers-reduced-motion: reduce)"),p=new $e,h=new yt,E=new G(1/0,0,0),v=new G,_=new G,M,y,T=!1,N=!1,S=!0,w,R,C=new URL("../assets/lawn/",import.meta.url);function L(k){let se=(f.get(k)?.attempts??0)+1,F=performance.now()+Math.min(3e4,1500*2**(se-1));f.set(k,{attempts:se,due:F}),o.errors++}function I(k){k>=u||(clearTimeout(m),u=k,m=setTimeout(()=>{u=1/0,!N&&(S=!0,n())},Math.max(1,Math.ceil(k-performance.now()))))}function z(){let k=new Ft({name:"Lawn blades",vertexColors:!0,side:gt});a(k,"plain",i);let se=k.onBeforeCompile,F={value:0};return k.customProgramCacheKey=()=>"turf blades",k.onBeforeCompile=(ee,de)=>{se(ee,de),ee.uniforms.cutRadius=F,ee.uniforms.breeze={value:g.matches?0:1},ee.vertexShader=`attribute float plantedAt; uniform float uClock,cutRadius,breeze;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          vec3 off=cameraPosition-root;
          float falloff=1.-smoothstep(.55,1.,length(off)/cutRadius);
          if(transformed.y>0.){
            // Grow a delayed network tile over several frames. Stagger the
            // individual patches to hide the 96 m tile boundaries.
            float emerge=plantedAt<=0.?1.:smoothstep(0.,.23,uClock-plantedAt);
            transformed.y*=falloff*emerge;
            // Bend into the same world wind even on a mirrored patch.
            vec2 stem=root.xz+transformed.xz*vec2(instanceMatrix[0].x,instanceMatrix[2].z);
            float gust=sin(2.45*uClock+stem.x*.93+stem.y*.64);
            transformed.x+=transformed.y*.17*breeze*gust*instanceMatrix[0].x;
          }`),ee.fragmentShader=ee.fragmentShader.replace("outgoingLight=displayRGB(aerial(",`
          if(lamps>0.){
            vec2 uvGrass=siteUV(vSite.xz);
            outgoingLight+=diffuseColor.rgb*texture2D(lampField,uvGrass).rgb*lamps*edgeFade(uvGrass)*.62;
          }
          outgoingLight=displayRGB(aerial(`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)},{mat:k,radius:F}}let O=z(),$=Vi(s,O.mat);function q(){for(let[k,se,F,ee]of t?[[7,2100,750],[24,610,1121]]:[[18,5400,750],[76,1580,1121,!0]]){let{mat:de,radius:pe}=c.length?z():O,_e=new Zt(jm(k,F,ee),de,se),ye=new bi(new Float32Array(se),1).setUsage(Nt);_e.geometry.setAttribute("plantedAt",ye),_e.name="草坪 · 近地细叶",_e.instanceMatrix.setUsage(Nt),_e.setColorAt(0,de.color),_e.instanceColor.setUsage(Nt),_e.frustumCulled=!1,_e.count=0,_e.visible=!1,_e.receiveShadow=!0,e.add(_e),c.push({mesh:_e,radius:pe,capacity:se,n:k})}}async function Z(){T=!0;try{let k=await wt(new URL("index.json?v=42.1",C),{priority:"low"});if(!k.ok)throw Error("Lawn index");let se=await k.json();if(await $,N)return;if(se.side!==384||!se.palette.length)throw Error("Lawn grid");y=se,y.zones=new Set(se.zones),q(),n()}catch{if(N)return;T=!1,L("index"),f.get("index").attempts<=2&&I(f.get("index").due)}}async function ve(k){let se=new AbortController;d.set(k,se);try{let F=await wt(new URL(k+".bin?v=42.1",C),{signal:se.signal,priority:"low"});if(!F.ok)throw Error("Missing lawn tile");let ee=new Uint8Array(await new Response(F.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(ee.length!==5*384*384)throw Error("Lawn tile");if(N||se.signal.aborted)return;f.delete(k),l.set(k,{bytes:ee,born:g.matches?0:performance.now()*.001}),S=!0,n()}catch{se.signal.aborted||(L(k),f.get(k).attempts<=2&&I(f.get(k).due))}finally{d.get(k)===se&&d.delete(k)}}function Se(k,se){let F=k.position;if(F.y>115){for(let U of d.values())U.abort();d.clear(),l.clear(),o.cached=0;for(let{mesh:U}of c)U.visible=!1;o.patches=o.blades=0,S=!0;return}if(!y){!T&&!(f.get("index")?.due>performance.now())&&Z();return}let ee=performance.now();ee<b&&n(),k.getWorldDirection(v);let de=k.aspect*k.fov;if(!S&&E.distanceToSquared(F)<.045&&v.dot(_)>.9999&&de===w&&se===R)return;S=!1,E.copy(F),_.copy(v),w=de,R=se;let pe=(t?7.7:13.4)*(.62+.38*se);M=[pe,pe*.52];for(let[U,Pe]of c.entries())Pe.radius.value=M[U],Pe.mesh.count=0;h.setFromProjectionMatrix(p.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));let _e=y.side/4,ye=y.side**2,Ne=new Set;for(let U=Math.floor((F.x-pe)/_e);U<=Math.floor((F.x+pe)/_e);U++)for(let Pe=Math.floor((F.z-pe)/_e);Pe<=Math.floor((F.z+pe)/_e);Pe++){let Te=U+"_"+Pe;if(!y.zones.has(Te))continue;let Ge=Math.max(F.x-pe,U*_e),Ie=Math.min(F.x+pe,(U+1)*_e),qe=Math.max(F.z-pe,Pe*_e),Ue=Math.min(F.z+pe,(Pe+1)*_e);if(h.planes.some(V=>V.normal.x*(V.normal.x>0?Ie:Ge)+V.normal.z*(V.normal.z>0?Ue:qe)+V.normal.y*F.y+Math.abs(V.normal.y)*pe+V.constant<-.2))continue;Ne.add(Te);let Le=l.get(Te);if(!Le){let V=f.get(Te);V?.due>ee?V.attempts<=2&&I(V.due):d.has(Te)||ve(Te);continue}l.delete(Te),l.set(Te,Le);let{bytes:me,born:Me}=Le,ze=U*_e,P=Pe*_e,x=Math.max(0,Math.floor(4*(F.x-pe-ze))),B=Math.min(y.side,Math.ceil(4*(F.x+pe-ze))),ne=Math.max(0,Math.floor(4*(F.z-pe-P))),ue=Math.min(y.side,Math.ceil(4*(F.z+pe-P)));for(let V=ne;V<ue;++V)for(let H=x;H<B;++H){let K=H+V*y.side;if(!me[K+4*ye])continue;let ge=ze+H*.25+.125,he=P+V*.25+.125,ae=(me[K]+256*me[K+ye])*.002,we=(ge-F.x)**2+(ae-F.y)**2+(he-F.z)**2;if(we>pe*pe)continue;let Re=!0;for(let te of h.planes){let j=te.normal;if(j.x*ge+j.y*ae+j.z*he+te.constant<-.68){Re=!1;break}}if(!Re)continue;let X=(me[K+ye*2]<<24>>24)*.008,oe=(me[K+ye*3]<<24>>24)*.008,xe=Math.imul(Math.floor(ge*4),2146121005)^Math.imul(Math.floor(he*4),2221713035);xe=Math.imul(xe^xe>>>16,2654435761);let D=xe&536870912?-1:1,Q=xe&1073741824?-1:1,re=.87+.18*Math.sin(ge*3.41+he*.61)+.11*Math.cos(ge*2.37-he*4.3)+.28*((xe>>>16)/65536-.5),le=.81+.21*re+.09*((xe&255)/255-.5),ie=y.palette[me[K+4*ye]-1];for(let te=0;te<c.length;te++){let{mesh:j,capacity:be}=c[te];if(we>M[te]**2||j.count>=be)continue;let Ce=j.count++,Fe=j.instanceMatrix.array,je=Ce*16;j.geometry.attributes.plantedAt.setX(Ce,Me?Me+.07*((xe&255)/255):0),Me&&Me*1e3+310>b&&(b=Me*1e3+310),Fe[je]=D,Fe[je+1]=X*D,Fe[je+5]=re,Fe[je+9]=oe*Q,Fe[je+10]=Q,Fe[je+12]=ge,Fe[je+13]=ae,Fe[je+14]=he,j.instanceColor.setXYZ(Ce,ie[0]*le*.76,ie[1]*le*.85,ie[2]*le*.94)}}}for(let[U,Pe]of d)Ne.has(U)||(Pe.abort(),d.delete(U));for(;l.size>(t?4:8);)l.delete(l.keys().next().value);ee<b&&n(),o.cached=l.size,o.patches=o.blades=0;for(let{mesh:U,n:Pe}of c)if(U.visible=U.count>0,!!U.visible){o.patches=Math.max(U.count,o.patches),o.blades+=Pe*U.count;for(let Te of[U.instanceColor,U.instanceMatrix,U.geometry.attributes.plantedAt])Te.clearUpdateRanges(),Te.addUpdateRange(0,U.count*Te.itemSize),Te.needsUpdate=!0}}function W(){N=!0,clearTimeout(m);for(let k of d.values())k.abort();l.clear(),c.length||O.mat.dispose();for(let{mesh:k}of c)k.removeFromParent(),k.geometry.dispose(),k.material.dispose(),k.dispose()}return{stats:o,update:Se,dispose:W}}function Gd({renderer:e,world:t,uniforms:i,profile:a,invalidate:n}){let{compact:r,constrained:s}=a,o={captures:0,groups:0,errors:0,active:!1,width:0,height:0},c=new G,l=new G,d=new G,f=new pi,u=new ut,m=new ut,b=new yt,g=new It,p=new kt,h=new $e,E=new G,v=new G,_=new $e,M={captureView:{value:0},facadeImage:{value:null},facadePlane:{value:new ut},facadeCamera:{value:_},facadeMix:{value:0}};Object.assign(i,M);let y,T=!1,N=!1,S,w=0,R=0,C,L,I,z,O,$,q,Z=0,ve=0,Se=!1,W=matchMedia("(prefers-reduced-motion: reduce)"),k=r?14:26,se=r?10:18,F=k*se,ee=new Float32Array(3*F),de=new Float32Array(F),pe=new Float32Array(F),_e=new Float32Array(F),ye=new Int32Array(F);function Ne(){T||N||(T=!0,oa("panes.bin?v=42.1").then(me=>{if(!N){if(y=new Float32Array(me),!y.length||y.length%10)throw Error("Invalid window index");o.groups=y.length/10,n()}}).catch(me=>{y=null,o.errors++,console.warn("Using sky reflections",me)}))}function U(me){let Me=me.position;b.setFromProjectionMatrix(h.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse));let ze=new Map,P=null,x=.009,B=r?48:100,ne=Math.tan(me.fov*Math.PI/360),ue=me.matrixWorld.elements;de.fill(B),_e.fill(0);for(let V=0;V<F;++V){let H=2*(V%k+.5)/k-1,K=2*(Math.floor(V/k)+.5)/se-1;pe[V]=(.4+1.3*Math.max(0,1-H*H-K*K))/F;for(let ge=0;ge<3;++ge)ee[3*V+ge]=ne*(H*me.aspect*ue[ge]+K*ue[ge+4])-ue[ge+8]}for(let V=0;V<y.length;V+=10){if(y[V+4]>Me.x+B||y[V+7]<Me.x-B||y[V+6]>Me.z+B||y[V+9]<Me.z-B)continue;let H=y[V],K=y[V+1],ge=y[V+2],he=H*Me.x+K*Me.z-ge;if(Math.abs(he)<.45||Math.abs(he)>B||(g.min.fromArray(y,V+4),g.max.fromArray(y,V+7),!b.intersectsBox(g)))continue;g.getCenter(d).sub(Me);let ae=Math.max(2,d.length()),we=d.dot(l)/ae;if(we<-.25||ae>B+12)continue;let Re=Math.min(1,Math.abs(he)/ae),X=Math.min(y[V+3],170)*Re*(.35+.65*Math.max(0,we)**3)/(ae*ae+18),oe=Math.round(Math.atan2(K,H)*1e3)*16384+ge*4,xe=ze.get(oe);xe||(xe={key:oe,x:H,z:K,d:ge,side:he,score:0,coverage:0},ze.set(oe,xe)),xe.score+=X;let D=Math.hypot(g.max.x-g.min.x,g.max.z-g.min.z),Q=Math.max(1,D*(g.max.y-g.min.y)),re=Math.min(1,Math.sqrt(y[V+3]/Q));for(let le=0;le<F;++le){let ie=ee[3*le],te=ee[3*le+1],j=ee[3*le+2],be=-he/(ie*H+j*K);if(be<=0||be>de[le])continue;let Ce=Me.y+be*te;if(Ce<g.min.y||Ce>g.max.y)continue;let Fe=Me.x+be*ie;if(Fe<g.min.x-.17||Fe>g.max.x+.17)continue;let je=Me.z+be*j;je<g.min.z-.17||je>g.max.z+.17||(ye[le]=oe,de[le]=be,_e[le]=re*pe[le])}}for(let V=0;V<F;++V)_e[V]>0&&(ze.get(ye[V]).coverage+=_e[V]);for(let V of ze.values()){V.score=.08*Math.min(.48,V.score)+V.coverage;let H=V.score*(L?.key===V.key?1.38:1);H>x&&(P=V,x=H)}if(P){P.clearance=.48;for(let V of ze.values()){let H=Math.abs(P.side)-Math.abs(V.side);V.coverage<.012||H<.5||H>3||P.x*V.x+P.z*V.z>.99998&&(P.clearance=Math.max(P.clearance,H+.42))}}return P}function Pe(me,Me){let ze=Math.sign(Me.side);c.set(Me.x*ze,0,Me.z*ze);let P=Me.d*ze;M.facadePlane.value.set(c.x,0,c.z,-P),p.position.copy(me.position).addScaledVector(c,-2*Math.abs(Me.side)),d.copy(l).reflect(c).add(p.position),p.lookAt(d),p.fov=me.fov,p.aspect=me.aspect,p.near=me.near,p.far=me.far,p.zoom=.86,p.updateMatrixWorld(),p.updateProjectionMatrix(),f.set(c,-P-Math.min(Me.clearance,Math.abs(Me.side)*.22)).applyMatrix4(p.matrixWorldInverse),u.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let x=p.projectionMatrix.elements;m.set((Math.sign(u.x)+x[8])/x[0],(Math.sign(u.y)+x[9])/x[5],-1,(1+x[10])/x[14]);let B=u.dot(m);return B<.05?!1:(u.multiplyScalar(2/B),x[2]=u.x,x[6]=u.y,x[10]=u.z+1,x[14]=u.w,p.projectionMatrixInverse.copy(p.projectionMatrix).invert(),_.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),!0)}function Te(me,Me){let ze=W.matches?1:Math.max(.035,Math.min(.32,(Me-ve)/205));ve=Me,Z+=Math.sign(me-Z)*Math.min(ze,Math.abs(me-Z)),M.facadeMix.value=(r?.78:1)*Z*Z*(3-2*Z),Se=Math.abs(Z-me)>1e-4,Se&&Ie(18)}function Ge(){Z=0,Se=!1,M.facadeMix.value=0,o.active=!1,L=null}function Ie(me){C||N||(C=setTimeout(()=>{C=null,n()},Math.ceil(me)))}function qe(me,Me,ze,P,x){let B=me.position;if(N||s||B.y>(r?78:132)||a.value<(r?.72:.58)){Ge();return}if(Me&&(R=P),r&&P-R<320){Te(0,P),Se||(Ge(),I=void 0,Ie(325));return}if(!y){Ne();return}me.getWorldDirection(l),Se&&L&&Te(1,P);let ne=ze!==I||O!==me.aspect||z!==me.fov||E.distanceToSquared(B)>4e-4||l.dot(v)<.999997,ue=$!==x||Math.abs(q-i.exposureScale.value)>.01,V=P-w;if(!ne&&!ue&&(!L||r||V<880))return;let H=r?460:Me?82:160;if(ze===I&&O===me.aspect&&V<H&&E.distanceToSquared(B)<16){Ie(H-V+1);return}let K=U(me);if(w=P,I=ze,$=x,z=me.fov,O=me.aspect,E.copy(B),v.copy(l),q=i.exposureScale.value,!K||!Pe(me,K)){Ge();return}let ge=r?512:a.value>=.8?1280:832,he=Math.round(ge*Math.min(1,me.aspect)),ae=Math.round(ge*Math.min(1,1/me.aspect));return S?(S.width!==he||S.height!==ae)&&S.setSize(he,ae):(S=new gi(he,ae,{generateMipmaps:!0,minFilter:Kt}),S.texture.name="Dominant curtain wall"),o.width=he,o.height=ae,(!L||L.x*K.x+L.z*K.z<.99995||Math.abs(L.d-K.d)>.5)&&(Z=0,ve=P-16),L=K,Te(1,P),p}function Ue(){let me=e.getRenderTarget();M.facadeImage.value=null,M.captureView.value=1;let Me=M.facadeMix.value;M.facadeMix.value=0;try{e.setRenderTarget(S),e.render(t,p),o.captures++,o.active=!0,M.facadeImage.value=S.texture}finally{M.facadeMix.value=Me,e.setRenderTarget(me),M.captureView.value=0}}function Le(){N=!0,clearTimeout(C),S?.dispose()}return{stats:o,update:qe,draw:Ue,dispose:Le,reset:()=>{I=void 0,Ge()}}}function Wd(){let e=[],t={tested:0,visible:0,additional:0,culled:0},i=new yt,a=new yt,n=new yt,r=new $e,s=new G,o=new G,c=new G,l=!0,d,f;function u(g,p){let h=0,E=p&&g.parser.json.meshes.map(v=>v.primitives.map(()=>p[h++]));g.scene.traverse(v=>{if(!v.isMesh||!v.visible||!v.material.colorWrite)return;let _=E&&g.parser.associations.get(v),M=E?.[_?.meshes]?.[_?.primitives??0],y=v.geometry;if(y.attributes.normal||(M?.normal?.length===y.attributes.position.count*3?y.setAttribute("normal",new Be(M.normal,3)):y.computeVertexNormals()),!M?.sorted||M.sorted.length!==y.index?.count)return;y.index.setUsage(Nt);let T=new Uint8Array(M.bounds.length/6);T.fill(2),e.push({bounds:M.bounds,sorted:M.sorted,geo:y,mask:T,root:g.scene})}),l=!0}function m(g,p,h){p&&n.setFromProjectionMatrix(r.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let E=g.position;if(g.getWorldDirection(c),!(!p&&!h&&!l&&g.aspect===f&&g.fov===d&&s.distanceToSquared(E)<1&&c.dot(o)>.99997)){l=!!p||!!h,s.copy(E),o.copy(c),d=g.fov,f=g.aspect,i.setFromProjectionMatrix(r.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)),h&&a.setFromProjectionMatrix(r.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)),t.tested=t.visible=t.additional=t.culled=0;for(let{bounds:v,sorted:_,geo:M,mask:y,root:T}of e){if(!T.visible)continue;let N=-1,S=0;for(let C=0,L=0;C<v.length;C+=6,L++){let I=1;++t.tested;{let z=v[C+2],O=v[C+3],$=v[C+4],q=z-E.x,Z=O-E.y,ve=$-E.z,Se=v[C+5]+1.1+.008*Math.sqrt(q*q+Z*Z+ve*ve);for(let W of i.planes){let k=W.normal;if(k.x*z+k.y*O+k.z*$+W.constant<-Se){I=0;break}}if(t.visible+=I,!I&&p){I=1;for(let W of n.planes){let k=W.normal;if(k.x*z+k.y*O+k.z*$+W.constant<-v[C+5]){I=0;break}}}if(!I&&h){I=1;for(let W of a.planes){let k=W.normal;if(k.x*z+k.y*O+k.z*$+W.constant<-v[C+5]){I=0;break}}}}I||t.culled++,y[L]!==I?(y[L]=I,N===-1&&(N=L)):I&&N<0&&(S+=v[C+1])}if(N<0)continue;let w=M.index,R=S;for(let C=N;C<y.length;){if(!y[C]){C++;continue}let L=v[6*C];do C++;while(y[C]);let I=C===y.length?_.length:v[6*C];w.array.set(_.subarray(L,I),R),R+=I-L}if(M.setDrawRange(0,R),R>S){let C=Math.min(S,w.updateRanges[0]?.start??S);w.clearUpdateRanges(),w.addUpdateRange(C,R-C),w.needsUpdate=!0}}t.additional=t.tested-t.visible-t.culled}}function b(g){for(let p=e.length-1;p>=0;p--)e[p].root===g&&e.splice(p,1)}return{add:u,remove:b,update:m,stats:t}}var Xd=new Set(["grove","avenue","fig","flower"]),Gr=Math.PI/180;function Ym(e){let t=li*Ai;if(e.byteLength!==t*2)throw Error("Invalid surface grid");let i=new Uint8Array(e,0,t),a=new Uint8Array(e,t),n=document.createElement("canvas"),r=n.width=li/2,s=n.height=Ai/2,o=n.getContext("2d"),c=o.createImageData(r,s),l=c.data,d=[40,45,12,133,59,94,249];for(let p=0;p<s;p++)for(let h=0;h<r;h++){let E=2*(p*li+h),v=4*(p*r+h),_=a[E];l[v]=i[E],l[v+1]=d[_],l[v+3]=255}o.putImageData(c,0,0);let f=new Aa(n);f.flipY=!1;let u=document.createElement("canvas");u.width=u.height=256;let m=u.getContext("2d"),b=m.createImageData(256,256),g=8191;for(let p=0;p<b.data.length;p+=4)g^=g<<13,g^=g>>>17,g^=g<<5,b.data[p]=g&255,b.data[p+1]=g>>>8&255,b.data[p+2]=g>>>16&255,b.data[p+3]=255;return m.putImageData(b,0,0),{top:i,classes:a,field:f,noise:new Aa(u)}}var jd=Array.from({length:16},(e,t)=>{let i=Math.PI*t/8;return[Math.sin(i),Math.cos(i)]});function qm(e,{x:t,y:i,z:a}){if(i>=280)return 1;function n(l,d){let f=0,u=1/0;for(let[g,p]of jd){let h=0;for(let E of[8,16,28,46,72]){let v=e[Ra(Math.max(oi.west,l+g*E),d+p*E)]??0;u=Math.min(u,v),h=Math.max(h,(v-i-2)/E)}f+=h*h/(1+h*h)}let m=Math.max(0,Math.min(1,(u+20-i)/18)),b=f/jd.length;return 1+Math.min(.75,.115*m+1.8*b*b)}let r=Math.floor(t/12)*12,s=Math.floor(a/12)*12,o=(l,d,f)=>l+(d-l)*f,c=l=>o(n(r,l),n(r+12,l),(t-r)/12);return o(c(s),c(s+12),(a-s)/12)}function Km(e){let t=new vt(new $c(1,32,20),new si({uniforms:e,side:Xt,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction = position;
        gl_Position = (projectionMatrix * vec4(mat3(viewMatrix)*position,1.)).xyww;
      }
    `,fragmentShader:`
      varying vec3 direction;
      ${ln}
      void main(){
        gl_FragColor=vec4(displayRGB(skyAt(normalize(direction))*mix(.89,1.,lamps)),1.);
      }
    `}));return t.frustumCulled=!1,t.renderOrder=100,t}async function Yd(e,t,i,a){let n=Qo(),r={alpha:!1,antialias:!n.constrained&&!n.standard,powerPreference:n.compact?"default":"high-performance"},s=e.getContext("webgl2",r);if(!window.DecompressionStream||!s)throw Error("WebGL 2 and gzip streams required");let o=s.getExtension("WEBGL_debug_renderer_info"),c=Qo(o?s.getParameter(o.UNMASKED_RENDERER_WEBGL):""),{compact:l,laptop:d,software:f,standard:u}=c,m=l||d,b=new dd({canvas:e,context:s,...r,logarithmicDepthBuffer:!0});b.outputColorSpace=aa;let g=Wd(),p=new WeakMap,h=new Wc,E=kd(),v=new kt(t.fov,1,.24,8800),_=new nd,M=new id,y=new G,T={standard:u,laptop:d,software:f,stage:"loading",compact:l,city:!1,frames:0},N=!0,S,w,R,C=!1,L=!1,I,z=()=>{C||(N=!0,a())};function O(){b.shadowMap.needsUpdate=!0,z()}let $=[],q=!1;function Z(){q=!1;let Q=$.shift();Q&&Q(),ve()}function ve(){!T.frames||q||!$.length||(q=!0,requestAnimationFrame(()=>setTimeout(Z,0)))}function Se(Q){return new Promise(re=>{$.push(async()=>{try{!C&&!ae&&await Q()}catch(le){console.warn("Deferred GPU preparation failed",le)}finally{re()}}),ve()})}let W=Q=>Se(()=>b.compileAsync(Q,v,h)),k=Q=>Se(()=>b.initTexture(Q)),se=zd(null,null,{mobile:l,invalidate:z,shadows:O,prewarm:W,prewarmTexture:k});async function F(Q,re){let le=await Br(Q,re,te=>E.decode(te,!1,Q)),ie=ko(le);return p.set(ie.scene,{parsed:ie,groups:E.groups.get(le)}),ie.scene}async function ee(){let Q=[500,1800];for(let re=0;;re++){if(C)throw new Error("Scene disposed");try{return await F("regions/shell")}catch(le){if(re>=Q.length||C)throw le;await new Promise(ie=>setTimeout(ie,Q[re]))}}}let de=F("preview",Q=>i(Math.round(Q*.88))).catch(async()=>{if(u)throw Error("Campus file unavailable");let Q=await ee();return L=!0,Q}),[pe,_e,ye,Ne]=await Promise.all([oa("surface.bin?v=42.1").then(Ym),Sd(m),de,oa("lamps.bin?v=42.1"),se.userData.ready.catch(Q=>{console.warn("Canopy data unavailable",Q),se.visible=!1})]),U={..._e.uniforms,campusField:{value:pe.field},siteNoise:{value:pe.noise},uClock:{value:0}},Pe=Gd({renderer:b,world:h,uniforms:U,profile:c,invalidate:z});T.reflections=Pe.stats;let Te=xd({renderer:b,world:h,uniforms:U,profile:c,tables:pe,invalidate:z});T.water=Te.stats,b.shadowMap.enabled=!f,b.shadowMap.type=Eo,b.shadowMap.autoUpdate=!1,_.castShadow=!f,_.shadow.mapSize.setScalar(Math.min(b.capabilities.maxTextureSize,u?c.constrained?768:1536:c.constrained?1024:m?2048:4096)),Object.assign(_.shadow.camera,{left:-1350,right:1350,top:1350,bottom:-1350,near:5,far:4700}),_.shadow.camera.updateProjectionMatrix(),_.shadow.normalBias=.56,_.shadow.bias=-13e-5;let Ge=Ed(Ne,U),Ie=new ra({colorWrite:!1,depthWrite:!1}),qe=new Set,Ue=new Map;function Le(Q){let re=j=>({position:j.attributes.position.array,indices:j.index.array}),le=[];Q.traverse(j=>{j.isMesh&&j.material.name==="tilewall"&&le.push(re(j.geometry))});let ie=le.length?fd(le):null;Q.traverse(j=>{if(!j.isMesh)return;let be=j.material.name;if(j.castShadow=!["balustrade","city_terrain","city_road","city_river","city_grove"].includes(be),Xd.has(be)||["city_wood","city_leaf","city_grove"].includes(be)){j.userData.campusVegetation=Xd.has(be),j.material=Ie,qe.add(j);return}if(j.receiveShadow=!0,be==="regionTrim"){let Ae=j.geometry;Ae.setAttribute("finishId",Ae.attributes._finish),Ae.deleteAttribute("_finish"),Ae.setAttribute("appear",new Be(new Float32Array(Ae.attributes.position.count),1)),j.material=me;return}let Ce=ie&&be==="glass"&&ie(re(j.geometry)),Fe=!!Ce;Fe&&j.geometry.setAttribute("_fold",new Be(Ce,4));let je=be+":"+Fe+":"+!!j.geometry.attributes.color+":"+j.material.color.getHexString();if(!Ue.has(je)){let Ae=new Ft({name:be,color:j.material.color,vertexColors:!!j.geometry.attributes.color,flatShading:!0,side:gt});Fe&&(Ae.defines={FOLDED_GLAZING:1}),Vn(Ae,tl.get(be)||"plain",U),Ue.set(je,Ae)}j.material=Ue.get(je)});let te=p.get(Q);Te.add(Q),g.add(te.parsed,te.groups),p.delete(Q)}Le(ye);let me=new Ft({name:"detail",vertexColors:!0,flatShading:!0,side:gt});Vn(me,"detail",U);let Me=performance.getEntriesByType("resource").find(Q=>Q.name.includes("/preview.geo")),ze=Me?.transferSize&&Me.duration>150?Me.encodedBodySize*.008/Me.duration:0,P=navigator.connection?.saveData||(ze?ze<3.2:/2g|3g/.test(navigator.connection?.effectiveType||"")),x=T.connection={mode:P?"limited":"normal",mbps:ze,slow:!!P,laptop:d,software:f},B=el({world:h,link:x,material:me,decode:E.decode,compact:l,invalidate:z,shadows:O}),ne=el({world:h,link:x,compact:l,invalidate:z,shadows:O,regions:{async parse(Q){let re=await E.decode(Q,!1,"region"),le=ko(re),ie=le.scene;return p.set(ie,{parsed:le,groups:E.groups.get(re)}),ie},add:Le,remove(Q){g.remove(Q),Q.traverse(re=>re.geometry?.dispose()),Q.clear(),p.delete(Q)}}});T.regions=ne.stats;let ue={world:h,compact:m,prewarm:W,prewarmTexture:k,surfaceDetail:Vn,uniforms:U,invalidate:z,shadows:O},V=Pd(ue),H=Ud(ue),K=Hd({...ue,constrained:c.constrained});T.lawn=K.stats;let ge=Cd(ue);T.banyan=ge.stats,T.people=V.stats,T.vehicles=H.stats,se.userData.style(Vn,U),h.add(ye,_,_.target,M,Km(U),Ge,se),Object.assign(T,{stage:L?"campus":"preview",tiles:B.stats,trees:se.userData.stats}),i(100);let he=!1,ae=!1;async function we(){if(C)return;if(ve(),u||W(new vt(new ot,me)),!u)for(let le of[H.material,V.material])W(new Zt(new ot,le,1));let Q=async()=>{try{let le=await F("surround");if(C||(se.userData.addCity(le),Le(le),le.visible=!1,await W(le),C))return;le.visible=!0,h.add(le),T.city=!0,O()}catch(le){console.warn("Surroundings unavailable",le)}};if(u){T.stage="standard",navigator.connection?.saveData||Q();return}let re=x.slow||l&&t.y<=115;if(re||Q(),B.start(),!L)try{let le=await ee();if(C||(Le(le),le.visible=!1,await W(le),C))return;le.visible=!0,h.add(le),h.remove(ye),g.remove(ye),ye.traverse(ie=>{qe.delete(ie),ie.geometry?.dispose()}),ye.clear(),L=!0,T.stage="campus",performance.mark("campus-full"),O()}catch(le){T.stage="fallback",console.warn("Keeping flight overview",le)}re&&Q(),L&&ne.start()}let Re=matchMedia("(prefers-reduced-motion: reduce)");function X(Q=!1){if(ae||C)return;let re=performance.now();if(c.sample(re,Q)&&xe(),Q&&R?(clearTimeout(R),R=null):!Q&&!R&&c.canRefine&&(R=setTimeout(()=>{R=null,!(C||ae)&&(c.refineStill(),xe(),z())},925)),!N&&S===t.light&&v.fov===t.fov&&v.position.x===t.x&&v.position.y===t.y&&v.position.z===t.z&&v.rotation.x===t.pitch*Gr&&v.rotation.y===-t.yaw*Gr)return;N=!1,v.fov!==t.fov&&(v.fov=t.fov,v.updateProjectionMatrix()),S!==t.light&&(S=t.light,_e.apply(S,_,M),w=U.exposureScale.value,Ge.visible=U.lamps.value>0,b.shadowMap.needsUpdate=!0),v.position.set(t.x,t.y,t.z),v.rotation.set(t.pitch*Gr,-t.yaw*Gr,0,"YXZ"),v.updateMatrixWorld(),(!u||!Q||!T.frames)&&Md(_,v,m)&&(b.shadowMap.needsUpdate=!0),U.uClock.value=re/1e3;let le=qm(pe.top,t);U.exposureScale.value=w*(S===3?1.12+.28*(le-1):le),L&&_e.refine(t,m,z,{prewarmTexture:k,city:T.city,quality:c.value,maxSize:b.capabilities.maxTextureSize,stats:T}),L&&ne.update(v,t,c.value,re);let ie=u?!1:B.update(v,t,c.value,re,!L);se.visible&&se.userData.update(v,c.value,ie),L&&(K.update(v,c.value),V.update(v,c.value),H.update(v,c.value),ge.update(v,c.value));let te=L&&Pe.update(v,Q,S,re,B.stats.triangles+ne.stats.triangles+(T.textureTiers?.surfaces||0)+(T.trees.specimenTriangles||0)+T.banyan.triangles+T.people.triangles+T.vehicles.triangles+Number(T.city)),j=!f&&b.shadowMap.needsUpdate,be=L&&Te.update(v,Q,S,re,B.stats.triangles+ne.stats.triangles+Number(T.city),!!te);if(j&&(_.updateMatrixWorld(!0),_.shadow.updateMatrices(_)),g.update(v,j?_.shadow.camera:null,te||be),T.culling=g.stats,j){let Ce=L&&U.shadowRange.value>0,Fe=se.userData.castCrowns(Ce&&se.visible);ge.castCrown(Ce);for(let je of qe)je.visible=se.visible&&(!Fe||!je.userData.campusVegetation)}if(te&&Pe.draw(),be&&Te.draw(),b.render(h,v),j)for(let Ce of qe)Ce.visible=!1;++T.frames,T.quality=c.value,T.draws=b.info.render.calls,T.triangles=b.info.render.triangles,T.geometries=b.info.memory.geometries,T.textures=b.info.memory.textures,he||(he=!0,performance.mark("campus-first-frame"),requestAnimationFrame(()=>setTimeout(we,0))),clearTimeout(I),!Q&&!document.hidden&&!Re.matches&&!c.constrained&&(se.userData.stats.near>0||T.banyan.level>=2||T.lawn.blades>0)&&(I=setTimeout(z,l?130:75))}function oe(Q,re,le){if(y.set(Q,le,-re).project(v),y.z<-1||y.z>1)return;let ie=Q-t.x,te=-re-t.z,j=Math.ceil(Math.hypot(ie,te)/9);for(let be=1;be<j-1;be++){let Ce=be/j;if(pe.top[Ra(t.x+Ce*ie,t.z+Ce*te)]>t.y+(le-t.y)*Ce+3)return}return[(y.x+1)*innerWidth/2,(1-y.y)*innerHeight/2]}function xe(){N=!0,v.aspect=innerWidth/innerHeight,b.setDrawingBufferSize(innerWidth,innerHeight,c.ratio(innerWidth,innerHeight)),v.userData.drawHeight=e.height,v.updateProjectionMatrix()}e.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),ae=!0}),e.addEventListener("webglcontextrestored",()=>{ae=!1,Pe.reset(),Te.reset(),S=void 0,xe(),O()}),document.addEventListener("visibilitychange",()=>{document.hidden||z()});function D(){C=!0,clearTimeout(R),clearTimeout(I),K.dispose(),Pe.dispose(),Te.dispose(),E.stop(),B.dispose(),ne.dispose(),ge.dispose(),V.dispose(),H.dispose(),se.userData.dispose(),b.dispose()}return{floor:bd(pe.top),render:X,project:oe,resize:xe,stats:T,dispose:D}}var Zm={切换时段:"Change time of day",切换至:"Switch to ",清晨:"Dawn",上午:"Morning",中午:"Noon",下午:"Afternoon",夜晚:"Night","无法载入三维校园，请检查网络和 WebGL 2 支持后刷新":"Check your network and WebGL 2 support, then reload.",南科大校园漫游:"SUSTech Campus Walk","南科大校园。拖动环视，WASD 移动，Q 下降，E 上升。":"Drag to look around. Use WASD to fly, Q to descend and E to climb.",南方科技大学:"SUSTech",全景:"Panorama",主校门:"Main Gate",行政楼:"Administration Building",商学院:"Business School",人文社会科学学院:"Humanities and Social Sciences",办公楼:"Office Building",第一教学楼:"Teaching Building 1",第二教学楼:"Teaching Building 2",生物楼:"Biology Building",第一科研楼:"Research Building 1",第二科研楼:"Research Building 2",台州楼:"Taizhou Hall",第三科研楼:"Research Building 3",湖畔宿舍区:"Lakeside Residences",润杨体育馆:"Runyang Gymnasium",一号门:"Gate 1",校名石:"Campus Name Stone",未来广场:"Future Plaza",琳恩图书馆:"Lynn Library",大榕树:"Banyan Tree",理学院:"College of Science",智华教学楼:"Zhihua Hall",南科大中心:"SUSTech Center",一丹图书馆:"Yidan Library",工学院:"College of Engineering",涵泳图书馆:"Hanyong Library",医学院:"School of Medicine",学生宿舍区:"Student Residences",松禾体育场:"Songhe Stadium",南科大会议中心:"Conference Center",风雨操场:"Sports Center",荔园:"Lychee Hills",创园:"Innovation Park",慧园:"Wisdom Valley",欣园:"Joy Highland",综合训练馆:"Sports Training Hall",教师公寓:"Faculty Apartments",专家公寓:"Guest Houses",棒球场:"Baseball Field","附属医院（校本部）":"Affiliated Hospital (Main Campus)",校园全景:"Campus Panorama",校园地标:"Landmarks",图书馆:"Libraries",教学科研:"Academics",运动生活:"Campus life",校园上空:"Above Campus",飞行数据:"Flight data",建筑位置:"Building locations",视角工具:"View controls",收起机位栏:"Hide viewpoints",展开机位栏:"Show viewpoints",推荐机位:"Suggested viewpoints",上一机位:"Previous viewpoint",下一机位:"Next viewpoint",放大小地图:"Enlarge mini-map",缩小小地图:"Reduce mini-map",分享当前视角:"Share this view",复制当前视角链接:"Copy view link",已复制当前视角链接:"View link copied",漫游须知:"Before you enter",项目说明与用户守则:"About the model and rules for use","这是南方科技大学校园的非官方三维复刻。":"An unofficial 3D recreation of SUSTech.","模型由 GPT-6.3 Astra 依据":"GPT-6.3 Astra built this model using","和公开高程数据构建，并参考校园全景、实拍照片和视频。":"and public elevation data, with campus panoramas, photos and videos as references.",非测绘成果:"Not survey data","建筑尺寸、位置和地形高差含估算，可能与实景有出入。请勿用于实地导航、工程设计或无人机飞行规划。":"Dimensions, locations and elevations are estimates. Do not use them for navigation, engineering or drone flight planning.",禁止商业使用:"Noncommercial use only","本项目仅供非商业浏览、学习与交流。不得将模型、截图或录屏用于销售、广告推广、付费服务等商业用途。":"Do not sell the model, screenshots or recordings, or use them for ads, paid services or other commercial purposes.",遵守法律与公序良俗:"Responsible use","须遵守中华人民共和国法律法规。严禁利用本项目从事违法或违背公序良俗的活动，侵犯他人隐私或危害校园安全。":"Follow the laws and regulations of the People’s Republic of China. Respect public order, good morals, privacy and campus safety.","如实分享，尊重权利":"Share responsibly","分享时请注明为非官方模拟画面，不得冒充实拍或校方发布。校方标识及第三方素材的使用须遵循各自的授权条款。":"Identify images and videos as unofficial simulations. Never pass them off as real footage or university posts. Follow the license terms for university marks and third-party content.",我已阅读并同意:"I have read and agree","阅读 10 秒后可选择同意。页面在后台时暂停计时。":"You can agree after 10 seconds. The timer pauses when the page is hidden.","现在可以选择同意并进入漫游。":"You can now agree to enter the tour.",漫游指南:"Controls",关闭指南:"Close guide",显示地标名称:"Show landmark labels",隐藏地标名称:"Hide landmark labels",自由飞行:"Free flight","上下升降，左右转向":"Altitude and heading",前后左右移动:"Fly forward, backward or sideways",拖动转向:"Look around",高度:"Altitude",航速:"Speed",航向:"Heading",移动:"Move","下降 / 上升":"Down / Up",加速:"Boost",慢速:"Slow",标准:"Normal",快速:"Fast","切换慢速、标准、快速":"Change flight speed","点缩略图前往推荐位置，拖动环视。":"Choose a suggested starting point below. Drag to look around.","WASD 移动，Enter 上升，Shift 下降，滚轮缩放。":"WASD to fly. Enter to climb, Shift to descend. Scroll to zoom.","左杆升降转向，右杆移动，双指缩放。":"Left stick to climb, descend or turn. Right stick to move. Pinch to zoom.","点仪表切换速度，点太阳或月亮切换时段。":"Tap the gauge for speed and the sun or moon for time of day.","点标签图标显示地名，点地名直达。":"Tap the tag to show names. Tap a name to go there.","地图上方为北，橙色虚线为飞行边界。":"North is up. The orange outline marks the flight area.",已到边界:"Flight boundary","已到飞行边界，请转向校园":"Flight limit reached. Turn toward campus.",正在加载校园:"Loading campus"};function Jm(){let e=new URLSearchParams(location.search).get("lang");if(e==="en"||e==="zh")return e;try{return localStorage.getItem("campus-lang")==="en"?"en":"zh"}catch{return"zh"}}var $m=Jm(),qd=e=>$m==="en"?Zm[e]??e:e,u5=Array.from(document.querySelectorAll("[aria-label]:not(#language, #entry-language)"),e=>[e,e.ariaLabel]),h5=Array.from(document.querySelectorAll("[data-t]"),e=>[e,e.textContent.trim()]);var Kd={"main-gate":[-88,-687,33],square:[-265,-548,32],banyan:[-440,-408,46],gate:[-296,-841,35],stone:[-339.4,-755.29,30.3],lynn:[-425,-558,48],admin:[-449,-632,49],teaching:[-531,-462,54],boguan:[-578,-605,46],research:[-603,-416,60],"research-two":[-659,-477,55],biology:[-681,-540,55],taizhou:[-686,-603,55],science:[-340,-672,79],business:[-185,-497,55],zhihua:[-257,-443,55],center:[-495,-322,60],yidan:[-437,-295,60],"sports-field":[-260,-85,48],zhicheng:[-394,-51,66],halls:[-308,191,90],nexus:[-566,157,55],eng:[-656,40,88],"research-north":[-692,338,108],liyuan:[-269,516,84],chuangyuan:[-123,435,82],huiyuan:[76,455,79],xinyuan:[-27,902,83],stadium:[80,164,46],runyang:[177,186,69],training:[172,118,67],faculty:[5,-59,80],experts:[37,-158,79],baseball:[54,-276,34],medical:[450,-123,79],office:[-98,-200,57],humanities:[-54,-293,54],hospital:[243,-405,54],convention:[-580,-824,60]},Hn=[{id:"sky",name:"全景",category:"校园全景",position:[-239.279,-874.31,294.647],yaw:-1.4,pitch:-33.645,fov:84},{id:"main-gate",name:"主校门",category:"校园地标",position:[-71.62,-699.95,30.2],yaw:-51.67,pitch:.954,fov:43,portrait:{position:[-67.6,-703.4,30.5],yaw:-51.203,pitch:3.28,fov:82}},{id:"square",name:"未来广场",category:"校园地标",position:[-126,-655,116],yaw:-52.411,pitch:-29.242,fov:50,portrait:{position:[-126,-655,116],yaw:-52.411,pitch:-29.242,fov:75}},{id:"banyan",name:"大榕树",category:"校园地标",position:[-461.855,-425.812,32.5],yaw:51.006,pitch:9.538,fov:70.078},{id:"gate",name:"一号门",category:"校园地标",position:[-275,-882,29.5],yaw:-27.121,pitch:4.478,fov:37,portrait:{position:[-275,-882,29.5],yaw:-27.1,pitch:5.1,fov:78}},{id:"stone",name:"校名石",category:"校园地标",position:[-331.14,-772.23,30.33],yaw:-26.02,pitch:-.65,fov:46,portrait:{position:[-330.4,-773.5,30.5],yaw:-26.3,pitch:-.564,fov:86}},{id:"lynn",name:"琳恩图书馆",category:"图书馆",position:[-459,-438,86],yaw:161.896,pitch:-23.246,fov:44,portrait:{position:[-461,-412,104],yaw:166.569,pitch:-24.949,fov:81}},{id:"admin",name:"行政楼",category:"教学科研",position:[-498,-731,91],yaw:26.086,pitch:-25.943,fov:40,portrait:{position:[-503.14,-741.499,96.687],yaw:28.086,pitch:-26.943,fov:82}},{id:"teaching",name:"第一教学楼",category:"教学科研",position:[-443,-546,91],yaw:-46.317,pitch:-24.08,fov:41,portrait:{position:[-425.174,-563.025,102.016],yaw:-44.317,pitch:-24.08,fov:83}},{id:"boguan",name:"第二教学楼",category:"教学科研",position:[-499,-559,76],yaw:-122.939,pitch:-25.103,fov:33,portrait:{fov:79,position:[-499,-559,76],yaw:-122.939,pitch:-24.103}},{id:"research",name:"第一科研楼",category:"教学科研",position:[-568,-286,113],yaw:-171.932,pitch:-26.272,fov:48,portrait:{position:[-564.079,-271.436,120.842],yaw:-165.932,pitch:-28.472,fov:84}},{id:"research-two",name:"第二科研楼",category:"教学科研",position:[-753,-529,114],yaw:61.049,pitch:-35.198,fov:42,portrait:{position:[-752,-565,136],yaw:47.582,pitch:-36.575,fov:79}},{id:"biology",name:"生物楼",category:"教学科研",position:[-737,-425,110],yaw:154.036,pitch:-26.938,fov:42,portrait:{position:[-742,-411,121],yaw:156.036,pitch:-26.938,fov:85}},{id:"taizhou",name:"台州楼",category:"教学科研",position:[-754,-697,99],yaw:35.882,pitch:-25.865,fov:42,portrait:{position:[-755,-729,128],yaw:28.706,pitch:-30.612,fov:81}},{id:"science",name:"理学院",category:"教学科研",position:[-395,-881,173],yaw:16.624,pitch:-30.168,fov:47,portrait:{position:[-380,-884,217],yaw:13.155,pitch:-39.871,fov:86}},{id:"business",name:"商学院",category:"教学科研",position:[-230,-608,91],yaw:13.518,pitch:-24.63,fov:52,portrait:{position:[-236,-636,123],yaw:12.148,pitch:-28.682,fov:87}},{id:"zhihua",name:"智华教学楼",category:"教学科研",position:[-380,-525,113],yaw:66.37,pitch:-27.022,fov:49,portrait:{position:[-405,-508,124],yaw:75.989,pitch:-26.046,fov:87}},{id:"center",name:"南科大中心",category:"校园地标",position:[-590,-456,150],yaw:37.067,pitch:-32.038,fov:43,portrait:{position:[-570,-475,161],yaw:29.982,pitch:-33.009,fov:83}},{id:"yidan",name:"一丹图书馆",category:"图书馆",position:[-466,-381,84],yaw:15.232,pitch:-26.813,fov:51,portrait:{position:[-445,-422,107],yaw:5.291,pitch:-26.247,fov:86}},{id:"sports-field",name:"风雨操场",category:"运动生活",position:[-350,80,159],yaw:151.255,pitch:-28.994,fov:46,portrait:{position:[-443,-159,189],yaw:77.652,pitch:-36.991,fov:77}},{id:"zhicheng",name:"湖畔宿舍区",category:"运动生活",position:[-270,-189,156],yaw:-32.425,pitch:-30.828,fov:48,portrait:{position:[-313,-237,191],yaw:-15.39,pitch:-35.921,fov:84}},{id:"halls",name:"学生宿舍区",category:"运动生活",position:[-247,-192,275],yaw:-11.736,pitch:-24.9,fov:47,portrait:{position:[-29,44,369],yaw:-70.8,pitch:-43,fov:78}},{id:"nexus",name:"涵泳图书馆",category:"图书馆",position:[-598.742,148.541,61.898],yaw:76.709,pitch:-24.393,fov:70,fixedLandscape:!0,portrait:{position:[-627.991,141.632,75.527],yaw:75.309,pitch:-24.593,fov:80}},{id:"eng",name:"工学院",category:"教学科研",position:[-852,-43,265],yaw:69.201,pitch:-44.601,fov:49,portrait:{position:[-850,-56,339],yaw:60.909,pitch:-53.033,fov:87}},{id:"research-north",name:"第三科研楼",category:"教学科研",position:[-734.162,189.853,117.125],yaw:24.965,pitch:-25.173,fov:70,fixedLandscape:!0,portrait:{position:[-774.652,102.883,162.212],yaw:23.465,pitch:-25.273,fov:78}},{id:"liyuan",name:"荔园",category:"运动生活",position:[-430,374,189],yaw:55.058,pitch:-29.415,fov:45,portrait:{position:[-441,415,229],yaw:60.076,pitch:-39.911,fov:71}},{id:"chuangyuan",name:"创园",category:"教学科研",position:[-226,197,222],yaw:27.565,pitch:-31.89,fov:44,portrait:{position:[-339,362,237],yaw:76.12,pitch:-37.962,fov:72}},{id:"huiyuan",name:"慧园",category:"教学科研",position:[-84,369,178],yaw:59.457,pitch:-32.152,fov:43,portrait:{position:[-148,370,220],yaw:67.543,pitch:-32.315,fov:77}},{id:"xinyuan",name:"欣园",category:"运动生活",position:[66,765,161],yaw:-35.742,pitch:-30.028,fov:40,portrait:{position:[86.229,736.891,181.017],yaw:-33.742,pitch:-32.028,fov:78}},{id:"stadium",name:"松禾体育场",category:"运动生活",position:[30,15,179],yaw:19.703,pitch:-41.864,fov:52,portrait:{position:[25.411,2.184,190.777],yaw:19.703,pitch:-40.864,fov:83}},{id:"runyang",name:"润杨体育馆",category:"运动生活",position:[57,217,98],yaw:111,pitch:-20.9,fov:42,portrait:{position:[35.846,224.284,109.155],yaw:111,pitch:-22.5,fov:85}},{id:"training",name:"综合训练馆",category:"运动生活",position:[49,96,99],yaw:74.5,pitch:-23.7,fov:34,portrait:{position:[40.361,93.604,103.431],yaw:76.5,pitch:-23.3,fov:78}},{id:"faculty",name:"教师公寓",category:"运动生活",position:[-183,-121,176],yaw:72.489,pitch:-30.678,fov:44,portrait:{position:[-201,-127,214],yaw:74.576,pitch:-36.237,fov:85}},{id:"experts",name:"专家公寓",category:"运动生活",position:[95,-265,117],yaw:-28.46,pitch:-24.442,fov:42,portrait:{position:[108.678,-290.233,131.149],yaw:-28.46,pitch:-24.242,fov:84}},{id:"baseball",name:"棒球场",category:"运动生活",position:[125.986,-310.621,111.453],yaw:-36.638,pitch:-49.065,fov:70,fixedLandscape:!0,portrait:{position:[158.398,-357.555,177.177],yaw:-37.838,pitch:-51.065,fov:87}},{id:"medical",name:"医学院",category:"教学科研",position:[255,-263,196],yaw:49.764,pitch:-30.02,fov:42,portrait:{position:[185,-260,240],yaw:57.106,pitch:-30.863,fov:81}},{id:"office",name:"办公楼",category:"教学科研",position:[-37,-294,93],yaw:-32.829,pitch:-21.546,fov:35,portrait:{position:[-12,-330,126],yaw:-33.486,pitch:-27.748,fov:75}},{id:"humanities",name:"人文社会科学学院",category:"教学科研",position:[12.113,-230.681,77.76],yaw:-138.877,pitch:-23.611,fov:70,fixedLandscape:!0,portrait:{position:[80.661,-156.728,127.818],yaw:-140.077,pitch:-23.411,fov:81}},{id:"hospital",name:"附属医院（校本部）",category:"校园地标",position:[158,-102,290],yaw:164.239,pitch:-38.022,fov:44,portrait:{position:[455,-229,334],yaw:-131.299,pitch:-48.215,fov:73}},{id:"convention",name:"南科大会议中心",category:"校园地标",position:[-504,-718,101],yaw:-144.615,pitch:-25.268,fov:40,portrait:{position:[-477,-670,129],yaw:-146.224,pitch:-23.355,fov:73}}];var Qm=window.CAMPUS_TIER==="standard",Xn=new URLSearchParams(location.search),jn=Xn.get("lang")==="en",ht=(e,t)=>jn?t:e;document.documentElement.lang=jn?"en":"zh-CN";var Xe=e=>document.getElementById(e),Hi=Xe("model"),tf={yidan:"yidan",lakeside:"zhicheng",stadium:"stadium",business:"business",engineering:"eng",canteen:"center",lynn:"lynn",teaching:"teaching",liyuan:"liyuan",innovation:"chuangyuan",xinyuan:"xinyuan"},Xr=Object.fromEntries(Object.entries(tf).map(([e,t])=>[t,e])),Zd=Xn.get("site")||"yidan",fn=window.parent!==window,nl=Hn.find(e=>e.id===(tf[Zd]||Zd))||Hn[18],e3=new URL("../",location.href),He=new Qn(()=>0),af="cf.flight.speed";function hn(e,t=!0){if(He.cruise=St(Math.round(Number(e)/2)*2||48,6,120),Xe("cruise").value=String(He.cruise),Xe("velocity").textContent=He.cruise+" m/s",t)try{localStorage.setItem(af,String(He.cruise))}catch{}}try{hn(Number(localStorage.getItem(af))||48,!1)}catch{hn(48,!1)}Xe("cruise").oninput=e=>hn(e.target.value);Xe("cruise").onchange=()=>_i();Xe("faster").onclick=()=>{hn(He.cruise+6),_i()};Xe("slower").onclick=()=>{hn(He.cruise-6),_i()};var vi=new Map,Ri,Wr=!1,Gi=!1,Mt="orbit",la,da,Pa,Ua,fa=nl,il=!1;var t3=0,Jd,i3=!1,un=Math.PI/180;var Pt=(e,t)=>{Xe(e).textContent!==t&&(Xe(e).textContent=t)},Tt=(e,t)=>Xe(e).hidden=!t,a3=()=>Math.round((He.yaw%360+360)%360),n3=window.location.href.includes("?")&&Xn.has("proof"),Wi=Number(Xn.get("time")??2);[0,1,2,3,4].includes(Wi)||(Wi=2);var r3=jn?["Dawn","Morning","Noon","Afternoon","Night"]:["黎明","清晨","正午","午后","夜晚"];var _i=()=>{Hi.focus({preventScroll:!0})},nf=(e,t={})=>parent.postMessage({product:"campus-walk",action:e,...t},"*");function Yn(e="close"){let t=Xr[fa.id]||"yidan";fn?nf(e,{site:t}):location.href=e3.href+(jn?"?lang=en":"")}function pn(){Pt("level",(Qm?ht("普通","Standard"):ht("完整","Full"))+" ▾"),Tt("level",Gi&&window.CAMPUS_PACKAGE!=="standard"),Tt("rate",Gi&&Mt==="fly"),Xe("cruise").setAttribute("aria-label",ht("飞行速度，米每秒","Flight speed in metres per second")),Xe("level").title=ht("更改清晰度","Change detail level"),Pt("orbit",ht("环绕建筑","Orbit")),Pt("fly",ht("自由飞行","Fly")),Pt("go",fn?ht("在此开店","Use site"):ht("试玩","Play")),Tt("go",!fn||!!Xr[fa.id]&&Mt==="orbit"&&Xn.get("editable")!=="0"),Pt("sun",r3[Wi]+" ▾"),Pt("details",ht("改编说明","Credits")),Pt("progress",ht("正在载入三维校园","Loading 3D campus")),Pt("sources",ht("素材来源与完整许可","Sources and license texts")),Pt("close",ht("继续探索","Continue")),Pt("forecast",fn?ht("回到建筑全貌与客流预测","Building and sales forecast"):ht("打开创业模拟器","Open simulator")),Xe("site").value=fa.id,document.body.classList.toggle("fly",Mt==="fly");for(let e of["orbit","fly"])Xe(e).classList.toggle("on",Mt===e),Xe(e).setAttribute("aria-pressed",String(Mt===e));Tt("move",Mt==="fly"),Tt("numbers",Gi),Tt("elev",!0),Pt("up",Mt==="fly"?"↑":"+"),Pt("down",Mt==="fly"?"↓":"−"),Xe("fix").title=ht("重置视角","Reset view"),Xe("exit").title=fn?ht("返回经营","Back to game"):ht("打开游戏","Open game"),Pt("how",ht("拖动画面环绕或转向，滚轮或双指缩放。WASD 和方向键都能前后左右移动。Enter 上升，Shift 下降。拖动滑杆或按 [ 和 ] 调速。手机左侧摇杆移动，右侧升降。","Drag to orbit or turn. Use WASD or the arrow keys to fly, Enter to climb and Shift to descend. Use the speed slider or [ and ]. On a phone use the left stick to move, the right buttons for altitude.")),Pt("license",ht("模型改编自 SUSTech Campus Walk，© 2026 原项目贡献者。模型采用 CC BY-NC 4.0，浏览器代码采用 Apache 2.0。本次非商业课堂改编增加建筑环绕、选址联动和分区加载。地理数据 © OpenStreetMap 贡献者。非官方重建，仅供体验。","Adapted from SUSTech Campus Walk © 2026 contributors. Model CC BY-NC 4.0. Code Apache 2.0. Noncommercial teaching adaptation with orbit controls, grouped streaming and café selection. © OpenStreetMap contributors. Unofficial reconstruction."))}function s3(e){clearTimeout(Jd),Pt("hint",e),Tt("hint",!0),Jd=setTimeout(()=>Tt("hint",!1),4300)}function rl(){s3(Mt==="orbit"?ht("拖动环绕建筑，双指或滚轮缩放","Drag to orbit. Pinch or scroll to zoom."):matchMedia("(pointer:coarse)").matches?ht("摇杆移动，右侧升降，拖动转向","Move with the stick, use arrows for height, drag to turn."):ht("WASD 或方向键移动，Enter 上升，Shift 下降，? 查看快捷键","WASD or arrows to fly. Enter to climb, Shift to descend. Press ? for shortcuts."))}function At(){!il&&!Wr&&(il=!0,requestAnimationFrame(o3))}function qn(){let e=Ua*un,t=Pa*un,i=da*Math.cos(t);He.x=la[0]-Math.sin(e)*i,He.z=la[2]+Math.cos(e)*i,He.y=Math.max(la[1]+Math.sin(t)*da,(Ri?Ri.floor(He.x,He.z,1500):0)+2),He.targetYaw=He.yaw=Ua,He.targetPitch=He.pitch=-Math.atan2(He.y-la[1],i)/un}function jr(e,t=!0){fa=e,Mt="orbit",He.clear(),vi.clear();let[i,a,n,r,s]=hl(e,innerWidth,innerHeight),o=e.id==="yidan"?[-453,-307,54]:Kd[e.id]||[-243,16,54],c=o[0]-i,l=-o[1]-n,d=e.id==="sky"?580:Math.max(12,Math.hypot(c,l)),f=e.id==="sky"?55:St(a+Math.tan(s*un)*d,o[2]-25,o[2]+3);la=[o[0],f,-o[1]],Ua=Math.atan2(c,-l)/un,Pa=St(Math.atan2(a-f,d)/un,6,78);let u=innerHeight>innerWidth?1.16:1.13;if(da=St(Math.hypot(d,a-f)*u,12,1450),He.fov=St(pl(e,innerWidth,innerHeight)*1.06,36,86),e.id==="yidan"){let m=innerWidth<innerHeight;la=[-453,52,307],da=m?Math.max(202,94*innerHeight/innerWidth):165,Pa=m?33:34,Ua=17,He.fov=m?82:56}He.light=Wi,qn(),pn(),At(),Gi&&t&&rl()}function rf(){if(Mt==="fly")return;let e=He.pose;Mt="fly",He.reset(e),He.light=Wi,pn(),rl(),At()}function o3(e){if(il=!1,!Ri||Wr)return;t3=e;let t=!1;Mt==="orbit"?qn():t=He.tick(e),t=!!(t||vi.size),Ri.render(t),Pt("numbers",a3()+"°    "+Math.round(He.y-27.55)+" m"),Pt("velocity",He.cruise+" m/s"),t&&At()}function Gn(e){Mt==="orbit"?(da=St(da*e,9,1460),qn()):He.fov=St(He.fov*e,26,88),At()}var $d=()=>{if(vi.size!==2)return 0;let[e,t]=Array.from(vi.values());return Math.hypot(e[0]-t[0],e[1]-t[1])};Hi.onpointerdown=e=>{_i(),!(vi.size>=2)&&(vi.set(e.pointerId,[e.clientX,e.clientY]),Hi.setPointerCapture(e.pointerId),Tt("hint",!1),At())};Hi.onpointermove=e=>{let t=vi.get(e.pointerId);if(!t)return;let i=$d();if(vi.set(e.pointerId,[e.clientX,e.clientY]),i){Gn(i/Math.max(1,$d()));return}let a=e.clientX-t[0],n=e.clientY-t[1];Mt==="orbit"?(Ua+=a*285/Math.max(440,innerWidth),Pa=St(Pa-n*141/innerHeight,4,85),qn()):He.aim(-a*.195,n*.171),At()};Hi.onpointerup=Hi.onpointercancel=Hi.onlostpointercapture=e=>{vi.delete(e.pointerId),At()};Hi.addEventListener("wheel",e=>{e.preventDefault(),Gn(Math.exp(St(e.deltaY*.0012,-.4,.4)))},{passive:!1});function sf(){He.forward=He.strafe=0,Xe("move").firstElementChild.nextElementSibling.style.transform="",At()}var ca=Xe("move"),Wn;function of(e){if(Wn!==e.pointerId)return;let t=ca.getBoundingClientRect(),i=e.clientX-t.x-t.width/2,a=e.clientY-t.y-t.height/2,n=1/Math.max(33,Math.hypot(i,a));He.strafe=i*n,He.forward=-a*n,ca.querySelector("i").style.transform="translate("+33*i*n+"px,"+33*a*n+"px)",At()}ca.onpointerdown=e=>{Wn=e.pointerId,ca.setPointerCapture(Wn),of(e)};ca.onpointermove=of;ca.onlostpointercapture=ca.onpointerup=ca.onpointercancel=e=>{Wn=null,sf()};for(let e of["up","down"]){let t=e==="up"?1:-1;Xe(e).onpointerdown=i=>{if(Mt==="orbit"){Gn(t===1?.76:1.3);return}Xe(e).setPointerCapture(i.pointerId),He.lift=t,At()},Xe(e).onpointerup=Xe(e).onpointercancel=Xe(e).onlostpointercapture=()=>{He.lift=0,At()}}var Ca=null,al=(0,ef.shortcuts)({english:()=>jn,context:()=>"flight",enter(){Yr(),Tt("hint",!1)},leave(){_i(),At()},details(){Tt("info",!0)}});Xe("help").title=ht("快捷键说明 (?)","Keyboard shortcuts (?)");Xe("help").setAttribute("aria-label",Xe("help").title);Xe("help").setAttribute("aria-keyshortcuts","F1 /");function Yr(){Wn=null,He.clear(),vi.clear(),sf()}window.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.altKey||e.metaKey)&&(!al.open&&(e.key==="?"||e.key==="？")&&Ca&&performance.now()-Ca.at<700&&(Mt=Ca.mode,He.reset(Ca.pose),pn(),At()),e.repeat||(Ca=null),!(Gi&&Xe("info").hidden&&Xe("initial").hidden&&al.handle(e)))){if(e.key==="Escape"){if(!Xe("info").hidden){Xe("close").click();return}if(!Xe("initial").hidden&&Gi){sl();return}Yn();return}if(!(!Gi||!Xe("info").hidden||!Xe("initial").hidden)&&!(e.target.tagName==="SELECT"||e.target===Xe("cruise")&&e.code.startsWith("Arrow"))&&!(e.target.tagName==="BUTTON"&&e.key==="Enter"&&e.target.matches(":focus-visible")&&Mt!=="fly")){if(e.code==="BracketLeft"||e.code==="BracketRight"){e.preventDefault(),hn(He.cruise+(e.code==="BracketLeft"?-6:6));return}if(e.key==="+"||e.key==="="){Gn(.85);return}if(e.key==="-"){Gn(1.16);return}ml.has(e.code)&&(!e.repeat&&(e.code==="ShiftLeft"||e.code==="ShiftRight")&&!He.keys.size&&!vi.size&&(Ca={at:performance.now(),mode:Mt,pose:He.pose}),e.preventDefault(),rf(),_i(),He.keys.add(e.code),Tt("hint",!1),At())}}});window.addEventListener("keyup",e=>{e.shiftKey||(Ca=null),He.keys.delete(e.code),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&!He.pressed("ShiftLeft","ShiftRight","KeyQ","KeyF","PageDown","KeyC")&&He.lift>=0&&(He.vy=Math.max(0,He.vy)),(e.code==="Enter"||e.code==="NumpadEnter")&&!He.pressed("Enter","NumpadEnter","KeyE","Space","PageUp","KeyR")&&He.lift<=0&&(He.vy=Math.min(0,He.vy)),At()});window.addEventListener("blur",Yr);window.addEventListener("resize",()=>{Ri?.resize(),At()});document.addEventListener("visibilitychange",()=>{Wr=document.hidden,Wr?Yr():At()});Xe("sun").onclick=()=>{Wi=(Wi+1)%5,He.light=Wi,pn(),At()};Xe("fix").onclick=()=>jr(fa);Xe("orbit").onclick=()=>jr(fa);Xe("fly").onclick=()=>{rf(),_i()};Xe("help").onclick=()=>al.show();Xe("close").onclick=()=>{Tt("info",!1),_i()};Xe("exit").onclick=()=>Yn();Xe("go").onclick=()=>Yn("place");Xe("forecast").onclick=()=>Yn("forecast");function sl(){Tt("initial",!1),Tt("head",!0),Tt("choice",!1),Tt("loading",!0),pn(),_i(),At()}function Qd(e){if(e===window.CAMPUS_TIER){sl();return}let t=new URL(location.href);t.searchParams.set("quality",e),t.searchParams.set("time",String(Wi)),t.searchParams.set("site",Xr[fa.id]||fa.id);let i={pose:He.pose,mode:Mt,fov:He.fov,aim:la,dist:da,polar:Pa,bearing:Ua};t.hash="return="+encodeURIComponent(JSON.stringify(i)),location.replace(t)}Xe("level").onclick=()=>{Yr(),Tt("initial",!0),Tt("choice",!0),Tt("loading",!1),Tt("head",!1),Xe("cancelPick").onclick=sl,Xe("standard").onclick=()=>Qd("standard"),Xe("fullDetail").onclick=()=>Qd("full")};Xe("site").onchange=e=>{jr(Hn.find(t=>t.id===e.target.value)),_i()};for(let e of Hn)Xe("site").add(new Option(qd(e.name),e.id));Xe("cover").src=window.POSTCARD[Xr[nl.id]||"yidan"];jr(nl,!1);n3&&(window.flight={rig:He,get scene(){return Ri},get mode(){return Mt},get ready(){return Gi}});(async()=>{if(Ri=await Yd(Hi,He,e=>Pt("percentage",e+"%"),At),He.floor=Ri.floor,Ri.resize(),Gi=!0,location.hash.startsWith("#return="))try{let e=JSON.parse(decodeURIComponent(location.hash.slice(8)));e.pose.length===5&&e.pose.concat(e.aim||[],[e.fov,e.bearing,e.polar,e.dist]).every(Number.isFinite)&&(He.fov=St(e.fov,26,88),Ua=e.bearing,Pa=St(e.polar,4,85),da=St(e.dist,9,1460),e.aim?.length===3&&(la=e.aim),e.mode==="fly"&&(Mt="fly",He.reset(e.pose))),history.replaceState(null,"",location.pathname+location.search)}catch{}for(let e of Xe("head").children)e.hidden=!1;Mt==="orbit"&&qn(),Ri.render(!1),At(),Tt("initial",!1),pn(),rl(),_i(),fn&&nf("ready"),document.documentElement.dataset.live="true"})().catch(e=>{console.error(e),i3=!0,Pt("progress",ht("三维校园暂时无法载入","3D campus unavailable")),Pt("percentage",ht("重试或查看建筑全貌","Retry or open the building view")),Xe("initial").style.pointerEvents="auto",Xe("loading").insertAdjacentHTML("beforeend",'<br><button id="again">'+ht("重试","Retry")+'</button> <button id="backup">'+ht("建筑全貌","Photo")+"</button>"),Xe("again").onclick=()=>location.reload(),Xe("backup").onclick=()=>Yn("forecast")});
