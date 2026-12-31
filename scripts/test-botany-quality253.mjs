import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'), pinned=JSON.parse(fs.readFileSync(new URL('./botany-quality253-pinned.json',import.meta.url),'utf8'));
const get=(s,k)=>{const a=s.indexOf('const '+k+'=')+k.length+7;return JSON.parse(s.slice(a,s.indexOf(';\n',a)))};
const data=get(h,'data22'),by=new Map(data.tasks.map(q=>[q.id,q])),bank=get(h,'olympBank73'),grades=get(h,'olympProjectedGrades154');
const idrow=r=>[r.id,r.part,r.index].join(':');
const removed=pinned.sample.filter(r=>r.action==='practice-only');
assert.equal(pinned.sample.length,16);assert.equal(removed.length,3);
for(const r of pinned.sample){
 const q=by.get(r.row.id);assert(q&&!q.legacyAmbiguous132);assert.equal(q.text,r.caseText);assert.deepEqual(q.fields[r.row.index],r.field);
 assert.equal(grades[r.key],r.action==='practice-only'?'C':r.grade);
 const actual=bank.find(x=>idrow(x)===r.key);assert.deepEqual(actual,r.action==='practice-only'?undefined:r.row);
}
const manifest=JSON.parse(fs.readFileSync(new URL('../REAL-VISUAL-SOURCES-29DEC.json',import.meta.url),'utf8'));
assert.equal(pinned.photos.length,10);
for(const r of pinned.photos){
 const m=manifest.find(x=>(x.id??x.photo?.id)===r.id),file=fs.readFileSync(new URL('../source/histo/'+r.id+'.jpg',import.meta.url));assert.equal(crypto.createHash('sha256').update(file).digest('hex'),r.sha256);assert.equal(m.sha256??m.outputSHA256,r.sha256);
 assert.equal((m.photo??m).license,r.license);assert.equal((m.photo??m).url,r.url);
}
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const helpers=clip('function type26(','function norm26(')+clip('function realText22(','const tracks22=')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(');
const {mark26,selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100}=vm.runInNewContext(helpers+'\n({mark26,selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100})',{isPlantCabinet88:()=>false});
for(const r of pinned.sample){
 const q=by.get(r.row.id),f=q.fields[r.row.index],correct=f.answer??String(f.value);assert(mark26(f,correct,f.unit??''),r.key);
 const e={ids:[q.id],selection73:{[q.id]:r.row},tfBank95:true,tfBank98:true,olympQuality142:{B:1,fieldAware154:true}},view=olympExamQuestion73(q,e);
 assert.equal(view.fields[0].label,f.label);const w={fields:{0:correct},units:{0:f.unit??''}};
 assert.equal(olympCaseScore100(view,w).score,olympCaseScore100(view,w).max);assert.equal(e.olympQuality142.B,1);
}
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
for(let i=1;i<=16;i++)for(const r of [selectOlymp73(bank,by,olympRequirements73,rng(i)),selectOlymp100(bank,by,rng(i)),selectOlympVerified189(bank,by,rng(i)),selectOlympHard220(bank,by,rng(i))]){
 assert(r.complete);assert(!r.selected.some(c=>removed.some(x=>x.key===idrow(c))));assert.equal(new Set(r.selected.map(c=>c.id)).size,r.selected.length)
}
if(process.argv[2]){
 const before=fs.readFileSync(process.argv[2],'utf8'),bbank=get(before,'olympBank73'),bgrades=get(before,'olympProjectedGrades154');
 assert.deepEqual(data,get(before,'data22'));
 assert.deepEqual(bank,bbank.filter(c=>!removed.some(r=>r.key===idrow(c))));
 assert.deepEqual(grades,{...bgrades,...Object.fromEntries(removed.map(r=>[r.key,'C']))});
 const hide=s=>s.replace(/const (olympBank73|olympProjectedGrades154)=.*?;\n/gs,'SECTION\n');assert.equal(hide(h),hide(before),'only defined 2 projection sections changed');
}
console.log('PASS 16 pinned exact scientific fields; 3 answer-given timed projections excluded, saved choices/keys/quality preserved; 64 complete timed rounds, 10 authentic asset hashes.');
