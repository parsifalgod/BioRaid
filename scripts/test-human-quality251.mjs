import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=(s,label)=>{const i=s.indexOf(label)+label.length;return JSON.parse(s.slice(i,s.indexOf(';\n',i)))};
const oldId='qualityhuman20-02',newId=oldId+'-quality251';
const data=parse(h,'const data22='),bank=parse(h,'const olympBank73='),byId=new Map(data.tasks.map(q=>[q.id,q])),old=byId.get(oldId),now=byId.get(newId);
assert(old.legacyAmbiguous132&&old.correctedVersion135===newId);
assert(now.revisionOf===oldId&&now.qualityRevisionOf===oldId&&!now.legacyAmbiguous132);
assert(byId.get('humore17').qualityUpgrade===newId);
assert.deepEqual(old.fields.slice(0,5),now.fields.slice(0,5));
assert.deepEqual(old.fields.map(f=>f.answer??f.value),now.fields.map(f=>f.answer??f.value));
assert(old.fields[5].label.endsWith('Сколько пмоль Na⁺ вошло через NCX1?'));
assert(now.fields[5].label.includes('именно в сопряжении с выведенной через него порцией меченого Ca²⁺'));
assert(now.text.includes('поток немеченого Ca²⁺ не задан'));
assert(now.fields[5].explanation.includes('Суммарный вход Na⁺ через NCX1 может быть больше'));
assert.deepEqual(now.table,old.table);
assert(!bank.some(c=>c.id===oldId));assert.deepEqual(bank.filter(c=>c.id===newId).map(c=>[c.part,c.index]),[[4,0],[3,1],[5,2],[5,3],[5,4],[5,5]]);
if(process.argv[2]){
 const before=fs.readFileSync(process.argv[2],'utf8'),d0=parse(before,'const data22='),m0=new Map(d0.tasks.map(q=>[q.id,q]));
 assert.equal(d0.tasks.filter(q=>!q.legacyAmbiguous132).length,data.tasks.filter(q=>!q.legacyAmbiguous132).length);
 const {legacyAmbiguous132,correctedVersion135,qualityReviewReason,...exactOld}=old;assert.deepEqual(exactOld,m0.get(oldId));
 for(const q0 of d0.tasks){
   if(q0.id===oldId)continue;
   if(q0.id==='humore17')assert.deepEqual({...byId.get(q0.id),qualityUpgrade:oldId},q0);
   else assert.deepEqual(byId.get(q0.id),q0);
 }
 assert.deepEqual(d0.molecules,data.molecules);assert.deepEqual(d0.bosses,data.bosses);
 assert.deepEqual(bank,parse(before,'const olympBank73=').map(c=>c.id===oldId?{...c,id:newId}:c));
 const hide=s=>s.replace(/const data22=.*?;\n/s,'DATA\n').replace(/const olympBank73=.*?;\n/s,'BANK\n');
 assert.equal(hide(h),hide(before),'only data22 and projection array changed');
}
const helpers=clip('function type26(','function norm26(')+clip('function realText22(','const tracks22=')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(');
const {mark26,gradeField22,selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100,qualityOrigin139}=vm.runInNewContext(helpers+'\n({mark26,gradeField22,selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100,qualityOrigin139})',{isPlantCabinet88:()=>false});
assert.equal(qualityOrigin139(now,byId).id,'humore17');
assert.equal((now.table[6][3]-now.table[4][3])*.75*3,49.5);
for(const [q,finishedAt] of [[old,undefined],[old,1],[now,undefined],[now,1]])for(const [index,f] of q.fields.entries()){
 const part=f.olympPart,c={id:q.id,part,index,referenceIndices:index?[0]:[]};
 const projected=olympExamQuestion73(q,{ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true,finishedAt});
 assert.equal(projected.fields[0].label,f.label);const answer=f.answer??String(f.value);assert(mark26(f,answer,f.unit??''));
 const w={fields:{0:answer},units:{0:f.unit??''}};
 assert.equal(olympCaseScore100(projected,w).score,olympCaseScore100(projected,w).max);
 assert.equal(olympCaseScore100(projected,{fields:{},units:{}}).score,0);
}
for(const s of ['49.5','49,50','49.500000','4.95e1'])assert(gradeField22(now.fields[5],s,'пмоль'),s);
for(const s of ['49','50','16.5','22','66','-49.5','49.6','0',''])assert(!gradeField22(now.fields[5],s,'пмоль'),s);
assert(!gradeField22(now.fields[5],'49.5','нмоль'));
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
for(let i=1;i<=12;i++)for(const r of [selectOlymp73(bank,byId,olympRequirements73,rng(i)),selectOlymp100(bank,byId,rng(i)),selectOlympVerified189(bank,byId,rng(i)),selectOlympHard220(bank,byId,rng(i))]){
 assert(r.complete&&!r.selected.some(c=>c.id===oldId));assert.equal(new Set(r.selected.map(c=>c.id)).size,r.selected.length)
}
console.log('PASS single active version; exact archived task fields, original answer history, same keys in new version; 48 new complete rounds; correct decimal/units, six old/new saved projections, all other definitions unchanged.');
