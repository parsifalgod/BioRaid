import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realinv183-sycon-flow'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
const q=by.get(ids[0]);assert(q.realData&&q.text.includes('НЕ микрофотографии')&&q.photo.alt.includes('CFD'));
for(const [i,a] of [[0,[0,1,2,3]],[1,[1,0,1,0,1]],[4,[1,1,0,1,0]]])assert.deepEqual([...q.fields[i].answer],a);
const bk=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));const grd=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.equal(bk.filter(x=>x.id===q.id).length,3);assert(!bk.some(x=>x.id===q.id&&[0,4].includes(x.index)));assert.equal(grd[q.id+':5:2'],'B');
// Digitization independent of answer keys: Fig.4C complete: y375 ostium and y117 collars, 0 at y516, 500 at y394.
const Q=y=>(516-y)*500/(516-394),n=Q(117)/Q(375);
// Fig.7 axis: y=46 for 100%, y=530 for 20%; median LNA y298, Euk y70.
const eta=y=>(100-(y-46)*80/(530-46))/100;
const p=-Math.log(1-eta(298))/n;assert(.30<p&&p<.32);assert(mark26(q.fields[2],String(p),''));for(const bad of ['0.58','2.83','31','0.12'])assert(!mark26(q.fields[2],bad,''));
// V-C short center y145, long y439; zero extrapolated from y111 at 1200 and y436 at 400.
const V=y=>1200-(y-111)*800/(436-111),pct=100*eta(70)*V(439)/V(145);assert(33<pct&&pct<35);assert(mark26(q.fields[3],String(pct),''));for(const bad of ['96','0.338','3.0','66'])assert(!mark26(q.fields[3],bad,''));
console.log('PASS independent Fig.4C, Fig.7 and Appendix1 Fig.4C numerical digitization; source unique; correct model/experiment separation.');
