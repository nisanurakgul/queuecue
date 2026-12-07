import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = process.cwd();
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8' };
createServer(async (req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const path = normalize(join(root, pathname === '/' ? 'index.html' : pathname.slice(1)));
  if (!path.startsWith(root)) { res.writeHead(403).end('Forbidden'); return; }
  try { const body=await readFile(path); res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(body); }
  catch { res.writeHead(404,{'Content-Type':'text/plain'}).end('Not found'); }
}).listen(Number(process.env.PORT||4173),()=>console.log(`QueueCue ready at http://localhost:${process.env.PORT||4173}`));
