import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman203-v2r-compartments',key='human-v2r-compartments203';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4113');assert(m&&m.sha256===sha(new URL('source/histo/h4113.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,4);assert(!projs.some(c=>c.index===3));
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}

const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const lookup=(src,group)=>{const row=q.table.find(r=>r[0]===src&&r[1]===group);assert(row,src+' '+group);return mean(row[2].split('; ').map(v=>Number(v.replace(',','.'))))};
const T=(group,comp)=>lookup('IV-D • log₁₀(τ/Kₐ), mini-Gq',group+' • '+comp);
const exact1=10**((T('V2R','РЭ')-T('V2R','ПМ'))-(T('химера','РЭ')-T('химера','ПМ')));
const R=['s','q'].map(s=>{const f=g=>lookup('IV-B • ΔBRET, mini-G'+s,g+' • 45 мин • 1 мкМ');return f('Δβarr')/f('исходная')});
const exact2=100*(Math.min(...R)/.8-Math.max(...R)/1.2);
const S=['ПМ','РЭ'].map(c=>{const f=g=>lookup('III • DAG-BRET, '+c,g+' • АВП')-lookup('III • DAG-BRET, '+c,g+' • носитель');return 100*(1-f('YM')/f('контроль'))});
for(const [i,x] of [exact1,exact2,S[0]-S[1]].entries())assert(Math.abs(F[i].value-x)<1e-10);
assert.deepEqual(F[3].answer,[3,0,1,2,4]);assert.deepEqual(F[4].answer,[0,1,1,0,1]);
for(const [i,v] of [[0,'3,14'],[0,'3,1'],[1,'12,44'],[1,'12,4'],[2,'21,64'],[2,'21,6']])assert(mark26(F[i],v,F[i].unit),i+':'+v);
for(const [i,v] of [[0,'0,497'],[0,'2,52'],[0,'2,37'],[1,'38,82'],[1,'51,26'],[1,'0,1244'],[2,'98,09'],[2,'76,45'],[2,'-21,64']])assert(!mark26(F[i],v,F[i].unit),i+':'+v);
assert.match(h,/scienceLesson\("human-v2r-compartments203",/);assert.match(h,/humanTerms64\["human-v2r-compartments203"\]/);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
console.log(`PASS ${id}: 5 fields, ${projs.length} projections, ${tests} production grader/projection checks, 3 exact source-table recalculations, own baselines, source SHA and registered camp.`);
