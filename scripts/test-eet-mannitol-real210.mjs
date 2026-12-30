import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realmicro210-eet-mannitol-balance'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





const q=pack.newTasks[0],f=q.fields;
assert.equal(q.track,'micro');assert.equal(q.photo.id,'h4162');assert.equal(q.photo.license,'CC BY 4.0');
const entry=manifest.find(a=>a.photo?.id==='h4162');
assert.equal(entry.originals.length,10);
assert(entry.originals.every(x=>x.url.startsWith('https://iiif.elifesciences.org/')&&/^[a-f0-9]{64}$/.test(x.sha256)));
const num=x=>+x.replace(',','.');
const rows=q.table.slice(1).map(row=>row.slice(2).map(num));
const E=rows.map(x=>x[0]),O=rows.map(x=>x[1]);
assert.deepEqual(E,[10.05,12.41,.55,2.12,.021,.86,.07,.052,12.87]);assert.deepEqual(O,[5.28,3.46,.12,1.01,.01,.83,.09,.046,0]);
const nadh=([m,l,a,e,s,p,f,b,an])=>[l+2*e+2*s,an/2,3*m];
let [s,a,p]=nadh(E),[so,ao,po]=nadh(O);
assert(Math.abs(100*((s+a)/p-(so+ao)/po)-f[1].value)<1e-10);
const ratio=alpha=>16.6*(1-3.09*(1-alpha)/8.06)/(5.7*alpha);
assert(Math.abs(ratio(.2)-f[3].value)<1e-10);
for(let i=1;i<200;i++)assert(ratio(i/1000)>ratio(.2));
const vals=E.slice(1,7),sum=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),bc=E[7]*1000*.53/12;
const C=6*E[0]-sum(vals,[3,2,2,4,3,1])-bc,G=26*E[0]-sum(vals,[12,8,12,14,10,2])-4.2*bc-E[8];
const x=(C-E[2]-E[3])/3,y=C-2*x,z=(G-12*x)/2;
assert(Math.abs(C-12.6993333333333)<1e-10);assert(Math.abs(G-50.99)<1e-10);assert(Math.abs(z-f[4].value)<1e-10);assert(x>0&&y>0&&z>0&&Math.abs(y-(x+E[2]+E[3]))<1e-10);
for(let i=0;i<100;i++){const a=x*i/100,b=C-2*a,c=(G-12*a)/2;assert(b>=a+E[2]+E[3]-1e-12&&c>z);}
for(const [field,v] of [[f[1],'42,0'],[f[1],'41.984'],[f[3],'10,1'],[f[3],'10.095'],[f[4],'5,4'],[f[4],'5.436']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'76.7'],[f[1],'34.7'],[f[3],'2.6'],[f[3],'0.62'],[f[4],'25.495'],[f[4],'3.34'],[f[4],'0']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[2,4,0,3,1]);assert.deepEqual(f[2].answer,[1,0,1,0,1]);assert.deepEqual(f[5].answer,[1,0,1,0,1]);
assert.deepEqual(pack.newProjections.map(c=>[c.part,c.index]),[[5,1],[3,2],[5,3],[5,4]]);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B','A']);
const marker='scienceLesson("micro-eet-mannitol210",',lesson=JSON.parse(clip(marker,');\n').slice(marker.length));assert.equal(lesson.track,'micro');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const w=fs.readFileSync(new URL('worker/index.js',root),'utf8'),key=JSON.parse(w.match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(key.filter(x=>x===lesson.key).length,1);
console.log('PASS exact source means, NADH accounting, ATP allocation lower bound, carbon/electron equivalent constrained minimum, timed fields and camp registry.');
