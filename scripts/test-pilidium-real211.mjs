import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['invnew08-realv1-quality211'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
const by=new Map(d.tasks.map(q=>[q.id,q]));const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const pack={newTasks:ids.map(id=>by.get(id)),newProjections:JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length)).filter(x=>ids.includes(x.id))};let tests=0,fields=0;
function cartesian(n,r,callback,prefix=[]){if(n===0){callback(prefix);return}for(let i=0;i<r;i++)cartesian(n-1,r,callback,[...prefix,i]);}
for(const q of pack.newTasks){assert(q.realData&&q.photo?.license&&q.photo?.url);const m=manifest.find(a=>a.id===q.photo.id||a.photo?.id===q.photo.id);assert(m);assert.equal(sha(new URL(`source/histo/${q.photo.id}.jpg`,root)),m.outputSHA256||m.sha256);
 for(const f of q.fields){fields++;assert(f.explanation);const t=type26(f);if(t==='num'){const vals=[String(f.value),String(f.value).replace('.',','),f.value.toFixed(2),f.value.toExponential(3)];for(const v of vals){assert(mark26(f,v,f.unit),q.id+': '+v);tests++;}assert(!mark26(f,String(-100000),f.unit));tests++;}
 else if(t==='tf'||t==='match'){assert(t!=='tf'||f.options.length===5&&f.answer.length===5);const n=f.answer.length,r=t==='match'?f.right.length:2;cartesian(n,r,x=>{assert.equal(mark26(f,x),x.every((v,i)=>v===f.answer[i]),q.id);tests++;});assert(!mark26(f,f.answer.slice(1)));tests++;}
 else if(t==='choice'){assert(mark26(f,f.answer));tests++;}else throw Error('unhandled '+t);
 }}
for(const c of pack.newProjections){assert(olympCandidate73(by,c),JSON.stringify(c));const q=by.get(c.id),ex=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.title,'Задание 1');assert.equal(ex.fields.length,1);assert.equal(ex.photo.id,q.photo.id);assert.equal(ex.table,q.table);assert.equal(olympScore73(c.part,ex.fields[0],ex.fields[0].answer??String(ex.fields[0].value)).score,olympScore73(c.part,ex.fields[0],ex.fields[0].answer??String(ex.fields[0].value)).max);tests++;}
console.log(`PASS ${pack.newTasks.length} actual-image cases, ${fields} fields, ${tests} grader checks, ${pack.newProjections.length} timed projections; local asset SHA verified.`);




const q=by.get(ids[0]),old=by.get(q.qualityRevisionOf),anc=by.get(q.revisionOf);assert.equal(q.track,'inv');assert.equal(q.fields.length,5);assert.equal(old.id,'invnew08-realv1');assert.equal(anc.correctedVersion135,old.id);assert.equal(old.correctedVersion135,q.id);assert(old.legacyAmbiguous132);assert.equal(old.photo.id,'h3318');
assert.deepEqual([...q.fields[0].answer],[2,3,4,0]);assert.deepEqual([...q.fields[1].answer],[1,0,1,0,1]);assert.deepEqual([...q.fields[4].answer],[1,0,1,0,1]);
// Compute minimum feasible integer using all possible founder mixes, not the author's rearranged equation.
const early=356/(52/25),late=384/(61/100),target=300*(late/early)**2;
const m=Array.from({length:49}, (_,n)=>252+((48-n)*128+n*256)/2).findIndex(area=>area>=target);assert.equal(m,12);assert(mark26(q.fields[2],'12',''));for(const bad of [11,13,48,8,7,28])assert(!mark26(q.fields[2],String(bad),''));
// Exhaustive combinations of red/yellow lineage depths; green lineages need at least 16 each.
let max=-Infinity;
for(let r0=0;r0<=10;r0++)for(let r1=0;r1<=5;r1++)if(r0+2*r1===10)for(let y2=0;y2<=6;y2++)for(let y3=0;y3<=3;y3++)if(4*y2+8*y3===24){const green=16*(48-r0-r1-y2-y3);if(green<=550)max=Math.max(max,550-green)}
assert.equal(max,38);assert(mark26(q.fields[3],'38',''));for(const bad of [37,39,512,550,32,16])assert(!mark26(q.fields[3],String(bad),''));
const bk=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const grd=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert(!bk.some(x=>x.id===old.id));assert(!Object.keys(grd).some(x=>x.startsWith(old.id+':')));assert.deepEqual(bk.filter(x=>x.id===q.id).map(x=>[x.index,x.part]),[[0,4],[1,3],[2,5],[3,5]]);assert(!bk.some(x=>x.id===q.id&&x.index===4));assert(!!q.photo.alt);
const lessons=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));const l=lessons.find(x=>x.key==='inv-pilidium-localized-growth211');assert.equal(l.ids[0],q.id);assert.equal(l.steps.length,4);assert.equal(l.scenarios.length,3);assert.equal(l.quiz.wrongWhy.length,2);assert(l.caption);
const worker=fs.readFileSync(new URL('worker/index.js',root),'utf8');const st=worker.indexOf('const LESSON_KEYS=')+'const LESSON_KEYS='.length;const keys=JSON.parse(worker.slice(st,worker.indexOf(';',st)));assert.equal(keys.filter(x=>x===l.key).length,1);assert(h.includes('scienceLesson("inv-pilidium-localized-growth211",'));console.log('PASS source interpretation, two independently solved integer models, legacy archive and camp integration.');
