const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');
const clip=h=>h.split('// BEGIN OFFICIAL SHEET 236\n')[1].split('\n// END OFFICIAL SHEET 236')[0];
let saves=0;const localStorage={data:{},getItem(k){return this.data[k]??null},setItem(){saves++;throw Error('Archive must not write storage')}};
const x=new Function('localStorage','safe','bxLink',clip(html)+';return {data:officialSheets236,fields:officialSheet236Fields,score:officialSheet236Score,key:officialSheet236StorageKey,info:officialSheet242Info,prior:officialSheet254PriorChecked,forState:officialSheet254PaperFor,preserve:officialSheet254Preserve,entry:officialSheet236Entry};')(localStorage,String,(r,t)=>r+' '+t);
const p=x.data.find(p=>p.stage==='regional'&&p.season==='2019/20');assert(p&&p.grade===10&&p.variant===1);
const version=p.scoringRevision254.id;let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
eq(p.sections[1].scoring.mode,'per-choice');eq(p.sections[1].scoring.pointsPerChoice,.5);eq(p.scoringRevision254.sourceDocumentSha256,'80d2fe965ab35b55f39df0699b8b5bbd7deb4dc1b2b2b9f4f4c57d68d5d74d55');eq(p.sharedGrades,[10,11]);
const full={};for(const sec of p.sections)for(const q of sec.perQuestion)full[sec.part+':'+q.n]=x.fields(sec,q).answer;
const result=x.score(p,full),empty=x.score(p,{});eq(result.points,145);eq(result.confirmedMax,145);eq(result.parts.map(x=>x.points),[40,75,30]);eq(empty.points,0);
const oldChecked={answers:structuredClone(full),checked:true,elapsed:1000,part:2,started:0,lastQuestion:{part:2,n:3,field:1}};
const serialized=JSON.stringify(oldChecked);
eq(x.prior(p,oldChecked),true);eq(x.score(x.forState(p,oldChecked),oldChecked.answers).confirmedMax,70);
eq(x.score(x.forState(p,oldChecked),oldChecked.answers).points,null);eq(JSON.stringify(oldChecked),serialized);
const storageKey=x.key(p);localStorage.data[storageKey]=serialized;
const info=x.info(p,'theory');eq(info.scoreRevisionPending254,true);eq(info.score.points,null);eq(info.score.confirmedMax,70);eq(info.score.confirmedPoints,70);eq(localStorage.data[storageKey],serialized);assert(x.entry(p,'theory',info).includes('Доступна новая подтверждённая шкала'));
x.preserve(p,oldChecked);
eq(oldChecked.priorCheck254.points,null);eq(oldChecked.priorCheck254.confirmedMax,70);eq(oldChecked.priorCheck254.confirmedPoints,70);eq(oldChecked.priorCheck254.part2Correct,150);eq(oldChecked.priorCheck254.part2Count,150);eq(oldChecked.priorCheck254.answers,full);eq(oldChecked.answers,full);
const priorSerialized=JSON.stringify(oldChecked.priorCheck254);oldChecked.scoringRevision254=version;
eq(x.prior(p,oldChecked),false);eq(x.score(x.forState(p,oldChecked),oldChecked.answers).points,145);eq(JSON.stringify(oldChecked.priorCheck254),priorSerialized);
localStorage.data[storageKey]=JSON.stringify(oldChecked);eq(x.info(p,'theory').score.points,145);eq(x.info(p,'theory').scoreRevisionPending254,false);
oldChecked.answers['2:1'][0]='';eq(oldChecked.priorCheck254.answers,full);x.preserve(p,oldChecked);eq(JSON.stringify(oldChecked.priorCheck254),priorSerialized);
const draft={answers:structuredClone(full),checked:false,part:2};eq(x.prior(p,draft),false);eq(x.info(p,'practical'),null);
localStorage.data[storageKey]=JSON.stringify(draft);eq(x.info(p,'theory').status,'draft');eq(x.info(p,'theory').score,null);eq(saves,0);
if(process.argv[3]){
 const old=new Function(clip(fs.readFileSync(process.argv[3],'utf8'))+';return officialSheets236;')();
 eq(x.data.filter(a=>a!==p),old.filter(a=>a.stage!=='regional'||a.season!=='2019/20'));
 const priorPaper=old.find(a=>a.stage==='regional'&&a.season==='2019/20'),current=structuredClone(p);
 delete current.scoringRevision254;current.sections[1].scoring=priorPaper.sections[1].scoring;eq(current,priorPaper);eq(x.key(priorPaper),storageKey);
}
const sec=p.sections[1],mini={...p,sections:[{...sec,perQuestion:[sec.perQuestion[0]]}]};
let tested=0;
for(const q of sec.perQuestion){
 mini.sections[0].perQuestion=[q];
 const key='2:'+q.n,answer=x.fields(sec,q).answer;
 // 4 outcomes per independently graded position: correct, opposite, blank, both marks.
 for(let mask=0;mask<4**5;mask++){
  let bits=mask,correct=0;
  const raw=answer.map(v=>{const code=bits%4;bits=Math.floor(bits/4);if(code===0){correct++;return v}if(code===1)return v==='В'?'Н':'В';if(code===2)return '';return 'ВН'});
  const r=x.score(mini,{[key]:raw});
  eq(r.parts[0].rows[0].units,correct);eq(r.points,correct*.5);eq(r.max,2.5);
  tested++;
 }
 for(const v of ['НВ',['В','Н'],{},true,false,null,undefined,'оба',' '])eq(x.score(mini,{[key]:answer.map(()=>v)}).points,0);
}
eq(tested,30720);
console.log(checks,'exact points, exhaustive correct/wrong/blank/both masks, prior local snapshot untouched until explicit recheck and other sheets unchanged');
