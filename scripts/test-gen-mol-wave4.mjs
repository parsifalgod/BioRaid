import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>{let i=h.indexOf(a),j=h.indexOf(b,i+1);assert(i>=0&&j>i);return h.slice(i,j)};
const {type26,mark26,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+'\n({type26,mark26,matrixScore69})');
const ui=vm.runInNewContext(clip('function matchOrder89(','function matchDisplay89(')+clip('function key26(','function explain26(')+clip('function issue26(','function graph26(')+'\n({tfOrder94,tfSegments94,tfExplanation94,key26,issue26})',{type26:f=>f.type});
const start=h.indexOf('const data22=')+'const data22='.length;
const existing=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks;
const tasks=process.argv[3]?JSON.parse(fs.readFileSync(process.argv[3],'utf8')):existing.filter(q=>q.id.startsWith('finalWave4molgen'));
assert.equal(tasks.length,6);
assert.equal(new Set(tasks.map(q=>q.id)).size,6);
let tested=0;
for(const q of tasks){
 const f=q.fields[0];assert.equal(type26(f),'tf');assert([2,3].includes(f.olympPart));assert.equal(f.options.length,5);assert.equal(f.answer.length,5);
 assert(q.qualityEvidence);assert(q.qualityRevisionOf);assert(existing.some(x=>x.id===q.qualityRevisionOf));
 const segments=ui.tfSegments94(f);assert(segments,q.id+' segments');
 for(let i=0;i<32;i++){
  const v=Array.from({length:5},(_,j)=>(i>>j)&1),right=v.filter((x,j)=>x===f.answer[j]).length;
  assert.equal(mark26(f,v),right===5,q.id);assert.equal(matrixScore69(f,v).points,(f.olympPart===3?[0,0,1,2,3,5][right]:right*.5),q.id);tested++;
 }
 const order=Array.from(ui.tfOrder94(f,0,q.id));assert.deepEqual([...order].sort((a,b)=>a-b),[0,1,2,3,4]);
 for(const [n,j] of order.entries()){
  assert(ui.key26(f,0,q.id).includes(String.fromCharCode(1040+n)+') '+(f.answer[j]?'Верно':'Неверно')+' — '+f.options[j]));
  assert(ui.tfExplanation94(f,0,q.id).includes(String.fromCharCode(1040+n)+') '));
 }
 assert(f.svg.includes('viewBox')&&f.alt);assert(q.sources.length>=2);for(const g of q.fields.slice(1)){assert(mark26(g,g.answer));const wrong=g.answer.slice();wrong[0]=(wrong[0]+1)%g.right.length;assert(!mark26(g,wrong));assert.equal(matrixScore69(g,wrong).points,2);}
}
assert.deepEqual(tasks.map(q=>q.fields[0].answer.reduce((s,n)=>s+n,0)).sort(),[2,2,3,3,3,4]);
console.log('PASS 6 genetics/molecular biology cases; all '+tested+' binary submissions; progressive partial points, canonical keys, rationale shuffling and varied patterns.')
