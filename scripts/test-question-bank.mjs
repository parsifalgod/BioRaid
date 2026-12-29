import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};
const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length));
const {mark26,type26,gradeField22}=vm.runInNewContext([
 clip('const norm22=','function cofactor22('),
 clip('function realText22(','const tracks22='),
 clip('function type26(','function picture26('),
 '({mark26,type26,gradeField22})'
].join('\n'));
const ids=new Set(d.tasks.map(q=>q.id)),bossIds=new Set(d.bosses.map(b=>b.id));
assert.equal(ids.size,d.tasks.length,'Duplicate task id');
assert.equal(bossIds.size,d.bosses.length,'Duplicate boss id');
const byId=new Map(d.tasks.map(q=>[q.id,q])),members=new Set();
for(const b of d.bosses){
 assert(b.taskIds.length>0&&b.name,b.id);
 for(const id of b.taskIds){
  assert(ids.has(id),b.id+' missing '+id);
  assert(!members.has(id),id+' belongs to more than one boss');
  assert.equal(byId.get(id).track,b.track||byId.get(b.taskIds[0]).track,id+' different track');
  if(byId.get(id).bossId)assert.equal(byId.get(id).bossId,b.id,id+' wrong bossId');
  members.add(id);
 }
}
const bankById=new Map(d.tasks.map(q=>[q.id,q]));
function bossCreditReaches(old,newId,boss){const seen=new Set();while(old&&!seen.has(old)){if(old===newId)return true;seen.add(old);const q=bankById.get(old);if(!q?.legacyAmbiguous132||q.bossId!==boss.id||q.track!==bankById.get(newId)?.track)return false;old=q.correctedVersion135}return false}
let fields=0,numerics=0,texts=0,structured=0,rounds=0,converted=0,points=0,negative=0,scientific=0,curves=0;
for(const q of d.tasks){
 assert(q.title&&q.topic&&q.text&&q.why,q.id+' missing basic text');
 if(q.bossId){const boss=d.bosses.find(b=>b.id===q.bossId),archivedCredit=q.legacyAmbiguous132&&boss&&Object.entries(boss.bossCreditFrom||{}).some(([newId,oldIds])=>boss.taskIds.includes(newId)&&oldIds.includes(q.id)&&bossCreditReaches(q.id,newId,boss));assert(bossIds.has(q.bossId)&&(members.has(q.id)||archivedCredit),q.id+' dangling boss');}
 if(q.realData)assert(q.dataNote&&q.sources?.length,q.id+' missing data provenance');
 for(const f of q.fields||[]){
  fields++;const at=q.id+' / '+f.label,t=type26(f);
  assert(f.label,at+' missing label');
  if(t==='curve'){
   curves++;assert(f.x.length===f.answer.length&&f.x.length>=3,at);assert(f.x.every((x,j)=>Number.isFinite(x)&&(j===0||x>f.x[j-1])),at);assert(f.answer.every(v=>Number.isFinite(v)&&v>=f.yMin&&v<=f.yMax),at);assert(f.step>0&&f.step/2<=f.tol,at);assert(mark26(f,f.answer),at);assert(mark26(f,f.answer.map(String)),at);assert(!mark26(f,f.answer.slice(1)),at);assert(!mark26(f,f.answer.map((v,j)=>j===0?null:v)),at);assert(!mark26(f,f.answer.map((v,j)=>j===0?f.yMax+1:v)),at);continue;
  }
  if(t==='point'){
   points++;assert(f.regions?.length&&q.photo,at);assert(mark26(f,f.regions[0][0]),at);assert(!mark26(f,[101,0]),at);continue;
  }
  if(t==='text'||t==='sequence'||f.accept){
   texts++;assert(f.accept?.length&&f.accept.every(a=>typeof a==='string'&&a.trim()),at);for(const v of f.accept)assert(mark26(f,v,f.unit),at+' rejects '+v);assert(!mark26(f,'',f.unit),at);assert(!mark26(f,'#__unlikely_wrong_value__#',f.unit),at);continue;
  }
  if(t==='tf'){structured++;assert.equal(f.options.length,5,at);assert.equal(f.answer.length,5,at);assert(f.answer.every(v=>v===0||v===1),at);assert([2,3].includes(f.olympPart));assert(mark26(f,f.answer));assert(!mark26(f,f.answer.slice(1)));assert(!mark26(f,f.answer.map((v,j)=>j===0?null:v)));assert(!mark26(f,f.answer.map((v,j)=>j===0?1-v:v)));continue;}
  if(t==='choice'||t==='multi'||t==='order'||t==='match'){
   structured++;
   const limit=t==='match'?f.right.length:f.options.length;
   const ans=Array.isArray(f.answer)?f.answer:[f.answer];
   assert(ans.every(i=>Number.isInteger(i)&&i>=0&&i<limit),at+' invalid key');
   if(t==='match')assert.equal(ans.length,f.left.length,at);
   if(t==='order')assert.equal(ans.length,limit,at);
   if(t==='multi'||t==='order')assert.equal(new Set(ans).size,ans.length,at);
   assert(mark26(f,f.answer),at+' rejects key');
   const wrong=Array.isArray(f.answer)?[...f.answer]:f.answer;
   if(t==='choice'){assert(!mark26(f,limit),at);assert(!mark26(f,null),at);}
   else{
    assert(!mark26(f,[...wrong,limit]),at);
    assert(!mark26(f,wrong.map((v,i)=>i===0?limit:v)),at);
    if(t==='multi')assert(mark26(f,[...wrong].reverse()),at+' order dependence');
    if(t==='order'&&wrong.length>1)assert(!mark26(f,[...wrong].reverse()),at+' accepts reverse');
   }
   continue;
  }
  assert(['num','number','numeric'].includes(t),at+' unknown field type '+t);
  numerics++;
  const values=[f.value].flat();
  assert(values.length&&values.every(Number.isFinite),at+' missing value');
  for(const y of values){
   const check=(v,u=f.unit)=>assert(mark26(f,v,u),at+' rejects '+JSON.stringify(v)+' '+u);
   check(String(y));check(String(y).replace('.',','));
   if(y<0){negative++;check(String(y).replace('-','−'))}
   check(y.toExponential(15));scientific++;
   for(const [unit,factor] of Object.entries(f.units||{})){assert(Number.isFinite(factor)&&factor>0,at);check((y/factor).toExponential(15),unit);converted++;}
   if(!Number.isInteger(y)&&f.tol!==0){
    for(let n=1;n<=6;n++){
     const rounded=Math.sign(y)*Math.round(Math.abs(y)*10**n+Number.EPSILON*Math.abs(y)*10**n)/10**n;
     if(!rounded)continue;
     check(rounded.toFixed(n));rounds++;
    }
   }
  }
  for(const v of ['','NaN','Infinity','1+2','1 2','abc','10 моль'])assert(!mark26(f,v,f.unit),at+' accepts invalid '+v);
  assert(!mark26(f,String(values[0]+Math.abs(values[0])+1000000),f.unit),at+' accepts far wrong');
  if(f.units)assert(!mark26(f,String(values[0]),'INVALID'),at+' accepts invalid unit');
 }
}
assert(fields>500&&numerics>250&&structured>150);
console.log('PASS:',d.tasks.length,'tasks;',fields,'fields;',numerics,'numeric;',texts,'text/sequence;',structured,'structured;',points,'image points;',curves,'plot fields;',rounds,'rounded keys;',converted,'converted units;',negative,'negative values;',scientific,'scientific representations;',d.bosses.length,'boss mappings');
const {bosses,scientists,roundTask,contractTask,gradeArena}=vm.runInNewContext([
 clip('const norm22=','function cofactor22('),
 clip('function realText22(','const tracks22='),
 clip('const arenaContent=',';\n')+';',
 clip('const scientists=','const supplies='),
 clip('const classicCount=','function shopPage('),
 'const bank=[];const range=n=>Array.from({length:n},(_,i)=>i);',
 clip('const bosses=','function arenaIcon('),
 clip('function gradeArena(','function strike('),
 '({bosses,scientists,roundTask,contractTask,gradeArena})'
].join('\n'));
let arenaCount=0,contractCount=0;
function checkArena(q,at){
 assert(q.text&&q.why,at+' missing context');
 assert(gradeArena(q,q.correct,String(q.correct)),at+' rejects canonical key');
 if(q.type==='num'){
  assert(Number.isFinite(q.correct),at+' invalid numeric key');
  assert(!gradeArena(q,q.correct+1000000,String(q.correct+1000000)),at+' accepts far wrong');
  assert(!gradeArena(q,NaN,'NaN'),at+' accepts NaN');
 }else{
  assert(Array.isArray(q.correct)&&q.correct.length>0,at+' invalid structured key');
  assert(!gradeArena(q,[...q.correct,'__wrong__']),at+' accepts extra option');
  const wrong=[...q.correct];wrong[0]='__wrong__';assert(!gradeArena(q,wrong),at+' accepts wrong option');
  if(q.type==='multi')assert(gradeArena(q,[...q.correct].reverse()),at+' order dependence');
  if(q.type==='order'&&q.correct.length>1)assert(!gradeArena(q,[...q.correct].reverse()),at+' accepts reverse order');
 }
}
for(const [i,b] of bosses.entries())for(let j=0;j<b[4].length;j++){checkArena(roundTask(i,j),'Arena '+i+'/'+j);arenaCount++}
for(const [i,b] of scientists.entries()){assert(b[2]>0, 'Invalid scientist cost');checkArena(contractTask(i),'Scientist '+i);contractCount++}
assert.equal(arenaCount,42);assert.equal(contractCount,15);
console.log('PASS:',arenaCount,'arena answers and',contractCount,'scientist contracts.');

