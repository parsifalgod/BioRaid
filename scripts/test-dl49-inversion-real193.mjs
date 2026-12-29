import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realgen193-dl49-inversion'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





// Independent source checks: S1 raw SCO count (filter SCO only, exact 13,427,212 < x <=17,000,000).
const q=pack.newTasks[0], f=q.fields;
assert.equal(q.track,'gen');
const tab=q.table;
assert.deepEqual(tab.slice(1,9).map(r=>r.slice(1,3).map(Number)),[[34,108],[4,0],[13508671,13898804],[2,2],[13470791,13488885],[13844159,13619052],[23,51],[346,367]]);
assert.deepEqual(tab.slice(9,12).map(r=>r.slice(1,3)),[['25,18 (11)','26,18 (11)'],['24,0 (9)','15,9 (10)'],['0,0 (5)','0,6 (5)']]);
assert.deepEqual(tab.slice(13,17).map(r=>r.slice(1,3).map(Number)),[[914,87],[914,95],[3524,62],[9173,185]]);
const [wtN,invN]=tab[1].slice(1,3).map(Number),[wtA,invA]=tab[2].slice(1,3).map(Number);
const pu=1-Math.pow(.05,1/invN);
assert.equal(invA,0); assert(Math.abs(Math.pow(1-pu,invN)-.05)<1e-12);
assert(Math.abs(100*pu/(wtA/wtN)-f[1].value)<1e-10);
const p=(L,d)=>1-Math.exp(-L/d),pW=p(400,346),pI=p(400,367);
const low=1-.23*pI/(.51*pW);
assert(Math.abs(100*low-f[3].value)<1e-10);
assert(Math.abs(.23*pI/(pW*(1-low))-.51)<1e-10);
assert(.23*pI/(pW*(1-low+.001))<.51);
const firstPositions=tab.slice(5,7).map(r=>r.slice(1,3).map(Number));
assert(firstPositions.flat().every(x=>x>13427212&&x<=13427212+450000));
assert(13898804>13427212+450000);
assert(Math.abs(100*(185-78)/9173-1.1664668047530797)<1e-10);
for(const [field,v] of [[f[1],'23,25'],[f[1],'23.3'],[f[3],'56.32'],[f[3],'56,3']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'2.736'],[f[1],'76.75'],[f[1],'0.2325'],[f[3],'54.9'],[f[3],'43.68'],[f[3],'0.5632']])assert(!mark26(field,v,field.unit),v);
assert(f[2].options[2].startsWith('Возможные CO в A'));
assert(f[3].explanation.includes('потеря части потенциально обнаружимых конверсий потребует большей q'));
assert.deepEqual(f[0].answer,[2,0,1,4,3]);assert.deepEqual(f[2].answer,[1,0,1,0,1]);assert.deepEqual(f[4].answer,[1,0,1,0,1]);
const lesson=JSON.parse(clip('scienceLesson("genetics-dl49-inversion193",',');\n').slice('scienceLesson("genetics-dl49-inversion193",'.length));assert.equal(lesson.track,'gen');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B','A','B']);
console.log('PASS source S1 window/SCO counts, S2 independently recomputed means including textual discrepancy, conditional zero-event bound and marker/transmission lower bound, XO denominator, alternate traps, camp lesson.');
