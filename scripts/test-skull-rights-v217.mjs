import {readFileSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),file=f=>readFileSync(new URL(f,root)),json=f=>JSON.parse(file(f));
const zoo=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json').skull,reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-SKULL-RIGHTS-V217.json'),contrast=json('source/zoo-contrasts.json');const ctx={ZOO_SPECIMENS:zoo,ZOO_REGIONAL_IDS:reg,ZOO_CONTRASTS:contrast,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,regionalPool28,contrastById,sanitizedLocal,photoMaskBoxes,imageGeometry}=ctx.module.exports;
const expected=[
 ['skull-kuz-03','skull-kuz-03-v217','Enhydra lutris',146,'species','калан',[3,1,3,1,2,1,3,2],'Преимущественно беспозвоночные',4],
 ['skull-kuz-25-v2','skull-kuz-25-v217','Acinonyx jubatus',165,'species','гепард',[3,1,3,1,3,1,2,1],'Хищное',4]
];let checks=0;const by=new Map(zoo.map(x=>[x.id,x]));
for(const [prior,id,hist,page,rank,answer,formula,diet,images] of expected){
 const old=by.get(prior),q=by.get(id);assert(old.retired&&old.legacyRoundSafe&&old.supersededBy===id&&q.revisionOf===prior&&!q.retired);const snapshot=manifest.oldSnapshots.find(x=>x.id===prior);assert.deepEqual(old,{...snapshot,retired:true,supersededBy:id,legacyRoundSafe:true});assert.equal(q.latin,old.latin);assert.deepEqual(q.acceptedNames,old.acceptedNames);assert.deepEqual(q.formulaAlternatives,old.formulaAlternatives);assert.deepEqual(q.dietOptions,old.dietOptions);assert.deepEqual(q.formula,old.formula);assert.equal(q.diet,old.diet);assert.equal(q.identificationRank,rank);assert.equal(q.images.length,images);assert.equal(q.dietOptions.length,6);assert.equal(new Set(q.dietOptions).size,6);
 assert.equal(led.stationCandidates.filter(r=>r.historicalName===hist).length,1);const record=led.stationCandidates.find(r=>r.historicalName===hist);assert.equal(record.stationId,id);assert.equal(record.page,page);assert.equal(record.status,rank==='species'?'verified-species':rank+'-only');
 const correct={animal:answer,formula:formula.map(String),diet};assert.equal(grade(q,correct).score,10);assert.equal(grade(q,correct).total,10);checks++;
 for(const name of q.acceptedNames){assert.equal(grade(q,{...correct,animal:name}).score,10);checks++;}
 for(let i=0;i<8;i++){const f=correct.formula.slice();f[i]=String(formula[i]+4);assert.equal(grade(q,{...correct,formula:f}).score,9);checks++;f[i]='';assert.equal(grade(q,{...correct,formula:f}).score,9);checks++;}
 for(const d of q.dietOptions.filter(x=>x!==diet)){assert.equal(grade(q,{...correct,diet:d}).score,9);checks++;}
 assert.equal(grade(q,{...correct,animal:'пингвин'}).score,9);
 assert.equal(makeQueue('skull','practice',[id])[0],id);assert.deepEqual(Array.from(makeQueue('skull','practice',[prior])),[]);checks+=3;
 const older={animal:old.acceptedNames[0],formula:formula.map(String),diet};assert.equal(grade(old,older).score,10);checks++;
 const oldAttempt={id:'old-'+prior,taskId:prior,at:1,score:10,total:10},n=sanitizedLocal({history:[oldAttempt],pending:[],session:null});assert.equal(n.history.length,1);assert.equal(n.history[0].taskId,prior);checks++;
 for(const img of q.images){const m=manifest.assets.find(a=>a.file===img.file);assert(img.specimen);if(m){const b=file('source/zoo-assets/'+img.file);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(img.license,m.license);assert.equal(img.licenseUrl,m.licenseUrl);assert(['CC0','CC BY 3.0','CC BY-SA 3.0'].includes(img.license));assert.deepEqual(img.masksBeforeAnswer||[],m.masksBeforeAnswer);for(const zoom of [1,2,4]){const g=imageGeometry(800,600,...m.size,zoom);const boxes=photoMaskBoxes(img,false,g);assert.equal(boxes.length,m.masksBeforeAnswer.length);assert.equal(photoMaskBoxes(img,true,g).length,0);checks+=2;}}else assert(old.images.some(a=>a.file===img.file));checks++;}
}
assert.equal(manifest.strictCoverageIncrement,0);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(x=>x.status==='verified-species').length);
const cheetah=by.get('skull-kuz-25-v217'),priorCheetah=by.get('skull-kuz-25-v2');
for(const f of cheetah.formulaAlternatives){const r={animal:'гепард',formula:[...f.upper,...f.lower].map(String),diet:'Хищное'};assert.equal(grade(cheetah,r).score,10);assert.equal(grade(priorCheetah,r).score,10);checks+=2;}
for(const q of manifest.oldSnapshots){assert(q.images.every(x=>x.license.includes('NC')));for(const im of q.images)assert(file('source/zoo-assets/'+im.file).length>0);}
assert.deepEqual(contrast.find(x=>x.id==='skull-contrast-09'),manifest.contrastFlags[0].new);for(const pid of manifest.exactHistoricalContrasts){const q=contrastById.get(pid);assert(q&&q.historicalPhotoReference&&q.stationIds.includes('skull-kuz-03'));checks++;}
assert(!reg.core.some(x=>manifest.oldSnapshots.some(y=>y.id===x))&&!reg.comparison.some(x=>manifest.oldSnapshots.some(y=>y.id===x)));
console.log('PASS 2 versioned skull stations, '+manifest.assets.length+' new CC0/BY/SA museum views, exact archive/keys, 6 diet choices, strict increment 0, historic contrasts, '+(checks+7)+' production grader/asset/mask/history checks.');
