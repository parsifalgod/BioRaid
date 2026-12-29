import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',root),'utf8');const ids=['anlab6-06-finalv2-real178','anatlab12-real178'];const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',root),'utf8')); 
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

const oldids=['anlab6-06-finalv2','anatlab12'];const bank=JSON.parse(clip('const olympBank73=',';\n').slice('const olympBank73='.length));
for(const [i,id] of ids.entries()){
 const old=by.get(oldids[i]),q=by.get(id);assert.equal(old.correctedVersion135,id);assert(old.legacyAmbiguous132);assert.equal(q.qualityRevisionOf,old.id);assert(!q.legacyAmbiguous132);assert(!bank.some(x=>x.id===old.id));assert.equal(bank.filter(x=>x.id===id).length,[3,2][i]);
}
assert.equal(by.get('anlab6-06').correctedVersion135,oldids[0]);const rice=by.get(ids[0]), brass=by.get(ids[1]);const r=rice.fields[2],b=brass.fields[2];
assert.deepEqual(rice.table.slice(1).map(row=>row[3]),[12.2,6.53,6.29,10.6]);const densities=[1/(12.2e4),1/(6.29e4)];assert(Math.abs(100*(densities[1]-densities[0])/densities[0]-r.value)<1e-8);
assert(mark26(r,'93,96','%'));assert(!mark26(r,'48,44','%'));assert(!mark26(r,'194','%'));
const both=[[642,135],[190,199]], ratio=both[0][0]/both[1][0]*(both[1][0]+both[1][1])/(both[0][0]+both[0][1]);assert(Math.abs(ratio-b.value)<1e-9);assert(mark26(b,'1,69',b.unit));assert(!mark26(b,'4,98',b.unit));assert(!mark26(b,'0,59',b.unit));
console.log('PASS intact two-step rice archive; only new IDs in timed bank; independent figure-key spot checks.');
