import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['celdeep09-real185'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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




// Independent source checks: Fig.7 Source Data sheet1, F5:G5/C5:D5 and F7:G7/C7:D7.
const q=pack.newTasks[0], f=q.fields;
const dat=q.table.slice(1).map(row=>row.slice(1).map(x=>+String(x).replace(',','.')));
assert.deepEqual(dat,[[.43478261,.02642167],[.66000000,.03691434],[.05000000,.01430637],[.18181818,.01039154]]);
const fast=([p,r])=>(1-p)*r;
assert(Math.abs((fast(dat[1])/fast(dat[0]))/(fast(dat[3])/fast(dat[2]))-f[2].value)<2e-6);
const z=Math.log(2.4*.6/1.5)/(1/100-1/130), qmax=.6*Math.exp(z/130);
assert(z<0&&qmax<.6);assert(Math.abs(100*(1-qmax)-f[3].value)<1e-10);
assert(Math.abs(qmax*2.4*Math.exp(-z/100)-1.5)<1e-10);
assert(Math.abs(qmax*Math.exp(-z/130)-.6)<1e-10);
for(const [field,v] of [[f[2],'1,34'],[f[2],'1.343'],[f[3],'47.63'],[f[3],'47,6']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[2],'0.840'],[f[2],'0.62557'],[f[3],'40'],[f[3],'52.37'],[f[3],'17.69']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[3,4,1,2,0]);assert.deepEqual(f[1].answer,[1,0,1,1,0]);assert.deepEqual(f[4].answer,[1,0,1,0,1]);
const lesson=JSON.parse(clip('scienceLesson("cell-exocytosis-optics185",',');\n').slice('scienceLesson("cell-exocytosis-optics185",'.length));assert.equal(lesson.track,'cell');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','A','B']);
const old=JSON.parse(fs.readFileSync(new URL('scripts/celdeep09-old-snapshot.json',root),'utf8'));
const archive=by.get('celdeep09');
assert(archive.legacyAmbiguous132&&archive.correctedVersion135===q.id&&q.qualityRevisionOf===old.id);
for(const k of Object.keys(old))assert.deepEqual(archive[k],old[k],k);
assert(!JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length)).some(c=>c.id===old.id));
console.log('PASS source-data cells, independent optical pH/cargo bound, rounded quantities, competing mechanisms, historical task and scorer keys preserved, projections, lesson.');
