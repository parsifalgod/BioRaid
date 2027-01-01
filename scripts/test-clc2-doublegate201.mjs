import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman201-clc2-double-gate',key='human-clc2-doublegate201';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4103');assert(m&&m.sha256===sha(new URL('source/histo/h4103.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,5);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],c.index===1?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}
const nums=s=>[...s.matchAll(/(?:нач\.|кон\.|AK-42|WT|ΔN) (-?\d+(?:\.\d+)?)/g)].map(m=>Number(m[1]));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const rows=q.table.filter(r=>r[0]==='V-а, −100 мВ');assert.equal(rows.length,16);
const specific=row=>{const [i,f,k]=nums(row[3]);return Math.abs(i-k);};
const ratios=Array.from({length:6},(_,i)=>mean(rows.filter(r=>r[1].startsWith('Delta-N')&&r[2]===i+1).map(specific))/mean(rows.filter(r=>r[1].startsWith('WT')&&r[2]===i+1).map(specific)));
const geom=Math.exp(mean(ratios.map(Math.log))),blots=q.table.filter(r=>r[0]==='V-а, surface blot').map(r=>{const [wt,dn]=nums(r[3]);return dn/wt;});
assert(Math.abs(geom/Math.max(...blots)-F[0].value)<1e-8);
const [i0,ifin,ileak]=nums(rows.find(r=>r[1]==='WT 1')[3]),[p0,pfin,pleak]=nums(q.table.find(r=>r[0]==='V-б, +80 мВ')[3]);
const lower=Math.abs(i0-ileak)/(p0-pleak+130)/(Math.abs(ifin-ileak)/(pfin-pleak));assert(Math.abs(lower-F[1].value)<1e-10);
assert(p0-pleak<0&&p0-pleak+130>0);
assert.deepEqual(F[2].answer,[1,0,0,1,1]);assert.deepEqual(F[3].answer,[4,0,5,3,1]);assert.deepEqual(F[4].answer,[1,0,1,1,0]);
for(const [i,v] of [[0,'3,84'],[0,'3,8'],[1,'2,29'],[1,'2,3']])assert(mark26(F[i],v,F[i].unit),`${i}:${v}`);
for(const [i,v] of [[0,'6,08'],[0,'1,58'],[0,'0,384'],[1,'5,13'],[1,'11,765'],[1,'0'],[1,'-2,29']])assert(!mark26(F[i],v,F[i].unit),`${i}:${v}`);
assert.match(h,/scienceLesson\("human-clc2-doublegate201",/);assert.match(h,/humanTerms64\["human-clc2-doublegate201"\]/);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
console.log(`PASS ${id}: 5 fields, ${projs.length} independent projections, ${tests} production grader checks, source panel SHA, day-level current ratio / surface bound, leak-drift bound, registered camp.`);
