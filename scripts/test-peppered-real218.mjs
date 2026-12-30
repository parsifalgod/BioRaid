import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['qualitygeneco29-02-real218'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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










const q=by.get(ids[0]),f=q.fields,old=by.get('qualitygeneco29-02');
assert.deepEqual(f.map(x=>x.type),['tf','num','num','tf','match']);assert.deepEqual(f[0].answer,[1,0,1,1,0]);assert.deepEqual(f[3].answer,[1,1,0,1,1]);assert.deepEqual(f[4].answer,[2,1,3,4,0]);
// independent risk products, and explicit genotype frequencies
const xs24=246/250*183/245,ys24=245/250*214/244,xs48=xs24*104/176,ys48=ys24*153/204;
assert(Math.abs(100*(xs24/ys24-xs48/ys48)-f[1].value)<1e-11);assert(mark26(f[1],'18,14','п.п.'));assert(!mark26(f[1],'21,03','п.п.'));
const P=1-Math.sqrt(.93),Q=1-P,AA=P*P*36/53,Aa=2*P*Q*36/53,aa=Q*Q*623/751,PP=(2*AA+Aa)/(2*(AA+Aa+aa));assert(Math.abs(100*(PP*PP+2*PP*(1-PP))/.07-f[2].value)<1e-11);assert(mark26(f[2],'83,19','%'));assert(!mark26(f[2],'82,93','%'));
const historic=JSON.parse(fs.readFileSync(new URL('scripts/qualitygeneco29-02-old-snapshot.json',root),'utf8'));assert.equal(old.legacyAmbiguous132,true);assert.equal(old.correctedVersion135,q.id);assert.equal(q.qualityRevisionOf,old.id);assert.equal(q.revisionOf,old.id);for(const k of Object.keys(historic))assert.deepEqual(old[k],historic[k]);
assert.deepEqual(old.fields.map(x=>x.answer??x.value),[[0,3,1,2,4],[1,0,1,1,0],.899066529299741,1.114838001364285,1.617721518987342]);
assert.equal(d.tasks.filter(t=>t.id===q.id).length,1);const all=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));assert(!all.some(c=>c.id===old.id));assert.deepEqual(pack.newProjections.map(c=>c.index),[1,2,3]);assert.equal(q.levelCalibration.projectedFields['0'],'C');assert.equal(q.levelCalibration.projectedFields['4'],'C');assert.equal(q.levelCalibration.grade,'B');assert.equal(q.levelCalibration.score,10);assert.equal(typeof q.levelCalibration.dimensions,'object');assert.equal(Object.values(q.levelCalibration.dimensions).reduce((a,b)=>a+b,0),q.levelCalibration.score);assert(f[3].options[3].includes('относительно соответствующего образца насекомого'));
const key='eco-peppered-moth-vision218',needle='scienceLesson("'+key+'",';const start=h.indexOf(needle)+needle.length,end=h.indexOf('});\n',start)+1;assert(start>needle.length&&end>start);const lesson=JSON.parse(h.slice(start,end));assert.deepEqual(lesson.ids,[q.id]);assert(lesson.scenarios[0].interpretation.includes('не выявлено, а не что контрасты доказанно равны'));assert(lesson.steps.length===4&&lesson.scenarios.length===3&&lesson.quiz.wrongWhy.length===2);
const workerURL=new URL('worker/index.js',root);const keys=JSON.parse(fs.readFileSync(workerURL,'utf8').match(/const LESSON_KEYS=([^;]+);/)[1]);assert.equal(keys.filter(x=>x===key).length,1);const camps=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));assert.deepEqual(camps.find(x=>x.key===key),lesson);
console.log('PASS independent product-limit and allele-frequency calculations, archived original five keys and SVG, three timed fields, camp.');
