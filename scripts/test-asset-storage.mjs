import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {mockZooBucket} from './mock-r2.mjs';
import site from '../worker/index.js';
const zoo=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json', import.meta.url)));
const files=[...new Set(zoo.flatMap(q=>q.images.map(a=>a.file)))];
const contents=new Map(files.map(f=>[f,readFileSync(new URL('../source/zoo-assets/'+f,import.meta.url))]));
const BUCKET=mockZooBucket();
const req=async(path,{id='tester',body,origin='https://bio.test'}={})=>{
 let headers={};if(id)headers['oai-authenticated-user-id']=id;
 if(body!==undefined){headers.Origin=origin;headers['Content-Type']='application/json'}
 return site.fetch(new Request('https://bio.test'+path,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:JSON.stringify(body)}),{BUCKET});
};
// Platform dispatch rejects unauthenticated public requests; service auth has no visitor identity.
assert.equal((await req('/api/asset-maintenance',{origin:'https://other.test',body:{start:0}})).status,403);
assert.equal((await req('/api/asset-maintenance',{body:{start:-1}})).status,400);
const first=files[0],source=contents.get(first);
assert.deepEqual(Buffer.from(await(await req('/zoo-assets/'+first)).arrayBuffer()),source,'served R2 object matches source');
let start=0;
while(start<files.length){const r=await req('/api/asset-maintenance',{id:null,body:{start}});assert.equal(r.status,200);const j=await r.json();assert.equal(j.total,files.length);assert.equal(j.verified,j.next-start);start=j.next}
for(const [f,data] of contents){
 const key='zoo/'+createHash('sha256').update(data).digest('hex');
 assert.deepEqual(Buffer.from(await(await BUCKET.get(key)).arrayBuffer()),data);
 assert.deepEqual(Buffer.from(await(await req('/zoo-assets/'+f)).arrayBuffer()),data);
}
assert.equal((await req('/api/asset-maintenance',{body:{start:0}})).status,200);
console.log('PASS: private R2 asset manifest, integrity checks, original assets served byte-for-byte, read-only service verification.');
