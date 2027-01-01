import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),read=n=>fs.readFileSync(new URL(n,root),'utf8'), h=read('source/base.html');
const id='realcarbon233-tracer-positions', key='carbon-tracer-positions233',clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)},obj=k=>JSON.parse(clip('const '+k+'=',';\n').slice(k.length+7));
const by=new Map(obj('data22').tasks.map(q=>[q.id,q])),q=by.get(id),f=q.fields[0],projs=obj('olympBank73').filter(c=>c.id===id);
const {mark26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'&&!!q.plantLab});
assert.equal(q.track,'carbon');assert.equal(q.fields.length,1);assert.equal(f.type,'match');assert.deepEqual(f.answer,[3,5,2,0,1]);assert.equal(f.right.length,10);assert.equal(new Set(f.right).size,10);assert.equal(projs.length,1);assert(olympCandidate73(by,projs[0]));
const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:projs[0]},tfBank95:true,tfBank98:true});assert.equal(ex.fields.length,1);assert.equal(ex.title,'Задание 1');assert.equal(ex.table,q.table);assert.equal(ex.text,q.text);assert.equal(ex.realData,false);assert.equal(ex.photo.id,'h4267');assert(!ex.photo.alt.includes('глутамин'));
let n=0;for(let i=0;i<100000;i++){let j=i;const a=Array.from({length:5},()=>{const r=j%10;j=Math.floor(j/10);return r;});const count=a.reduce((n,y,k)=>n+(y===f.answer[k]),0);assert.equal(mark26(f,a,null),count===5);assert.equal(olympScore73(4,f,a).score,count*.5);n++;}
for(const a of [[],[3,5,2,0],[3,5,2,0,'1'],[3,5,2,0,10],[3,5,2,0,1,1]])assert(!mark26(f,a));
// Scientific verification from printed P and O values. Observed C0,C2,C5 extracted from pinned author MID CSV.
const observed={A:[.19580084230071226,.33521871312238843,.30214124775879053],B:[.43360324612791157,.3948612490816787,.007468640893265792],C:[.6052533781284783,.03769399012179896,.06884339582900734],D:[.41078342109902316,.3226885053913985,.1081594852997037],E:[.206411128480848,.3981995624268547,.23044081736860214]};
const parse=s=>s.split('; ').map(v=>Number(v.replace(',','.'))),sigs={};
assert.deepEqual(q.table.slice(1).map(x=>x[0]),['C','A','E','B','D']);
for(const row of q.table.slice(1)){
 const [name,p0,o0]=row,P=parse(p0),O=parse(o0);assert.equal(P.length,4);assert.equal(O.length,5);const sum=a=>a.reduce((s,x)=>s+x,0);assert(Math.abs(sum(P)-1)<.0003&&Math.abs(sum(O)-1)<.0003);
 // Alternative construction: independently assign the position-unknown M1/M2 populations
 // to each extremal configuration; then compute the product generating polynomial.
 const polynomials=[];
 for(const a of [0,1])for(const b of [1,2]){
  const ac=[P[0],0,P[3]];ac[a]+=P[1];ac[b]+=P[2];
  const c=Array(7).fill(0);
  for(let i=0;i<3;i++)for(let j=0;j<5;j++)c[i+j]+=ac[i]*O[j];
  assert(Math.abs(sum(c)-1)<.0007);polynomials.push(c);
 }
 const bits=[0,2,5].map((k,j)=>{const v=observed[name][j],a=polynomials.map(poly=>poly[k]),lo=Math.min(...a),hi=Math.max(...a);return v>hi+.02?'↑':v<lo-.02?'↓':'≈'});
 sigs[name]=bits.join('');
}
assert.deepEqual(['A','B','C','D','E'].map(k=>sigs[k]),['↓↓↑','↓↑≈','↓≈↑','↓↑↑','↑↓↑']);assert.deepEqual(f.answer.map(i=>f.right[i].slice(0,3)),['↓↓↑','↓↑≈','↓≈↑','↓↑↑','↑↓↑']);
assert.equal(f.right[8].split(' — ')[1],f.right[2].split(' — ')[1]);assert.equal(f.right[9].split(' — ')[1],f.right[0].split(' — ')[1]);
const m=JSON.parse(read('REAL-VISUAL-SOURCES-29DEC.json')).filter(a=>a.photo?.id==='h4267');assert.equal(m.length,1);assert.equal(m[0].sha256,crypto.createHash('sha256').update(fs.readFileSync(new URL('source/histo/h4267.jpg',root))).digest('hex'));assert.equal(m[0].photo.license,'CC BY 4.0');assert(m[0].photo.author.includes('Copeland'));assert.equal(m[0].dataLicense.name,'MIT');assert.equal(m[0].originals.length,3);assert.equal(m[0].dataOriginals.length,1);assert.equal(m[0].cropCoordinates.length,6);assert(m[0].dataOriginals[0].url.includes('354bd99459367f373c7b8a641bca4667bf96c779'));
assert.equal(q.photo.panels.length,6);for(const p of q.photo.panels)assert(p.x>=0&&p.y>=0&&p.w>0&&p.h>0&&p.x+p.w<=1.00001&&p.y+p.h<=1.00001);
const camps=JSON.parse(read('SCIENCE-CAMPS-29DEC.json')).filter(a=>a.key===key);assert.equal(camps.length,1);assert.deepEqual(camps[0].ids,[id]);assert.equal(camps[0].quiz.options.length,3);assert.equal(camps[0].quiz.wrongWhy.length,2);
const wk=JSON.parse(read('worker/index.js').match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(wk.filter(k=>k===key).length,1);assert.equal(h.split("scienceLesson('"+key+"',").length,2);
assert(by.has('realcarbon182-cyclic-ppp'));assert.equal(obj('olympProjectedGrades154')[id+':4:0'],'A');
console.log('PASS',id,n,'actual exact grader + partial scores, independent convolution and model bounds, blind projection, cited image/data hashes/rights and camp registry.');
