import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realmicro191-ldh-etfab'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





// Independent source checks: Table 2, transposed rows; exact published central values and uncertainties.
const q=pack.newTasks[0], f=q.fields;
assert.deepEqual(pack.newProjections.map(c=>c.index),[0,1,2,3]);
assert.deepEqual(q.table[0],['Вариант','Лактат + Fdred + NAD⁺ (прямой цикл)','NADH + пируват + Fdox (обратный цикл)','Лактат → феррицианид','NADH → DCPIP']);
assert(q.text.includes('моль Fe/моль белка')&&q.text.includes('2 мкмоль электронов за минуту'));
const dat=q.table.slice(1).map(row=>row.slice(1).map(x=>+String(x).split(' ± ')[0].replace(',','.')));
const err=q.table.slice(1).map(row=>row.slice(1).map(x=>+String(x).split(' ± ')[1].replace(',','.')));
assert.deepEqual(dat,[[12.3,1.2,19,8.8],[.1,.5,13.9,7.3],[.1,.1,14.6,9.7],[7.7,.9,11.1,5.6],[.01,.02,15.8,6.3],[.9,.06,8.3,.4],[.2,.01,8.5,.2],[1.1,.01,8.7,9.2]]);
assert.deepEqual(err,[[2.3,.2,5.2,2.5],[.05,.03,5.4,.2],[.06,.1,4.8,1.5],[2.6,.1,6.7,2.5],[.01,.02,4.3,2.3],[.3,.02,9.2,.2],[.1,.01,7.3,.1],[.3,.05,6.5,.4]]);
const idx=j=>dat[j][0]/dat[0][0]/Math.min(dat[j][2]/dat[0][2],dat[j][3]/dat[0][3]);
assert(Math.abs(idx(7)/idx(1)-f[1].value)<1e-10);
const R=8.314,F=96485,T=298, E=(E0,n,r)=>E0+R*T/(n*F)*Math.log(r);
const en=E(-.320,2,1/9),el=E(-.190,2,1),ef=frac=>E(-.500,1,(1-frac)/frac);
const dG=frac=>-2*F*((en-el)+(en-ef(frac)));
const ff=f[3].value/100;
assert(Math.abs(dG(ff))<1e-8);
assert(dG(ff-.001)>0&&dG(ff+.001)<0);
assert(Math.abs(ff-.5621903187680083)<1e-10);
for(const [field,v] of [[f[1],'17,57'],[f[1],'17.6'],[f[3],'56.22'],[f[3],'56,2']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'11'],[f[1],'0.195'],[f[1],'26.4'],[f[3],'43.78'],[f[3],'0.5622'],[f[3],'50']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[1,0,1,1,0]);assert.deepEqual(f[2].answer,[1,0,1,1,0]);assert.deepEqual(f[4].answer,[2,0,1,3,5]);
const lesson=JSON.parse(clip('scienceLesson("micro-ldh-etfab191",',');\n').slice('scienceLesson("micro-ldh-etfab191",'.length));assert.equal(lesson.track,'micro');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','B','B','A']);
console.log('PASS 32 primary means + errors, two independently normalized control branches, electron-balance Nernst threshold and signs, rounded comma, alternate traps, camp lesson, projections.');
