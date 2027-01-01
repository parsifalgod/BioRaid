import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['realdna199-u1-checkpoint'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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





// Independent central source values: Fig.2 source kobs, Fig.3 source lifetimes/weight,
// Fig.5 and Fig.6 sources use distinct fitted rows.
const q=pack.newTasks[0], f=q.fields, tab=q.table;
assert.deepEqual(pack.newProjections.map(c=>c.index),[0,1,2,3,4]);
assert(q.text.includes('плотность наблюдаемых событий на область интереса в минуту')&&q.text.includes('повреждён 5′ узнающий конец'));
assert(f[5].options[2].includes('Fig.1S4'));
assert(q.sources.some(s=>s.title.startsWith('Fig.1S3'))&&q.sources.some(s=>s.title.startsWith('Fig.1S4')));
assert.equal(q.track,'dna');
const first=x=>+String(x).split(' ± ')[0].replace(',','.');
const r=tab.slice(1,5).map(z=>z.slice(1,5).map(first));
assert.deepEqual(r,[[7.18,120.5,387.7,.25],[2.96,43.1,137.1,.4],[2.32,48.8,154,.14],[2.90,136.8,371.3,.36]]);
assert(tab[4][5].includes('p > 0.1'));
const r51=tab.find(x=>x[0]==='RNA-5+1(+5)'),r27=tab.find(x=>x[0]==='RNA-2+7 A(+1)');
assert.deepEqual(r51.slice(1,5).map(first),[2.7,12.6,122.8,.14]);
assert.deepEqual(r27.slice(1,5).map(first),[4.4,6.9,92,.01]);
const [kOff,k12,k21]=tab.find(x=>x[0]==='Внутренние скорости').slice(1,4).map(first);
assert.deepEqual([kOff,k12,k21],[.1,.0084,.0063]);
const p=k12/(k12+kOff), nb=1/(1-p), lB=nb/(k12+kOff), lStar=(nb-1)/k21;
assert(Math.abs(100*lStar/(lB+lStar)-f[1].value)<1e-10);
assert(Math.abs(f[1].value-57.14285714285714)<1e-10);
assert(100*p<8&&f[1].value>50);
const dwell=z=>z[1]*(1-z[3])+z[2]*z[3];
const comp=r[0][0]*dwell(r[0])/(r[1][0]*dwell(r[1]));
assert(Math.abs(comp-f[3].value)<1e-10);
const surv=(z,t)=>(1-first(z[4]))*Math.exp(-t/first(z[2]))+first(z[4])*Math.exp(-t/first(z[3]));
assert(Math.abs(surv(r51,60)/surv(r27,60)-f[4].value)<1e-10);
const motif='UGGUAAGUUA';
const seq=['UCGUAAGUUA','UGCUAAGUUA','UGGAAAGUUA','UGGUUAGUUA','UGGUAACUUA'];
const positions=[-2,-1,1,2,3,4,5,6,7,8];
assert.deepEqual(seq.map(s=>positions[[...s].findIndex((c,i)=>c!==motif[i])]),[-1,1,2,3,5]);
for(const [field,v] of [[f[1],'57,14'],[f[1],'57.1'],[f[3],'5.63'],[f[3],'5,6'],[f[4],'17,35'],[f[4],'17.3']])assert(mark26(field,v,field.unit),v);
for(const [field,v] of [[f[1],'7.75'],[f[1],'42.86'],[f[1],'0.5714'],[f[3],'2.43'],[f[3],'2.32'],[f[4],'14'],[f[4],'0.05765']])assert(!mark26(field,v,field.unit),v);
assert.deepEqual(f[0].answer,[2,0,4,1,3]);assert.deepEqual(f[2].answer,[1,1,0,1,0]);assert.deepEqual(f[5].answer,[1,1,0,0,1]);
const lesson=JSON.parse(clip('scienceLesson("dna-u1-checkpoint199",',');\n').slice('scienceLesson("dna-u1-checkpoint199",'.length));assert.equal(lesson.track,'dna');assert.deepEqual(lesson.ids,ids);assert.equal(lesson.steps.length,4);assert.equal(lesson.scenarios.length,3);assert.equal(lesson.quiz.wrongWhy.length,lesson.quiz.options.length-1);
const grades=JSON.parse(clip('const olympProjectedGrades154=',';\n').slice('const olympProjectedGrades154='.length));assert.deepEqual(pack.newProjections.map(c=>grades[c.id+':'+c.part+':'+c.index]),['B','A','B','A','B']);
console.log('PASS source rate/dwell rows, exact mismatch positions, hidden-state expected times, two-ligand occupancy competition and survival-ratio, traps and camp lesson.');
