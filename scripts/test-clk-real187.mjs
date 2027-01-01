import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['dnanew14-real187'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





// Independent source checks: exact arithmetic means of all listed S1 data cells.
const q=pack.newTasks[0], f=q.fields;
const dat=q.table.slice(1).map(row=>row.slice(1).map(x=>+String(x).replace(',','.')));
const sourceRows=[
 [[1.80731,1.70765,1.900457,1.880274,2.03784,1.918356],[1.139297,1.032485,1.232044,1.160919,1.063947,1.077529],[1.819726,1.904265,2.321182,1.764066,1.985902,1.814115],[1.4309,1.091977,1.126933,.976031,.961442,.926606]],
 [[.164524,.167846,.093774,.088511],[.4835,.502916,.519991,.489476],[.36773,.309442,.078799,.033989],[.945318,1.622032,.655935,2.397645]],
 [[.481489,.662895,.888918,1.031757],[1.303205,1.057954,1.074072,1.134504],[1.127565,1.215044,1.083558,1.412979],[1.172149,1.692621,1.223768,1.068658]],
 [[11.48153,10.89986,12.91225,12.52789,12.82319,12.09726],[8.07458,7.779994,8.379478,8.564289,9.479795,8.918801],[11.38965,12.90105,11.44939,10.75925,10.9229,10.66547],[10.17307,10.43565,10.56208,10.91265,10.24386,10.10681]]
];
const avg=a=>a.reduce((s,n)=>s+n,0)/a.length;
const means=sourceRows.map(r=>r.map(avg));
for(let i=0;i<4;i++)for(let j=0;j<4;j++)assert(Math.abs(dat[i][j]-means[i][j])<5.1e-8);
const [R,T,B,A]=means;
const ratio=(1-A[1]/A[0])/(1-A[3]/A[2]);assert(Math.abs(ratio-f[2].value)<1e-11);
const poly=(r,t)=>t/(1+1/r);
const bound=100*poly(R[2],T[2])/poly(R[3],T[3])*B[3]/B[2];assert(Math.abs(bound-f[3].value)<1e-11);
assert(Math.abs(poly(R[2],T[2])/(bound/100*poly(R[3],T[3]))-B[2]/B[3])<1e-12);
for(const [field,v] of [[f[2],'3,57'],[f[2],'3.567'],[f[3],'18.97'],[f[3],'19,0']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[2],'0.30'],[f[2],'0.083'],[f[3],'5.27'],[f[3],'81.03'],[f[3],'47.51']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[4,1,3,0,2]);assert.deepEqual(f[1].answer,[1,0,1,0,1]);assert.deepEqual(f[4].answer,[1,0,1,0,1]);
const lesson=JSON.parse(clip('scienceLesson("dna-clk-uorf187",',');\n').slice('scienceLesson("dna-clk-uorf187",'.length));assert.equal(lesson.track,'dna');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','A','B']);assert.equal(grades[q.id+':4:0'],'C');assert(!pack.newProjections.some(c=>c.index===0));
const old=JSON.parse(fs.readFileSync(new URL('scripts/dnanew14-old-snapshot.json',root),'utf8'));
const archive=by.get('dnanew14');assert(archive.legacyAmbiguous132&&archive.correctedVersion135===q.id&&q.qualityRevisionOf===old.id);
for(const k of Object.keys(old))assert.deepEqual(archive[k],old[k],k);
assert(!JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length)).some(c=>c.id===old.id));
assert(by.get('qualityw19-03')&&!by.get('qualityw19-03').legacyAmbiguous132);
console.log('PASS 80 source cells, group means, AUC interaction, independent model bound, rounding, explanation and preserved legacy task/upgrade, projections and camp lesson.');
