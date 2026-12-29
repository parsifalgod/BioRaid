import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {selectOlymp100,olympExamQuestion73,olympCaseScore100,olympTotals73}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(')+'\n({selectOlymp100,olympExamQuestion73,olympCaseScore100,olympTotals73})',{gradeField22:(f,v)=>+v===f.value,isPlantCabinet88:()=>false});
const start=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks;
const map=new Map(tasks.map(q=>[q.id,q]));const cstart=h.indexOf('const olympBank73=')+'const olympBank73='.length,catalog=JSON.parse(h.slice(cstart,h.indexOf(';\n',cstart)));
let multiIds=new Set();
for(let trial=0;trial<100;trial++){
 const r=selectOlymp100(catalog,map);assert.equal(r.complete,true);assert.equal(r.selected.length,83);
 assert.equal(JSON.stringify(r.counts),JSON.stringify({1:30,2:26,3:13,4:10,5:4}));
 const keys=r.selected.map(c=>{const q=map.get(c.id),origin=q.qualityRevisionOf?map.get(q.qualityRevisionOf)||q:q;return origin.photo?'photo:'+origin.photo.id:'case:'+origin.id});assert.equal(new Set(keys).size,83);assert.equal(new Set(r.selected.map(c=>map.get(c.id).track)).size,13);
 const e={ids:r.selected.map(c=>c.id),selection73:Object.fromEntries(r.selected.map(c=>[c.id,c])),tfBank95:true,tfBank98:true,format100:true},result={};
 for(const c of r.selected){
  const q=olympExamQuestion73(map.get(c.id),e),w={fields:{},units:{}};
  for(const [i,f] of q.fields.entries()){w.fields[i]=f.answer??(String(f.value));w.units[i]=f.unit??'';}
  const score=olympCaseScore100(q,w);assert(Math.abs(score.score-score.max)<1e-8,q.id);result[c.id]={olymp73:score};
  const empty=olympCaseScore100(q,{fields:{},units:{}});assert.equal(empty.score,0,q.id);
  if(c.extraIndices){multiIds.add(c.id);assert.equal(q.fields.length,3);assert.equal(score.max,5);const saved=w.fields[0];w.fields[0]=undefined;assert.equal(olympCaseScore100(q,w).score,4);w.fields[0]=saved;}
 }
 const totals=olympTotals73(result);assert.equal(totals.max,211);assert.equal(totals.score,211);assert.deepEqual(Array.from(totals.rows,r=>r.max),[30,65,65,38,13]);
}
assert(multiIds.size>=3);
console.log('PASS 100 variants 2025/26: 83 distinct cases and 211 training points, per-part maxima 30/65/65/38/13, blank/complete/weighted numeric partial credit, all 13 directions.');
