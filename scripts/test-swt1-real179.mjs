import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realdna179-swt1-gel','realdna179-swt1-fate'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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

// Independent source checks: numbering the terminal stem from its 3′ end places its
// ninth paired residue at 52−8=44. End-labeled outer fragments have lengths 10 and 8.
const [a,b]=pack.newTasks, lost=100*(52-10-8)/52;
assert.equal(a.fields[2].value,lost);
const swt=[4.78,2.08], mlp=[3.97,1.9], dbl=[15.93,4.99], ratio=(dbl[1]/dbl[0])*(swt[0]/swt[1])*(mlp[0]/mlp[1]);
assert(Math.abs(ratio-b.fields[1].value)<1e-12);
for(const [f,v] of [[a.fields[2],'65,4'],[a.fields[2],'65.38'],[b.fields[1],'1,50'],[b.fields[1],'1.5041']])assert(mark26(f,v,f.unit),v);
for(const [f,v] of [[a.fields[2],'34'],[a.fields[2],'63.46'],[b.fields[1],'0.665'],[b.fields[1],'0.3132']])assert(!mark26(f,v,f.unit),v);
assert.deepEqual(a.fields[0].answer,[1,4,3,0,2]);assert.deepEqual(a.fields[1].answer,[1,0,1,0,1]);assert.deepEqual(a.fields[3].answer,[1,0,1,0,1]);
assert.deepEqual(b.fields[0].answer,[5,3,0,1,2]);assert.deepEqual(b.fields[2].answer,[0,1,1,0,1]);assert.deepEqual(b.fields[3].answer,[1,0,1,0,1]);
const lesson=JSON.parse(clip('scienceLesson("dna-rna-trace179",',');\n').slice('scienceLesson("dna-rna-trace179",'.length));assert.equal(lesson.track,'dna');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));for(const c of pack.newProjections)assert(['B','C'].includes(grades[c.id+':'+c.part+':'+c.index]));
console.log('PASS independent RNA length / epistasis null model, rounded comma, diagnostic wrong answers, final-level calibration, and camp wiring.');
