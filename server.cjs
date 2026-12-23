// Serve only this distribution's static files, only to this computer.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process')
const dir=fs.realpathSync(path.join(__dirname,'docs'))
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json'}
const server=http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)||req.headers.host!=='127.0.0.1:'+server.address().port){res.writeHead(403).end();return}
 try{
   const rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1/').pathname)
   const file=fs.realpathSync(path.resolve(dir,'.'+rel+(rel.endsWith('/')?'index.html':'')))
   if(!file.startsWith(dir+path.sep)||!fs.statSync(file).isFile())throw Error()
   res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':fs.statSync(file).size,'X-Content-Type-Options':'nosniff'})
   if(req.method==='HEAD')res.end()
   else fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
 }catch{res.writeHead(404).end()}
})
server.listen(0,'127.0.0.1',()=>{
 const u='http://127.0.0.1:'+server.address().port+'/'
 console.log('Campus Founder   '+u+'\nKeep this window open. Press Ctrl+C to stop.')
 if(process.argv.includes('--open')){
  const proc=process.platform==='win32'?['rundll32.exe','url.dll,FileProtocolHandler',u]:[process.platform==='darwin'?'open':'xdg-open',u]
  spawn(proc.shift(),proc,{windowsHide:true,stdio:'ignore'}).on('error',()=>console.log(u))
 }
})
