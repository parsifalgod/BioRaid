import {readFileSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),file=f=>readFileSync(new URL(f,root)),json=f=>JSON.parse(file(f));
const zoo=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json').skull,reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-SKULL-QUALITY-V211.json'),contrast=json('source/zoo-contrasts.json');const ctx={ZOO_SPECIMENS:zoo,ZOO_REGIONAL_IDS:reg,ZOO_CONTRASTS:contrast,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,regionalPool28,contrastById,sanitizedLocal}=ctx.module.exports;
const expected=[
 ['skull-40','skull-40-v211','Sus scrofa',170,'genus','Sus',[3,1,4,3,3,1,4,3],'Всеядное',4],
 ['skull-05','skull-05-v211','Meles meles',146,'genus','Meles',[3,1,4,1,3,1,4,2],'Всеядное',2],
 ['skull-kuz-02-v2','skull-kuz-02-v211','Lutra lutra',146,'genus','Lutra',[3,1,4,1,3,1,3,2],'Хищное',4],
 ['skull-kuz-04-v2','skull-kuz-04-v211','Martes martes',149,'genus','Martes',[3,1,4,1,3,1,4,2],'Всеядное',3]
];let checks=0;const by=new Map(zoo.map(x=>[x.id,x]));
for(const [prior,id,hist,page,rank,answer,formula,diet,images] of expected){
 const old=by.get(prior),q=by.get(id);const scopedBadger255=id==='skull-05-v211'&&q.retired;assert(old.retired&&old.legacyRoundSafe&&old.supersededBy===id&&q.revisionOf===prior);if(scopedBadger255){const successor=by.get(q.supersededBy);assert(q.legacyRoundSafe&&successor.id==='skull-05-v255'&&successor.revisionOf===id&&!successor.retired&&successor.identificationRank==='species')}else assert(!q.retired);assert.equal(q.latin,old.latin);assert.deepEqual(q.formula,old.formula);assert.equal(q.diet,old.diet);assert.equal(q.identificationRank,rank);assert.equal(q.images.length,images);assert.equal(q.dietOptions.length,6);assert.equal(new Set(q.dietOptions).size,6);
 assert.equal(led.stationCandidates.filter(r=>r.historicalName===hist).length,1);const record=led.stationCandidates.find(r=>r.historicalName===hist);assert.equal(record.stationId,scopedBadger255?'skull-05-v255':id);assert.equal(record.page,page);assert.equal(record.status,scopedBadger255||rank==='species'?'verified-species':rank+'-only');
 const correct={animal:answer,formula:formula.map(String),diet};assert.equal(grade(q,correct).score,10);assert.equal(grade(q,correct).total,10);checks++;
 for(const name of q.acceptedNames){assert.equal(grade(q,{...correct,animal:name}).score,10);checks++;}
 for(let i=0;i<8;i++){const f=correct.formula.slice();f[i]=String(formula[i]+4);assert.equal(grade(q,{...correct,formula:f}).score,9);checks++;f[i]='';assert.equal(grade(q,{...correct,formula:f}).score,9);checks++;}
 for(const d of q.dietOptions.filter(x=>x!==diet)){assert.equal(grade(q,{...correct,diet:d}).score,9);checks++;}
 assert.equal(grade(q,{...correct,animal:'пингвин'}).score,9);
 if(scopedBadger255){assert.deepEqual(Array.from(makeQueue('skull','practice',[id])),[]);assert.equal(makeQueue('skull','practice',['skull-05-v255'])[0],'skull-05-v255')}else assert.equal(makeQueue('skull','practice',[id])[0],id);assert.deepEqual(Array.from(makeQueue('skull','practice',[prior])),[]);checks+=3;
 const older={animal:old.acceptedNames[0],formula:formula.map(String),diet};assert.equal(grade(old,older).score,10);checks++;
 const oldAttempt={id:'old-'+prior,taskId:prior,at:1,score:10,total:10},n=sanitizedLocal({history:[oldAttempt],pending:[],session:null});assert.equal(n.history.length,1);assert.equal(n.history[0].taskId,prior);checks++;
 for(const img of q.images){const m=manifest.assets.find(a=>a.file===img.file);assert(img.specimen);if(m){const b=file('source/zoo-assets/'+img.file);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(img.license,m.license);assert.equal(img.licenseUrl,m.licenseUrl);}else assert(old.images.some(a=>a.file===img.file));checks++;}
}
assert.equal(manifest.strictCoverageIncrement,0);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(x=>x.status==='verified-species').length);
const badger=by.get('skull-05-v211'),priorBadger=by.get('skull-05');
assert.deepEqual(badger.formulaAlternatives,priorBadger.formulaAlternatives);
for(const f of badger.formulaAlternatives){
 const r={animal:'Meles',formula:[...f.upper,...f.lower].map(String),diet:'Всеядное'};assert.equal(grade(badger,r).score,10);assert.equal(grade(priorBadger,r).score,10);checks+=2;
}
assert.equal(grade(by.get('skull-kuz-02-v211'),{animal:'Mustelidae',formula:['3','1','4','1','3','1','3','2'],diet:'Хищное'}).score,9);
assert(by.get('skull-kuz-02-v211').studyOnly&&by.get('skull-kuz-02-v211').referenceAfterIdentity);
for(const id of ['skull-40-v211','skull-kuz-02-v211','skull-kuz-04-v211'])assert(reg.core.includes(id));
assert.equal(contrastById.get('skull-contrast-wave27-09').stationIds[0],'skull-05');
assert.equal(contrastById.get('skull-contrast-wave31-03').stationIds[0],'skull-kuz-02-v2');
console.log('PASS 4 versioned skull stations, '+manifest.assets.length+' licensed new pictures, old grade/history immutable, 6 diet choices, strict increment 0, regional and exact historical contrasts retained; '+(checks+7)+' production grader/asset/history checks.');
