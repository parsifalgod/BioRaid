import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman214-endolymph',key='human-endolymph214';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 4.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,6);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4203');assert(m&&m.sha256===sha(new URL('source/histo/h4203.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,6);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],c.index===0?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}






const parse=s=>s.replaceAll('−','-').split('; ').map(v=>Number(v.replace(',','.'))),[sk,sn]=parse(q.table[1][2]),[a,b]=parse(q.table[2][2]),[N0,K0]=parse(q.table[3][2]);
// Independent iteration on electrical potential. At each U use both electrode readings to solve a 2x2 linear system, then enforce total concentration.
function concentrations(u){const rhs1=(K0+a*N0)*10**((44.0671-u)/sk),rhs2=(N0+b*K0)*10**((2.2365-u)/sn);return [(rhs1-a*rhs2)/(1-a*b),(rhs2-b*rhs1)/(1-a*b)]}
let lo=-200,hi=200;for(let i=0;i<100;i++){let u=(lo+hi)/2;const [k,n]=concentrations(u);if(k+n>153)lo=u;else hi=u;}
const [k,n]=concentrations((lo+hi)/2);assert(Math.abs(k-F[0].value)<1e-8&&Math.abs(k+n-153)<1e-10);
const [nE,kE]=parse(q.table[4][2]),[nC,kC]=parse(q.table[5][2]),[nM,kM]=parse(q.table[6][2]);const v=(10*nM+nE-nC)/nE;
assert(Math.abs((10*kM-v*kE)/(kC-kE)-F[1].value)<1e-9);
const [kn,en]=parse(q.table[7][2]),[ka,ea]=parse(q.table[8][2]);
const drive=(kOut,ep)=>Math.abs((-70-ep)-61.5*Math.log10(kOut/140));assert(Math.abs(100*drive(ka,ea)/drive(kn,en)-F[2].value)<1e-8);
for(const [i,x] of [[0,'37,8'],[0,'37,80'],[1,'3,08'],[1,'3,1'],[2,'25,81'],[2,'25,8']])assert(mark26(F[i],x,F[i].unit));for(const [i,x] of [[0,'7,4'],[0,'115,2'],[0,'41,83'],[1,'0,304'],[1,'9,72'],[1,'10'],[2,'98'],[2,'74,19'],[2,'0,258']])assert(!mark26(F[i],x,F[i].unit));
assert.deepEqual(F[3].answer,[3,5,0,4,2]);assert.deepEqual(F[4].answer,[1,1,0,1,0]);assert.deepEqual(F[5].answer,[1,1,0,1,0]);
assert(h.includes('scienceLesson('+JSON.stringify(key)+','));assert(h.includes('humanTerms64['+JSON.stringify(key)+']'));
const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
assert.equal(m.originals.length,7);assert.equal(q.photo.panels.length,7);assert.equal(q.photo.licenseUrl,'https://creativecommons.org/licenses/by/4.0/');for(const r of q.photo.panels){assert(r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=1.00001&&r.y+r.h<=1.00001)}
console.log('PASS',id,tests,'production submissions/projections; inversion by independent voltage-based bisection; mass balance and electrochemical driving force; SHA and camp');
