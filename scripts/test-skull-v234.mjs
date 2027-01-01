import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import vm from 'node:vm';
const file=f=>read(new URL('../'+f,import.meta.url)),json=f=>JSON.parse(file(f)),sha=b=>createHash('sha256').update(b).digest('hex');
const zs=json('source/zoo-specimens.json'),m=json('source/ZOO-SOURCES-SKULL-V234.json'),led=json('source/kuznetsov-coverage.json').skull,rg=json('source/zoo-regional-ids.json'),contr=json('source/zoo-contrasts.json');
const {oldID:prior,newID:id}=m.revision,old=zs.find(q=>q.id===prior),q=zs.find(q=>q.id===id);
assert.deepEqual(old,{...m.oldSnapshot,retired:true,supersededBy:id,legacyRoundSafe:true});assert.equal(q.revisionOf,prior);assert.equal(q.identificationRank,'genus');assert.equal(q.showPhotoContext,true);assert.equal(q.referenceSpecies,'Procyon lotor');
const r=led.stationCandidates.filter(x=>x.historicalName==='Procyon lotor');assert.equal(r.length,1);assert.equal(r[0].stationId,id);assert.equal(r[0].status,'genus-only');assert.equal(r[0].page,155);assert.equal(m.priorLedger.status,'genus-only');assert.equal(m.strictCoverageIncrement,0);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(x=>x.status==='verified-species').length);
const ctx={ZOO_SPECIMENS:zs,ZOO_REGIONAL_IDS:rg,ZOO_CONTRASTS:contr,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,sanitizedLocal}=ctx.module.exports,formula=['3','1','4','2','3','1','4','2'];assert.equal(formula.reduce((t,v)=>t+Number(v),0)*2,40);
const a={animal:'Procyon',formula,diet:'Всеядное'};let checks=0;
for(const n of [...q.acceptedNames,'PROCYON','ЕНОТ']){assert.equal(grade(q,{...a,animal:n}).score,10);checks++;}
for(const n of ['енотовые','Procyonidae','енотовидная собака','Nyctereutes procyonoides','выдра','']){assert.equal(grade(q,{...a,animal:n}).score,9);checks++;}
assert.equal(grade(old,{...a,animal:'енотовые'}).score,10);
for(let i=0;i<8;i++){const f=formula.slice();for(const n of ['',String(Number(f[i])-1)]){f[i]=n;assert.equal(grade(q,{...a,formula:f}).score,9);checks++;}}
for(const d of q.dietOptions){assert.equal(grade(q,{...a,diet:d}).score,d===a.diet?10:9);checks++;}
for(const mode of ['practice','exam']){assert.deepEqual(Array.from(makeQueue('skull',mode,[prior,id])),[id]);checks++;}
const hist=sanitizedLocal({history:[{id:'sampleold',taskId:prior,at:1,score:10,total:10}],pending:[],session:null});assert.equal(hist.history[0].taskId,prior);assert.equal(hist.history[0].score,10);
assert(!contr.some(x=>x.stationIds?.includes(prior)));assert(!rg.core.includes(prior)&&!rg.comparison.includes(prior));
assert.equal(m.assets.length,6);const A=m.assets.filter(x=>x.specimenGroup==='A'),B=m.assets.filter(x=>x.specimenGroup==='B');assert.equal(A.length,4);assert.equal(B.length,2);assert.equal(new Set(A.map(x=>x.originalSha256)).size,3);assert.equal(new Set(B.map(x=>x.originalSha256)).size,1);assert(A.every(x=>x.provenance.includes('MWNH 328')&&x.license==='CC BY-SA 3.0'));assert(B.every(x=>x.provenance.includes('ZMA.MAM.21905')&&x.license==='CC0'));
const detail=m.assets.find(x=>x.detailOf);assert.equal(detail.detailOf,'skulls/v234-21-a-base.webp');const box=m.assets.find(x=>x.file===detail.detailOf).cropSource;assert(detail.cropSource.every((v,i)=>i<2?v>=box[i]:v<=box[i]));assert(/не видна/.test(q.explanation)&&/32% из 93/.test(q.explanation)&&/другой музейный экземпляр/.test(q.explanation));
for(const im of q.images){const x=m.assets.find(y=>y.file===im.file),b=file('source/zoo-assets/'+im.file);assert.equal(sha(b),x.sha256);assert.equal(b.length,x.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(x.sourcePage,im.url);assert.equal(x.licenseUrl,im.licenseUrl);assert(x.author&&x.originalSha256.length===64&&/creativecommons.org/.test(im.licenseUrl));assert(!/енот|процион|raccoon|procyon|полоскун/i.test(im.view+' '+im.file));assert(x.cropSource.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=x.sourceSize[i%2]));checks+=8;}
for(const [f,h] of Object.entries(m.archivedAssets)){assert.equal(sha(file('source/zoo-assets/'+f)),h);checks++;}
console.log('PASS v234: six views/crops from two museum specimens, genus not promoted, 40 normative not an exact unilateral count; '+checks+' grade/photo/queue checks + archive/licence/history assertions.');
