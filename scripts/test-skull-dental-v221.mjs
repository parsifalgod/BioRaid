import {readFileSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),file=f=>readFileSync(new URL(f,root)),json=f=>JSON.parse(file(f)),hash=b=>createHash('sha256').update(b).digest('hex');
const zoo=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json').skull,reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-SKULL-DENTAL-V221.json'),contrasts=json('source/zoo-contrasts.json');
const ctx={ZOO_SPECIMENS:zoo,ZOO_REGIONAL_IDS:reg,ZOO_CONTRASTS:contrasts,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(file('worker/zoo-ui.js').toString('utf8'),ctx);
const {grade,makeQueue,sanitizedLocal,photoMaskBoxes,imageGeometry}=ctx.module.exports;
const prior='skull-43-v2',id='skull-43-v221',old=zoo.find(x=>x.id===prior),q=zoo.find(x=>x.id===id);
assert.deepEqual(old,{...manifest.oldSnapshots[0],retired:true,supersededBy:id,legacyRoundSafe:true});assert.equal(q.revisionOf,prior);assert.equal(q.identificationRank,'genus');assert.equal(old.identificationRank,'family');assert(!q.retired&&q.studyOnly&&q.referenceAfterIdentity);assert(q.showPhotoContext);
assert.equal(q.latin,old.latin);assert.deepEqual(q.formula,old.formula);assert.deepEqual(q.formulaAlternatives,old.formulaAlternatives);assert.deepEqual(q.dietOptions,old.dietOptions);assert.equal(q.dietOptions.length,6);assert.equal(q.diet,old.diet);assert.equal(q.images.length,6);
assert.equal(led.stationCandidates.filter(x=>x.historicalName==='Rangifer tarandus').length,1);const record=led.stationCandidates.find(x=>x.historicalName==='Rangifer tarandus');assert.equal(record.stationId,id);assert.equal(record.page,172);assert.equal(record.status,'genus-only');assert.equal(manifest.strictCoverageIncrement,0);assert.equal(led.strictCountLowerBound,led.stationCandidates.filter(x=>x.status==='verified-species').length);
assert(!contrasts.some(x=>x.stationIds.includes(prior)));assert(!reg.core.includes(prior)&&!reg.comparison.includes(prior));
const expected={animal:'Rangifer',formula:['0','1','3','3','3','1','3','3'],diet:'Растительноядное'};
let checks=0;
for(const f of [q.formula,...q.formulaAlternatives]){const formula=[...f.upper,...f.lower].map(String);assert([32,34].includes(2*formula.reduce((n,x)=>n+Number(x),0)));for(const station of [old,q]){const ans={...expected,formula};assert.equal(grade(station,ans).score,10);assert.equal(grade(station,ans).total,10);checks++;}}
for(const animal of q.acceptedNames){assert.equal(grade(q,{...expected,animal}).score,10);checks++;}
for(const animal of ['Cervidae','оленевые']){assert.equal(grade(old,{...expected,animal}).score,10);assert.equal(grade(q,{...expected,animal}).score,9);checks+=2;}
for(const animal of ['Косуля','Capreolus','Alces','Cervus','полорогие','']){assert.equal(grade(q,{...expected,animal}).score,9);checks++;}
for(let i=0;i<8;i++){const f=expected.formula.slice();f[i]=String(Number(f[i])+5);assert.equal(grade(q,{...expected,formula:f}).score,9);f[i]='';assert.equal(grade(q,{...expected,formula:f}).score,9);checks+=2;}
for(const d of q.dietOptions.filter(x=>x!==expected.diet)){assert.equal(grade(q,{...expected,diet:d}).score,9);checks++;}
assert.deepEqual(Array.from(makeQueue('skull','practice',[id])),[id]);assert.deepEqual(Array.from(makeQueue('skull','practice',[prior])),[]);assert(!makeQueue('skull','exam').includes(id));checks+=3;
const oldAttempt={id:'isolated-attempt',taskId:prior,at:1,score:10,total:10},n=sanitizedLocal({history:[oldAttempt],pending:[],session:null});assert.equal(n.history.length,1);assert.equal(n.history[0].taskId,prior);checks++;
const archive=manifest.archivedAssetHashes;for(const [f,v] of Object.entries(archive)){assert.equal(hash(file('source/zoo-assets/'+f)),v);checks++;}
assert.equal(new Set(manifest.assets.map(a=>a.originalSha256)).size,5);const a5=manifest.assets.find(a=>a.originalView===5&&!a.detailOf),a6=manifest.assets.find(a=>a.detailOf);assert.equal(a6.detailOf,a5.file);assert.equal(a6.originalSha256,a5.originalSha256);assert.equal(a6.sourcePage,a5.sourcePage);assert.equal(a6.catalog,a5.catalog);checks++;
for(const img of q.images){const m=manifest.assets.find(a=>a.file===img.file);assert(m&&img.specimen&&m.catalog==='MWNH 148');const b=file('source/zoo-assets/'+img.file);assert.equal(hash(b),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(img.license,'CC BY-SA 3.0');assert.equal(img.license,m.license);assert.equal(img.licenseUrl,m.licenseUrl);assert.equal(img.url,m.sourcePage);assert.deepEqual(img.masksBeforeAnswer||[],m.masksBeforeAnswer);for(const zoom of [1,2,4]){const g=imageGeometry(800,600,...m.size,zoom),boxes=photoMaskBoxes(img,false,g);assert.equal(boxes.length,m.masksBeforeAnswer.length);assert.equal(photoMaskBoxes(img,true,g).length,0);for(const p of boxes){assert(p.left>=g.ox&&p.top>=g.oy&&p.left+p.width<=g.ox+g.iw+.001&&p.top+p.height<=g.oy+g.ih+.001)}checks+=2;}checks++;}
assert.equal(a5.masksBeforeAnswer.length,1);assert.equal(a6.masksBeforeAnswer.length,0);console.log('PASS Rangifer genus-only (no strict increase), 5 original museum photos + 1 same-image crop, 1 masked catalogue mark, 34/32 formula variants, archive and historical family key retained; '+(checks+10)+' grader, provenance, mask & history checks.');
