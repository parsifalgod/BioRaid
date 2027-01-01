import fs from 'node:fs';import vm from 'node:vm';
import assert from 'node:assert/strict';
import site from '../worker/index.js';
import {mockDB} from './mock-db.mjs';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+a.length);if(i<0||j<0)throw Error(a);return h.slice(i,j)};
const code=[clip('const data22=',';\n')+';',clip('const range=n=>',';')+';',clip('function numeric(s){',"document.addEventListener('submit',e=>"),clip('const valences=','function standard(id)'),clip('function matrix(g){','let edit;'),clip('const molCache22=','function realText22(s){'),'({data22,parseMol22,checkFlow22})'].join('\n');
const {data22,parseMol22,checkFlow22}=vm.runInNewContext(code);
function makeDraft(q){
 const fields={},units={},net={nodes:[],edges:[],next:1};
 for(let [i,f] of (q.fields||[]).entries()){
  fields[i]=f.type==='point'?f.regions[0][0]:f.type==='curve'?f.answer.map(String):f.accept?f.accept[0]:f.answer!==undefined?f.answer:String([f.value].flat()[0]);
  if(f.unit)units[i]=f.unit;
 }
 const sol=q.networks?.[0];
 if(sol){
 const map={};
 for(let [key,n] of Object.entries(sol.nodes)){
  const id=net.next++;map[key]=id;
  const ref=typeof n==='string'?n:n.ref;
  const mol=data22.molecules[ref],g=parseMol22(mol.smiles[0]);g.a.forEach((v,j)=>Object.assign(v,{x:40+(j%5)*60,y:40+Math.floor(j/5)*55}));net.nodes.push({id,kind:'mol',mode:'draw',name:'',g,x:55+(id%3)*115,y:42+83*Math.floor(id/3)});
 }
 for(let step of sol.steps){
  const id=net.next++;net.nodes.push({id,kind:'rx',left:[step.left].flat()[0]||'',right:[step.right].flat()[0]||'',x:55+(id%3)*115,y:42+83*Math.floor(id/3)});
  for(const [a,n] of Object.entries(step.in))net.edges.push({a:map[a],b:id,n:String(n)});
  for(const [b,n] of Object.entries(step.out))net.edges.push({a:id,b:map[b],n:String(n)});
 }
 if(!checkFlow22(q,net).ok)throw Error(q.id);
 }
 return {fields,units,net,checked:true,lastSubmission:JSON.stringify([fields,units,q.networks?net:null]),lastGrade:{total:(q.fields||[]).length+(q.networks?1:0),correct:(q.fields||[]).length+(q.networks?1:0)},assist:{hint:false,solution:false}};
}
const drafts=Object.fromEntries(data22.tasks.map(q=>[q.id,makeDraft(q)]));
const largest=Object.keys(drafts).sort((a,b)=>JSON.stringify(drafts[b]).length-JSON.stringify(drafts[a]).length).slice(0,83);
const ids=Object.keys(drafts),now=Date.now();
const s={run:{qid:0,hp:5,max:5,enemy:3,atp:2,stage:0,streak:1,right:1,total:1,route:[0,1,6],history:[0],selected:[0],removed:[],options:['a','b']},stats:{wins:0,cleared:0,top:1,mastered:0,seen:{0:{all:1,right:1}},errors:[]},
practicum:{done:Object.fromEntries(ids.map(id=>[id,true])),drafts,attempts:Object.fromEntries(ids.map(id=>[id,5])),journal28:Object.fromEntries(data22.tasks.map(q=>[q.id,{id:q.id,topic:q.topic,tries:5,errors:3,parts:[0],fixed:true,recall:true,time:now}])),recallDrafts31:structuredClone(drafts),spacing31:Object.fromEntries(ids.map(id=>[id,{step:5,due:now+30*86400000,last:now}])),pins31:Object.fromEntries(ids.map(id=>[id,now])),exam28:{format100:true,tfBank95:true,tfBank98:true,ids:largest,drafts:Object.fromEntries(largest.map(id=>[id,structuredClone(drafts[id])])),saved:Object.fromEntries(largest.map(id=>[id,true])),flagged:{},track:'',goalMin:180,startedAt:now-600000,finishedAt:now,selection73:Object.fromEntries(largest.map(id=>[id,{id,index:0,part:1,referenceIndices:[]}])),results:Object.fromEntries(largest.map(id=>[id,{total:drafts[id].lastGrade.total,correct:drafts[id].lastGrade.correct,errors:[],olymp73:{part:1,score:1,max:1}}]))}}};
console.log('regular drafts',Buffer.byteLength(JSON.stringify(drafts)),'all snapshot bytes',Buffer.byteLength(JSON.stringify(s)));
// Simulate 20 archived tests alongside fully solved/recalled bank, not a real user.
s.practicum.examHistory31=Array.from({length:20},(_,i)=>({id:'synthetic-'+i,sessionId:'synthetic-'+i,track:'',startedAt:now-86400000*(i+1)-600000,finishedAt:now-86400000*(i+1),goalMin:30,rows:largest.map(id=>({id,total:drafts[id].lastGrade.total,correct:drafts[id].lastGrade.correct,olymp73:{part:1,score:1,max:1}}))}));
const DB=mockDB(),origin='https://bioraid.test';
async function req(path,id='stress-test-user',body){
 const r=await site.fetch(new Request(origin+path,{method:body?'POST':'GET',headers:{'oai-authenticated-user-id':id,...(body?{'Content-Type':'application/json','Origin':origin}:{})},body:body?JSON.stringify(body):undefined}),{DB});
 return {status:r.status,body:await r.json()}
}
const serialized=JSON.stringify(s);const snapshotBytes=Buffer.byteLength(serialized);assert(snapshotBytes<2200000,'Complete logical snapshot must fit current save limit');
await req('/api/register','stress-test-user',{name:'Synthetic'});
await req('/api/register','stress-other',{name:'Synthetic other'});
const events=data22.tasks.slice(0,75).map((q,i)=>({id:'synthetic-attempt-'+String(i).padStart(3,'0'),at:now,mode:'practice',taskId:q.id,topic:q.topic,title:q.title,prompt:q.text,answer:drafts[q.id],expected:q.fields?.map(f=>f.answer??f.value??f.accept)||[],correct:true,partsTotal:drafts[q.id].lastGrade.total,partsCorrect:drafts[q.id].lastGrade.correct,errors:[],explanation:q.why}));
const packet={expectedRev:0,nonce:'synthetic-sync-001',save:s,events};
const packetBytes=Buffer.byteLength(JSON.stringify(packet));assert(packetBytes<2600000,'Complete logical snapshot and queued attempts must fit packet limit');
const first=await req('/api/sync','stress-test-user',packet);assert.equal(first.status,200);assert.equal(first.body.revision,1);
assert.equal((await req('/api/sync','stress-test-user',packet)).body.revision,1);
const pro=(await req('/api/progress')).body;assert.equal(pro.totals.attempts,75);assert.equal(pro.metrics.practiceDone,data22.tasks.length);
assert.equal(JSON.stringify((await req('/api/bootstrap')).body.snapshot),serialized);
assert.equal((await req('/api/bootstrap','stress-other')).body.snapshot,null);
assert.equal((await req('/api/progress','stress-other')).body.totals.attempts,0);
const backup=(await req('/api/backup')).body;assert.equal(JSON.stringify(backup.snapshot),serialized);
assert.equal((await req('/api/import','stress-other',{snapshot:backup.snapshot})).status,200);
assert.equal(JSON.stringify((await req('/api/bootstrap','stress-other')).body.snapshot),serialized);
assert.equal((await req('/api/progress','stress-other')).body.totals.attempts,0,'legacy import must not invent events');
assert.equal((await req('/api/import','stress-test-user',{snapshot:backup.snapshot})).status,409);
assert.equal((await req('/api/sync','stress-test-user',{...packet,nonce:'synthetic-stale-002'})).status,409);
console.log('PASS: full bank + all recall drafts + 83 large exam tasks + 20 full histories =',snapshotBytes,'bytes; 75 event sync packet =',packetBytes,'bytes; backup/import, isolation and nonce replay verified.');