const small={value:2.5e-9,unit:'М'};assert(gradeField22(small,'2,5×10⁻⁹','М'));assert(gradeField22(small,'2,5 × 10^−9','М'));assert(gradeField22(small,'2.5e-9','М'));assert(!gradeField22(small,'0','М'));assert(!gradeField22({value:12},'1,2×10⁻³'));assert(gradeField22({value:0},'0'));console.log('PASS: scientific notation with superscripts, comma, sign, nonzero protection.');

assert(!gradeField22({value:2.5e-9},'1e-9'));assert(!gradeField22({value:2.5e-12},'0.000000000001'));assert(gradeField22({value:2.5e-12},'2,5×10⁻¹²'));assert(!gradeField22({value:0},'1e-12'));console.log('PASS: scale-aware default tolerance for tiny nonzero and zero answers.');
assert.equal(scientists[12][0],'Роберт Хилл');assert.equal(scientists[13][0],'Мэри Лайон');assert.equal(scientists[14][0],'Джордж Пэлад');
assert(gradeArena(contractTask(12),22.31,'22,31'));
assert(gradeArena(contractTask(13),3.86,'3,86'));
assert(!gradeArena(contractTask(12),20.31,'20,31'));
console.log('PASS: new scientist indices preserved; rounded model calculations accepted.');

