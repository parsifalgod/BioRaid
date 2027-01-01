import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman208-tiplink-mechanics',key='human-tiplink-mechanics208';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4153');assert(m&&m.sha256===sha(new URL('source/histo/h4153.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,4);assert(!projs.some(c=>c.index===4));
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;assert.equal(grades[id+':3:4'],'C');
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}




const D=q.table.slice(1).map(r=>r[2].split('; ').map(v=>Number(v.replace(',','.'))));
const G=[0,1,2].map(i=>{const [K,r,h,N,I,L,XR,XCa]=D.map(a=>a[i]);const g=(i===2?.420:.462)/h,KGS=K*r,KSP=K*(1-r),k=KGS/(g*g*L),tR=KSP*XR/(g*L),tMax=KSP*(XR-XCa)/(g*L);return {KGS,k,g,L,N,I,dU:(tMax*tMax-tR*tR)/(2*k)}});
const [a,b,c]=G, exact1=Math.sqrt(b.KGS/(b.L*a.k))/b.g,exact2=b.dU/c.dU,exact3=Math.max(1000*b.I/(8.3*(2/3)*b.N),1000*c.I/(15*(2/3)*c.N));
for(const [i,x] of [exact1,exact2,exact3].entries())assert(Math.abs(F[i].value-x)<1e-8,i+':'+x);
assert.deepEqual(F[3].answer,[1,0,1,1,0]);assert.deepEqual(F[4].answer,[1,1,0,1,0]);
for(const [i,v] of [[0,'1,68'],[0,'1,7'],[1,'0,55'],[1,'0,6'],[2,'2,93'],[2,'2,9']])assert(mark26(F[i],v,F[i].unit),i+':'+v);
for(const [i,v] of [[0,'0,1914'],[0,'0,1138'],[0,'2,828'],[1,'1,81'],[1,'53,42'],[1,'55,3'],[2,'2,36'],[2,'1,966'],[2,'0,293']])assert(!mark26(F[i],v,F[i].unit),i+':'+v);
assert.match(h,/scienceLesson\("human-tiplink-mechanics208",/);assert.match(h,/humanTerms64\["human-tiplink-mechanics208"\]/);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
console.log(`PASS ${id}: 5 fields, ${projs.length} projections, ${tests} production grader/projection checks, 3 exact source-table recalculations, source SHA and registered camp.`);
