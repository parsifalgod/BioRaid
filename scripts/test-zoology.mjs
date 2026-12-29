import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {mockDB} from './mock-db.mjs';
import {mockZooBucket} from './mock-r2.mjs';
import site from '../worker/index.js';
const zoo=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json', import.meta.url)));
const db=mockDB(),BUCKET=mockZooBucket(),origin='https://bio.test';
const ids=new Set(),assets=new Set(),taxa=new Set();
const groups=['bird','skull','amphibian'];
for(const q of zoo){
 assert.ok(q.id&&!ids.has(q.id),`duplicate ID: ${q.id}`);ids.add(q.id);
 assert.ok(groups.includes(q.group)&&q.name&&q.latin&&q.explanation&&q.sources?.length&&q.images?.length,q.id);
 if(q.group!=='amphibian'&&!q.retired){assert.ok(!taxa.has(q.latin),'Repeated taxon '+q.latin);taxa.add(q.latin)}
 if(q.group==='bird')for(const field of ['traits','features'])assert.ok(q[field]?.length>=4&&q[field].some(x=>x.correct)&&q[field].some(x=>!x.correct),q.id+' '+field);
 for(const a of q.images){assert.match(a.file,/^[a-z0-9_-]+\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|avif)$/);assert.ok(a.credit&&a.license&&/^https:\/\//.test(a.url)&&a.view,q.id);assert.ok(statSync(new URL('../source/zoo-assets/'+a.file,import.meta.url)).size>2000);assets.add(a.file)}
 if(q.group==='skull'){
  assert.ok(q.formula&&q.diet&&q.dietOptions.includes(q.diet),q.id);
  for(const a of [q.formula.upper,q.formula.lower])assert.ok(Array.isArray(a)&&a.length===4&&a.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=6),q.id);
 }else assert.ok(q.order&&q.family&&q.genus&&q.species,q.id);
 for(const field of ['traits','features'])for(const x of q[field]??[])assert.ok(typeof x.label==='string'&&typeof x.correct==='boolean'&&x.explanation,q.id);
}
for(const group of groups)assert.ok(zoo.filter(q=>q.group===group).length>=6,`not enough ${group}`);
const request=async(path,{id='qa-user',body,originHeader=origin}={})=>{
 const headers={};if(id)headers['oai-authenticated-user-id']=id;
 if(body){headers.Origin=originHeader;headers['Content-Type']='application/json'}
 return await site.fetch(new Request(origin+path,{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined}),{DB:db,BUCKET});
};
const first=zoo[0],entry={id:'zoo-test-event-123',group:first.group,taskId:first.id,title:'specimen',mode:'practice',at:Date.now(),score:1,total:2,answers:{name:'example'},results:[{label:'Таксон',answer:'a',expected:'a',correct:true,explanation:'yes'},{label:'Признак',answer:'b',expected:'c',correct:false,explanation:'why'}]};
assert.equal((await request('/api/zoo-progress',{id:null})).status,401);
assert.equal((await request('/api/zoo-progress',{body:entry})).status,409);
await request('/api/register',{body:{name:'QA'}});await request('/api/register',{id:'qa-other',body:{name:'Other'}});
const before=(await(await request('/api/bootstrap')).json());
assert.equal((await request('/api/zoo-progress',{body:entry,originHeader:'https://other.example'})).status,403);
assert.equal((await request('/api/zoo-progress',{body:{...entry,score:2}})).status,400);
assert.equal((await request('/api/zoo-progress',{body:{...entry,taskId:'unknown'}})).status,400);
assert.equal((await request('/api/zoo-progress',{body:entry})).status,200);
assert.equal((await request('/api/zoo-progress',{body:entry})).status,200);
const history=(await(await request('/api/zoo-progress')).json()).history;
assert.equal(history.length,1);assert.equal(history[0].taskId,entry.taskId);assert.equal(history[0].score,1);
assert.equal((await(await request('/api/zoo-progress',{id:'qa-other'})).json()).history.length,0);
// An old mastered station remains visible after hundreds of attempts on another station.
const other=zoo.find(q=>q.id!==first.id);const otherEntry={...entry,group:other.group,taskId:other.id,id:'zoo-old-mastered',at:Date.now()-1000000,score:2,results:entry.results.map(r=>({...r,correct:true}))};
assert.equal((await request('/api/zoo-progress',{body:otherEntry})).status,200);
for(let i=0;i<202;i++)assert.equal((await request('/api/zoo-progress',{body:{...entry,id:`zoo-later-${i.toString().padStart(4,'0')}`,at:Date.now()-5000+i}})).status,200);
const restored=(await(await request('/api/zoo-progress')).json()).history;assert.equal(restored.length,201);assert.ok(restored.some(a=>a.id===otherEntry.id&&a.score===a.total));
const after=(await(await request('/api/bootstrap')).json());assert.deepEqual(before,after);
const report=(await(await request('/api/attempts?mode=zoology')).json());assert.equal(report.total,204);assert.equal(report.attempts[0].partsTotal,2);assert.equal(report.attempts[0].answer[1].correct,false);
assert.match(await(await request('/')).text(),/href="\/zoology"/);
assert.match(await(await request('/game')).text(),/href="\/zoology"/);
assert.match(await(await request('/zoology')).text(),/zoo-ui\.js/);
assert.equal((await request('/zoo-data.js')).status,200);
for(const file of assets){let response=await request('/zoo-assets/'+file);assert.equal(response.status,200);assert.match(response.headers.get('content-type'),/^image\//);assert.ok((await response.arrayBuffer()).byteLength>2000)}
assert.equal((await request('/zoo-assets/'+first.images[0].file,{id:null})).headers.get('Content-Type'),'text/html; charset=utf-8');
const migrated=[...assets].find(f=>f.endsWith('.avif'));if(migrated){const alias=await request('/zoo-assets/'+migrated.replace(/\.avif$/,'.webp'));assert.equal(alias.status,200);assert.equal(alias.headers.get('Content-Type'),'image/avif')}
console.log(`PASS: ${zoo.length} specimens, ${assets.size} photos, 3 groups, taxon/dental data, authenticated asset routes, validated idempotent submissions, independent account history and old snapshot intact.`);
