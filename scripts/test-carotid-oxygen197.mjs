import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman197-carotid-oxygen',key='human-carotid-oxygen197';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,6);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4083');assert(m&&m.sha256===sha(new URL('source/histo/h4083.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,5);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.type==='num'&&f.unit!=='мл'?f.value.toFixed(1):f.value.toFixed(3),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],[1,2].includes(c.index)?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}
const vals=(panel,sym)=>{const row=q.table.find(r=>r[0]===panel&&r[1]===sym);const a=row[2].split(', ').map(Number);assert.equal(a.length,row[3]);return a;};
const med=a=>{a=[...a].sort((a,b)=>a-b);return(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2;};
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const [ev,H,C,HC]=['△','□','■','◇'].map(sym=>med(vals('VI-E',sym)));
const relativeDeficit=100*(1-HC/(H*C/ev));assert(Math.abs(relativeDeficit-F[0].value)<1e-10);
const K=25*150*(1-HC)/(150*HC-25),p50=mean(vals('VI-F','◇'));assert(Math.abs(K/p50-F[1].value)<1e-10);
assert(Math.abs((25/(25+K))/(150/(150+K))-HC)<1e-10);
const vents=q.table.filter(r=>r[0]==='II-A/B/C').map(r=>Object.fromEntries(r[2].split('; ').map(v=>{const [key,x]=v.split('=');return[key,Number(x)];})));
const [WT0,WT1,KO0,KO1]=vents;const delta=(a,b,D)=>a.MV-b.MV-D*(a.RR-b.RR);
assert(Math.abs(delta(WT1,WT0,F[2].value)-delta(KO1,KO0,F[2].value))<1e-8);assert(F[2].value>Math.max(...vents.map(r=>r.TV)));
assert.deepEqual(F[3].answer,[0,1,1,1,0]);assert.deepEqual(F[4].answer,[4,1,5,0,3]);assert.deepEqual(F[5].answer,[1,0,1,1,0]);
for(const [i,v] of [[0,'33,82'],[0,'34'],[1,'141,51'],[1,'142'],[2,'0,417'],[2,'0,42']])assert(mark26(F[i],v,F[i].unit),`${i}:${v}`);
for(const [i,v] of [[0,'66,18'],[0,'0,338'],[1,'55,47'],[1,'0,392'],[2,'0,20'],[2,'416,5'],[2,'-0,417']])assert(!mark26(F[i],v,F[i].unit),`${i}:${v}`);
assert.match(h,/scienceLesson\("human-carotid-oxygen197",/);assert.match(h,/humanTerms64\["human-carotid-oxygen197"\]/);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
console.log(`PASS ${id}: 6 fields, ${projs.length} independent projections, ${tests} production grader checks, source panel SHA, multiplicative contrast, hyperbola mismatch, deadspace feasibility, registered camp.`);
