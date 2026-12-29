import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {selectOlymp73,olympExamQuestion73,qualityOrigin139}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(')+'\n({selectOlymp73,olympExamQuestion73,qualityOrigin139})',{isPlantCabinet88:()=>false});
const start=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks;
const map=new Map(tasks.map(q=>[q.id,q]));const cstart=h.indexOf('const olympBank73=')+'const olympBank73='.length,catalog=JSON.parse(h.slice(cstart,h.indexOf(';\n',cstart)));
const review=tasks.filter(q=>q.qualityEvidence),upgraded=tasks.filter(q=>q.qualityUpgrade);
assert.equal(review.length,199);assert.equal(upgraded.length,174);
for(const q of upgraded){assert.equal(map.get(q.qualityUpgrade).qualityRevisionOf,q.id);assert(!catalog.some(c=>c.id===q.id&&c.part===3))}
const old=review.find(q=>q.fields.some(f=>f.legacyTf98)),idx=old.fields.findIndex(f=>f.legacyTf98),field=old.fields[idx],projection={id:old.id,index:idx,part:3,referenceIndices:[]};
assert.deepEqual(olympExamQuestion73(old,{ids:[old.id],selection73:{[old.id]:projection},tfBank95:true}).fields[0].answer,field.legacyTf98.answer);
assert.deepEqual(olympExamQuestion73(old,{ids:[old.id],selection73:{[old.id]:projection},tfBank95:true,tfBank98:true}).fields[0].answer,field.answer);
for(let trial=0;trial<100;trial++){
 const r=selectOlymp73(catalog,map);assert.equal(r.complete,true);
 const keys=r.selected.map(c=>{const q=map.get(c.id),origin=qualityOrigin139(q,map),group=q.calibrationGroup||origin.calibrationGroup;return group?'group:'+group:origin.photo?'photo:'+origin.photo.id:'case:'+origin.id});
 assert.equal(new Set(keys).size,80);assert.equal(new Set(r.selected.map(c=>map.get(c.id).track)).size,13);
 assert(r.selected.some(c=>c.part===3&&map.get(c.id).qualityEvidence));
}
console.log('PASS: 199 evidence-reviewed tasks, 174 paired baselines, old/updated matrix keys, 100 full independent variants with reviewed Part III and no variant collisions.');

assert.equal(qualityOrigin139(map.get('qualitydna22-01'),map).id,'dnanew03');assert.equal(qualityOrigin139(map.get('qualitydna22-02'),map).id,'dnanew27');console.log('PASS revised versions of revisions share one original family in new mock selection.');
for(const q of tasks){let r=q;const seen=new Set();while(r.qualityRevisionOf){assert(!seen.has(r.id),r.id+' cyclic revision');seen.add(r.id);assert(map.has(r.qualityRevisionOf));r=map.get(r.qualityRevisionOf)}}

for(const [id,old] of [['qualityplant25-01','phnew22'],['qualityplant25-02','plmore12'],['qualityplant25-03','bot5-12']]){assert.equal(qualityOrigin139(map.get(id),map).id,old);assert.equal(map.get(old).qualityUpgrade,id);assert(!catalog.some(c=>c.id===old&&c.part===3));assert(map.get(id).qualityEvidence);assert.equal(map.get(id).levelCalibration.grade,'A')}assert(!catalog.some(c=>c.id==='plmore12'&&c.part===4&&c.index===0));assert(!catalog.some(c=>c.id==='bot5-12'&&c.part===2&&c.index===1));console.log('PASS stronger plant revisions share origin; weaker projections excluded from future draws, original practice unchanged.');

for(const [id,old] of [['qualityhuman26-01','renal03'],['qualityhuman26-02','final100hu03'],['qualityhuman26-03','phys19']]){assert.equal(qualityOrigin139(map.get(id),map).id,old==='final100hu03'?'phys23':old);assert.equal(map.get(old).qualityUpgrade,id);assert(!catalog.some(c=>c.id===old&&c.part===3));assert(map.get(id).qualityEvidence);assert.equal(map.get(id).levelCalibration.grade,'A')}console.log('PASS three stronger human mechanisms and old baseline keys retained.');

for(const [id,old] of [['matchingfix26-01','celmore08'],['matchingfix26-02','gen5new04'],['matchingfix26-03','histc20'],['matchingfix26-04','plmore24'],['matchingfix26-05','zoo6-10']]){assert.equal(qualityOrigin139(map.get(id),map).id,old);assert.equal(map.get(old).correctedVersion135,id);assert(map.get(old).legacyAmbiguous132);assert(!catalog.some(c=>c.id===old));assert(map.get(id).qualityEvidence)}for(const [id,old] of [['qualityreal27-01','carbnew25'],['qualityreal27-02','dnadeep30']]){assert.equal(map.get(old).qualityUpgrade,id);assert.equal(qualityOrigin139(map.get(id),map).id,old);assert(map.get(id).realData&&map.get(id).qualityEvidence);assert.equal(map.get(id).levelCalibration.grade,'A')}assert(!catalog.some(c=>c.id==='dnadeep30'&&c.part===2&&c.index===0));assert.equal(tasks.filter(t=>t.legacyAmbiguous132).length,26);console.log('PASS five corrected matching origins, all archive projections excluded, two authentic published-data revisions.');

for(const [id,old] of [['qualitycarbon27-01','brmet04'],['qualitycarbon27-02','sermet03'],['qualitycarbon27-03','carbexp03']]){assert.equal(map.get(old).qualityUpgrade,id);assert.equal(qualityOrigin139(map.get(id),map).id,old);assert(map.get(id).drawAll&&map.get(id).networks.length===1);assert(!catalog.some(c=>c.id===old&&c.part===3))}assert(!catalog.some(c=>c.id==='carbexp03'&&[4,5].includes(c.part)));console.log('PASS three actual mandatory chemistry networks and original task lineage.');

for(const [id,old] of [['qualitygeneco29-01','gen5new20'],['qualitygeneco29-02','econew16']]){assert.equal(map.get(old).qualityUpgrade,id);assert.equal(qualityOrigin139(map.get(id),map).id,old);assert(map.get(id).realData&&map.get(id).dataNote&&map.get(id).qualityEvidence);assert(!map.get(id).levelCalibration);assert(!catalog.some(c=>c.id===old&&c.part===3))}console.log('PASS two authentic new genetic/ecological primary data cases, rating not yet counted.');
