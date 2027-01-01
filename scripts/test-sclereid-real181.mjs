import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['anlab6-07-real181'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
const q=by.get(ids[0]),old=by.get(q.qualityRevisionOf);assert.equal(old.id,'anlab6-07');assert.equal(old.correctedVersion135,q.id);assert(old.legacyAmbiguous132);assert(q.plantLab&&!q.legacyAmbiguous132);assert.equal(old.fields[0].answer.join(','),'3,2,0,1');assert(old.fields[0].svg.includes('<svg'));
for(const [i,a] of [[0,[0,1,2,3]],[1,[1,0,1,0,1]],[4,[0,1,0,1,1]]])assert.deepEqual([...q.fields[i].answer],a);
const bk=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const grd=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert(!bk.some(x=>x.id===old.id));assert.equal(bk.filter(x=>x.id===q.id).length,2);assert(!bk.some(x=>x.id===q.id&&[0,3,4].includes(x.index)));assert.equal(grd[q.id+':5:2'],'B');
// Replicate digitization independently using marker centers and axis spans on scaled original PNGs.
// Fig.2: y=416 -> 0, y=34 -> 90000 µm²; Fig.4A: y=285 -> 0, y=25 -> 16%.
const area=y=>(416-y)*90000/(416-34),content=y=>(285-y)*16/(285-25);
const inferredCountRatio=content(151)/content(166.5)*area(240)/area(281.5);
const threshold=content(72.5)/content(213);
assert(inferredCountRatio>1.46&&inferredCountRatio<1.50);assert(threshold>2.9&&threshold<3.0);
assert(mark26(q.fields[2],String(inferredCountRatio),''));assert(mark26(q.fields[3],String(threshold),''));
for(const wrong of ['0.76','0.68','1.13','100'])assert(!mark26(q.fields[2],wrong,''));
for(const wrong of ['.34','8.7','13','0.1'])assert(!mark26(q.fields[3],wrong,''));
console.log('PASS independent Fig. 2 & 4A digitization, directional model, old keys and plant-cabinet lineage.');