// Human physiology lessons must remain reachable, independently checkable and explanatory.
const human=d.tasks.filter(q=>q.track==='human');
assert(human.length>=36);
assert(human.every(q=>q.why.length>=80&&q.fields.every(f=>f.explanation?.length>=80)),'Human physiology explanations must include reasoning, not only the key');
const humanLessons=vm.runInNewContext([
 "const chart=(x,y,xx,yy,probe,curve)=>{for(const t of [xx[0],(xx[0]+xx[1])/2,xx[1],probe])if(!Number.isFinite(curve(t)))throw Error('Nonfinite plot '+x+' / '+y);return 'graph'};const fmt=x=>String(x);",
 clip('const course=[],chapters=[];','function greenQuiz(){'),
 clip('function scienceLesson(','chapter('),
 "course.filter(l=>l.human).map(l=>({key:l.key,ch:chapters[l.ch].title,steps:l.steps,test:l.test,numeric:!!l.plant,ans:l.ans,why:l.why,lab:l.lab(...l.dials.map(d=>d[3]))}))"
].join('\n'));
assert(humanLessons.length>=6);
assert.equal(new Set(humanLessons.map(l=>l.key)).size,humanLessons.length);
assert(humanLessons.some(l=>l.key==='human-membrane'));
const ghkLesson=humanLessons.find(l=>l.key==='human-ghk');assert(ghkLesson?.numeric);const ghk=p=>61.5*Math.log10((5+p*20)/(140+p*120));assert(Math.abs(ghkLesson.ans-(ghk(2)-ghk(.5)))<1e-10);
for(const l of humanLessons){
 assert.equal(l.ch,'Физиология человека');
 assert(l.steps.length>=3&&l.steps.every(s=>s.length>=3),l.key+' incomplete lesson');
 assert(l.test[0]&&l.lab.length>=3,l.key+' missing check/experiment');
 if(l.numeric)assert(Number.isFinite(l.ans)&&l.why,l.key+' missing numeric key');
 else assert(l.test[1].length>=3&&l.test[2]&&l.test[3],l.key+' missing quiz');
}
console.log('PASS:',human.length,'human tasks with detailed explanations;',humanLessons.length,'human physiology lessons.');
const humanTeaching64=vm.runInNewContext([
 "const chart=()=>'', fmt=String, safe=String;",
 clip('const course=[],chapters=[];','function greenQuiz(){'),
 clip('function scienceLesson(','chapter('),
 '({humanTerms64,humanGlossary64,humanTaskGlossary64,humanQuizFeedback64,lessons:course.filter(l=>l.human)})'
].join('\n'));
for(const l of humanTeaching64.lessons){
 assert(humanTeaching64.humanTerms64[l.key]?.length>=3,l.key+' missing glossary');
 assert.equal(humanTeaching64.humanQuizFeedback64(l,null),'',l.key+' leaked answer before attempt');
 const wrong=humanTeaching64.humanQuizFeedback64(l,1),correct=humanTeaching64.humanQuizFeedback64(l,0);
 assert(wrong.includes('data-lesson-review')&&wrong.includes('<details')&&wrong.includes('Ответ пока не зачтён'),l.key+' review must be optional');
 assert(correct.includes('Ход решения и биологический смысл')&&!correct.includes('data-lesson-review'),l.key+' correct feedback');
}
assert(human.every(q=>humanTeaching64.humanTaskGlossary64(q).includes('Термины и обозначения')),'Every human physiology task needs a contextual glossary');
console.log('PASS: Russian glossary for all human lessons/tasks, no premature solution, explicit wrong-answer review.');
assert(d.tasks.every(q=>(q.fields||[]).every(f=>typeof f.explanation==='string'&&f.explanation.trim())), 'Every field needs its own explanation');
console.log('PASS: all checkable fields offer an individual explanation after review; no blank explanations.');
const anatomy=d.tasks.filter(q=>/^anatlab\d+$/.test(q.id));
assert.equal(anatomy.length,12);
assert.equal(anatomy.filter(q=>q.photo).length,6);
assert.equal(new Set(anatomy.filter(q=>q.photo).map(q=>q.photo.id)).size,6);
assert(anatomy.every(q=>q.track==='botany'&&q.fields.length>=5&&q.fields.every(f=>f.explanation)&&q.sources.some(s=>s.url.includes('final/biol/tasks-biol-10-prak-final-24-25'))));
const extra=d.tasks.filter(q=>/^annew\d+$/.test(q.id));
assert.equal(extra.length,22);
assert(extra.every(q=>q.plantLab&&q.track==='botany'&&q.fields.length>=3&&q.fields.every(f=>f.explanation)&&q.fields.some(f=>f.type==='diagram'&&f.responseType==='match'&&f.svg)&&q.sources.some(s=>s.url.includes('final/biol/tasks-biol-10-prak-final-24-25'))));
const cabinet=d.tasks.filter(q=>q.plantLab||/^botphoto\d+$/.test(q.id)),photoTotal=cabinet.filter(q=>q.photo).length,photoUnique=new Set(cabinet.filter(q=>q.photo).map(q=>q.photo.id)).size;
assert(cabinet.length-(photoTotal-photoUnique)>=100,'At least 100 primary plant anatomy stations, excluding repeated photos');
const anatomy6=d.tasks.filter(q=>/^anlab6-\d+$/.test(q.id));
assert.equal(anatomy6.length,8);assert(anatomy6.every(q=>q.plantLab&&!q.photo&&q.fields.length>=3&&q.fields.some(f=>f.type==='diagram'&&f.svg)&&q.fields.some(f=>f.type==='tf'&&f.olympPart===3)));
const photoLabNew=d.tasks.filter(q=>/^anphoto(?:0[1-9]|1[0-8])$/.test(q.id));
assert.equal(photoLabNew.length,18);assert(photoLabNew.every(q=>q.plantLab&&q.photo?.license&&q.photo?.author&&q.fields.some(f=>f.type==='match')&&q.fields.every(f=>f.explanation)));
const photoLabSecond=d.tasks.filter(q=>/^anphoto2\d{2}$/.test(q.id));assert.equal(photoLabSecond.length,22);assert(photoLabSecond.every(q=>q.plantLab&&q.photo?.license&&q.photo?.author&&q.fields.some(f=>f.type==='match')&&q.fields.every(f=>f.explanation)));
const anatomySecond=d.tasks.filter(q=>/^annewb\d+$/.test(q.id));assert.equal(anatomySecond.length,22);assert(anatomySecond.every(q=>q.plantLab&&q.fields.some(f=>f.type==='diagram'&&f.responseType==='match')&&q.fields.some(f=>f.type==='tf')&&q.fields.every(f=>f.explanation)));
const photonew=d.tasks.filter(q=>/^phnew\d+$/.test(q.id));
assert.equal(photonew.length,23);assert(photonew.every(q=>q.track==='photo'&&q.fields.some(f=>f.type==='match')&&q.fields.every(f=>f.explanation)&&q.sources.length>0));assert.equal(photonew.filter(q=>q.plot).length,18);
assert(h.includes("else if(code==='plantlab')plantLabPage();"));
console.log('PASS: plant anatomy cabinet,',cabinet.length,'stations,',cabinet.length-(photoTotal-photoUnique),'primary; new 8 blind schematic tasks; 23 photochemistry matching stations.');
const deletionMap=d.tasks.find(q=>q.id==='gennew18');
const intervals=[[1,5],[4,8],[6,10],[2,3]];
for(const [i,row] of deletionMap.table.slice(1).entries()){
 const positives=intervals.filter((_,k)=>row[k+1]==='+');
 const intersection=[Math.max(...positives.map(x=>x[0])),Math.min(...positives.map(x=>x[1]))];
 assert.equal(deletionMap.fields[0].right[deletionMap.fields[0].answer[i]],intersection.join('–'));
}
console.log('PASS: deletion mapping intervals agree with the positive overlap and negative exclusions.');
