import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),read=n=>fs.readFileSync(new URL(n,root),'utf8'), h=read('source/base.html');
const id='realhuman232-renal-pressure-clearance', key='human-renal-filtration232',clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)},obj=k=>JSON.parse(clip('const '+k+'=',';\n').slice(k.length+7));
const by=new Map(obj('data22').tasks.map(q=>[q.id,q])),q=by.get(id),f=q.fields,projs=obj('olympBank73').filter(c=>c.id===id);
const {mark26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'&&!!q.plantLab});
assert.equal(f.length,3);assert.deepEqual(f.map(x=>x.type),['num','num','tf']);assert.deepEqual(f[2].answer,[1,0,1,0,1]);assert.equal(projs.length,3);assert.deepEqual(projs.map(c=>c.part),[5,5,3]);
for(const c of projs){assert(olympCandidate73(by,c));const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.fields.length,1);assert.equal(ex.title,'Задание 1');assert.equal(ex.photo.id,'h4264');assert.equal(ex.table,q.table);assert.equal(ex.text,q.text);assert.equal(ex.realData,false);assert.equal(ex.fields[0],f[c.index]);}
let n=0;for(let i=0;i<32;i++){const a=Array.from({length:5},(_,k)=>(i>>k)&1);const correct=a.reduce((n,y,j)=>n+(y===f[2].answer[j]),0);assert.equal(mark26(f[2],a),correct===5);assert.equal(olympScore73(3,f[2],a).score,[0,0,1,2,3,5][correct]);n++;}
for(let k=0;k<2;k++){
 for(const s of [f[k].value.toString(),f[k].value.toFixed(2),f[k].value.toFixed(2).replace('.',','),f[k].value.toExponential(3)]){assert(mark26(f[k],s,'%'));assert.equal(olympScore73(5,f[k],s,'%').score,3);n++;}
 for(const s of ['0','-9','1000','not a number']){assert(!mark26(f[k],s,'%'));n++;}
}
const rn=x=>Number(x.replace(',','.'));
const P=q.table[0].slice(1).flatMap(s=>s.split('; ').map(v=>Number.parseInt(v,10)));assert.deepEqual(P,[55,70,85,100,115,130]);
// Independent computation and construct a feasible efferent choice below the per-animal limit.
const thresholds=g=>q.table.slice(1).filter(row=>row[0].startsWith(g+' ·')).map(row=>{
 const R=row.slice(1).flatMap(s=>s.split('; ').map(rn));const Q=R.map((r,j)=>P[j]/r);const v=Q.map(z=>z/Q[0]);assert(v.every(x=>x>=1));
 const thresholds=v.map(z=>Math.max(0,1-36.5/(35*z)));const D=Math.max(...thresholds);
 for(let i=0;i<P.length;i++){
  const R_out=35/Q[0]*(1-thresholds[i]);assert(R_out>0&&R_out<R[i]);const filtration=Q[i]*R_out-20;
  assert(filtration>=13.5-1e-8&&filtration<=16.5+1e-8);
 }
 return [D,v.indexOf(Math.max(...v))];
});
const ko=thresholds('G12/13');const need=ko.map(x=>x[0]).sort((a,b)=>a-b)[5];assert.equal(ko[5][1],4);assert(Math.abs(need*100-f[0].value)<.001);
assert.equal(ko.filter(x=>x[0]<=need+1e-12).length,6);
assert.equal(ko.filter(x=>x[0]<=need-1e-6).length,5);
const qko=thresholds('Gq/11').map(x=>x[0]).sort((a,b)=>a-b)[5];assert(Math.abs(qko*100-49.53072046569117)<.003);assert(!mark26(f[0],String(qko*100),'%'));
const minSecretion=100*(1-8.810*.103333/(9.125*.110000));assert(Math.abs(f[1].value-minSecretion)<.0004);
const waterRatio=(1.386429/9.125)/(1.270714/8.810);assert(waterRatio>1&&waterRatio/1.1<1);
const m=JSON.parse(read('REAL-VISUAL-SOURCES-29DEC.json')).filter(a=>a.photo?.id==='h4264');assert.equal(m.length,1);assert.equal(m[0].sha256,crypto.createHash('sha256').update(fs.readFileSync(new URL('source/histo/h4264.jpg',root))).digest('hex'));assert.equal(m[0].photo.license,'CC BY 4.0');assert(m[0].photo.author.includes('Ramesh Chennupati'));assert.equal(m[0].originals.length,3);assert.equal(m[0].dataOriginals.length,1);assert.equal(q.photo.panels.length,5);for(const p of q.photo.panels)assert(p.x>=0&&p.y>=0&&p.w>0&&p.h>0&&p.x+p.w<=1.00001&&p.y+p.h<=1.00001);
const camps=JSON.parse(read('SCIENCE-CAMPS-29DEC.json')).filter(a=>a.key===key);assert.equal(camps.length,1);assert.deepEqual(camps[0].ids,[id]);assert.equal(camps[0].quiz.options.length,3);assert.equal(camps[0].quiz.wrongWhy.length,2);
const wk=JSON.parse(read('worker/index.js').match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(wk.filter(k=>k===key).length,1);assert.equal(h.split("scienceLesson('"+key+"',").length,2);
assert(by.has('realhuman184-renal-osmostress'));assert(by.has('realhuman231-titin-moments'));assert.deepEqual(projs.map(c=>obj('olympProjectedGrades154')[id+':'+c.part+':'+c.index]),['A','B','B']);
console.log('PASS',id,n,'actual grader vectors, 3 timed projections and blind metadata; feasibility + lower-bound proof from printed 14 paired resistance series, group mean clearance keys, source/license/SHA, camp intact.');
