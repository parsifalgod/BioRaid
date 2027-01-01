import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realdna211-codon-decay-ngd'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
assert.equal(q.track,'dna');assert.equal(q.photo.id,'h4172');assert.equal(q.photo.license,'CC BY 4.0');
const entry=manifest.find(a=>a.photo?.id==='h4172');
assert.equal(entry.originals.length,9);
assert(entry.originals.every(x=>x.url.startsWith('https://iiif.elifesciences.org/')&&/^[a-f0-9]{64}$/.test(x.sha256)));
const num=x=>+x.replace(',','.');
const rows=q.table.slice(1).map(row=>row.slice(1).map(num));
assert.deepEqual(rows,[[20.05,5.8,1.45],[21.58,11.71,1.56],[21.46,6.37,1.72],[21.77,34.52,2],[24.16,10.89,16.49]]);
const k=t=>Math.log(2)/t,[kW,kS,kH,kB]=rows.slice(0,4).map(row=>k(row[1]));
assert(Math.abs((kS+kH-2*kB)/(kW-kB)-f[2].value)<1e-10);
const P=(t,hh)=>2**(-t/hh),p=rows[0].map(x=>P(5,x)),r=rows[0].map(x=>P(20,x)),a=p[0]-p[2],d1=p[1]-p[2],y=.48537-p[2],e=r[0]-r[2],g=r[1]-r[2],z=.16646-r[2];
const O=(y*g-d1*z)/(a*g-d1*e),C=(a*z-y*e)/(a*g-d1*e),N=1-O-C;
assert(O>0&&C>0&&N>0);assert(Math.abs(O*p[0]+C*p[1]+N*p[2]-.48537)<1e-10);assert(Math.abs(O*r[0]+C*r[1]+N*r[2]-.16646)<1e-10);
const total=[O,C,N].map((x,i)=>x*P(10,rows[4][i]));assert(Math.abs(total[2]/total.reduce((s,x)=>s+x)*100-f[3].value)<1e-10);
for(const [field,v] of [[f[2],'1,29'],[f[2],'1.286'],[f[3],'31,6'],[f[3],'31.638']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[2],'1'],[f[2],'0.78'],[f[2],'34.5'],[f[3],'19.7'],[f[3],'30'],[f[3],'0.316']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[3,1,4,0,2]);assert.deepEqual(f[1].answer,[1,0,1,1,0]);assert.deepEqual(f[4].answer,[3,4,0,2,1]);assert.deepEqual(f[5].answer,[1,0,1,0,1]);
assert.deepEqual(pack.newProjections.map(c=>[c.part,c.index]),[[3,1],[5,2],[5,3],[4,4]]);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','A','B']);
const marker='scienceLesson("dna-codon-decay211",',lesson=JSON.parse(clip(marker,');\n').slice(marker.length));assert.equal(lesson.track,'dna');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const wfile=fs.readFileSync(new URL('worker/index.js',root),'utf8'),key=JSON.parse(wfile.match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(key.filter(x=>x===lesson.key).length,1);
console.log('PASS 15 publisher half-life means, compensated pathway inverse model, three-species mixed-signal deconvolution, real-profile keys, camp registry.');
