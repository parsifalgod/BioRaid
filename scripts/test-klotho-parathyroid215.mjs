import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman215-klotho',key='human-klotho-parathyroid215';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 3.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4213');assert(m&&m.sha256===sha(new URL('source/histo/h4213.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,5);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],c.index===0?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}






const row=i=>q.table[i].slice(1).map(s=>Number(s.replace(',','.'))),[kw,km]=row(1),[pw,pm]=row(2);
/* Independent grid search over feasible residual-cell transcript level and PTH release, including endpoints. */
let best=Infinity,at;
for(let i=0;i<=300;i++){let qpos=.85+(1.15-.85)*i/300;for(let j=0;j<=200;j++){
 let b=.9+(.2)*j/200, f=km/(kw*qpos),remain=f*b*pw,absBase=pm;
 if(remain>=absBase||remain<=0)continue;
 let x=(.6-.12)*absBase/(absBase-remain),r=.12*absBase/remain;
 if(x>=0&&x<=1&&r>=0&&r<=1&&x<best){best=x;at=[qpos,b]}
}}
assert(Math.abs(100*best-F[0].value)<1e-8);assert(Math.abs(at[0]-1.15)<1e-9&&Math.abs(at[1]-.9)<1e-9);
const [caW,caM]=row(4),[pW,pM]=row(5),[cW,cM]=row(6),[uCaW,uCaM]=row(7),[uPW,uPM]=row(8);
const faW=.5,faM=faW*(1+F[1].value/100),frac=(uCr,pCr,p,f)=>uCr*pCr/(p*f);
assert(faM<=1&&Math.abs(frac(uCaM,cM,caM,faM)/frac(uCaW,cW,caW,faW)-frac(uPM,cM,pM,1)/frac(uPW,cW,pW,1))<1e-8);
for(const [i,x] of [[0,'73,12'],[0,'73,1'],[1,'35,60'],[1,'35,6']])assert(mark26(F[i],x,F[i].unit));for(const [i,x] of [[0,'48'],[0,'60'],[0,'0,73'],[1,'135,6'],[1,'0,35596'],[1,'14,5']])assert(!mark26(F[i],x,F[i].unit));
assert.deepEqual(F[2].answer,[3,1,4,0,5]);assert.deepEqual(F[3].answer,[1,0,1,1,0]);assert.deepEqual(F[4].answer,[1,1,0,1,0]);
assert(h.includes('scienceLesson('+JSON.stringify(key)+','));assert(h.includes('humanTerms64['+JSON.stringify(key)+']'));
const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
assert.equal(m.originals.length,6);assert.equal(m.dataOriginals.length,2);assert.equal(q.photo.panels.length,6);assert.equal(q.photo.licenseUrl,'https://creativecommons.org/licenses/by/3.0/');for(const r of q.photo.panels){assert(r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=1.00001&&r.y+r.h<=1.00001)}
console.log('PASS',id,tests,'production submissions/projections; independent bounded-grid search; FE relation; source SHA and registered camp');
