import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realplant203-sedum-cam'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
assert.deepEqual(f.map(x=>x.type),['tf','num','tf','match','num','num']);
assert.deepEqual(f[0].answer,[1,0,0,1,1]);assert.deepEqual(f[2].answer,[0,1,1,0,1]);assert.deepEqual(f[3].answer,[3,1,4,0]);assert.equal(f[3].right.length,5);
const iso=100*(21*4*(1.85-1.10)/(31.10-1.10))/(21-12);
assert(Math.abs(iso-f[1].value)<1e-8 && mark26(f[1],'23,33','%') && !mark26(f[1],'2,5','%'));
assert(Math.abs(45-f[4].value)<1e-6 && mark26(f[4],'45',f[4].unit) && !mark26(f[4],'90',f[4].unit));
const times=new Map();for(const row of q.table.slice(1)){times.set(row[0], row[2]-row[1]);times.set(row[3],row[5]-row[4]);}assert.equal(times.size,12);assert(Math.abs(times.get(4)-83.566)<1e-6);assert(Math.abs(times.get(22)-9.948)<1e-6);
let total=0,night=0;for(let t=0;t<24;t+=2){const area=times.get(t)+times.get((t+2)%24);total+=area;if(t>=12)night+=area;}
assert(Math.abs(total-667.516)<1e-6 && Math.abs(night-66.640)<1e-6);assert(Math.abs(f[5].value-100*night/total)<1e-6);assert(mark26(f[5],'9,98','%'));assert(!mark26(f[5],'200','%'));
assert.equal(q.photo.license,'CC BY 4.0');assert(q.sources.some(s=>s.url.endsWith('s024')));assert.deepEqual(pack.newProjections.map(c=>c.index),[0,1,2,5]);
const key='plant-sedum-cam203',needle='scienceLesson("'+key+'",';const start=h.indexOf(needle)+needle.length,end=h.indexOf('});\n',start)+1;assert(start>needle.length&&end>start);const lesson=JSON.parse(h.slice(start,end));assert.equal(lesson.key,key);assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);assert.equal(lesson.scenarios.length,3);assert.equal(q.fields.length,6);assert.match(q.dataNote,/микроскопических измерений/);
const workerURL=new URL('worker/index.js',root);if(fs.existsSync(workerURL)){const keys=JSON.parse(fs.readFileSync(workerURL,'utf8').match(/const LESSON_KEYS=([^;]+);/)[1]);assert.equal(keys.filter(x=>x===key).length,1);}
console.log('PASS actual GPT2 S13 cycle integration, conditional isotope dilution and titration, blinded production grader, lesson whitelist.');
