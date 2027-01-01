import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['invnewb26-real158-quality201'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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




const q=by.get(ids[0]);assert(q.realData&&q.track==='inv');assert(q.text.includes('не поддерживали собственный вес'));assert(q.text.includes('массу точно не взвешивали'));assert(q.dataNote.includes('из предшествующего исследования'));
for(const [i,a] of [[0,[1,3,2,0]],[1,[1,0,1,1,1]],[4,[1,0,1,0,1]]])assert.deepEqual([...q.fields[i].answer],a);
const bk=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const grd=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.equal(bk.filter(x=>x.id===q.id).length,4);assert(!bk.some(x=>x.id===q.id&&x.index===4));for(const [part,i] of [[4,0],[3,1],[5,2],[5,3]])assert.equal(grd[q.id+':'+part+':'+i],'B');
const old=by.get('invnewb26-real158'),ancestor=by.get('invnewb26');assert.equal(q.qualityRevisionOf,old.id);assert.equal(q.revisionOf,ancestor.id);assert.equal(ancestor.correctedVersion135,old.id);assert.equal(old.correctedVersion135,q.id);assert.equal(old.legacyAmbiguous132,true);assert.equal(old.photo.id,'h3251');assert(!bk.some(x=>x.id===old.id));assert(!Object.keys(grd).some(x=>x.startsWith(old.id+':')));
// Figure2 first normalized length bin, pooled median frequencies and angular amplitudes; conditional sinusoidal velocities.
const intact=(98*107*.4)/(98*139),cut=(150*117*.4)/(82*135),ratio=(cut*cut)/(intact*intact);assert(4.24<ratio&&ratio<4.25);assert(mark26(q.fields[2],String(ratio),''));for(const bad of [cut/intact,(150/82)**2,1/ratio,(117/135)/(107/139)])assert(!mark26(q.fields[2],String(bad),''));
// Figure3 representative fly, .62 largest relative length satisfying differences; approximate fwing=117 and fhaltere=79.
const t=1000/(2*(117-79));assert(13.15<t&&t<13.16);assert(mark26(q.fields[3],String(t),''));for(const bad of [1000/(117-79),1000/(2*(117+79)),1000/(2*(117-88)),1000/(2*(133-82))])assert(!mark26(q.fields[3],String(bad),''));
const lessons=JSON.parse(fs.readFileSync(new URL('SCIENCE-CAMPS-29DEC.json',root),'utf8'));const l=lessons.find(x=>x.key==='inv-haltere-coupling201');assert.equal(l.ids[0],q.id);assert.equal(l.steps.length,4);assert.equal(l.scenarios.length,3);assert.equal(l.quiz.wrongWhy.length,2);
const worker=fs.readFileSync(new URL('worker/index.js',root),'utf8');const st=worker.indexOf('const LESSON_KEYS=')+'const LESSON_KEYS='.length;const keys=JSON.parse(worker.slice(st,worker.indexOf(';',st)));assert.equal(keys.filter(x=>x===l.key).length,1);assert(h.includes('scienceLesson("inv-haltere-coupling201",'));
console.log('PASS wing frequency/amplitude transfer, phase slip, archive chain, and lesson linkage.');
