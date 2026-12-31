import {readFileSync} from 'node:fs';import {createHash,webcrypto} from 'node:crypto';import assert from 'node:assert/strict';import vm from 'node:vm';import path from 'node:path';
const root=process.argv[2]||new URL('../',import.meta.url).pathname,rd=f=>readFileSync(path.join(root,f)),json=f=>JSON.parse(rd(f)),hash=b=>createHash('sha256').update(b).digest('hex');
const zoo=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json').skull,reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-SKULL-V250.json'),contrasts=json('source/zoo-contrasts.json');
const ctx={ZOO_SPECIMENS:zoo,ZOO_REGIONAL_IDS:reg,ZOO_CONTRASTS:contrasts,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(rd('worker/zoo-ui.js').toString('utf8'),ctx);const {grade,makeQueue,sanitizedLocal}=ctx.module.exports;
assert.equal(manifest.sampleIds.length,12);assert.equal(manifest.strictCoverageIncrement,0);assert.equal(manifest.newSpecimenCount,0);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(x=>x.status==='verified-species').length);let n=0;
for(const [i,snapshot] of manifest.oldSnapshots.entries()){
 const prior=snapshot.id,id=prior+'-v250',old=zoo.find(x=>x.id===prior),q=zoo.find(x=>x.id===id);
 assert.deepEqual(old,{...snapshot,retired:true,supersededBy:id,legacyRoundSafe:true});assert.deepEqual(q,manifest.replacements[i]);assert.equal(q.revisionOf,prior);assert.equal(q.identificationRank,old.identificationRank);assert(!q.retired&&q.studyOnly&&q.referenceAfterIdentity);assert(!old.referenceAfterIdentity);
 for(const k of ['latin','referenceSpecies','formula','formulaAlternatives','acceptedNames','diet','dietOptions','identificationRank'])assert.deepEqual(q[k],old[k]);
 assert.deepEqual(q.images.slice(0,old.images.length),old.images);assert(q.formulaContext.includes('каталожного вида'));assert(q.formulaContext.includes('постоянных зубов'));
 const r=led.stationCandidates.filter(x=>x.historicalName===manifest.priorLedger[i].historicalName);assert.equal(r.length,1);assert.deepEqual(r[0],manifest.ledger[i]);assert.equal(r[0].status,manifest.priorLedger[i].status);assert.equal(r[0].stationId,id);assert(!reg.core.includes(prior)&&!reg.comparison.includes(prior)&&!reg.core.includes(id)&&!reg.comparison.includes(id));assert(!contrasts.some(p=>p.stationIds.includes(id)||p.stationIds.includes(prior)));
 const full={animal:i?'Ursus':'Phocidae',formula:[...q.formula.upper,...q.formula.lower].map(String),diet:q.diet,identityCommitted:true};
 assert.equal(2*full.formula.reduce((sum,v)=>sum+Number(v),0),i?42:34);
 for(const task of [old,q]){assert.equal(grade(task,full).score,10);assert.equal(grade(task,full).total,10);assert.equal(grade(task,{}).score,0);assert.equal(grade(task,{animal:'лисица',identityCommitted:true}).score,0);assert.equal(grade(task,{animal:full.animal,identityCommitted:true}).score,1);
 for(const animal of task.acceptedNames){assert.equal(grade(task,{...full,animal}).score,10);n++}
 for(const animal of ['лисица','Vulpes vulpes','',i?'Phocidae':'Ursus']){assert.equal(grade(task,{...full,animal}).score,9);n++}
 for(let j=0;j<8;j++){const f=full.formula.slice();f[j]=String(+f[j]+1);assert.equal(grade(task,{...full,formula:f}).score,9);f[j]='';assert.equal(grade(task,{...full,formula:f}).score,9);n+=2}
 for(const d of q.dietOptions.filter(x=>x!==full.diet)){assert.equal(grade(task,{...full,diet:d}).score,9);n++}
 }
 assert.deepEqual(Array.from(makeQueue('skull','exam',[id])),[]);assert.deepEqual(Array.from(makeQueue('skull','practice',[id])),[id]);assert.deepEqual(Array.from(makeQueue('skull','practice',[prior])),[]);assert(!makeQueue('skull','practice').includes(prior));
 const oldAttempt={id:'legacy-250-test-'+i,taskId:prior,at:1,score:10,total:10};const state=sanitizedLocal({history:[oldAttempt],pending:[oldAttempt.id]});assert.equal(state.history[0].taskId,prior);assert.equal(state.pending[0],oldAttempt.id);
}
assert.equal(manifest.assets.length,1);assert.equal(manifest.newIndependentPhotoCount,1);for(const [f,v] of Object.entries(manifest.archivedAssetHashes)){assert.equal(hash(rd('source/zoo-assets/'+f)),v);n++}
for(const a of manifest.assets){const q=zoo.find(x=>x.id==='skull-kuz-21-v250'),im=q.images.find(x=>x.file===a.file);assert(im&&im.specimen&&im.originalUrl===a.originalUrl&&im.url===a.sourcePage&&im.sourceSha256===a.originalSha256);const pic=rd('source/zoo-assets/'+a.file);assert.equal(hash(pic),a.sha256);assert(pic.length<=180*1024);assert.equal(pic.length,a.bytes);assert.equal(a.catalog,'CMNMA 21576');assert(a.sameVoucher&&a.independentSourcePhoto);assert(a.originalSize[0]===4961&&a.originalSize[1]===8259);assert(a.size[0]>=1600&&a.size[1]>=1300);assert(a.license==='CC BY-NC 4.0'&&a.usage.includes('коммерческое использование')&&a.ssimLuminance>.95&&a.psnrRGB>31);n+=9}
assert(rd('worker/zoo-ui.js').toString().includes('esc(q.formulaContext)'));
console.log('PASS v250:',n+40,'checks; fair staged species reference, exact norm keys and archive, excludes study-only from blind exam, no strict coverage count increase.');
