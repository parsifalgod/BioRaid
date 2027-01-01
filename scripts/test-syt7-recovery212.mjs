import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8'),manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8'));
const id='realhuman212-syt7',key='human-syt7-recovery212';
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),F=q.fields;assert(q.realData&&q.photo?.license==='CC BY 3.0');assert.equal(d.tasks.filter(x=>x.id===id).length,1);assert.equal(F.length,5);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');const m=manifest.find(a=>a.photo?.id==='h4183');assert(m&&m.sha256===sha(new URL('source/histo/h4183.jpg',root)));
const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const projs=bank.filter(c=>c.id===id);assert.equal(projs.length,5);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));let tests=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const f of F){assert(f.explanation.length>70);const t=type26(f);if(t==='num'){for(const v of [String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toFixed(1),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),v);tests++;}assert(!mark26(f,'-100000',f.unit));assert(!mark26(f,String(f.value),'кг'));tests+=2;}else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);cartesian(f.answer.length,t==='match'?f.right.length:2,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]));tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}else throw Error('unhandled '+t);}
for(const c of projs){assert(olympCandidate73(by,c));assert.equal(grades[`${id}:${c.part}:${c.index}`],c.index===0?'A':'B');const ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);const f=ex.fields[0],v=f.answer??String(f.value);assert.equal(olympScore73(c.part,f,v,f.unit).score,olympScore73(c.part,f,v,f.unit).max);tests++;}






/* Independent fixed point check: propagate initial empty/full pools through actual alternating events rather than using the author’s closed form. */
const num=v=>v.split('; ').map(s=>Number(s.replace(',','.'))),[qw,qk]=num(q.table[1][2]),[tw,tk]=num(q.table[2][2]),[tw0,tk0]=num(q.table[3][2]);
function cycle(t,initial){let x=initial,y;for(let i=0;i<200;i++){y=1-(1-.4*x)*Math.exp(-12/t);x=1-(1-.4*y)*Math.exp(-3/t);}return [x,y]}
const [xw,yw]=cycle(tw,0),[xk,yk]=cycle(tk,1);
assert.deepEqual(cycle(tw,0),cycle(tw,1));assert.deepEqual(cycle(tk,0),cycle(tk,1));
const ratio=f=>(f*qw*xw+(1-f)*qk*xk)/(f*qw*yw+(1-f)*qk*yk);let lo=0,hi=1;
for(let i=0;i<80;i++){let f=(lo+hi)/2;if(ratio(f)>.645)hi=f;else lo=f;}
assert(Math.abs(100*(lo+hi)/2-F[0].value)<1e-8);
const contrast=(a,b)=>1/a-1/b;assert(Math.abs(100*(1-contrast(tw0,tk0)/contrast(tw,tk))-F[1].value)<1e-9);
for(const [i,x] of [[0,'50,25'],[0,'50,3'],[1,'93,49'],[1,'93,5']])assert(mark26(F[i],x,'%'));for(const [i,x] of [[0,'64,5'],[0,'0,50'],[0,'60'],[1,'6,51'],[1,'0,93']])assert(!mark26(F[i],x,'%'));
assert.deepEqual(F[2].answer,[0,1,1,0,1]);assert.deepEqual(F[3].answer,[0,3,1,4,2]);assert.deepEqual(F[4].answer,[1,0,1,1,0]);
assert(h.includes('scienceLesson('+JSON.stringify(key)+','));assert(h.includes('humanTerms64['+JSON.stringify(key)+']'));
const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.equal(camps.filter(x=>x.key===key).length,1);const w=fs.readFileSync(new URL('worker/index.js',root),'utf8');const list=JSON.parse(w.match(/^const LESSON_KEYS=(.*?);$/m)[1]);assert.equal(list.filter(x=>x===key).length,1);
assert.equal(m.originals.length,5);assert.equal(q.photo.panels.length,5);assert.equal(q.photo.licenseUrl,'https://creativecommons.org/licenses/by/3.0/');
console.log('PASS',id,tests,'production submissions/projections; iterative fixed-point and bisection, interaction, archive, lesson and SHA verified');
