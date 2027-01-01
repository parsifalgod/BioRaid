import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realmicro201-seph-ftsz'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
assert.equal(q.track,'micro');
assert.equal(q.photo.id,'h4102');
assert.equal(q.photo.license,'CC BY 4.0');
const entry=manifest.find(a=>a.photo?.id==='h4102');
assert.equal(entry.originals.length,10);
assert(entry.originals.every(x=>x.url.startsWith('https://iiif.elifesciences.org/')&&/^[a-f0-9]{64}$/.test(x.sha256)));
const counts=q.table.slice(1,4).map(row=>row.slice(1).map(pair=>pair.split(' / ').map(Number)));
assert.deepEqual(counts,[[[13,399],[2,638],[9,361]],[[51,659],[24,359],[26,373]],[[4,347],[3,322],[3,549]]]);
const meanProp=rows=>rows.reduce((s,[x,n])=>s+x/n,0)/rows.length;
const pooled=rows=>rows.reduce((s,[x,n])=>s+x,0)/rows.reduce((s,[x,n])=>s+n,0);
const k1=100*(meanProp(counts[1])-meanProp(counts[0]));
assert(Math.abs(k1-f[1].value)<1e-10);
const pooled1=100*(pooled(counts[1])-pooled(counts[0]));
assert(!mark26(f[1],String(pooled1),f[1].unit));
const pars=q.table.slice(4).map(row=>row.slice(1).map(x=>Number(x.match(/\d+(?:,\d+)?/)[0].replace(',','.'))));
assert.deepEqual(pars,[[3.5,1.43,35],[3.5,1.11,47]]);
const [[C,c0,y0],[C1,c1,y1]]=pars;
const r=C*y0/(100*(C-c0)),k2=y1-100*r*(C1-c1)/C1;assert(Math.abs(k2-f[3].value)<1e-10&&k2>6.58&&k2<6.60);
for(const [field,v] of [[f[1],'5,1'],[f[1],'5.11'],[f[3],'6,6'],[f[3],'6.59']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'0.0511'],[f[1],'5,54'],[f[3],'12'],[f[3],'40.41'],[f[3],'-6.59']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[3,0,4,2,1]);assert.deepEqual(f[2].answer,[0,1,1,0,0]);assert.deepEqual(f[4].answer,[0,1,0,1,1]);assert(q.text.includes('представленном геле из двух независимых опытов'));
assert.deepEqual(pack.newProjections.map(c=>[c.part,c.index]),[[5,1],[3,2],[5,3]]);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B']);
const marker='scienceLesson("micro-seph-ftsz201",',lesson=JSON.parse(clip(marker,');\n').slice(marker.length));assert.equal(lesson.track,'micro');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const w=fs.readFileSync(new URL('worker/index.js',root),'utf8'),key=JSON.parse(w.match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(key.filter(x=>x===lesson.key).length,1);
console.log('PASS three-culture weighting vs pooling; gel fraction recovery vs Ccrit; 3 B projections; 4-step client and cloud-registered camp.');
