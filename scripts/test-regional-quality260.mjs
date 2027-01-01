import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1));const parse=(s,label)=>{const i=s.indexOf(label)+label.length;return JSON.parse(s.slice(i,s.indexOf(';\n',i)))};const key=c=>[c.id,c.part,c.index].join(':');
const change={'carbexp04:1:3':['C',1],'carbexp07:1:3':['C',1],'carbexp14:1:3':['C',1],'immu04:1:0':['C',0],'inv6new07:1:2':['C',2],'human10:1:1':['B',2]},removed='celnew13:1:1';
const data=parse(h,'const data22='),bank=parse(h,'const olympBank73='),byId=new Map(data.tasks.map(q=>[q.id,q]));
const setup=s=>vm.runInNewContext(clip(s,'function type26(','function norm26(')+clip(s,'function mark26(','function picture26(')+clip(s,'const olympBank73=','function startOlymp73(')+'\n({selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,selectOlympRegional255,olympCandidate73,olympTier142,olympProjectedGrades154,olympQualitySummary142,qualityOrigin139,olympCaseScore100,olympExamQuestion73,olympRequirements73})',{isPlantCabinet88:()=>false});
const r=setup(h),g=r.olympProjectedGrades154;const json=x=>JSON.parse(JSON.stringify(x));
for(const [k,[grade,answer]] of Object.entries(change)){assert.equal(g[k],grade);assert.equal(bank.filter(c=>key(c)===k).length,1);const [id,,i]=k.split(':');assert.equal(byId.get(id).fields[+i].answer,answer)}
assert(!bank.some(c=>key(c)===removed)&&g[removed]===undefined);
assert.equal(byId.get('celnew13').fields[1].answer,1);
const eligible=bank.filter(c=>c.part===1&&r.olympCandidate73(byId,c)&&!byId.get(c.id).legacyAmbiguous132&&r.olympTier142(byId.get(c.id),c)!=='foundation');assert(eligible.length>=40);
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
const seen=new Set();let minTracks=13;
for(let i=1;i<=100;i++){
 const s=r.selectOlympRegional255(bank,byId,rng(i));assert(s.complete);assert.deepEqual(json(s.counts),{1:40,2:30,4:11});assert.equal(s.selected.length,81);assert.equal(new Set(s.selected.map(c=>c.id)).size,81);
 const origins=new Set(),photos=new Set();let score=0;
 for(const c of s.selected){const q=byId.get(c.id),origin=r.qualityOrigin139(q,byId);origins.add(q.calibrationGroup||origin.calibrationGroup||origin.photo?.id||origin.id);if(q.photo?.id){assert(!photos.has(q.photo.id));photos.add(q.photo.id)}assert(r.olympTier142(q,c)!=='foundation');assert.notEqual(key(c),removed);if(c.part===1)seen.add(key(c));score+=c.part===1?1:c.part===2?2.5:c.max100??q.fields[c.index].answer.length*.5}
 assert.equal(origins.size,81);assert.equal(score,150);minTracks=Math.min(minTracks,new Set(s.selected.map(c=>byId.get(c.id).track)).size);
 assert.equal(r.olympQualitySummary142(s.selected,byId,true).foundation,0);
}
assert.equal(minTracks,13);assert(seen.size>=40);assert(seen.has('human10:1:1'));
for(let i=1;i<=20;i++)for(const s of [r.selectOlymp73(bank,byId,r.olympRequirements73,rng(i)),r.selectOlymp100(bank,byId,rng(i)),r.selectOlymp73(bank,byId,r.olympRequirements73,rng(i),true),r.selectOlymp100(bank,byId,rng(i),true),r.selectOlympVerified189(bank,byId,rng(i)),r.selectOlympHard220(bank,byId,rng(i))]){assert(s.complete);assert.equal(new Set(s.selected.map(c=>c.id)).size,s.selected.length);assert(!s.selected.some(c=>key(c)===removed))}
// All prior projections (including excluded one) resolve identical original field/key and score.
for(const [k,[,answer]] of Object.entries({...change,[removed]:['removed',1]})){
 const [id,part,i]=k.split(':'),q=byId.get(id),c=bank.find(c=>key(c)===k)||{id,part:+part,index:+i,referenceIndices:[]};
 for(const finishedAt of [undefined,1]){
  const e={ids:[id],selection73:{[id]:c},tfBank95:true,tfBank98:true,finishedAt,regionalFormat255:'regional-2026-27-grade10-v1',olympQuality142:{priority:true,fieldAware154:true,A:0,B:0,evidence:0,foundation:0,unrated:81}};const v=r.olympExamQuestion73(q,e);assert.equal(v.fields.length,1);assert.equal(v.fields[0].answer,answer);
  for(let j=0;j<v.fields[0].options.length;j++)assert.deepEqual(json(r.olympCaseScore100(v,{fields:{0:j},units:{}})),{part:1,score:j===answer?1:0,max:1});
  assert.deepEqual(json(r.olympCaseScore100(v,{fields:{},units:{}})),{part:1,score:0,max:1});assert.equal(e.olympQuality142.unrated,81);assert.equal(e.olympQuality142.foundation,0);
 }
}
if(process.argv[2]){
 const old=fs.readFileSync(process.argv[2],'utf8'),ob=parse(old,'const olympBank73='),og=parse(old,'const olympProjectedGrades154=');
 assert.equal(ob.length-bank.length,1);assert.deepEqual(ob.filter(c=>key(c)!==removed),bank);for(const k of Object.keys(change))assert(!Object.hasOwn(og,k));assert.deepEqual({...og,...Object.fromEntries(Object.entries(change).map(([k,[v]])=>[k,v]))},json(g));
 const without=(s)=>s.replace(clip(s,'const olympBank73=',';\n'),'const olympBank73=<bank>').replace(clip(s,'const olympProjectedGrades154=',';\n'),'const olympProjectedGrades154=<grade>');assert.equal(without(old),without(h),'only two future pool/rating data sections changed; all grading/history/task bytes identical');
}
console.log('PASS 100 regional rounds 40/30/11, 150 points, 81 distinct cases, min tracks',minTracks,', eligible partI',eligible.length,', used',seen.size,', no C/ambiguous row; 120 prior-mode selections complete; all old answer and snapshot exact.');
