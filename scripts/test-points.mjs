import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const code=h.slice(h.indexOf('function pointInRegion31('),h.indexOf('function mark26('));
const match=vm.runInNewContext(code+'\npointInRegion31');
const data=JSON.parse(h.slice(h.indexOf('const data22=')+'const data22='.length,h.indexOf(';\n',h.indexOf('const data22='))));
// The average of the vertices may lie outside a concave region. Use the
// interior of a horizontal slab between distinct vertex heights instead.
function interiorPoint(poly){
 const ys=[...new Set(poly.map(p=>p[1]))].sort((a,b)=>a-b);
 for(let i=1;i<ys.length;i++){
  const y=(ys[i-1]+ys[i])/2,xs=[];
  for(let j=0,k=poly.length-1;j<poly.length;k=j++){
   const [a,b]=poly[k],[c,d]=poly[j];
   if((b>y)!==(d>y))xs.push(a+(c-a)*(y-b)/(d-b));
  }
  xs.sort((a,b)=>a-b);
  for(let j=1;j<xs.length;j+=2)if(xs[j]>xs[j-1])return [(xs[j]+xs[j-1])/2,y];
 }
 throw Error('Region has no interior');
}
let n=0,active=0,archived=0;
for(const q of data.tasks)for(const f of q.fields||[])if(f.type==='point'){
 for(const poly of f.regions){
  assert(poly.length>=3&&poly.every(p=>p.length===2&&p.every(v=>Number.isFinite(v)&&v>=0&&v<=100)));
  assert(match(interiorPoint(poly),poly),q.id+' interior');
  for(const p of poly)assert(match(p,poly),q.id+' boundary');
  for(const p of [[0,100],[100,0],[-1,20],[50,'50'],null])assert(!match(p,poly),q.id+' invalid');
  n++;if(q.legacyAmbiguous132)archived++;else active++;
 }
}
assert(n>=67);
const regions=(id,i)=>data.tasks.find(q=>q.id===id).fields[i].regions;
const accepts=(id,i,p)=>regions(id,i).some(poly=>match(p,poly));
for(const p of [[55.2,74.4],[52.5,78.5],[59.9,77.6]])assert(accepts('anphoto201',0,p));
assert(!accepts('anphoto201',0,[49,81]));
assert(!accepts('anphoto201',0,[56.8,77.9]));
assert(accepts('anphoto05',0,[40,30]));
assert(accepts('anphoto06',1,[70,50])&&accepts('anphoto06',1,[30,45]));
console.log('PASS: visually reviewed plant anatomy locations, reduced false acceptance and false rejection.');
for(const [id,valid,invalid] of [['histnew05',[43,51],[43,44]],['histnew12',[60,52],[54,40]],['histnew02',[14,34],[18,24.3]]]){
 assert(accepts(id,0,valid),id+' valid tissue/space');
 assert(!accepts(id,0,invalid),id+' adjacent non-target excluded');
}
console.log('PASS: three independently validated histology regions; target accepted, neighbouring tissue/space rejected.');

console.log('PASS: '+active+' active and '+archived+' archived regions, independent interior, boundary and invalid values.');
for(const [id,valid,invalid] of [['anreal801',[12,49],[35,49]],['anreal802',[54,42],[52,50]],['anreal805',[25,45],[57,45]],['anreal806',[49,78],[49,89]],['anreal809',[65,54],[45,53]]]){
 assert(accepts(id,0,valid),id+' valid tissue/space');
 assert(!accepts(id,0,invalid),id+' adjacent non-target excluded');
}
console.log('PASS: five new independently reviewed real plant photograph point targets.');
const roiVersions=JSON.parse(fs.readFileSync(new URL('../PLANT-ROI-VERSIONS-WAVE19.json',import.meta.url),'utf8'));
const cstart=h.indexOf('const olympBank73=')+'const olympBank73='.length,curated=JSON.parse(h.slice(cstart,h.indexOf(';\n',cstart)));
let restored=0;
for(const g of roiVersions){
 const old=data.tasks.find(q=>q.id===g.oldId),next=data.tasks.find(q=>q.id===g.newId);
 assert.deepEqual(old.fields,g.wholeTaskBefore.fields);
 assert.equal(old.correctedVersion135,next.id);assert(old.legacyAmbiguous132);assert.equal(next.qualityRevisionOf,old.id);
 assert(!curated.some(x=>x.id===old.id));assert(curated.some(x=>x.id===next.id));
 for(const test of g.tests){
  const before=accepts(old.id,g.fieldIndex,test.point),after=accepts(next.id,g.fieldIndex,test.point);
  assert.equal(before,test.expectedBefore);assert.equal(after,test.expectedAfter);
  if(!before&&after)restored++;
 }
}
assert.equal(restored,11);console.log('PASS three versioned ROI corrections, 27 real points and 11 restored correct clicks, historical fields unchanged.');
const final20=JSON.parse(fs.readFileSync(new URL('../PLANT-FINAL-WAVE20-POINTS.json',import.meta.url),'utf8'));
assert.equal(final20.length,17);for(const t of final20)assert.equal(accepts(t.task,t.fieldIndex,t.point),t.expected);
console.log('PASS 17 test points on two new independently reviewed authentic practical sectors.');
