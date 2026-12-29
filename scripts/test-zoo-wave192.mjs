import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
const root=new URL('../',import.meta.url), read=s=>readFileSync(new URL(s,root)),json=s=>JSON.parse(read(s));
const all=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json'),reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-WAVE192.json');
const ctx={ZOO_SPECIMENS:all,ZOO_REGIONAL_IDS:reg,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(read('worker/zoo-ui.js').toString(),ctx);
const {grade,makeQueue}=ctx.module.exports;
const skulls=[
 ['skull-kuz-126','Rhinolophus bocharicus','Rhinolophus bocharicus',46,'genus','Rhinolophus',[[1,1,2,3,2,1,3,3],[1,1,1,3,2,1,3,3]],[32,30]],
 ['skull-kuz-127','Vespertilio sinensis','Vespertilio superans',59,'family','Vespertilionidae',[[2,1,1,3,3,1,2,3]],[32]]
];
const amphibians=[['amph-095','Onychodactylus fischeri','Onychodactylus fischeri','Onychodactylus',true,3],['amph-096','Rana esculenta','Pelophylax lessonae','Pelophylax',false,2],['amph-097','Rana rugosa sensu Kuznetsov','Glandirana emeljanovi','Glandirana',true,1]];
let checks=0;
function study(q,group){assert(q);assert(q.studyOnly&&q.kuznetsovPack&&q.showPhotoContext);assert.equal(q.group,group);assert.equal(makeQueue(group,'exam',[q.id]).length,0);assert.equal(makeQueue('all','exam',[q.id]).length,0);assert.equal(makeQueue(group,'practice',[q.id])[0],q.id);assert(!reg.core.includes(q.id)&&!reg.comparison.includes(q.id));assert(q.traits.some(t=>t.correct)&&q.traits.some(t=>!t.correct));assert(q.explanation.length>250);assert(q.sources.length>=4);checks+=3;}
for(const [id,latin,hist,page,rank,answer,formulas,totals] of skulls){
 const q=all.find(q=>q.id===id);study(q,'skull');assert.equal(q.latin,latin);assert.equal(q.identificationRank,rank);assert.equal(q.referenceSpecies,latin);assert(q.referenceAfterIdentity);assert(q.images.length===3&&q.images[2].originalUrl===q.images[1].originalUrl);
 assert.equal(all.filter(x=>x.group==='skull'&&!x.retired&&x.latin===latin).length,1);
 assert.deepEqual([q.formula,...(q.formulaAlternatives||[])].map(f=>[...f.upper,...f.lower]),formulas);
 for(let j=0;j<formulas.length;j++){
  const f=formulas[j],diet='Преимущественно беспозвоночные';assert.equal(f.reduce((a,b)=>a+b,0)*2,totals[j]);assert.equal(q.diet,diet);
  for(const a of [answer,latin,q.name,...q.acceptedNames]){let r=grade(q,{animal:a,formula:f.map(String),diet});assert.equal(r.total,10);assert.equal(r.score,10);checks++;}
  for(let i=0;i<8;i++){const bad=f.map(String);bad[i]=String(f[i]+5);assert.equal(grade(q,{animal:answer,formula:bad,diet}).score,9);checks++;bad[i]='';assert.equal(grade(q,{animal:answer,formula:bad,diet}).score,9);checks++;}
  assert.equal(grade(q,{animal:answer,formula:f.map(String),diet:'Хищное'}).score,9);assert.equal(grade(q,{animal:'дятел',formula:f.map(String),diet}).score,9);checks+=2;
 }
 const rec=led.skull.stationCandidates.filter(r=>r.stationId===id);assert.equal(rec.length,1);assert.equal(rec[0].historicalName,hist);assert.equal(rec[0].page,page);assert.equal(rec[0].status,rank+'-only');assert.equal(led.skull.stationCandidates.filter(r=>r.historicalName===hist).length,1);
}
for(const [id,hist,ref,answer,wet,photos] of amphibians){
 const q=all.find(q=>q.id===id);study(q,'amphibian');assert.equal(q.identificationRank,'genus');assert.equal(q.referenceSpecies,ref);assert(q.museumReferenceOnly);assert.equal(q.wetSpecimenOnly,wet);assert.equal(q.images.length,photos);assert(q.images.every(i=>i.specimen===true));
 for(const a of [q.name,q.latin,answer,...q.acceptedNames]){let r=grade(q,{animal:a});assert.equal(r.total,1);assert.equal(r.score,1);checks++;}
 assert.equal(grade(q,{animal:'Onca pardus'}).score,0);checks++;
 const rec=led.amphibian.records.find(r=>r.historicalName===hist);assert(rec.museumReferenceStationIds.includes(id));assert(!rec.speciesStationIds.includes(id)&&!rec.partialStationIds.includes(id));assert(rec.mappedModernNames.includes(ref));
 if(id==='amph-096'){assert.equal(grade(q,{animal:'Pelophylax esculentus'}).score,0);checks++;assert(!q.acceptedNames.includes('Rana esculenta'));}
}
const actualIds=[...skulls.map(s=>s[0]),...amphibians.map(s=>s[0])];assert.deepEqual(manifest.stations,actualIds);assert.equal(manifest.strictCoverageIncrement,0);assert.equal(manifest.assets.length,12);assert.equal(new Set(manifest.assets.map(a=>a.file)).size,12);
for(const id of actualIds){let q=all.find(q=>q.id===id);for(const a of q.images){const m=manifest.assets.find(m=>m.file===a.file);assert(m);assert.equal(m.license,a.license);assert.equal(m.licenseUrl,a.licenseUrl);assert(['CC0','CC BY 4.0'].includes(m.license));assert(/^https:\/\//.test(a.originalUrl)&&/^https:\/\//.test(a.url));const b=read('source/zoo-assets/'+a.file);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length>2000);checks++;}}
assert.equal(led.skull.stationCandidates.filter(r=>r.status==='verified-species').length,led.skull.strictCountLowerBound);assert.equal(led.amphibian.records.filter(r=>r.speciesStationIds.length).length,led.amphibian.speciesStationCount);
console.log(`PASS five source-verified museum study stations, twelve open photo crops, both Rhinolophus normative formula alternatives, ${checks} grader/asset/queue checks; no changes to strict or controlled exam coverage.`);
