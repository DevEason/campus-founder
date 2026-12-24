import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {build} from 'esbuild'
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').replaceAll('\r','')
const inline=(buf,mime)=>'data:'+mime+';base64,'+buf.toString('base64')
const bytes=name=>fs.readFileSync('src/art/'+name)
const font=n=>inline(bytes(n+'.woff2'),'font/woff2')
const root='https://deveason.github.io/campus-founder/'
const options={bundle:true,write:false,format:'iife',target:'es2020',minify:true,legalComments:'inline',charset:'utf8'}
const modelJS=(await build({...options,stdin:{contents:'import {theatre} from "./set3d";window.FounderTheatre=theatre;',resolveDir:process.cwd()+'/src/stage'}})).outputFiles[0].text
const html=read('src/unified/hud.html').replace('__read__',read('src/unified/evidence.html')).replace('__url__',root)
 .replaceAll('__qr__',inline(bytes('qr.png'),'image/png'))
 .replace('<div id="shadow"></div>', '<div id="stand"><div id="shadow"></div>').replace('<canvas id="cartoon" hidden></canvas>','<canvas id="cartoon" hidden></canvas></div>')
const css=read('src/shortcuts.css')+'\n'+read('src/unified/theme.css').replace('__fred__',font('fredoka')).replace('__dm__',font('dm-sans'))
const hooks=read('src/stage/camera-hook.js').replace('__ROOT__',root)
const bridge=read('src/preview/studio.js').replace("syncLocale(getStorageSync('campus.founder.lang'))","syncLocale(getStorageSync('campus.founder.lang')||(innerWidth>=1000&&innerWidth>innerHeight?'en':'zh'))")
 .replace(" live=true\n", " live=true\n"+hooks+"\nrequire('../unified/guide.js').connect(page._engine,{qa,stage,opts,RESOURCES,NOTICES,translate,modal,release,touches,assets:GUIDE_ASSETS})\n")
 .replace('/*APP*/',"require('../wx/miniprogram/pages/home/home.js')")
if(!bridge.includes('GUIDE_ASSETS'))throw Error('bridge')
const code=(await build({...options,stdin:{contents:bridge,resolveDir:process.cwd()+'/src/preview'}})).outputFiles[0].text
const remote=new Map()
const dir='docs/inmap'
fs.mkdirSync(dir,{recursive:true})
fs.mkdirSync('release',{recursive:true})
for(const offline of [false,true]){
 const asset=(data,mime)=>{
   if(offline)return inline(data,mime)
   const name=createHash('sha256').update(data).digest('hex').slice(0,16)+'.'+({'image/png':'png','image/webp':'webp','text/javascript':'js'}[mime])
   remote.set(name,data)
   return './inmap/'+name
 }
 const source=read('src/index.html'),resources=JSON.parse(read('src/art/photos.json'))
 for(const name of ['atlas','booth','boothEn','chain','chainEn','rent','rentEn','signs','signsEn'])resources['/art/'+name+'.png']=inline(bytes(name+'.png'),'image/png')
 if(offline)for(const [k,v] of Object.entries(resources))if(k.endsWith('.jpg'))resources[k]=inline(fs.readFileSync('docs/'+v),'image/jpeg')
 const payload={root,links:JSON.parse(read('src/art/links.json')),hero:[0,1,2,3,4].map(n=>asset(bytes('cartoon'+n+'.webp'),'image/webp')),
   poster:asset(bytes('poster.webp'),'image/webp'),excerpt:asset(bytes('excerpt.png'),'image/png'),clips:Array.from({length:19},(_,n)=>asset(bytes('step'+n+'.webp'),'image/webp')),
   series:offline?'':asset(Buffer.from(modelJS),'text/javascript')}
 const bundle='const GUIDE_ASSETS='+JSON.stringify(payload)+';\n'+(offline?modelJS:'')+'\n'+code
 const notices=['three-LICENSE.txt','dm-sans-LICENSE.txt','fredoka-LICENSE.txt'].map(n=>read('licenses/'+n)).join('\n')
 const body=source.replace('/*resources*/',()=>JSON.stringify(resources)).replace('/*notices*/',()=>read('src/credits.json')).replace('/*studio*/',()=>bundle.replace(/<\/script/gi,'<\\/script'))
  .replace('</style>',()=>css+'\n#start,#fault{z-index:49}#stand>*{position:absolute;inset:0;width:100%;height:100%}#stand #shadow{inset:68% auto auto 15%;width:73%;height:19%}#stand #cartoon,#stand #still{pointer-events:none}#one.dimmed #tools,#one.dimmed #timeleft{display:none}#stand{filter:drop-shadow(0 5px 6px #3d201014)}</style>')
  .replace('</main>',()=>'</main>\n'+html+'<aside hidden id="licenses">'+notices.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</aside>\n')
  .replace("script-src 'unsafe-inline';",offline?"script-src 'unsafe-inline';":"script-src 'self' 'unsafe-inline';")
  .replace("<title>",'<meta name="founder" content="campus-2"><title>')
 if(/wx[0-9a-f]{16}\b|AppSecret|[Pp]rivate\.config\.json|<iframe|Speaker notes|tcloudbaseapp|英文提词/i.test(body))throw Error('Check input files')
 fs.writeFileSync(offline?'release/Campus-Founder.html':'docs/index.html',body)
 console.log(offline?'local':'web',Buffer.byteLength(body))
}
for(const [name,data] of remote)fs.writeFileSync(dir+'/'+name,data)
for(const n of fs.readdirSync(dir))if(/^[0-9a-f]{16}\.(webp|png|js)$/.test(n)&&!remote.has(n))fs.unlinkSync(dir+'/'+n)
