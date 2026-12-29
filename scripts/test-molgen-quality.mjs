import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const root='/workspace/scratch/accf243f8794';
const h=fs.readFileSync(root+'/bioraid-account-site/.sites-checkout/source/base.html','utf8');
const clip=(a,b)=>{let i=h.indexOf(a),j=h.indexOf(b,i+1);assert(i>=0&&j>i);return h.slice(i,j)};
const {type26,mark26,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+'\n({type26,mark26,matrixScore69})');
const ui=vm.runInNewContext(clip('function matchOrder89(','function matchDisplay89(')+clip('function key26(','function explain26(')+clip('function issue26(','function graph26(')+'\n({tfOrder94,tfSegments94,tfExplanation94,key26,issue26})',{type26:f=>f.type});
const tasks=JSON.parse(fs.readFileSync(root+'/molgen-quality-v98.json','utf8')), curated=JSON.parse(fs.readFileSync(root+'/molgen-quality-v98-curation.json','utf8'));let tested=0;
assert.equal(tasks.length,10); assert.equal(curated.length,10);
for(const q of tasks){let f=q.fields[0];assert.equal(type26(f),'tf');assert.equal(f.olympPart,3);assert.equal(f.options.length,5);assert.equal(f.answer.length,5);assert(ui.tfSegments94(f),q.id+' segments');
 for(let i=0;i<32;i++){
  const v=Array.from({length:5},(_,j)=>(i>>j)&1),right=v.filter((x,j)=>x===f.answer[j]).length;assert.equal(mark26(f,v),right===5,q.id);assert.equal(matrixScore69(f,v).points,[0,0,1,2,3,5][right],q.id);tested++;
 }
 const order=Array.from(ui.tfOrder94(f,0,q.id));assert.deepEqual([...order].sort((a,b)=>a-b),[0,1,2,3,4]);
 for(const [n,j] of order.entries()){assert(ui.key26(f,0,q.id).includes(String.fromCharCode(1040+n)+') '+(f.answer[j]?'Верно':'Неверно')+' — '+f.options[j]));assert(ui.tfExplanation94(f,0,q.id).includes(String.fromCharCode(1040+n)+') '));}
 assert(curated.some(c=>c.id===q.id&&c.index===0&&c.part===3&&c.referenceIndices.length===0));
}
console.log('PASS 10 tasks; all 320 distinct binary submissions; progressive partial points, canonical keys, rationale shuffling.')
