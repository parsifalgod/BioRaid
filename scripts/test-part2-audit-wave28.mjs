import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');const clip=(a,b)=>{let i=h.indexOf(a),j=h.indexOf(b,i+1);assert(i>=0&&j>i);return h.slice(i,j)};
const {type26,mark26,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+'\n({type26,mark26,matrixScore69})');
const ui=vm.runInNewContext(clip('function matchOrder89(','function matchDisplay89(')+clip('function key26(','function explain26(')+clip('function issue26(','function graph26(')+'\n({tfOrder94,tfSegments94,tfExplanation94,key26,issue26})',{type26:f=>f.type});
const {olympExamQuestion73,olympScore73}=vm.runInNewContext(clip('function tfVersion95(','// Author variant modeled')+clip('function olympExamQuestion73(','function olympCaseScore100(')+'\n({olympExamQuestion73,olympScore73})',{matrixScore69,mark26,olympNames73:{2:'Part II'}});
const st=h.indexOf('const data22=')+'const data22='.length, tasks=JSON.parse(h.slice(st,h.indexOf(';\n',st))).tasks,by=Object.fromEntries(tasks.map(q=>[q.id,q]));
const cs=h.indexOf('const olympBank73=')+'const olympBank73='.length,cur=JSON.parse(h.slice(cs,h.indexOf(';\n',cs)));
const sample=JSON.parse(fs.readFileSync(new URL('../QA-PART2-WAVE28/part2-audit-wave28-snapshot.json',import.meta.url),'utf8')),audit=JSON.parse(fs.readFileSync(new URL('../QA-PART2-WAVE28/part2-audit-wave28.json',import.meta.url),'utf8')),patch=JSON.parse(fs.readFileSync(new URL('../QA-PART2-WAVE28/part2-audit-wave28-patch.json',import.meta.url),'utf8')),removals=JSON.parse(fs.readFileSync(new URL('../QA-PART2-WAVE28/part2-audit-wave28-curation-patch.json',import.meta.url),'utf8'));
assert.equal(sample.length,26);assert.equal(new Set(sample.map(z=>z.task.id)).size,26);
let parsedOld=0,parsedNew=0,complete=0,blanks=0,guarded=0;
for(const z of sample){
 const id=z.task.id,i=z.projection.index,old=z.task,f=old.fields[i],lab=audit.labels.find(x=>x.id===id);
 assert.equal(cur.some(c=>JSON.stringify(c)===JSON.stringify(z.projection)),!removals.some(c=>JSON.stringify(c)===JSON.stringify(z.projection)),id+' curated projection/exclusion');
 assert.equal(f.olympPart,2);assert.equal(f.type,'tf');assert.deepEqual(f.answer,lab.independentKey);
 parsedOld+=Boolean(ui.tfSegments94(f));
 const neu=structuredClone(old);
 for(const a of patch.filter(x=>x.id===id)){
  assert(!a.path.some(k=>['answer','value','regions','accept','legacyTf95','legacyTf98'].includes(k)));
  let parent=neu;for(const k of a.path.slice(0,-1))parent=parent[k];let k=a.path.at(-1);assert.deepEqual(parent[k],a.old,id+' guard at '+a.path.join('.'));parent[k]=a.new;guarded++;
 }
 assert.deepEqual(by[id],neu,id+' exact integrated guarded task');
 // Verify all fields' historical answer keys untouched, including nonselected fields and immutable scoring metadata.
 for(let j=0;j<old.fields.length;j++)for(const k of ['answer','value','regions','accept','type','olympPart','unit','legacyTf95','legacyTf98'])assert.deepEqual(neu.fields[j][k],old.fields[j][k],id+' key '+j+'/'+k);
 const nf=neu.fields[i];assert(ui.tfSegments94(nf),id+' rationale must parse');parsedNew++;
 const projected=olympExamQuestion73(neu,{tfBank95:true,tfBank98:true,selection73:{[id]:z.projection},ids:[id]});assert.equal(projected.fields.length,1);assert.equal(projected.fields[0].olympPart,2);assert.deepEqual(projected.fields[0].answer,nf.answer);assert.deepEqual(Array.from(projected.examVisual73).length,z.projection.referenceIndices.length);
 // Fresh exam must use linear II grading, not progressive III. Also all partial drafts (including blanks) preserve key/points.
 for(let n=0;n<243;n++){
  let t=n;const v=[];for(let j=0;j<5;j++){const a=t%3;t=Math.floor(t/3);v.push(a===2?null:a)}
  const right=v.filter((x,j)=>x===f.answer[j]).length;assert.equal(mark26(f,v),mark26(nf,v));assert.equal(mark26(nf,v),right===5);assert.equal(matrixScore69(nf,v).points,right*.5);assert.equal(matrixScore69(nf,v).max,2.5);
  const score=olympScore73(2,projected.fields[0],v);assert.equal(score.score,right*.5);assert.equal(score.max,2.5);
  if(v.every(Number.isInteger))complete++;else blanks++;
 }
 const order=Array.from(ui.tfOrder94(nf,i,id));assert.deepEqual([...order].sort((a,b)=>a-b),[0,1,2,3,4]);const segments=ui.tfSegments94(nf);for(const [n,j] of order.entries()){
  let lettr=String.fromCharCode(1040+n);assert(ui.key26(nf,i,id).includes(lettr+') '+(nf.answer[j]?'Верно':'Неверно')+' — '+nf.options[j]));assert(ui.tfExplanation94(nf,i,id).includes(lettr+') '+segments[j]));
 }
}
assert.equal(guarded,patch.length);assert.equal(parsedOld,21);assert.equal(parsedNew,26);assert.equal(complete,832);assert.equal(blanks,5486);
for(const r of removals)assert(sample.some(z=>JSON.stringify(z.projection)===JSON.stringify(r))&&r.part===2);
const ids=new Set(removals.map(r=>r.id));const before=cur.filter(c=>c.part===2).length,after=cur.filter(c=>!(c.part===2&&removals.some(r=>JSON.stringify(r)===JSON.stringify(c)))).filter(c=>c.part===2).length;assert.equal(before,after);for(const r of removals)assert(!cur.some(c=>JSON.stringify(c)===JSON.stringify(r)));
const byTrack={};for(const c of cur.filter(c=>c.part===2&&!removals.some(r=>JSON.stringify(r)===JSON.stringify(c)))){const q=by[c.id];if(q)byTrack[q.track]=(byTrack[q.track]||0)+1};assert.equal(Object.keys(byTrack).length,13);
console.log('PASS 26 exact fresh projected fields; 130 independently derived keys; '+guarded+' text guards preserve all nonselected and selected historical keys; parsed rationale '+parsedOld+'→'+parsedNew+'; '+complete+' complete binary vectors, '+blanks+' incomplete ternary drafts × unchanged exact/linear II score; 5/5 max 2.5; shuffled explanation/key association verified. Optional future exclusions '+removals.length+', current II pool '+after+'; remaining by track '+JSON.stringify(byTrack));
