import {readFileSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),file=f=>readFileSync(new URL(f,root)),json=f=>JSON.parse(file(f));
const zoo=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json').skull,reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-SKULL-QUALITY-V210.json'),contrast=json('source/zoo-contrasts.json');const ctx={ZOO_SPECIMENS:zoo,ZOO_REGIONAL_IDS:reg,ZOO_CONTRASTS:contrast,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,regionalPool28,contrastById,sanitizedLocal}=ctx.module.exports;
const expected=[
 ['skull-33','skull-33-v210','Castor fiber',76,'genus','Бобр',[1,0,1,3,1,0,1,3],'Растительноядное',4],
 ['skull-36','skull-36-v210','Cricetus cricetus',110,'genus','Cricetus',[1,0,0,3,1,0,0,3],'Всеядное',4],
 ['skull-37-v2','skull-37-v210','Glis glis',88,'genus','Glis',[1,0,1,3,1,0,1,3],'Растительноядное',3],
 ['skull-27','skull-27-v210','Oryctolagus cuniculus',68,'genus','Oryctolagus',[2,0,3,3,1,0,2,3],'Растительноядное',4],
 ['skull-31','skull-31-v210','Ondatra zibethica',124,'species','Ondatra zibethicus',[1,0,0,3,1,0,0,3],'Растительноядное',3]
];let checks=0;const by=new Map(zoo.map(x=>[x.id,x]));
for(const [prior,id,hist,page,rank,answer,formula,diet,images] of expected){
 const old=by.get(prior),q=by.get(id);assert(old.retired&&old.legacyRoundSafe&&old.supersededBy===id&&q.revisionOf===prior&&!q.retired);assert.equal(q.latin,old.latin);assert.deepEqual(q.formula,old.formula);assert.equal(q.diet,old.diet);assert.equal(q.identificationRank,rank);assert.equal(q.images.length,images);assert.equal(q.dietOptions.length,6);assert.equal(new Set(q.dietOptions).size,6);
 assert.equal(led.stationCandidates.filter(r=>r.historicalName===hist).length,1);const record=led.stationCandidates.find(r=>r.historicalName===hist);assert.equal(record.stationId,id);assert.equal(record.page,page);assert.equal(record.status,rank==='species'?'verified-species':rank+'-only');
 const correct={animal:answer,formula:formula.map(String),diet};assert.equal(grade(q,correct).score,10);assert.equal(grade(q,correct).total,10);checks++;
 for(const name of q.acceptedNames){assert.equal(grade(q,{...correct,animal:name}).score,10);checks++;}
 for(let i=0;i<8;i++){const f=correct.formula.slice();f[i]=String(formula[i]+4);assert.equal(grade(q,{...correct,formula:f}).score,9);checks++;f[i]='';assert.equal(grade(q,{...correct,formula:f}).score,9);checks++;}
 for(const d of q.dietOptions.filter(x=>x!==diet)){assert.equal(grade(q,{...correct,diet:d}).score,9);checks++;}
 assert.equal(grade(q,{...correct,animal:'пингвин'}).score,9);
 assert.equal(makeQueue('skull','practice',[id])[0],id);assert.deepEqual(Array.from(makeQueue('skull','practice',[prior])),[]);checks+=3;
 const older={animal:old.acceptedNames[0],formula:formula.map(String),diet};assert.equal(grade(old,older).score,10);checks++;
 const oldAttempt={id:'old-'+prior,taskId:prior,at:1,score:10,total:10},n=sanitizedLocal({history:[oldAttempt],pending:[],session:null});assert.equal(n.history.length,1);assert.equal(n.history[0].taskId,prior);checks++;
 for(const img of q.images){const m=manifest.assets.find(a=>a.file===img.file);assert(img.specimen);if(m){const b=file('source/zoo-assets/'+img.file);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(img.license,m.license);assert.equal(img.licenseUrl,m.licenseUrl);}else assert(old.images.some(a=>a.file===img.file));checks++;}
}
assert.equal(manifest.strictCoverageIncrement,1);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(x=>x.status==='verified-species').length);
assert.equal(grade(by.get('skull-31-v210'),{animal:'Ondatra',formula:['1','0','0','3','1','0','0','3'],diet:'Растительноядное'}).score,9);
for(const id of ['skull-33-v210','skull-36-v210','skull-31-v210'])assert(regionalPool28().some(q=>q.id===id));assert(contrastById.has('skull-contrast-wave27-10'));
assert.equal(contrastById.get('skull-contrast-wave27-10').stationIds[0],'skull-31');
console.log('PASS 5 versioned skull stations, '+manifest.assets.length+' licensed new pictures, old grade/history immutable, 6 diet choices, strict increment 1, regional and exact historical contrast retained; '+checks+' production grader/asset/history checks.');
