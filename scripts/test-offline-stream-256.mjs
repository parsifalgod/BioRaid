import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
// Run the exact test oracle installed in test.mjs against independent, tiny fixtures.
const testSource=readFileSync(new URL('./test.mjs',import.meta.url),'utf8');
const start=testSource.indexOf('const expectedTemplate='),end=testSource.indexOf('const offlineHome=',start);
assert(start>=0&&end>start);
const section=testSource.slice(start,end).replaceAll('import.meta.url','baseUrl');
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
const newOracle=new AsyncFunction('readFileSync','readdirSync','baseUrl','offline','assert','createHash',section+'\nreturn {expectedBytes,actualBytes};');
const baseUrl='file:///fixture/scripts/test.mjs';
function oldOracle(template,photos,order){
 // Historic exact replace inserts sorted JPG entries before the first script.
 return template.replace('<script>\n',()=>order.filter(f=>f.endsWith('.jpg')).sort().map(f=>'<script type="application/octet-stream" id="br-photo-'+f.slice(0,-4)+'">'+photos[f].toString('base64')+'</script>\n').join('')+'<script>\n');
}
function response(bytes,chunkSizes){
 let pos=0,n=0;return new Response(new ReadableStream({pull(controller){
  if(pos===bytes.length){controller.close();return}
  const end=Math.min(bytes.length,pos+chunkSizes[n++%chunkSizes.length]);controller.enqueue(bytes.subarray(pos,end));pos=end;
 }}));
}
function run(template,photos,order,actual,chunkSizes){
 const mockRead=(url,enc)=>{
  if(url.pathname==='/fixture/offline.html'){assert.equal(enc,'utf8');return template}
  const file=url.pathname.split('/').pop();assert(photos[file] instanceof Buffer);return photos[file];
 };
 const mockDir=url=>{assert.equal(url.pathname,'/fixture/source/histo/');return order.slice()};
 return newOracle(mockRead,mockDir,baseUrl,response(actual,chunkSizes),assert,createHash);
}
const fixtures=[
 {template:'<!doctype html>Русский текст 🧬<script>\nconst x=1;</script><script>\n二</script>конец',photos:{'h2.jpg':Buffer.from([0,255,1,2]),'h10.jpg':Buffer.from('abc'), 'not-jpg.txt':Buffer.from([10,11])},order:['h2.jpg','not-jpg.txt','h10.jpg']},
 {template:'<script>\n',photos:{},order:[]},
 {template:'заголовок<script>\n<script>\nконец',photos:{'h0.jpg':Buffer.alloc(0),'h1.jpg':Buffer.from([128,127,254,1,2])},order:['h1.jpg','h0.jpg']},
 {template:'<html>без фото<script>\nготово</script></html>',photos:{'h005.jpg':Buffer.from('строка'),'h100.jpg':Buffer.from([13,10,0])},order:['h100.jpg','h005.jpg']}
];
let n=0;
for(const f of fixtures){
 const expected=Buffer.from(oldOracle(f.template,f.photos,f.order),'utf8');
 for(const sizes of [[1],[2,3,7,5],[expected.length+1]]){
  assert.deepEqual(await run(f.template,f.photos,f.order,expected,sizes),{expectedBytes:expected.length,actualBytes:expected.length});n++;
 }
 const flipped=Buffer.from(expected);flipped[Math.floor(flipped.length/2)]^=1;
 await assert.rejects(run(f.template,f.photos,f.order,flipped,[2,11]),/byte-exact SHA256/);n++;
 await assert.rejects(run(f.template,f.photos,f.order,expected.subarray(0,-1),[5]),/byte length/);n++;
 const extended=Buffer.concat([expected,Buffer.from([0])]);
 await assert.rejects(run(f.template,f.photos,f.order,extended,[5]),/byte length/);n++;
}
const f=fixtures[0],expected=Buffer.from(oldOracle(f.template,f.photos,f.order),'utf8');
const rev=Buffer.from(f.template.replace('<script>\n',()=>f.order.filter(x=>x.endsWith('.jpg')).sort().reverse().map(x=>'<script type="application/octet-stream" id="br-photo-'+x.slice(0,-4)+'">'+f.photos[x].toString('base64')+'</script>\n').join('')+'<script>\n'),'utf8');
assert.equal(rev.length,expected.length);
await assert.rejects(run(f.template,f.photos,f.order,rev,[3]),/byte-exact SHA256/);n++;
await assert.rejects(run('no script marker',{},[],Buffer.from('no script marker'),[3]),/offlineSlot/);n++;
console.log('PASS offline stream oracle:',n,'exact old-concatenation vs streamed cases, Unicode split boundaries, sorted JPG order, same-length mutation, wrong order, truncation, extra byte and missing insertion marker.');
