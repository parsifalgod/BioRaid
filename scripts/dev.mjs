import {createServer} from 'node:http';
import site from '../worker/index.js';
import {mockDB} from './mock-db.mjs';
import {mockZooBucket} from './mock-r2.mjs';
const DB=mockDB(),BUCKET=mockZooBucket();
const port=Number(process.env.PORT||3000);
createServer(async(req,res)=>{
 try{
  const chunks=[];for await(const c of req)chunks.push(c);
  const h=new Headers(req.headers);
  h.set('oai-authenticated-user-id','local-preview-test-user'); // Only this local dev adapter; never deployed.
  const origin=h.get('origin')||'http://'+(req.headers.host||'localhost:'+port);
  const r=await site.fetch(new Request(new URL(req.url,origin),{method:req.method,headers:h,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks)}),{DB,BUCKET});
  res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));
 }catch(e){res.writeHead(500);res.end('Preview error '+e.message)}
}).listen(port,'0.0.0.0',()=>console.log('Preview listening on '+port));
