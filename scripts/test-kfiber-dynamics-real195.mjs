import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realcell195-kfiber-dynamics'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





// Independent source checks: actual Fig.1 pair CVs, Fig.2E time bins and Fig.4D fluxes.
const q=pack.newTasks[0], f=q.fields, tab=q.table;
assert(f[1].label.includes('дисперсия каждой фибриллы отдельно'));
assert(q.dataNote.includes('21,24 и 7,83')&&q.dataNote.includes('21,23 и 7,84'));
assert.equal(q.track,'cell');
const dat=tab.slice(1,14).map(r=>r.slice(1,3).map(x=>+String(x).replace(',','.')));
assert.deepEqual(dat,[[20.24,31.87],[8.96,21.24],[7.97,7.83],[1.12,2.05],[5.9,11.77],[.5525,.1251],[-.0690,-.0253],[3.0627,2.5815],[4.2611,2.3419],[5.1002,2.4819],[6.0055,2.9479],[6.9433,3.8552],[6.7466,4.2652]]);
const p=tab.slice(15,18).map(r=>r.slice(1,3).map(x=>+String(x).replace(',','.')));
assert.deepEqual(p,[[6.436,16.0308],[6.730,18.4571],[13.166,5.9898]]);
const [a,b,s]=p.map(([mu,cv])=>mu*cv/100);
const independent=(a*a+b*b)/(s*s);
assert(Math.abs(independent-f[1].value)<.0001);
assert(Math.abs(f[1].value-4.192638865439815)<1e-10);
const rho=(s*s-a*a-b*b)/(2*a*b);assert(rho<-.77&&rho>-.78);
const len=dat.slice(7), g=j=>len.reduce((sum,z,t)=>sum+(t-2.5)*z[j],0)/17.5;
const deltaP=j=>g(j)+dat[6][j]-dat[5][j];
assert(deltaP(0)>0&&deltaP(1)>0);
assert(Math.abs(deltaP(1)/deltaP(0)-f[3].value)<.002);
assert(Math.abs(f[3].value-1.4526761723449662)<1e-10);
const moves=[[0,.5,0],[.4,.4,.4],[0,.8,.8],[0,.4,.7],[-.2,.2,.1]];
const kd=moves.map(([k,m,e])=>[m-k,m-e,e-k].map(v=>+v.toFixed(5)));
assert.deepEqual(kd,[[.5,.5,0],[0,0,0],[.8,0,.8],[.4,-.3,.7],[.4,.1,.3]]);
for(const [field,v] of [[f[1],'4,19'],[f[1],'4.2'],[f[3],'1.45'],[f[3],'1,46']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'2.05'],[f[1],'319.26'],[f[1],'.2385'],[f[3],'0.69'],[f[3],'0.94'],[f[3],'1.00']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[3,1,4,0,2]);assert.deepEqual(f[2].answer,[1,0,1,1,0]);assert.deepEqual(f[4].answer,[1,0,1,1,0]);
const lesson=JSON.parse(clip('scienceLesson("cell-kfiber-dynamics195",',');\n').slice('scienceLesson("cell-kfiber-dynamics195",'.length));assert.equal(lesson.track,'cell');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B','A','B']);
console.log('PASS actual pair means/CVs and variance identity, all six binned time points, signed minus-end dynamics, independent regression and kinematic balance, numeric traps, camp lesson.');
