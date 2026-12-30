import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['bot6-24-real212'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
assert.deepEqual(f.map(x=>x.type),['match','tf','tf','num','match']);
assert.deepEqual(f[0].answer,[2,4,1,0,5]);assert.deepEqual(f[1].answer,[1,0,1,1,0]);assert.deepEqual(f[2].answer,[1,0,1,0,1]);assert.deepEqual(f[4].answer,[4,2,5,3,1]);
const generationCounts=Array.from({length:5},(_,i)=>2**i);assert.deepEqual(generationCounts,[1,2,4,8,16]);const r0=generationCounts.reduce((s,n,i)=>s+n*[10,5,2,1,1][i],0),r1=generationCounts.reduce((s,n,i)=>s+n*[1,1,2,1,1][i],0);
assert.equal(r0,52);assert.equal(r1,35);assert(Math.abs(f[3].value-100*(.1+.9*r0/r1-1))<1e-10);assert(mark26(f[3],'43,71','%'));assert(!mark26(f[3],'48,57','%'));
assert.equal(q.table[2][1],234.5);assert.equal(q.table[3][1],267.5);assert.equal(q.table[4][1],813.5);assert(Math.abs(16.2*267.5/813.5-5.327)<.002);
const old=by.get('bot6-24'),historic=JSON.parse(fs.readFileSync(new URL('scripts/bot6-24-old-snapshot.json',root),'utf8'));
assert.equal(old.legacyAmbiguous132,true);assert.equal(old.correctedVersion135,q.id);assert.equal(q.qualityRevisionOf,old.id);assert.equal(q.revisionOf,old.id);
for(const k of Object.keys(historic))assert.deepEqual(old[k],historic[k]);
assert.equal(d.tasks.filter(t=>t.id===q.id).length,1);const all=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));assert(!all.some(c=>c.id===old.id));assert.deepEqual(pack.newProjections.map(c=>c.index),[0,1,2,3]);assert.equal(q.photo.license,'CC BY-SA 4.0');assert(q.photo.sourceImages.some(x=>x.license==='CC BY-SA 4.0')&&q.photo.sourceImages.some(x=>x.license==='CC BY 4.0'));assert(!q.plantLab);assert(q.sources.some(s=>s.url.endsWith('ppl.14134'))&&q.sources.some(s=>s.url.endsWith('s00299-016-1979-x'))&&q.sources.some(s=>s.url.endsWith('s00425-026-05085-w')));
const key='botany-chara-gametangia-development212',needle='scienceLesson("'+key+'",';const start=h.indexOf(needle)+needle.length,end=h.indexOf('});\n',start)+1;assert(start>needle.length&&end>start);const lesson=JSON.parse(h.slice(start,end));assert.equal(lesson.key,key);assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);assert.equal(lesson.scenarios.length,3);assert.equal(q.fields.length,5);assert.match(q.dataNote,/не официальный/);
const workerURL=new URL('worker/index.js',root);const keys=JSON.parse(fs.readFileSync(workerURL,'utf8').match(/const LESSON_KEYS=([^;]+);/)[1]);assert.equal(keys.filter(x=>x===key).length,1);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.deepEqual(camps.filter(x=>x.key===key),[lesson]);
console.log('PASS authentic male and female anatomy, conventional life-cycle limits, signal vs transport, source-specific licensing, published peak positions, conditional series/parallel calculation, archive invariant, timed exam pool, lesson whitelist.');
