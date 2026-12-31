import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=(label)=>{const i=h.indexOf(label)+label.length;return JSON.parse(h.slice(i,h.indexOf(';\n',i)))};
const tasks=parse('const data22=').tasks,bank=parse('const olympBank73='),byId=new Map(tasks.map(q=>[q.id,q]));const helper=clip('function type26(','function norm26(')+clip('const olympBank73=','function startOlymp73(');
const get=s=>vm.runInNewContext(s+'\n({selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympProjectedGrades154,olympCandidate73,qualityOrigin139})');
const fresh=get(helper),before=get(helper.replace(',preferMatchLength=true','').replace('preferMatchLength&&+part===4','+part===4').replace('olympHardRequirements220,random,true,false','olympHardRequirements220,random,true'));
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
const key=c=>[c.id,c.part,c.index].join(':'),sout=r=>JSON.stringify(r),all=new Set(),needed=new Set(bank.filter(c=>c.part===4&&fresh.olympProjectedGrades154[key(c)]==='A'&&fresh.olympCandidate73(byId,c)).map(key));assert(needed.size>=6);
let minTracks=13;
for(let i=1;i<=100;i++){
 const r=fresh.selectOlympHard220(bank,byId,rng(i));assert(r.complete);assert.deepEqual(JSON.parse(JSON.stringify(r.counts)),{3:2,4:2,5:2});assert.equal(r.selected.length,6);
 const distinct=new Set();for(const c of r.selected){assert.equal(fresh.olympProjectedGrades154[key(c)],'A');if(c.part===4)all.add(key(c));const q=byId.get(c.id),origin=fresh.qualityOrigin139(q,byId);distinct.add(q.calibrationGroup||origin.calibrationGroup||origin.photo?.id||origin.id)}assert.equal(distinct.size,6);minTracks=Math.min(minTracks,new Set(r.selected.map(c=>byId.get(c.id).track)).size);
 if(i<=20)for(const mode of [false,true]){
  assert.equal(sout(fresh.selectOlymp73(bank,byId,fresh.olympRequirements73,rng(i),mode)),sout(before.selectOlymp73(bank,byId,before.olympRequirements73,rng(i),mode)));
  assert.equal(sout(fresh.selectOlymp100(bank,byId,rng(i),mode)),sout(before.selectOlymp100(bank,byId,rng(i),mode)));
  assert.equal(sout(fresh.selectOlympVerified189(bank,byId,rng(i))),sout(before.selectOlympVerified189(bank,byId,rng(i))));
 }
}
assert.deepEqual([...all].sort(),[...needed].sort());assert(minTracks>=5);
console.log('PASS 100 hard rounds; all',needed.size,'IV A candidates selected, minimum tracks',minTracks,'; 120 seeded old-selector comparisons identical (full/2025–26/verified).');
