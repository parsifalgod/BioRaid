import assert from 'node:assert/strict';import fs from 'node:fs';import {createHash} from 'node:crypto';import site from '../worker/index.js';import {mockZooBucket} from './mock-r2.mjs';
const source=new URL('../source/histo/',import.meta.url),files=fs.readdirSync(source).filter(x=>x.endsWith('.jpg')).sort();
const BUCKET=mockZooBucket();
const req=async(start)=>site.fetch(new Request('https://bio.test/api/histo-maintenance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({start})}),{BUCKET});
let start=0;
while(start<files.length){const r=await req(start);assert.equal(r.status,200);const j=await r.json();assert.equal(j.total,files.length);start=j.next}
for(const f of files){const b=fs.readFileSync(new URL(f,source));const key='histo/'+createHash('sha256').update(b).digest('hex');assert.deepEqual(Buffer.from(await(await BUCKET.get(key)).arrayBuffer()),b)}
assert.equal((await req(0)).status,200);
console.log('PASS: all',files.length,'microscopy originals read byte-for-byte from private object storage, idempotent verification.');
