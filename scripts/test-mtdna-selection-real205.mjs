import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realcell205-mtdna-selection'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
assert.equal(q.track,'cell');assert.equal(q.photo.id,'h4122');assert.equal(q.photo.license,'CC BY 4.0');
const entry=manifest.find(a=>a.photo?.id==='h4122');
assert.equal(entry.originals.length,7);
assert(entry.originals.every(x=>x.url.startsWith('https://iiif.elifesciences.org/')&&/^[a-f0-9]{64}$/.test(x.sha256)));
const num=x=>+x.replace(',','.');
const rows=q.table.slice(1).map(row=>row.slice(1).map(num));
assert.deepEqual(rows.slice(0,4),[[387.5,48.08],[184.8,43.51],[380,44.31],[389.6,40.3]]);
assert.deepEqual(rows.slice(4).map(x=>x[1]),[42.19,52.56]);
const mw=([N,h])=>[N*h/100,N*(1-h/100)];
const [M0,W0]=mw(rows[0]),[M1,W1]=mw(rows[1]),[Mb0,Wb0]=mw(rows[2]),[Mb1,Wb1]=mw(rows[3]);
assert(Math.abs(100*(M0*W1/W0-M1)/(rows[0][0]-rows[1][0])-f[1].value)<1e-10);
assert(Math.abs(Wb1-Wb0-f[3].value)<1e-10);assert(Wb1>Wb0&&Mb1<Mb0);
const p=rows[4][1],p2=rows[5][1],relative=p2*(100-p)/((100-p2)*p);
assert(Math.abs(relative-f[4].value)<1e-10);
for(const [field,v] of [[f[1],'8,0'],[f[1],'8.02'],[f[3],'21,0'],[f[3],'20.97'],[f[4],'1,52'],[f[4],'1.518']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'0.080'],[f[1],'4,2'],[f[1],'16,8'],[f[3],'9.6'],[f[3],'0'],[f[4],'1.25'],[f[4],'0.66']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[3,1,4,0,2]);assert.deepEqual(f[2].answer,[1,1,0,1,0]);assert.deepEqual(f[5].answer,[0,1,1,0,1]);
assert(q.text.includes('измеряли в отдельных сериях'));
assert.deepEqual(pack.newProjections.map(c=>[c.part,c.index]),[[5,1],[3,2],[5,3],[5,4]]);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B','B']);
const marker='scienceLesson("cell-mtdna-selection205",',lesson=JSON.parse(clip(marker,');\n').slice(marker.length));assert.equal(lesson.track,'cell');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const w=fs.readFileSync(new URL('worker/index.js',root),'utf8'),key=JSON.parse(w.match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(key.filter(x=>x===lesson.key).length,1);
console.log('PASS exact source means, conditional mtDNA removal and minimal synthesis, relative-growth odds, timed projections and camp registry.');
