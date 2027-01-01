import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
const root=new URL('../',import.meta.url), read=s=>readFileSync(new URL(s,root)),json=s=>JSON.parse(read(s));
const all=json('source/zoo-specimens.json'),led=json('source/kuznetsov-coverage.json'),reg=json('source/zoo-regional-ids.json'),manifest=json('source/ZOO-SOURCES-WAVE194.json');
const ctx={ZOO_SPECIMENS:all,ZOO_REGIONAL_IDS:reg,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(read('worker/zoo-ui.js').toString(),ctx);
const {grade,makeQueue}=ctx.module.exports;
const expected=[['amph-098','Hyla japonica','Dryophytes japonicus','Hylidae','family',true,3,1],['amph-099','Bufo calamita','Epidalea calamita','Epidalea','genus',true,2,2],['amph-100','Bufo bufo','Bufo bufo sensu lato','Bufo','genus',false,3,3],['amph-101','Salamandra salamandra','Salamandra salamandra','Salamandra','genus',false,2,2],['amph-102','Rana terrestris','Rana arvalis','Rana','genus',false,3,3]];let checks=0;
for(const [id,hist,ref,answer,rank,wet,photos,numSpecimens] of expected){
 const q=all.find(q=>q.id===id);assert(q&&q.group==='amphibian'&&q.museumReferenceOnly&&q.studyOnly&&q.kuznetsovPack);assert.equal(q.identificationRank,rank);assert.equal(q.referenceSpecies,ref);assert.equal(q.wetSpecimenOnly,wet);assert.equal(q.images.length,photos);assert(q.images.every(i=>i.specimen===true));assert(q.traits.some(t=>t.correct)&&q.traits.some(t=>!t.correct));assert(q.features.some(t=>t.correct));assert(q.explanation.length>250);
 for(const a of [q.name,q.latin,answer,...q.acceptedNames]){let r=grade(q,{animal:a});assert.equal(r.total,1);assert.equal(r.score,1);checks++;}
 assert.equal(grade(q,{animal:'Loxodonta africana'}).score,0);assert.equal(makeQueue('amphibian','exam',[id]).length,0);assert.equal(makeQueue('all','exam',[id]).length,0);assert.equal(makeQueue('amphibian','practice',[id])[0],id);assert(!reg.core.includes(id)&&!reg.comparison.includes(id));checks+=4;
 const rec=led.amphibian.records.find(r=>r.historicalName===hist);assert(rec.museumReferenceStationIds.includes(id));assert(!rec.speciesStationIds.includes(id)&&!rec.partialStationIds.includes(id));assert(rec.mappedModernNames.includes(ref));
 const assets=q.images.map(i=>manifest.assets.find(m=>m.file===i.file));assert.equal(new Set(assets.map(m=>m.catalogNumber)).size,numSpecimens);
 for(const [i,a] of q.images.entries()){const m=assets[i];assert(m);assert.equal(m.license,a.license);assert.equal(m.licenseUrl,a.licenseUrl);assert(['CC0','CC BY 4.0'].includes(m.license));assert(!/cast|rèplica/.test(m.preparations));assert(/^https:\/\//.test(a.originalUrl)&&/^https:\/\//.test(a.url));const b=read('source/zoo-assets/'+a.file);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.length,m.bytes);assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length>2000);checks++;if(wet)assert(/alcohol|etílic/.test(m.preparations));}
}
assert.deepEqual(manifest.stations,expected.map(x=>x[0]));assert.equal(manifest.strictCoverageIncrement,0);assert.equal(manifest.assets.length,13);assert.equal(new Set(manifest.assets.map(a=>a.file)).size,13);assert.equal(led.amphibian.records.filter(r=>r.speciesStationIds.length).length,led.amphibian.speciesStationCount);
console.log(`PASS five additional true museum amphibian reference stations; 13 open photo crops; ${checks} grader, queue and asset checks; no strict promotion.`);
