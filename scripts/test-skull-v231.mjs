import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import vm from 'node:vm';
const file=f=>read(new URL('../'+f,import.meta.url)),json=f=>JSON.parse(file(f)),sha=b=>createHash('sha256').update(b).digest('hex');
const zs=json('source/zoo-specimens.json'),m=json('source/ZOO-SOURCES-SKULL-V231.json'),led=json('source/kuznetsov-coverage.json').skull,rg=json('source/zoo-regional-ids.json'),contr=json('source/zoo-contrasts.json');
const {oldID:prior,newID:id}=m.revision,old=zs.find(q=>q.id===prior),q=zs.find(q=>q.id===id);
assert.deepEqual(old,{...m.oldSnapshot,retired:true,supersededBy:id,legacyRoundSafe:true});assert.equal(q.revisionOf,prior);assert.equal(q.identificationRank,'species');assert.equal(q.studyOnly,undefined);assert.equal(q.showPhotoContext,true);assert.equal(q.referenceSpecies,'Myocastor coypus');
const record=led.stationCandidates.filter(r=>r.historicalName==='Myocastor coypus');assert.equal(record.length,1);assert.equal(record[0].stationId,id);assert.equal(record[0].status,'verified-species');assert.equal(record[0].page,77);assert.equal(m.priorLedger.status,'genus-only');assert.equal(m.strictCoverageIncrement,1);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(r=>r.status==='verified-species').length);
const ctx={ZOO_SPECIMENS:zs,ZOO_REGIONAL_IDS:rg,ZOO_CONTRASTS:contr,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,sanitizedLocal}=ctx.module.exports;const formula=['1','0','1','3','1','0','1','3'];assert.equal(formula.reduce((t,v)=>t+Number(v),0)*2,20);
const answer={animal:'нутрия',formula,diet:'Растительноядное'};let checks=0;
for(const a of [...q.acceptedNames,'MYOCASTOR COYPUS']){assert.equal(grade(q,{...answer,animal:a}).score,10);checks++;}
for(const a of ['Myocastor','ондатра','Castor fiber','индийский дикобраз','Echimyidae','']){assert.equal(grade(q,{...answer,animal:a}).score,9);checks++;}
assert.equal(grade(old,{...answer,animal:'Myocastor'}).score,10);
for(let i=0;i<8;i++){const f=formula.slice();for(const n of ['',String(Number(f[i])+1)]){f[i]=n;assert.equal(grade(q,{...answer,formula:f}).score,9);checks++;}}
for(const d of q.dietOptions){assert.equal(grade(q,{...answer,diet:d}).score,d===answer.diet?10:9);checks++;}
for(const mode of ['practice','exam']){assert.deepEqual(Array.from(makeQueue('skull',mode,[prior,id])),[id]);checks++;}
const hist=sanitizedLocal({history:[{id:'sampleold',taskId:prior,at:1,score:10,total:10}],pending:[],session:null});assert.equal(hist.history[0].taskId,prior);assert.equal(hist.history[0].score,10);
assert(!contr.some(x=>x.stationIds?.includes(prior)));assert(!rg.core.includes(prior)&&!rg.comparison.includes(prior));
assert.equal(m.assets.length,5);const A=m.assets.filter(a=>a.specimenGroup==='A'),B=m.assets.find(a=>a.specimenGroup==='B');assert.equal(A.length,4);assert.equal(new Set(A.map(a=>a.originalSha256)).size,1);assert.notEqual(A[0].originalSha256,B.originalSha256);assert(A.every(a=>a.provenance.includes('учреждение не указаны')));assert(B.provenance.includes('Cambridge'));
const detail=m.assets.find(a=>a.detailOf);assert.equal(detail.detailOf,'skulls/v231-44-a-base.webp');const box=m.assets.find(a=>a.file===detail.detailOf).cropSource;assert(detail.cropSource.every((v,i)=>i<2?v>=box[i]:v<=box[i]));
for(const img of q.images){const a=m.assets.find(x=>x.file===img.file),b=file('source/zoo-assets/'+img.file);assert.equal(sha(b),a.sha256);assert.equal(b.length,a.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(a.sourcePage,img.url);assert.equal(a.licenseUrl,img.licenseUrl);assert(a.author&&a.originalSha256.length===64&&a.license.startsWith('CC BY-SA'));assert(!/нутри|койпу|coypu|myocastor|ragondin/i.test(img.view+' '+img.file));assert(a.cropSource.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=a.sourceSize[i%2]));checks+=8;}
for(const [f,h] of Object.entries(m.archivedAssets)){assert.equal(sha(file('source/zoo-assets/'+f)),h);checks++;}
console.log('PASS v231: 2 actual specimens, 5 non-identifying images, 4 tooth rows, strict species (prior genus preserved); '+checks+' graded/photo/queue checks + independent history, licensing, crop and ledger assertions.');
