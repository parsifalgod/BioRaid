import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import site from '../worker/index.js';
import {mockDB} from './mock-db.mjs';
import {mockZooBucket} from './mock-r2.mjs';
const DB=mockDB(),BUCKET=mockZooBucket(),origin='https://bioraid.test';
async function req(path,{id='user-A',body,orig=origin}={}){
 const h=body?{'Content-Type':'application/json','Origin':orig}:{};if(id)h['oai-authenticated-user-id']=id;
 const r=await site.fetch(new Request(origin+path,{method:body?'POST':'GET',headers:h,body:body?JSON.stringify(body):undefined}),{DB,BUCKET});
 return {status:r.status,body:await r.json()};
}
const pairs=JSON.parse(readFileSync(new URL('../source/zoo-contrasts.json',import.meta.url),'utf8'));
const zoo=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json',import.meta.url),'utf8'));
assert.equal(pairs.length,59);assert.equal(pairs.reduce((n,q)=>n+q.questions.length,0),171);
assert.deepEqual(pairs.filter(q=>q.historicalPhotoReference).map(q=>q.id),["skull-contrast-05", "skull-contrast-09", "skull-contrast-wave27-09", "skull-contrast-wave27-10", "skull-contrast-wave31-03"]);
assert.equal(pairs.filter(q=>q.group==='bird').length,31);assert.equal(pairs.filter(q=>q.group==='skull').length,23);assert.equal(pairs.filter(q=>q.group==='amphibian').length,5);
for(const q of pairs){
 assert.equal(q.stationIds.length,2);assert.equal(q.photos.length,2);assert.equal(q.photoSets.length,2);
 for(let i=0;i<2;i++){const s=zoo.find(x=>x.id===q.stationIds[i]);assert(s&&(!s.retired||(q.historicalPhotoReference===true&&s.legacyRoundSafe===true))&&s.group===q.group);assert.equal(q.photos[i],q.photoSets[i][0]);assert(q.photoSets[i].every(f=>s.images.some(x=>x.file===f)));}
 for(const f of q.questions){assert(Number.isInteger(f.answer)&&f.answer>=0&&f.answer<f.options.length&&f.explanation);}
}
assert.equal((await req('/api/zoo-contrast',{id:null})).status,401);
assert.equal((await req('/api/zoo-contrast')).status,409);
for(const id of ['user-A','user-B'])assert.equal((await req('/api/register',{id,body:{name:id}})).status,200);
const q=pairs[0],now=Date.now(),answers=q.questions.map(f=>f.answer);
const event={id:'contrast-answer-0001',at:now,taskId:q.id,answers,scope:'user-A'};
const before=(await req('/api/progress')).body;
assert.equal(before.contrast.total,pairs.length);assert.equal(before.contrast.attempts,0);assert.equal(before.zoology.attempts,0);
assert.equal((await req('/api/zoo-contrast',{body:event,orig:'https://evil.test'})).status,403);
assert.equal((await req('/api/zoo-contrast',{body:{...event,scope:'user-B'}})).status,409);
for(const bad of [{answers:[]},{answers:[null,...answers.slice(1)]},{answers:[-1,...answers.slice(1)]},{answers:['0',...answers.slice(1)]},{taskId:'unknown'}])assert.equal((await req('/api/zoo-contrast',{body:{...event,...bad}})).status,400);
const first=await req('/api/zoo-contrast',{body:event});assert.equal(first.body.attempt.score,answers.length);assert.equal(first.body.scope,'user-A');
assert.deepEqual((await req('/api/zoo-contrast',{body:event})).body,first.body);
assert.equal((await req('/api/zoo-contrast',{body:{...event,answers:answers.map((a,i)=>i===0?(a+1)%q.questions[0].options.length:a)}})).status,409);
const wrong={...event,id:'contrast-answer-0002',at:now+1,answers:answers.map((a,i)=>i===0?(a+1)%q.questions[0].options.length:a)};
assert.equal((await req('/api/zoo-contrast',{body:wrong})).body.attempt.score,answers.length-1);
const result=(await req('/api/progress')).body;
assert.equal(result.contrast.total,pairs.length);assert.equal(result.contrast.mastered,0);assert.equal(result.contrast.attempts,2);assert.equal(result.zoology.attempts,0);assert.equal(result.totals.attempts,2);
assert.equal(result.learning.latestWrong[0].mode,'contrast');assert.equal(result.metrics.practiceDone,0);
assert.equal((await req('/api/zoo-progress')).body.history.length,0);
const own=(await req('/api/zoo-contrast')).body;assert.equal(own.scope,'user-A');assert.equal(own.history.length,2);assert.deepEqual(own.history[0].answers,wrong.answers);
assert.equal((await req('/api/zoo-contrast',{id:'user-B'})).body.history.length,0);
assert.equal((await req('/api/attempts?mode=contrast')).body.total,2);
const mcpBody={jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'bioraid_attempts',arguments:{mode:'contrast'}}};
const mcp=(await req('/mcp',{body:mcpBody})).body;assert.equal(JSON.parse(mcp.result.content[0].text).total,2);
// Amphibian contrast is graded server-side and must not credit the original stations.
const amph=pairs.find(x=>x.group==='amphibian'),amphAns=amph.questions.map(f=>f.answer),amphEvent={id:'contrast-amph-0001',at:now+2,taskId:amph.id,answers:amphAns,scope:'user-A'};
const amphFirst=await req('/api/zoo-contrast',{body:amphEvent});assert.equal(amphFirst.status,200);assert.equal(amphFirst.body.attempt.score,3);assert.equal(amphFirst.body.attempt.total,3);
assert.deepEqual((await req('/api/zoo-contrast',{body:amphEvent})).body,amphFirst.body);
assert.equal((await req('/api/zoo-contrast',{body:{...amphEvent,answers:[0,0,9]}})).status,400);
const amphProgress=(await req('/api/progress')).body;assert.equal(amphProgress.contrast.total,59);assert.equal(amphProgress.contrast.attempts,3);assert.equal(amphProgress.contrast.mastered,1);assert.equal(amphProgress.zoology.attempts,0);
assert.equal((await req('/api/zoo-progress')).body.history.length,0);assert.equal((await req('/api/attempts?mode=contrast')).body.total,3);
console.log('PASS 59 validated contrast pairs/171 questions, amphibian server grade, exact idempotency/rejection, scope/origin isolation, separate mastery/ordinary history, MCP filter.');
