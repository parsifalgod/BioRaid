import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realplant205-ammonium-endodermis'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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


const q=by.get(ids[0]),f=q.fields;
assert.deepEqual(f.map(x=>x.type),['tf','num','tf','match','tf','num']);
assert.deepEqual(f[0].answer,[1,0,1,0,1]);assert.deepEqual(f[2].answer,[1,0,1,1,0]);assert.deepEqual(f[3].answer,[1,3,4,0]);assert.equal(f[3].right.length,5);assert.deepEqual(f[4].answer,[1,0,1,0,1]);
const [, ...table]=q.table, v=table.map(r=>r[1]),w=table.map(r=>r[2]);
assert.deepEqual(v,[10.087,25.544,30.692,7.328,17.855,42.208]);assert.deepEqual(w,[44.574,69.249,56.426,72.356,62.843,81.247]);
const I=v=>(v[5]-v[3])-(v[2]-v[0]);
assert(Math.abs(I(v)-14.275)<1e-8 && Math.abs(I(w)+2.961)<1e-8);
assert(Math.abs(f[1].value-(I(w)-I(v)))<1e-8);assert(mark26(f[1],'-17,24',f[1].unit));assert(!mark26(f[1],'17,24',f[1].unit));assert(!mark26(f[1],'-2,961',f[1].unit));
const amount=80*.060*(.102-.004)/(.984-.004),rate=amount/(.015*2/3);
assert(Math.abs(f[5].value-rate)<1e-6&&mark26(f[5],'48',f[5].unit));assert(!mark26(f[5],'4,8',f[5].unit));assert(!mark26(f[5],'32',f[5].unit));
assert.equal(q.photo.license,'CC BY 4.0');assert(q.sources.some(s=>s.url.endsWith('s013')));assert.deepEqual(pack.newProjections.map(c=>c.index),[0,1,2,4]);
const key='plant-ammonium-endodermis205',needle='scienceLesson("'+key+'",';const start=h.indexOf(needle)+needle.length,end=h.indexOf('});\n',start)+1;assert(start>needle.length&&end>start);const lesson=JSON.parse(h.slice(start,end));assert.equal(lesson.key,key);assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);assert.equal(lesson.scenarios.length,3);assert.equal(q.fields.length,6);assert.match(q.dataNote,/48|2–25/);
const workerURL=new URL('worker/index.js',root);if(fs.existsSync(workerURL)){const keys=JSON.parse(fs.readFileSync(workerURL,'utf8').match(/const LESSON_KEYS=([^;]+);/)[1]);assert.equal(keys.filter(x=>x===key).length,1);}
console.log('PASS source means based on 48 observations, interaction not common baseline, conditional isotope normalization, lesson whitelist.');