// A snapshot above the old capacity, including a separate event packet, survives exact round-trip.
const large=snapshotBytes<1549900?JSON.parse(serialized):{run:s.run,stats:s.stats,practicum:{done:{},attempts:{},drafts:{dna1:{}}}};
large.practicum.drafts.dna1.extra='x'.repeat(1550000-Buffer.byteLength(JSON.stringify(large)));
const largeJson=JSON.stringify(large);
assert.ok(Buffer.byteLength(largeJson)>1500000&&Buffer.byteLength(largeJson)<1650000);
const largePacket={...packet,expectedRev:1,nonce:'large-sync-003',save:large,events:[]};
assert.equal((await req('/api/sync','stress-test-user',largePacket)).status,200);
assert.equal(JSON.stringify((await req('/api/bootstrap')).body.snapshot),largeJson);
assert.equal(JSON.stringify((await req('/api/backup')).body.snapshot),largeJson);
await req('/api/register','stress-large-import',{name:'Large synthetic import'});
assert.equal((await req('/api/import','stress-large-import',{snapshot:large})).status,200);
assert.equal(JSON.stringify((await req('/api/bootstrap','stress-large-import')).body.snapshot),largeJson);
assert.equal((await req('/api/import','stress-test-user',{snapshot:large})).status,409);
assert.equal((await req('/api/progress')).body.totals.attempts,75);
// A logical snapshot above the physical D1 row limit is packed transparently.
const compressed=JSON.parse(largeJson);compressed.practicum.drafts.dna1.extra+='z'.repeat(540000);
const compressedJson=JSON.stringify(compressed),logicalBytes=Buffer.byteLength(compressedJson);
assert(logicalBytes>2000000&&logicalBytes<2200000);
const compressedPacket={...largePacket,expectedRev:2,nonce:'compressed-sync-004',save:compressed};
assert.equal((await req('/api/sync','stress-test-user',compressedPacket)).status,200);
const stored=DB.raw.prepare('SELECT snapshot FROM profiles WHERE user_id=?').get('stress-test-user').snapshot;
assert(stored.startsWith('gz1:'));assert(Buffer.byteLength(stored)<1650000);
assert.equal(JSON.stringify((await req('/api/bootstrap')).body.snapshot),compressedJson);
assert.equal(JSON.stringify((await req('/api/backup')).body.snapshot),compressedJson);
assert.equal((await req('/api/sync','stress-test-user',compressedPacket)).body.revision,3);
await req('/api/register','stress-compressed-import',{name:'Compressed import'});
assert.equal((await req('/api/import','stress-compressed-import',{snapshot:compressed})).status,200);
assert.equal(JSON.stringify((await req('/api/bootstrap','stress-compressed-import')).body.snapshot),compressedJson);
assert.equal((await req('/api/progress','stress-compressed-import')).body.metrics.practiceDone,Object.keys(compressed.practicum.done).length);
assert.equal((await req('/api/progress','stress-compressed-import')).body.totals.attempts,0);
assert.equal((await req('/api/import','stress-test-user',{snapshot:compressed})).status,409);
// An old-format smaller profile is still raw JSON and remains readable.
assert(!DB.raw.prepare('SELECT snapshot FROM profiles WHERE user_id=?').get('stress-large-import').snapshot.startsWith('gz1:'));
const oversized=JSON.parse(compressedJson);oversized.practicum.drafts.dna1.extra+='y'.repeat(140000);
assert.equal((await req('/api/sync','stress-test-user',{...compressedPacket,expectedRev:3,nonce:'oversized-sync-005',save:oversized})).status,413);
await req('/api/register','stress-oversized-import',{name:'Oversized synthetic import'});
assert.equal((await req('/api/import','stress-oversized-import',{snapshot:oversized})).status,413);
assert.equal((await req('/api/bootstrap','stress-oversized-import')).body.snapshot,null);
// Body limit is independent of valid snapshot/event limits.
assert.equal((await req('/api/sync','stress-test-user',{...compressedPacket,expectedRev:3,nonce:'oversized-packet-006',pad:'x'.repeat(600000)})).status,413);
assert.equal(JSON.stringify((await req('/api/bootstrap')).body.snapshot),compressedJson);
assert.equal((await req('/api/progress')).body.profile.revision,3);
assert.equal((await req('/api/progress')).body.totals.attempts,75);
// High-entropy data that won't fit safely even compressed must decline, not overwrite.
let seed=12345678;const hex=Buffer.alloc(1450000);
for(let j=0;j<hex.length;j++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;hex[j]=seed&255}
// An independent high-entropy snapshot exceeds the encoded storage cap.
const entropySave={run:s.run,stats:s.stats,practicum:{done:{},attempts:{},drafts:{dna1:{extra:hex.toString('base64')}}}};
assert(Buffer.byteLength(JSON.stringify(entropySave))<2200000);
assert.equal((await req('/api/sync','stress-test-user',{...compressedPacket,expectedRev:3,nonce:'large-entropy-007',save:entropySave})).status,413);
assert.equal(JSON.stringify((await req('/api/bootstrap')).body.snapshot),compressedJson);
console.log('PASS: logical snapshot',logicalBytes,'bytes compressed to',Buffer.byteLength(stored),'bytes; raw legacy compatibility, exact bootstrap/backup/import, size limits and idempotent CAS.');
