// سيرفر محلي بسيط بيحاكي Cloudflare Pages (clean URLs) — للتجربة بس
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ico':'image/vnd.microsoft.icon','.webmanifest':'application/manifest+json'};
createServer(async (req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  if(p==='/') p='/index.html';
  else if(!existsSync('.'+p) && existsSync('.'+p+'.html')) p=p+'.html';
  const f='.'+p;
  if(!existsSync(f)){res.writeHead(404,{'content-type':'text/html'});res.end('<h1>404</h1>');return;}
  const body=await readFile(f);
  const ext=f.slice(f.lastIndexOf('.'));
  res.writeHead(200,{'content-type':types[ext]||'application/octet-stream'});
  res.end(body);
}).listen(8099,()=>console.log('8099'));
