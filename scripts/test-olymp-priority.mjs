import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=(label)=>{const i=h.indexOf(label)+label.length;return JSON.parse(h.slice(i,h.indexOf(';\n',i)))};
const tasks=parse('const data22=').tasks,bank=parse('const olympBank73='),byId=new Map(tasks.map(q=>[q.id,q]));
const helpers=clip('function type26(','function norm26(')+clip('const olympBank73=','function startOlymp73(');
const {selectOlymp73,selectOlymp100,olympRequirements73,olympRequirements100,qualityOrigin139,olympQualitySummary142,olympQualityMarkup142}=vm.runInNewContext(helpers+'\n({selectOlymp73,selectOlymp100,olympRequirements73,olympRequirements100,qualityOrigin139,olympQualitySummary142,olympQualityMarkup142})');
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
for(const modern of [false,true]){
 const totals=[],N=Number(process.env.OLYMP_PRIORITY_DRAWS||30);
 for(const priority of [false,true]){
  let A=0,advanced=0,weak=0,repeated=0,prev;
  for(let trial=1;trial<=N;trial++){
   const r=modern?selectOlymp100(bank,byId,rng(trial),priority):selectOlymp73(bank,byId,olympRequirements73,rng(trial),priority);
   assert(r.complete);assert.deepEqual(JSON.parse(JSON.stringify(r.counts)),JSON.parse(JSON.stringify(modern?olympRequirements100:olympRequirements73)));
   const keys=new Set(r.selected.map(c=>{const q=byId.get(c.id),origin=qualityOrigin139(q,byId),group=q.calibrationGroup||origin.calibrationGroup;return group?'group:'+group:origin.photo?'photo:'+origin.photo.id:'case:'+origin.id}));
   assert.equal(keys.size,r.selected.length);assert.equal(new Set(r.selected.map(c=>byId.get(c.id).track)).size,13);
   if(prev)repeated+=[...keys].filter(k=>prev.has(k)).length;prev=keys;
   const s=olympQualitySummary142(r.selected,byId,priority);
   assert.equal(s.priority,priority);assert.equal(s.A+s.evidence+s.B+s.foundation+s.unrated,r.selected.length);
   A+=s.A;advanced+=s.A+s.evidence;weak+=s.foundation;
   assert(!olympQualityMarkup142(s).includes(r.selected[0].id));
  }
  totals.push({A:A/N,advanced:advanced/N,weak:weak/N,repeat:repeated/(N-1)});
 }
 assert(totals[1].A>totals[0].A+2,'Meaningful A increase rather than label only');
 assert(totals[1].advanced>totals[0].advanced+2,'Meaningful A+evidence increase');
 assert(totals[1].weak<totals[0].weak,'Avoid weaker cases when feasible');
 assert(totals[1].repeat<totals[0].repeat+8,'Avoid collapsing variety');
 console.log('PASS',modern?'83':'80',N,'seeded pairs',totals);
}
assert.equal(olympQualityMarkup142(undefined),'');assert.equal(olympQualityMarkup142({A:'<img onerror=alert(1)>',evidence:0,B:0,foundation:0,unrated:0}),'');
const chosen=selectOlymp73(bank,byId,olympRequirements73,rng(123),true);let current=null,studioState={};
const state=vm.createContext({exam28:()=>current,flushExamJournal28:()=>true,saveExamHistory31:()=>{},notify:()=>{},olympRequirements73,olympRequirements100,selectOlymp73:()=>chosen,selectOlymp100:()=>chosen,olympBank73:bank,byId22:byId,studioState,crypto:{randomUUID:()=> 'mock-id'},location:{hash:''},olympQualitySummary142,save:()=>true});
const start=vm.runInContext(clip('function startOlymp73(','function olympSettings73(')+'\nstartOlymp73',state);
start(false,true);current=studioState.exam28;assert.equal(current.olympQuality142.priority,true);assert.equal(current.ids.length,80);assert.equal(current.ids.length,Object.keys(current.selection73).length);const snapshot=JSON.stringify(current.olympQuality142);
byId.get(chosen.selected[0].id).levelCalibration={grade:'C'};assert.equal(JSON.stringify(current.olympQuality142),snapshot);
current.finishedAt=Date.now();current.results=Object.fromEntries(current.ids.map(id=>[id,{correct:1,total:1}]));const summarize=vm.runInNewContext(clip('function examSummary31(','function saveExamHistory31(')+'\nexamSummary31');assert.deepEqual(JSON.parse(JSON.stringify(summarize(current).olympQuality142)),JSON.parse(snapshot));delete current.olympQuality142;assert(!summarize(current).olympQuality142);
assert(h.includes('id="olympPriority142" type="checkbox"')&&!h.includes('id="olympPriority142" type="checkbox" checked'));
console.log('PASS: aggregate-only snapshot, unchanged history of older exams, valid import rendering and opt-in checkbox');
