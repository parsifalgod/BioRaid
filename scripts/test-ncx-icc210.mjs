import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman210-ncx-icc',key='human-ncx-icc210';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4163');assert(m&&m.sha256===sha(new URL('source/histo/h4163.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,5);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],c.index===0?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}





const row=i=>q.table[i][2];const parseMeans=i=>row(i).split('; ').map(s=>Number(s.match(/[−-]?\d+(?:,\d+)?/)[0].replace('−','-').replace(',','.')));
const RT=8.314*303.15/96485*1000,E0=Number(row(1).match(/[−-]?\d+(?:,\d+)?/)[0].replace('−','-').replace(',','.')),[Na0,Na1]=row(2).match(/\d+/g).map(Number);
const exact1=100*(Math.exp((E0+3*RT*Math.log(Na1/Na0)+RT*Math.log(40)+80)/(3*RT))-1);
const ratio=(i,j)=>{const a=parseMeans(i),d=parseMeans(j);return Math.abs(a[1]*d[1]/(a[0]*d[0]));};
const exact2=ratio(3,4)/ratio(5,6);
const [aT,bT]=parseMeans(7),exact3=100*(1-.05/(bT/aT)**2);
for(const [i,x] of [exact1,exact2,exact3].entries())assert(Math.abs(F[i].value-x)<1e-8,i+':'+x);
assert.deepEqual(F[3].answer,[1,0,1,1,0]);assert.deepEqual(F[4].answer,[1,1,1,0,0]);
for(const [i,v] of [[0,'34,91'],[0,'34,9'],[1,'1,36'],[1,'1,4'],[2,'81,94'],[2,'81,9']])assert(mark26(F[i],v,F[i].unit),i+':'+v);
for(const [i,v] of [[0,'1,349'],[0,'134,91'],[0,'-34,91'],[1,'6,27'],[1,'4,61'],[1,'0,735'],[2,'18,06'],[2,'47,38'],[2,'0,819']])assert(!mark26(F[i],v,F[i].unit),i+':'+v);
assert.match(h,/scienceLesson\("human-ncx-icc210",/);assert.match(h,/humanTerms64\["human-ncx-icc210"\]/);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
console.log(`PASS ${id}: 5 fields, ${projs.length} projections, ${tests} production grader/projection checks, 3 exact source-table recalculations, source SHA and registered camp.`);
