import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realcarbon189-ed-isoleucine'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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




// Independent source checks: Table S1 sections (e), (i), (a) M+0, and Fig.S3 columns.
const q=pack.newTasks[0], f=q.fields;
const dat=q.table.slice(1,10).map(row=>row.slice(1).map(x=>+String(x).replace(',','.')));
assert.deepEqual(dat,[[.5629,.4789,.2787],[.7369,.2987,.7598],[.4666,.3021,.7014],[.4146,.1835,.2475],[.4191,.1100,.9146],[.4677,.1340,.8518],[.2788,.0975,.6804],[.4793,.0370,.5188],[.5286,.0368,.5166]]);
const g=q.table.slice(11).map(row=>row.slice(1).map(x=>+String(x).replace(',','.')));
assert.deepEqual(g,[[.0133,.0007,.0115],[.0100,.0298,.0091],[.0868,.2301,.0376],[.7411,.3995,.8160],[.1077,.2831,.0822],[.0412,.0569,.0436]]);
const alt=Math.max(1-dat[1][0],dat[1][1]);assert.equal(100*alt,f[1].value);
const u1=(dat[1][0]-(1-alt))/alt, u6=dat[1][1]/alt;assert(u1>=0&&u1<=1&&u6>=0&&u6<=1);
const loss=x=>g.reduce((s,[y,t,c])=>s+(y-t-x*(c-t))**2,0);
const b=g.reduce((s,[y,t,c])=>s+(c-t)*(y-t),0),a=g.reduce((s,[y,t,c])=>s+(c-t)**2,0);
assert(Math.abs(100*b/a-f[3].value)<1e-10);
const best=b/a;assert(best>=0&&best<=1);
assert(loss(best)<loss(0)&&loss(best)<loss(1)&&loss(best)<loss(best+.0001)&&loss(best)<loss(best-.0001));
for(const [field,v] of [[f[1],'29,87'],[f[1],'29.9'],[f[3],'81.81'],[f[3],'81,8']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'26.31'],[f[1],'28.09'],[f[1],'56.18'],[f[3],'18.19'],[f[3],'80'],[f[3],'82.02']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[2,4,1,0,3]);assert.deepEqual(f[2].answer,[1,0,1,0,1]);assert.deepEqual(f[4].answer,[1,0,1,1,0]);
const lesson=JSON.parse(clip('scienceLesson("carbon-ed-cim189",',');\n').slice('scienceLesson("carbon-ed-cim189",'.length));assert.equal(lesson.track,'carbon');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','A','B','B','B']);
console.log('PASS 45 primary cells, feasible two-tracer lower bound, all six isotopomer classes independent least-squares fit, rounded comma, alternate traps, camp lesson, projections.');
