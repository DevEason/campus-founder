import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
const dest='docs/campus/js/'
const plugin={name:'classroom',setup(b){
 b.onResolve({filter:/\.js\?v=/},a=>({path:path.resolve(a.resolveDir,a.path.split('?')[0])}))
 b.onLoad({filter:/[\\/]walk[\\/]public[\\/]js[\\/].*\.js$/},a=>{
   let code=fs.readFileSync(a.path,'utf8')
   if(code.includes('fetch('))code="import {assetFetch} from "+JSON.stringify(path.resolve("src/campus/load.js").replaceAll('\\','/'))+';\n'+code.replace(/\bfetch\(/g,'assetFetch(')
   code=code.replace('./decode-worker.js?v=42.1','./decode-worker.js')
   return {loader:'js',contents:code}
 })
}}
const common={bundle:true,minify:true,charset:'utf8',platform:'browser',target:'es2020',format:'esm',plugins:[plugin],legalComments:'inline',banner:{js:'/*! Classroom adaptation. SUSTech Campus Walk contributors, 2026. Viewer Apache 2.0. Modified for Campus Founder: building orbit, controls, game integration and tile streaming. See ../credits.txt. */'}}
fs.mkdirSync(dest,{recursive:true})
await build({...common,entryPoints:['src/campus/explore.js'],outfile:dest+'walk.js'})
await build({...common,entryPoints:['src/walk/public/js/decode-worker.js'],outfile:dest+'decode-worker.js'})

await build({...common,entryPoints:['src/campus/boot.js'],outfile:dest+'boot.js'})
const photos=Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync('src/art/photos.json','utf8'))).map(([k,v])=>[path.basename(k,'.jpg'),'../'+v]))
const config='window.POSTCARD='+JSON.stringify(photos)+';window.CAMPUS_PACKAGE="web";'
const page=fs.readFileSync('src/campus/view.html','utf8').replace(/^\uFEFF/,'').replace('/*CONFIG*/',()=>config).replace('/*BOOT*/',()=>fs.readFileSync(dest+'boot.js','utf8')).replace('/*QUALITY*/',()=>fs.readFileSync('src/shortcuts.css','utf8')+'\n'+fs.readFileSync('src/campus/quality.css','utf8').replace(/^\uFEFF/,''))
fs.writeFileSync('docs/campus/index.html',page)
