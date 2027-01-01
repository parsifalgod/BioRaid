import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realplant207-photorespiratory-balance'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
assert.deepEqual(f.map(x=>x.type),['tf','num','tf','num','match','num']);
assert.deepEqual(f[0].answer,[1,1,0,0,1]);assert.deepEqual(f[2].answer,[0,1,1,0,1]);assert.deepEqual(f[4].answer,[3,0,4,1]);assert.equal(f[4].right.length,5);
const wt=q.table[1].slice(2),mut=q.table[2].slice(2);
assert.deepEqual(wt,[1,1,2.52,.58]);assert.deepEqual(mut,[1.09,.47,86.8,16.2]);assert.equal(q.table.length,10);
const ratio=((mut[3]/mut[1])/(wt[3]/wt[1]))/((mut[2]/mut[0])/(wt[2]/wt[0]));
assert(Math.abs(f[1].value-ratio)<1e-10);assert(mark26(f[1],'1,88','раз'));assert(!mark26(f[1],'0,53','раз'));
const diff=(65.9-18.6)-(28.6-11.6),sum=(65.9-1.56)-(28.6-1.68);
assert(Math.abs(f[3].value-100*diff/sum)<1e-8);assert(mark26(f[3],'80,97','%'));assert(!mark26(f[3],'19,03','%'));
const C=22,O=6,J=4*(C+O),ATP=3*C+3.5*O,Cyclic=(14*ATP/3-3*J)/2,photons=J/.80+(J+Cyclic)/.75;
assert(C-O/2-1===18&&Cyclic===35&&photons===336);assert.equal(f[5].value,photons);assert(mark26(f[5],'336',f[5].unit));assert(!mark26(f[5],'289,33',f[5].unit));assert(!mark26(f[5],'371',f[5].unit));
assert.equal(q.photo.license,'CC BY 4.0');assert(q.sources.some(s=>s.url.endsWith('t001'))&&q.sources.some(s=>s.url.endsWith('s005')));assert.deepEqual(pack.newProjections.map(c=>c.index),[0,1,2,5]);
const key='plant-photorespiratory-balance207',needle='scienceLesson("'+key+'",';const start=h.indexOf(needle)+needle.length,end=h.indexOf('});\n',start)+1;assert(start>needle.length&&end>start);const lesson=JSON.parse(h.slice(start,end));assert.equal(lesson.key,key);assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);assert.equal(lesson.scenarios.length,3);assert.equal(q.fields.length,6);assert.match(q.dataNote,/отдельно оговоренная модель/);
const workerURL=new URL('worker/index.js',root);if(fs.existsSync(workerURL)){const keys=JSON.parse(fs.readFileSync(workerURL,'utf8').match(/const LESSON_KEYS=([^;]+);/)[1]);assert.equal(keys.filter(x=>x===key).length,1);}
console.log('PASS source normalized means, relative phase response, starch deficit, separate photorespiratory ATP/photon balance, lesson whitelist.');
