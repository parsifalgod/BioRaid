import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realgen183-pch2-interference'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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



// Independent source checks: color classes from S14C, using the haploid product sets.
const q=pack.newTasks[0], f=q.fields;
const patterns=['RYC,RYC,-,-','RYC,R,YC,-','RYC,RY,C,-','RYC,RC,Y,-','RYC,R,Y,C','RC,RY,YC,-','R,RY,C,YC','R,R,YC,YC','RY,RY,C,C','R,RC,Y,YC','Y,RC,RY,C','RC,RC,Y,Y'].map(s=>s.split(','));
const labels='abcdefghijkl'.split('');
function type(g,x,y){const n=new Set(g.map(v=>Number(v.includes(x))*2+Number(v.includes(y))));return n.size===4?'T':(n.has(0)&&n.has(3)?'PD':n.has(1)&&n.has(2)?'NPD':'ERROR')}
const cats=patterns.map(p=>[type(p,'R','Y'),type(p,'Y','C')]);
assert.deepEqual(cats,[['PD','PD'],['T','PD'],['PD','T'],['T','T'],['T','T'],['T','T'],['T','T'],['NPD','PD'],['PD','NPD'],['NPD','T'],['T','NPD'],['NPD','NPD']]);
const data=q.table.slice(1);
assert.deepEqual(data.map(x=>x[0]),labels);
assert.deepEqual(data.map(x=>+x[1]),[590,945,590,41,50,30,42,21,5,8,1,1]);
assert.deepEqual(data.map(x=>+x[2]),[1094,371,595,48,52,59,44,13,33,7,5,0]);
function dist(j,pd){const keep=data.map((r,i)=>({n:+r[j],a:cats[i][0],b:cats[i][1]})).filter(r=>(r.b==='PD')===pd);const n=keep.reduce((s,r)=>s+r.n,0);return 50*keep.reduce((s,r)=>s+r.n*(r.a==='T'?1:r.a==='NPD'?6:0),0)/n}
const iw=dist(1,false)/dist(1,true), im=dist(2,false)/dist(2,true);
assert(Math.abs(iw-.4123969032057267)<1e-12);assert(Math.abs(im-.9762038746971654)<1e-12);assert(Math.abs(im/iw-f[1].value)<1e-12);
const lossII=(1.2-.3)/1.2, lossI=((9.6-1.2)-(6.9-.3))/(9.6-1.2);assert(Math.abs(lossII/lossI-f[3].value)<1e-12);
for(const [field,v] of [[f[1],'2,37'],[f[1],'2.367'],[f[3],'3.50'],[f[3],'3,5']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'0.976'],[f[1],'0.412'],[f[3],'0.5'],[f[3],'0.75']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[1,2,3,4,0]);assert.deepEqual(f[2].answer,[1,0,1,1,1]);assert.deepEqual(f[4].answer,[1,0,1,1,0]);
const lesson=JSON.parse(clip('scienceLesson("gen-tetrad-pch2183",',');\n').slice('scienceLesson("gen-tetrad-pch2183",'.length));assert.equal(lesson.track,'gen');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','A','B','B']);
console.log('PASS all 12 tetrad classes independently reconstructed via marker sets, 24 source counts, conditional Perkins IR, epistasis null model, rounded comma, lesson, projections.');
