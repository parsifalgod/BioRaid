import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import vm from 'node:vm';
const file=f=>read(new URL('../'+f,import.meta.url)),json=f=>JSON.parse(file(f)),sha=b=>createHash('sha256').update(b).digest('hex');
const zs=json('source/zoo-specimens.json'),m=json('source/ZOO-SOURCES-BIRD-V233.json'),led=json('source/kuznetsov-coverage.json').bird,rg=json('source/zoo-regional-ids.json'),contr=json('source/zoo-contrasts.json');
const {oldID:prior,newID:id}=m.revision,old=zs.find(q=>q.id===prior),q=zs.find(q=>q.id===id);
assert.deepEqual(old,{...m.oldSnapshot,retired:true,supersededBy:id,legacyRoundSafe:true});assert.equal(q.revisionOf,prior);assert.equal(q.speciesUncertain,undefined);assert.equal(old.speciesUncertain,true);assert.equal(q.showPhotoContext,true);
const record=led.records.filter(r=>r.historicalName==='Passer montanus');assert.equal(record.length,1);assert.equal(record[0].stationId,id);assert.equal(record[0].speciesIdentification,'verified-species');assert.equal(record[0].page,251);assert.equal(m.priorLedger.speciesIdentification,'genus-only');assert.equal(m.strictCoverageIncrement,1);assert.equal(led.strictCountLowerBound,led.records.filter(r=>r.speciesIdentification==='verified-species').length);assert.equal(led.strictCount,led.strictCountLowerBound);
const ctx={ZOO_SPECIMENS:zs,ZOO_REGIONAL_IDS:rg,ZOO_CONTRASTS:contr,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,sanitizedLocal,speciesUncertainChoice}=ctx.module.exports;
const canonical=p=>({species:p.species,genus:p.genus,family:p.family,order:p.order,traits:p.traits.map((x,i)=>x.correct?i:-1).filter(i=>i>=0),features:p.features.map((x,i)=>x.correct?i:-1).filter(i=>i>=0)});
const a=canonical(q),b=canonical(old);let checks=0;
assert.equal(grade(q,a).score,6);assert.equal(grade(q,a).total,6);assert.equal(grade(old,b).score,6);
assert.equal(grade(q,{...a,species:speciesUncertainChoice}).score,5);assert.equal(grade(old,{...b,species:speciesUncertainChoice}).score,6);checks+=5;
for(const s of ['Passer domesticus','Домовый воробей — Passer domesticus','Воробей рыжий','Passer cinnamomeus','']){assert.equal(grade(q,{...a,species:s}).score,5);checks++;}
for(const key of ['order','family','genus']){assert.equal(grade(q,{...a,[key]:''}).score,5);checks++;}
for(const k of ['features','traits']){for(let i=0;i<q[k].length;i++){const arr=a[k].includes(i)?a[k].filter(j=>j!==i):[...a[k],i];assert.equal(grade(q,{...a,[k]:arr}).score,5);checks++;}}
for(const mode of ['practice','exam']){assert.deepEqual(Array.from(makeQueue('bird',mode,[prior,id])),[id]);checks++;}
const hist=sanitizedLocal({history:[{id:'sampleoldbird',taskId:prior,at:1,score:6,total:6}],pending:[],session:null});assert.equal(hist.history[0].taskId,prior);assert.equal(hist.history[0].score,6);
assert(!contr.some(x=>x.stationIds?.includes(prior)));assert(!rg.core.includes(prior));assert.equal(rg.core.filter(t=>t===id).length,1);assert(!rg.comparison.includes(prior));
assert.equal(m.assets.length,3);const A=m.assets.find(a=>a.specimenGroup==='A'),B=m.assets.filter(a=>a.specimenGroup==='B');assert.equal(A.catalog,'NMR998900001513');assert.equal(A.lifeStage,'Adult');assert.equal(B.length,2);assert(B.every(a=>a.catalog==='MZB 82-0621'));assert.equal(new Set(B.map(a=>a.originalSha256)).size,1);assert.notEqual(A.originalSha256,B[0].originalSha256);
const detail=m.assets.find(a=>a.detailOf);assert.equal(detail.detailOf,'birds/v233-tree-b-mount.webp');const box=m.assets.find(a=>a.file===detail.detailOf).cropSource;assert(detail.cropSource.every((v,i)=>i<2?v>=box[i]:v<=box[i]));
for(const img of q.images){const a=m.assets.find(x=>x.file===img.file),b=file('source/zoo-assets/'+img.file);assert.equal(sha(b),a.sha256);assert.equal(b.length,a.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(a.sourcePage,img.url);assert.equal(a.licenseUrl,img.licenseUrl);assert(a.author&&a.originalSha256.length===64&&a.license==='CC BY 4.0');assert(img.specimen);assert(!/вороб|montanus|passer/i.test(img.view));assert(a.cropSource.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=a.sourceSize[i%2]));checks+=9;}
for(const [f,h] of Object.entries(m.archivedAssets)){assert.equal(sha(file('source/zoo-assets/'+f)),h);checks++;}
console.log('PASS v233: Passer montanus field characters in two actual museum specimens, archive uncertainty retained, regional core redirected, strict concept +1; '+checks+' grade, source, image, and queue checks + ledger/history assertions.');
