import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1));
const parse=(s,label)=>{const i=s.indexOf(label)+label.length;return JSON.parse(s.slice(i,s.indexOf(';\n',i)))};
const key=c=>[c.id,c.part,c.index].join(':');
const target='qualityphotoA39-02:3:1';
const data=parse(h,'const data22='),bank=parse(h,'const olympBank73='),byId=new Map(data.tasks.map(q=>[q.id,q]));
const setup=s=>vm.runInNewContext(clip(s,'function type26(','function norm26(')+clip(s,'function mark26(','function picture26(')+clip(s,'const olympBank73=','function startOlymp73(')+'\n({selectOlympHard220,selectOlympVerified189,selectOlympRegional255,olympProjectedGrades154,olympQualitySummary142,qualityOrigin139,olympExamQuestion73,olympCaseScore100})',{isPlantCabinet88:()=>false});
const r=setup(h),g=r.olympProjectedGrades154;
assert.equal(g[target],'B');
const c=bank.find(c=>key(c)===target),q=byId.get(c.id);assert(c&&q&&!q.legacyAmbiguous132);
assert.deepEqual(q.fields[c.index].answer,[1,0,0,1,1]);
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
const json=x=>JSON.parse(JSON.stringify(x));
const used=new Set();let minTracks=13;
for(let i=1;i<=100;i++){
 const s=r.selectOlympHard220(bank,byId,rng(i));assert(s.complete);assert.deepEqual(json(s.counts),{3:2,4:2,5:2});assert.equal(s.selected.length,6);
 const origins=new Set(),photos=new Set();
 for(const c of s.selected){assert.equal(g[key(c)],'A');assert.notEqual(key(c),target);used.add(key(c));const q=byId.get(c.id),origin=r.qualityOrigin139(q,byId);origins.add(q.calibrationGroup||origin.calibrationGroup||origin.photo?.id||origin.id);if(q.photo?.id){assert(!photos.has(q.photo.id));photos.add(q.photo.id)}}
 assert.equal(origins.size,6);minTracks=Math.min(minTracks,new Set(s.selected.map(c=>byId.get(c.id).track)).size);
 assert.equal(r.olympQualitySummary142(s.selected,byId,true).A,6);
}
assert(minTracks>=5);
assert.equal([...used].filter(k=>k.split(':')[1]==='4').length,bank.filter(c=>c.part===4&&g[key(c)]==='A').length);
assert(h.includes('goalMin:hard?40'));
// Saved selection references original field, not today's eligibility rating. Full, partial, blank exact.
const oldGrade={priority:true,fieldAware154:true,A:6,B:0,evidence:0,foundation:0,unrated:0};
for(const finishedAt of [undefined,1]){
 const e={ids:[q.id],selection73:{[q.id]:c},tfBank95:true,tfBank98:true,olympQuality142:oldGrade,finishedAt};
 const visible=r.olympExamQuestion73(q,e);assert.deepEqual(visible.fields[0].answer,q.fields[c.index].answer);
 for(let mask=0;mask<32;mask++){
  const a=q.fields[c.index].answer.map((v,j)=>mask&(1<<j)?v:1-v),n=a.filter((v,j)=>v===q.fields[c.index].answer[j]).length;
  assert.deepEqual(json(r.olympCaseScore100(visible,{fields:{0:a},units:{}})),{part:3,score:[0,0,1,2,3,5][n],max:5});
 }
 assert.deepEqual(json(r.olympCaseScore100(visible,{fields:{},units:{}})),{part:3,score:0,max:5});
 assert.equal(e.olympQuality142.A,6);assert.equal(e.olympQuality142.B,0);
}
assert.equal(r.olympQualitySummary142([c],byId,true).B,1);
// B remains available in the verified A/B pool, rather than deleting the task.
const reduced=bank.filter(x=>x.part!==3||x.id===c.id||g[key(x)]==='A');
let found=false;for(let i=1;i<=100&&!found;i++){const s=r.selectOlympVerified189(reduced,byId,rng(i));found=s.complete&&s.selected.some(x=>key(x)===target)}assert(found);
if(process.argv[2]){
 const old=fs.readFileSync(process.argv[2],'utf8'),exact='"'+target+'":"A"';assert.equal(old.split(exact).length,2);assert.equal(h,old.replace(exact,'"'+target+'":"B"'),'all other task/score/selection/history source bytes identical');
 const prior=setup(old);let seedWithOld;
 for(let i=1;i<=100;i++){
  if(prior.selectOlympHard220(bank,byId,rng(i)).selected.some(c=>key(c)===target)){seedWithOld=i;break}
 }assert(seedWithOld);console.log('old seed with archived A',seedWithOld);
 for(let i=1;i<=10;i++)assert.equal(JSON.stringify(prior.selectOlympRegional255(bank,byId,rng(i))),JSON.stringify(r.selectOlympRegional255(bank,byId,rng(i))),'regional author assignment exactly preserved');
}
console.log('PASS 100 hard rounds, six unique sources, minimum tracks',minTracks,', exact old III grades/quality snapshot, A/B eligibility and unchanged regional author selector.');
