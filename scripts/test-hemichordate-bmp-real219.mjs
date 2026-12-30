import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['invnewb11-realv1-quality219'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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







const q=by.get(ids[0]),old=by.get(q.qualityRevisionOf),anc=by.get(q.revisionOf);assert.equal(q.track,'inv');assert.equal(q.fields.length,2);assert.equal(old.id,'invnewb11-realv1');assert.equal(anc.correctedVersion135,old.id);assert.equal(old.correctedVersion135,q.id);assert(old.legacyAmbiguous132);assert.equal(old.photo.id,'h3211');assert.deepEqual([...old.fields[0].answer],[2,1,0]);assert.deepEqual([...old.fields[1].answer],[1,0,1,1,0]);assert.equal(old.fields[2].answer,0);
for(const f of old.fields){assert(mark26(f,f.answer));tests++;}
assert.deepEqual([...q.fields[0].answer],[5,3,0,6]);assert.deepEqual([...q.fields[1].answer],[1,0,1,0,1]);
assert.equal(q.fields[0].left.length,4);assert.equal(q.fields[0].right.length,8);assert.equal(q.fields[0].olympPart,4);
const f=q.fields[0],counter=[1,7,4,2];assert.equal(f.answer.every((x,j)=>x!==counter[j]),true);
for(let mask=0;mask<16;mask++){const a=f.answer.map((v,j)=> mask&(1<<j)?counter[j]:v),expected=2-a.reduce((n,v,j)=>n+(v!==f.answer[j]),0)*.5;const score=olympScore73(4,f,a);assert.equal(score.score,expected);assert.equal(score.max,2);tests++}
const bk=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const grd=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert(!bk.some(x=>x.id===old.id));assert(!Object.keys(grd).some(x=>x.startsWith(old.id+':')));assert.deepEqual(bk.filter(x=>x.id===q.id).map(x=>[x.index,x.part]),[[0,4]]);assert(!bk.some(x=>x.id===q.id&&x.index===1));assert.equal(grd[q.id+':4:0'],'B');assert(!!q.photo.alt);
assert(q.photo.license==='CC BY 4.0');
const lessons=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));const l=lessons.find(x=>x.key==='inv-hemichordate-bmp219');assert.equal(l.ids[0],q.id);assert.equal(l.steps.length,4);assert.equal(l.scenarios.length,3);assert.equal(l.quiz.wrongWhy.length,2);assert(l.caption);
const worker=fs.readFileSync(new URL('worker/index.js',root),'utf8');const st=worker.indexOf('const LESSON_KEYS=')+'const LESSON_KEYS='.length;const keys=JSON.parse(worker.slice(st,worker.indexOf(';',st)));assert.equal(keys.filter(x=>x===l.key).length,1);assert(h.includes('scienceLesson("inv-hemichordate-bmp219",'));console.log('PASS exactly one real-image Part IV projection; all plausible competing interpretations and partial marks verified; archive and camp intact; total '+tests+' grader checks.');
