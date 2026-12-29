import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realinv182-silk-ph'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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
const q=by.get(ids[0]),F=q.fields;
const a=p=>Math.pow(10,-p);
const [d0,di,dw]=[[6.7,7.6],[7,7.2],[6.8,7.5]].map(([x,y])=>a(x)-a(y));
assert(Math.abs(100*(dw-di)/(d0-di)-F[0].value)<1e-8);
const newp=7+Math.log10(21/11);assert(Math.abs(newp-6.7-F[3].value)<1e-8);
for(const [i,v,u] of [[0,'65,4','%'],[0,'65.43','%'],[3,'+0,58','ед. pH'],[3,'0.58','ед. pH']])assert(mark26(F[i],v,u));
for(const [i,v,u] of [[0,'72,7','%'],[0,'-65.4','%'],[0,'0.654','%'],[3,'-0.58','ед. pH'],[3,'0.28','ед. pH'],[3,'7.28','ед. pH'],[3,'0.58','мкм']])assert(!mark26(F[i],v,u));
assert.deepEqual(F[1].answer,[3,2,4,1]);assert.deepEqual(F[2].answer,[1,0,1,0,1]);assert.deepEqual(F[4].answer,[1,1,0,1,1]);
assert.match(h,/scienceLesson\("inv-silk-ph182",/);assert.equal(q.levelCalibration.grade,'B');
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));for(const c of pack.newProjections)assert.equal(grades[c.id+':'+c.part+':'+c.index],'B');
const old=by.get('invnewb20-real158'),successor=by.get('invnewb20-real158-quality166');assert(old.legacyAmbiguous132&&old.correctedVersion135===successor.id&&!successor.legacyAmbiguous132);
console.log('PASS independent activity recovery, Henderson–Hasselbalch counterfactual, sign, rounding, distractors, source, lesson, projections and preserved historical successor.');
