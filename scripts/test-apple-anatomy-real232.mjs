import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['bot3-14-real232'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'&&!!q.plantLab});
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
assert.deepEqual(f.map(x=>x.type),['tf','match','num','tf']);
assert.deepEqual(f[0].answer,[1,1,0,0,1]);assert.deepEqual(f[1].answer,[1,4,0,5]);assert.equal(new Set(f[1].answer).size,4);assert.deepEqual(f[3].answer,[1,1,0,1,0]);
const val=100*(18.81/7.07)*(42.63/89.22)**3;
assert(Math.abs(val-f[2].value)<1e-10);assert(mark26(f[2],'29,0','%'));assert(mark26(f[2],'29.02','%'));assert(!mark26(f[2],'30.16','%'));assert(!mark26(f[2],'266','%'));assert(!mark26(f[2],'70.98','%'));
assert.deepEqual(q.table.slice(1),[['12','6,17','7,07'],['20','17,06','18,81']]);
const old=by.get('bot3-14'),hist=JSON.parse(fs.readFileSync(new URL('scripts/bot3-14-old-snapshot.json',root),'utf8'));
assert.equal(q.qualityRevisionOf,old.id);assert.equal(q.revisionOf,old.id);assert.equal(old.correctedVersion135,q.id);assert.equal(old.legacyAmbiguous132,true);
for(const k of Object.keys(hist))assert.deepEqual(hist[k],old[k]);
assert.equal(d.tasks.filter(t=>t.id===q.id).length,1);assert.equal(q.track,old.track);assert.equal(q.plantLab,old.plantLab);
const all=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));assert(!all.some(c=>c.id===old.id));assert(pack.newProjections.length>=2);
const m=manifest.find(a=>a.photo?.id===q.photo.id);assert.equal(m.originals.length,5);assert.equal(q.photo.panels.length,5);
for(const x of m.originals){assert.equal(x.license,'CC BY 4.0');assert.match(x.sha256,/^[a-f0-9]{64}$/);assert.match(x.url,/frontiersin.org|media.springernature.com/);}
assert.match(m.sourcePDF.sha256,/^[a-f0-9]{64}$/);assert.equal(q.photo.id,'h4263');for(const p of q.photo.panels){assert(p.x>=0&&p.y>=0&&p.x+p.w<=1.00001&&p.y+p.h<=1.00001);}
const key='botany-apple-anatomy232',needle='scienceLesson("'+key+'",';const start=h.indexOf(needle)+needle.length,end=h.indexOf('});\n',start)+1;assert(start>needle.length&&end>start);const lesson=JSON.parse(h.slice(start,end));
assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);assert.equal(lesson.scenarios.length,3);
const keys=JSON.parse(fs.readFileSync(new URL('worker/index.js',root),'utf8').match(/const LESSON_KEYS=([^;]+);/)[1]);assert.equal(keys.filter(x=>x===key).length,1);
const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.deepEqual(camps.filter(x=>x.key===key),[lesson]);
assert.equal(q.levelCalibration.grade,'B');assert.equal(Object.values(q.levelCalibration.dimensions).reduce((a,b)=>a+b),q.levelCalibration.score);assert.deepEqual(Object.values(q.levelCalibration.projectedFields),['B','B','B','B']);
console.log('PASS real apple CT, sampled slice topology, segmentation control, model density with true cube side labels, distinct sources, exact old response history, camp and worker registration.');
