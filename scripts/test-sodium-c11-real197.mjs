import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realcarbon197-sodium-c11'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





// Independent source checks: entire Table 1 (10 inter-atomic contacts x 3 columns, means and SD).
const q=pack.newTasks[0], f=q.fields, tab=q.table;
assert(q.text.includes('из гетерологичного гибридного комплекса'));
assert(f[4].label.includes('дающие наиболее слабое ограничение'));
assert.equal(q.track,'carbon');
const tabVal=tab.slice(1).map(r=>r.slice(2).map(x=>String(x).split(' ± ').map(z=>+z.replace(',','.'))));
assert.deepEqual(tabVal,[
 [[2.35,.07],[2.40,.13],[2.33,.14]],
 [[2.33,.08],[2.36,.09],[2.33,.13]],
 [[2.37,.06],[2.43,.07],[2.19,.08]],
 [[2.32,.07],[2.30,.08],[2.32,.09]],
 [[2.44,.10],[2.46,.09],[2.31,.10]],
 [[2.61,.12],[2.65,.17],[2.72,.12]],
 [[2.69,.15],[2.77,.19],[2.82,.13]],
 [[2.66,.06],[2.67,.09],[2.60,.08]],
 [[2.72,.10],[2.81,.10],[2.74,.19]],
 [[2.52,.09],[2.55,.14],[2.73,.18]]]);
assert.deepEqual(tab.slice(1,6).map(r=>r[0]),Array(5).fill('Na⁺'));
assert.deepEqual(tab.slice(6,8).map(r=>r[0]),['H₂O','H₂O']);
const R=8.314,F=96485,T=310,c=11,A=3,atp=52000;
const WNa=V=>R*T*Math.log(10)+F*V;
const WH=V=>R*T*Math.log(.01)+F*V;
const vA=(A*atp/c-R*T*Math.log(10))/F;
const vB=(A*atp/c-R*T*Math.log(10*.01))/(2*F);
assert(Math.abs(1000*(vB-vA)-f[1].value)<1e-10);
assert(Math.abs(c*WNa(vA)-A*atp)<1e-8);
assert(Math.abs(c*(WNa(vB)+WH(vB))-A*atp)<1e-8);
assert(c*WNa(.1)>A*atp&&c*(WNa(.1)+WH(.1))<A*atp);
const odds=Math.exp(3*4184/(R*T))/1e5,p=odds/(1+odds);
assert(Math.abs(100*(1-(1-p)**c)-f[3].value)<1e-10);
const minFlux=90*.8*c/A*.5;
assert(Math.abs(100*.8/minFlux-f[4].value)<1e-10);
assert(minFlux*f[4].value/100<=.800000001);
assert(minFlux*(f[4].value+.01)/100>.8);
for(const [field,v] of [[f[1],'18,77'],[f[1],'18.8'],[f[3],'1.42'],[f[3],'1,4'],[f[4],'0,61'],[f[4],'0.606']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'85.48'],[f[1],'104.25'],[f[1],'.01877'],[f[3],'0.130'],[f[3],'0.01423'],[f[4],'0.00606'],[f[4],'0.30']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[2,0,4,1,3]);assert.deepEqual(f[2].answer,[1,1,0,1,0]);
const lesson=JSON.parse(clip('scienceLesson("carbon-sodium-c11-197",',');\n').slice('scienceLesson("carbon-sodium-c11-197",'.length));assert.equal(lesson.track,'carbon');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','A','B','B','B']);
console.log('PASS 30 distance/SD pairs, Na+ direct vs water-mediated contacts, independent threshold signs, competitive occupancy, worst-case detector bound with stoichiometry, numeric traps, camp lesson.');
