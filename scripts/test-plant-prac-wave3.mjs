import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>{let i=h.indexOf(a),j=h.indexOf(b,i+1);assert(i>=0&&j>i);return h.slice(i,j)};
const {type26,mark26,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function pointInRegion31(','function curvePointOK31(')+clip('function mark26(','function picture26(')+'\n({type26,mark26,matrixScore69})');
const start=h.indexOf('const data22=')+'const data22='.length;
const existing=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks;
const tasks=process.argv[3]?JSON.parse(fs.readFileSync(process.argv[3],'utf8')):existing.filter(q=>q.id.startsWith('final106plant'));
assert.equal(tasks.length,5);assert.equal(new Set(tasks.map(q=>q.photo.id)).size,5);let points=0,number=0,choices=0,permutations=0,tf=0;
function perm(a){return a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,k)=>k!==i)).map(p=>[x,...p]));}
for(const q of tasks){
 const old=existing.find(x=>x.id===q.qualityRevisionOf);assert(old&&old.plantLab&&old.photo.id===q.photo.id);assert.deepEqual(old.photo,q.photo);assert(q.qualityEvidence&&q.plantLab);assert(q.sources.length>=2);
 for(const f of q.fields){
  number++;
  if(f.type==='point'){
   for(const p of f.regions){const xy=[0,1].map(k=>p.reduce((s,v)=>s+v[k],0)/p.length);assert.equal(mark26(f,xy),true,q.id+': '+f.label);points++}
   assert.equal(mark26(f,[0,0]),false);assert.equal(mark26(f,[100,100]),false)
  }else if(f.type==='tf'){
   for(let i=0;i<32;i++){const v=[0,1,2,3,4].map(k=>(i>>k)&1),right=v.filter((x,k)=>x===f.answer[k]).length;assert.equal(mark26(f,v),right===5);assert.equal(matrixScore69(f,v).points,right*.5);tf++}
  }else if(f.type==='match'){
   for(const v of perm(f.answer)){const right=v.filter((x,k)=>x===f.answer[k]).length;assert.equal(mark26(f,v),right===f.answer.length);assert.equal(matrixScore69(f,v).points,right*.5);permutations++}
  }else if(f.type==='choice'){
   for(let k=0;k<f.options.length;k++){assert.equal(mark26(f,k),k===f.answer);choices++}
  }else assert.fail(f.type);
 }
}
console.log('PASS 5 image-dependent stations, '+number+' fields, '+points+' polygon centers accepted and background rejected, '+tf+' TF binary vectors, '+permutations+' match permutations, '+choices+' choice submissions.');
