import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman213-ppn-rebound',key='human-ppn-rebound213';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4193');assert(m&&m.sha256===sha(new URL('source/histo/h4193.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,5);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],c.index===0?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}






const parse=s=>s.replaceAll('−','-').split('; ').map(v=>Number(v.replace(',','.'))),D=parse(q.table[1][2]).map(Math.abs),B=parse(q.table[2][2]);
/* Independent event-by-event evolution, using the integral exact for each pause. */
function net(t,i){const tau=5,increment=B[i]/(tau*(1-Math.exp(-1/tau)));let state=0;for(let j=0;j<200;j++){state=state*Math.exp(-(t+2)/tau)+increment;}return state*tau*(1-Math.exp(-t/tau))-2*D[i]}
function crossing(i){let a=0,b=200;for(let j=0;j<80;j++){let t=(a+b)/2;if(net(t,i)<0)a=t;else b=t;}return(a+b)/2}
const tr=crossing(0),tc=crossing(1);assert(Math.abs(tc-tr-F[0].value)<1e-8);const probe=(tr+tc)/2;assert(net(probe,0)>0&&net(probe,1)<0);
const currents=parse(q.table[3][2]);function gate(E,i){const g=currents[i]/(-50-(-75));return (-44*4+E*g)/(4+g)>=-48;}
function edge(i){let lo=-75,hi=-40;for(let j=0;j<80;j++){let m=(lo+hi)/2;if(gate(m,i))hi=m;else lo=m;}return(lo+hi)/2}
assert(Math.abs(edge(1)-edge(0)-F[1].value)<1e-8);assert(gate(-52,0)&&!gate(-52,1));assert(!gate(-56,0)&&!gate(-56,1));assert(gate(-45,0)&&gate(-45,1));
for(const [i,x] of [[0,'6,02'],[0,'6,0'],[1,'5,22'],[1,'5,2']])assert(mark26(F[i],x,F[i].unit));for(const [i,x] of [[0,'7,69'],[0,'1,67'],[0,'9,36'],[1,'-49,28'],[1,'54,49'],[1,'10']])assert(!mark26(F[i],x,F[i].unit));
assert.deepEqual(F[2].answer,[1,1,0,1,0]);assert.deepEqual(F[3].answer,[3,1,0,2,4]);assert.deepEqual(F[4].answer,[1,0,1,1,1]);
assert(h.includes('scienceLesson('+JSON.stringify(key)+','));assert(h.includes('humanTerms64['+JSON.stringify(key)+']'));
const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
assert.equal(m.originals.length,6);assert.equal(q.photo.panels.length,6);assert.equal(q.photo.licenseUrl,'https://creativecommons.org/licenses/by/4.0/');for(const r of q.photo.panels){assert(r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=1.00001&&r.y+r.h<=1.00001)}
console.log('PASS',id,tests,'production submissions/projections; periodic simulation and bisection; membrane threshold; source SHA and registered camp');
