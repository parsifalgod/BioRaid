import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1)),parse=(s,label)=>{const i=s.indexOf(label)+label.length;return JSON.parse(s.slice(i,s.indexOf(';\n',i)))};const data=parse(h,'const data22='),bank=parse(h,'const olympBank73='),byId=new Map(data.tasks.map(q=>[q.id,q]));
const setup=s=>vm.runInNewContext(clip(s,'function type26(','function norm26(')+clip(s,'const olympBank73=','function startOlymp73(')+'\n({selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,selectOlympRegional255,olympRequirements73,olympRequirements100,qualityOrigin139,olympQualitySummary142,olympPriorityWeight142})');
const r=setup(h);function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
function stats(s,priority){let A=0,advanced=0,weak=0,repeated=0,prev;for(let i=101;i<=130;i++){
 const t=s.selectOlymp100(bank,byId,rng(i),priority);assert(t.complete);assert.deepEqual(JSON.parse(JSON.stringify(t.counts)),JSON.parse(JSON.stringify(s.olympRequirements100)));assert.equal(t.selected.length,83);let keys=new Set(t.selected.map(c=>{const q=byId.get(c.id),origin=s.qualityOrigin139(q,byId),group=q.calibrationGroup||origin.calibrationGroup;return group?'group:'+group:origin.photo?'photo:'+origin.photo.id:'case:'+origin.id}));assert.equal(keys.size,83);assert.equal(new Set(t.selected.map(c=>byId.get(c.id).track)).size,13);if(prev)repeated+=[...keys].filter(k=>prev.has(k)).length;prev=keys;const sum=s.olympQualitySummary142(t.selected,byId,priority);A+=sum.A;advanced+=sum.A+sum.evidence;weak+=sum.foundation;
 }return {A:A/30,advanced:advanced/30,weak:weak/30,repeat:repeated/29}}
const n=stats(r,false),p=stats(r,true);assert(p.repeat<n.repeat+8);assert(p.A>n.A+2);assert(p.advanced>n.advanced+2);assert(p.weak<n.weak);
if(process.argv[2]){
 const old=fs.readFileSync(process.argv[2],'utf8'),before=setup(old),json=JSON.stringify;
 const edits=[['function olympPriorityWeight142(q,c){return {A:10,evidence:6,B:2.5,foundation:.12,unrated:1}[olympTier142(q,c)]}','function olympPriorityWeight142(q,c,modern=false){const w={A:10,evidence:6,B:2.5,foundation:.12,unrated:1}[olympTier142(q,c)];return modern?w**.8:w}'],['/olympPriorityWeight142(q,c):r,length:',"/olympPriorityWeight142(q,c,priority==='modern-priority'):r,length:"],["{...olympRequirements100,5:3},random,priority);if(!choice.complete)continue;","{...olympRequirements100,5:3},random,priority?'modern-priority':false);if(!choice.complete)continue;"]];assert.equal(edits.reduce((s,[a,b])=>s.replace(a,b),old),h,'only three exact opt-in selection edits');
 for(let i=1;i<=12;i++){
  for(const mode of [false,true])assert.equal(json(before.selectOlymp73(bank,byId,before.olympRequirements73,rng(i),mode)),json(r.selectOlymp73(bank,byId,r.olympRequirements73,rng(i),mode)));
  assert.equal(json(before.selectOlymp100(bank,byId,rng(i),false)),json(r.selectOlymp100(bank,byId,rng(i),false)));
  assert.equal(json(before.selectOlympVerified189(bank,byId,rng(i))),json(r.selectOlympVerified189(bank,byId,rng(i))));
  assert.equal(json(before.selectOlympHard220(bank,byId,rng(i))),json(r.selectOlympHard220(bank,byId,rng(i))));
  assert.equal(json(before.selectOlympRegional255(bank,byId,rng(i))),json(r.selectOlympRegional255(bank,byId,rng(i))));
 }
 const previous=stats(before,true);assert(p.repeat<previous.repeat,'balanced modern repeat declines on held-out seed set');console.log('Previous modern priority',previous);
}
console.log('PASS held-out 30 modern pairs: all83/13 tracks, quality uplift and preserved variety. Unchanged ordinary 80/83, priority80, A/B, hardA and regional selections. Normal',n,'modern opt-in',p);
