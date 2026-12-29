import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realdna182-replication'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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


// Independent source verification: S11 Data, 2Dgel_quant, columns T and V.
const q=pack.newTasks[0], f=q.fields;
const fromTable=q.table.slice(1).map(row=>row.map(x=>+String(x).replace(',','.')));
assert.deepEqual(fromTable,[
 [30,.02849690,.01280681,.00156556,.00274582],
 [60,.01099096,.01334097,.00032529,.00719285],
 [90,.00188728,.00262690,.00040183,.01106304]]);
const effect=([,b,y,b1,y1])=>(b*y1)/(y*b1);
assert(Math.abs(effect(fromTable[1])/effect(fromTable[0])-f[2].value)<.0002);
const model=(d,p=.6,L=4.8)=>(p*d)/(L-2*p*d);
assert(Math.abs(model(2.4)/model(1.2)-3.5)<1e-12);assert.equal(f[3].value,3.5);
for(const [field,v] of [[f[2],'4,67'],[f[2],'4.668'],[f[3],'3.50'],[f[3],'3,5']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[2],'18.22'],[f[2],'0.214'],[f[3],'2'],[f[3],'0.75']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[2,1,1,3,0]);assert.deepEqual(f[1].answer,[1,0,1,1,0]);assert.deepEqual(f[4].answer,[1,0,1,0,1]);
const lesson=JSON.parse(clip('scienceLesson("dna-fork-geometry182",',');\n').slice('scienceLesson("dna-fork-geometry182",'.length));assert.equal(lesson.track,'dna');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));for(const c of pack.newProjections)assert.equal(grades[c.id+':'+c.part+':'+c.index],'B');
console.log('PASS S11 exact rounded source cells, timing-selectivity, residence times and alternative mechanisms, rounding, lesson, projections and repeatable match options.');
