import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realmicro208-phototaxis-switch'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





const q=pack.newTasks[0],f=q.fields;
assert.equal(q.track,'micro');assert.equal(q.photo.id,'h4142');assert.equal(q.photo.license,'CC BY 4.0');
const entry=manifest.find(a=>a.photo?.id==='h4142');
assert.equal(entry.originals.length,8);
assert(entry.originals.every(x=>x.url.startsWith('https://iiif.elifesciences.org/')&&/^[a-f0-9]{64}$/.test(x.sha256)));
const r=q.table.slice(1).map(row=>row.map(Number)),tot=c=>r.reduce((n,x)=>n+x[c],0);
assert.deepEqual(r.map(x=>x[0]),Array.from({length:12},(_,i)=>-180+i*30));
assert.deepEqual(r.map(x=>x[1]),[9,9,1,1,0,0,0,0,1,1,8,12]);
assert.deepEqual(r.map(x=>x[2]),[14,4,2,0,1,1,0,0,0,1,6,18]);
assert.deepEqual(r.map(x=>x[3]),[0,0,0,0,3,20,15,4,1,0,0,0]);
assert.deepEqual(r.map(x=>x[4]),[11,9,3,0,1,0,0,1,1,1,4,17]);
assert.deepEqual(r.map(x=>x[5]),[0,0,13,26,15,32,13,1,6,0,0,0]);
assert.deepEqual([1,2,3,4,5].map(tot),[42,47,43,48,106]);
const rad=x=>x*(Math.PI/180),D=c=>r.reduce((n,x)=>n+x[c]*Math.cos(rad(x[0])),0)/tot(c);
assert(Math.abs(D(3)-D(1)-(D(4)-D(2))-f[1].value)<1e-10);
const Cwt=7.3846,Cmut=18.1904;assert(Math.abs(100*(1-Cwt/Cmut)-f[3].value)<1e-10);
const dir=-r.reduce((n,x)=>n+x[5]*Math.sin(rad(x[0])),0)/tot(5);assert(Math.abs(dir-.5712505555024306)<1e-10);
assert(Math.abs(60*dir/(1/1.73+1/2.79)-f[4].value)<1e-10);
for(const [field,v] of [[f[1],'1,59'],[f[1],'1.594'],[f[3],'59,4'],[f[3],'59.404'],[f[4],'36,6'],[f[4],'36.601']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'1.62'],[f[1],'0.03'],[f[3],'40.6'],[f[3],'146.3'],[f[4],'95.63'],[f[4],'-36.6']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[2,4,0,3,1]);assert.deepEqual(f[2].answer,[1,0,1,0,0]);assert.deepEqual(f[5].answer,[1,0,1,0,1]);
assert.deepEqual(pack.newProjections.map(c=>[c.part,c.index]),[[5,1],[3,2],[5,3],[5,4]]);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B','B']);
const marker='scienceLesson("micro-phototaxis-switch208",',lesson=JSON.parse(clip(marker,');\n').slice(marker.length));assert.equal(lesson.track,'micro');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const w=fs.readFileSync(new URL('worker/index.js',root),'utf8'),key=JSON.parse(w.match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(key.filter(x=>x===lesson.key).length,1);
console.log('PASS angular-bin difference-of-differences, first-order removal bound, ideal directional full-cycle speed, source values and camp registry.');
