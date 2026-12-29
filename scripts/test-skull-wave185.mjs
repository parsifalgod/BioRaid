import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),read=(s)=>readFileSync(new URL(s,root)),json=(s)=>JSON.parse(read(s));
const all=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json'),reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-SKULL-WAVE185.json');
const expected=[['skull-kuz-123','Ovis ammon','Ovis ammon',177,[0,0,3,3,3,1,3,3],32,'Растительноядное','Bovidae'],['skull-kuz-124','Alexandromys oeconomus','Microtus oeconomus',127,[1,0,0,3,1,0,0,3],16,'Растительноядное','Cricetidae'],['skull-kuz-125','Miniopterus schreibersii','Miniopterus schreibersi (sensu lato)',54,[2,1,2,3,3,1,3,3],36,'Преимущественно беспозвоночные','Miniopteridae']];
const ctx={ZOO_SPECIMENS:all,ZOO_REGIONAL_IDS:reg,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(read('worker/zoo-ui.js').toString(),ctx);
const {grade,makeQueue}=ctx.module.exports; let checks=0;
for(const [id,latin,hist,page,formula,total,diet,family] of expected){
 const q=all.find(q=>q.id===id);assert(q);assert.equal(q.latin,latin);assert.equal(all.filter(x=>x.group==='skull'&&!x.retired&&x.latin===latin).length,1);assert.equal(q.studyOnly,true);assert.equal(q.identificationRank,'family');assert.equal(q.referenceAfterIdentity,true);assert.equal(q.kuznetsovPack,true);
 assert.deepEqual([...q.formula.upper,...q.formula.lower],formula);assert.equal(formula.reduce((a,b)=>a+b,0)*2,total);assert.equal(q.diet,diet);assert(q.dietExplanation.length>20);
 for(const a of [family,q.latin,q.name,...q.acceptedNames]){const r=grade(q,{animal:a,formula:formula.map(String),diet});assert.equal(r.total,10);assert.equal(r.score,10);checks++;}
 for(let i=0;i<8;i++){const f=formula.map(String);f[i]=String(formula[i]+1);assert.equal(grade(q,{animal:family,formula:f,diet}).score,9);checks++;f[i]='';assert.equal(grade(q,{animal:family,formula:f,diet}).score,9);checks++;}
 assert.equal(grade(q,{animal:'ненастоящий таксон',formula:formula.map(String),diet}).score,9);assert.equal(grade(q,{animal:family,formula:formula.map(String),diet:'Хищное'}).score,9);checks+=2;
 const rec=led.skull.stationCandidates.filter(r=>r.stationId===id);assert.equal(rec.length,1);assert.equal(rec[0].historicalName,hist);assert.equal(rec[0].page,page);assert.equal(rec[0].modernName,latin);assert.equal(rec[0].status,'family-only');assert.equal(led.skull.stationCandidates.filter(r=>r.historicalName===hist).length,1);
 assert(!reg.core.includes(id)&&!reg.comparison.includes(id));assert.equal(makeQueue('skull','exam',[id]).length,0);assert.equal(makeQueue('skull','practice',[id])[0],id);
 assert(q.images.length>=2&&q.sources.length>3&&q.traits.length>=3&&q.traits.some(t=>t.correct)&&q.traits.some(t=>!t.correct));
 for(const a of q.images){const m=manifest.assets.find(m=>m.file===a.file);assert(m);assert.equal(m.license,a.license);assert.equal(m.licenseUrl,a.licenseUrl);assert(/^https:\/\//.test(a.originalUrl)&&/^https:\/\//.test(a.url));assert(['CC0','CC BY-SA 3.0','Public domain (1913; NoC-US)'].includes(a.license));const b=read('source/zoo-assets/'+a.file);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length>2000);}
}
assert.deepEqual(manifest.stations,expected.map(x=>x[0]));assert.equal(manifest.strictCoverageIncrement,0);assert.equal(manifest.assets.length,9);assert.equal(new Set(manifest.assets.map(a=>a.file)).size,9);
console.log(`PASS ${expected.length} unique historical study-only skulls, ${manifest.assets.length} open-source photo crops, ${checks} exact production-grade checks; no strict or regional/exam promotion.`);
