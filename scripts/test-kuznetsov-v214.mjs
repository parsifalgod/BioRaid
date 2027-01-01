import {readFileSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=f=>JSON.parse(readFileSync(new URL(f,root),'utf8'));
const all=read('source/zoo-specimens.json'),c=read('source/kuznetsov-coverage.json').bird,by=new Map(all.map(q=>[q.id,q]));
const expected=[
  [
    "zoo-b876",
    "Phoenicurus auroreus",
    "Phoenicurus auroreus",
    204,
    "verified-species"
  ],
  [
    "zoo-b877",
    "Pericrocotus roseus",
    "Pericrocotus divaricatus",
    171,
    "genus-only"
  ],
  [
    "zoo-b878",
    "Podoces panderi",
    "Podoces panderi",
    179,
    "genus-only"
  ],
  [
    "zoo-b879",
    "Podoces hendersoni",
    "Podoces hendersoni",
    179,
    "genus-only"
  ],
  [
    "zoo-b880",
    "Cyanopica cyana",
    "Cyanopica cyanus",
    178,
    "genus-only"
  ],
  [
    "zoo-b881",
    "Hylocichla minima",
    "Catharus minimus",
    205,
    "genus-only"
  ],
  [
    "zoo-b882",
    "Phragamaticola aedon",
    "Arundinax aedon",
    218,
    "family-only"
  ]
];
const manifest=read('source/ZOO-SOURCES-KUZNETSOV-WAVE214.json');
const ctx={ZOO_SPECIMENS:all,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(readFileSync(new URL('worker/zoo-ui.js',root),'utf8'),ctx);
const {grade,speciesUncertainChoice,genusUncertainChoice,chooseRank}=ctx.module.exports;
const hashes=new Set(),occurrences=new Set();let trials=0,images=0;
for(const [id,h,m,page,rank] of expected){
 const strict=rank==="verified-species";
 const q=by.get(id),rec=c.records.filter(r=>r.historicalName===h);
 assert.equal(rec.length,1);assert.equal(rec[0].stationId,id);assert.equal(rec[0].modernName,m);assert.equal(rec[0].page,page);
 assert.equal(rec[0].speciesIdentification,rank);assert.equal(!q.speciesUncertain,strict);assert.equal(Boolean(q.familyUncertain),rank==="family-only");assert.equal(q.latin,m);assert(q.kuznetsovPack);assert(q.sources.some(s=>s.title.includes("Кузнецов")));assert.match(q.order,/Passeriformes/);
 assert.equal(all.filter(s=>s.latin===m).length,1);assert(q.images.length>=2);for(const field of ['traits','features'])for(const opt of q[field])assert(!opt.label.includes(q.latin)&&!opt.label.toLowerCase().includes(q.name.toLowerCase()),id+' answer label leaks species');
 let specimenKey;
 for(const img of q.images){
  images++;assert.equal(img.license,'CC0');assert.equal(img.specimen,true);assert.match(img.url,/gbif\.org\/occurrence\/\d+/);
  const bytes=readFileSync(new URL('source/zoo-assets/'+img.file,root));assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  const hash=createHash('sha256').update(bytes).digest('hex');assert(!hashes.has(hash));hashes.add(hash);
  const meta=manifest[img.file];assert.equal(meta.sha256,hash);assert.equal(meta.license,'CC0');assert(meta.rightsHolder);assert(['Naturalis Biodiversity Center','Bell Museum, University of Minnesota','Yale Peabody Museum'].includes(meta.institution));assert.equal(meta.basisOfRecord,'PRESERVED_SPECIMEN');assert.match(meta.preparations,/skin/i);assert.match(meta.source,/medialib\.naturalis\.nl|bellatlas-images|images\.collections\.yale\.edu/);assert.equal(String(meta.occurrence),img.url.split('/').pop());
  specimenKey??=meta.occurrence;assert.equal(meta.occurrence,specimenKey);
 }
 assert(!occurrences.has(specimenKey));occurrences.add(specimenKey);
 for(const key of ['traits','features']){assert(q[key].filter(x=>x.correct).length>=2);assert(q[key].filter(x=>!x.correct).length>=2);assert(q[key].every(x=>x.explanation));}
 const correctIndices=k=>q[k].flatMap((x,i)=>x.correct?[i]:[]);
 const a={order:q.order,family:q.family,genus:q.genus,species:q.species,traits:correctIndices('traits'),features:correctIndices('features')};
 for(const k of ['order','family','genus','species'])assert(chooseRank(q,k,'').length>0);
 let g=grade(q,a);assert.equal(g.score,g.total,id);trials++;
 // Enumerate all visible feature/trait submissions through production grader; score matches marked exact set.
 for(const k of ['traits','features'])for(let bits=0;bits<2**q[k].length;bits++){
  const selected=q[k].flatMap((x,i)=>bits&(1<<i)?[i]:[]);
  const r=grade(q,{...a,[k]:selected});
  // True if and only if complete correct set; partial points may be awarded, never total.
  assert.equal(r.score===r.total,JSON.stringify(selected)===JSON.stringify(a[k]),id+' '+k+' '+bits);
  trials++;
 }
 if(!strict){
  const u=grade(q,{...a,species:speciesUncertainChoice});
  assert.equal(u.score,u.total,id+' uncertainty');trials++;
  const f=grade(q,{...a,species:speciesUncertainChoice,genus:genusUncertainChoice});
  assert.equal(f.score===f.total,rank==='family-only');trials++;
  const w=grade(q,{...a,species:speciesUncertainChoice,genus:genusUncertainChoice,family:'чужое семейство'});
  assert(w.score<w.total);trials++;
 }
}
assert.equal(c.strictCountLowerBound,c.records.filter(x=>x.speciesIdentification==='verified-species').length);
assert.equal(c.records.length,new Set(c.records.map(x=>x.historicalName)).size);
console.log('PASS v214: '+expected.length+' new unique historical records, '+images+' CC0 WebP assets, '+trials+' production grader submissions; 1 strict, 5 genus-only, 1 family-only');
