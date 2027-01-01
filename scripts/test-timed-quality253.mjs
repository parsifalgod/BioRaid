import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=(label)=>{const i=h.indexOf(label)+label.length;return JSON.parse(h.slice(i,h.indexOf(';\n',i)))};
const key=c=>[c.id,c.part,c.index].join(':');
const removed=new Map([['econew22:2:1',[0,0,0,1,0]],['econew07:3:1',[0,0,1,0,0]],['eco6new30:5:2',-0.25]]);
const data=parse('const data22='),bank=parse('const olympBank73='),byId=new Map(data.tasks.map(q=>[q.id,q]));
const helpers=clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(');
const {selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100}=vm.runInNewContext(helpers+'\n({selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100})',{gradeField22:(f,v)=>String(v)!==''&&Number(v)===f.value,isPlantCabinet88:()=>false});
assert(!bank.some(c=>removed.has(key(c))));
if(process.argv[2]){
 const old=fs.readFileSync(process.argv[2],'utf8');
 const start=x=>x.indexOf('const olympBank73=')+'const olympBank73='.length;
 const end=x=>x.indexOf(';\n',start(x));
 assert.equal(old.slice(0,start(old)),h.slice(0,start(h)),'all prior source/task/lesson definitions bit-identical');
 assert.equal(old.slice(end(old)),h.slice(end(h)),'all later source/grader/history definitions bit-identical');
 const previous=JSON.parse(old.slice(start(old),end(old)));
 assert.equal(previous.length-bank.length,removed.size);
 assert.deepEqual(previous.filter(c=>!removed.has(key(c))),bank,'only exact future projection rows removed; order unchanged');
}
for(const [k,v] of removed){
 const [id,part,index]=k.split(':'),q=byId.get(id),numeric=+part===5;
 assert(q&&!q.legacyAmbiguous132);assert.deepEqual(numeric?q.fields[+index].value:q.fields[+index].answer,v);
 const savedSelection={id,part:+part,index:+index,referenceIndices:[]};
 for(const finishedAt of [undefined,1]){
  const visible=olympExamQuestion73(q,{ids:[id],selection73:{[id]:savedSelection},tfBank95:true,tfBank98:true,finishedAt});
  assert.equal(visible.fields.length,1);assert.deepEqual(numeric?visible.fields[0].value:visible.fields[0].answer,v);
  const max=numeric?3:+part===3?5:v.length*.5;
  assert.equal(olympCaseScore100(visible,{fields:{0:numeric?String(v):v},units:{}}).score,max);
  assert.equal(olympCaseScore100(visible,{fields:{0:numeric?String(v+0.125):v.map(a=>a===0?1:0)},units:{}}).score,0);
  // Every number of correctly answered matrix rows yields the original partial points.
  if(!numeric)for(let n=0;n<=v.length;n++){const ans=v.map((a,i)=>i<n?a:null),out=olympCaseScore100(visible,{fields:{0:ans},units:{}});
   assert.equal(out.score,+part===3?[0,0,1,2,3,5][n]:n*.5);assert.equal(out.max,max);}
 }
}
for(const k of ['phylo01:1:3','phylo02:5:2','econew25:3:2','eco3-21:3:2','eco6new01:5:2','eco6new03:5:2','eco6new04:5:2','eco6new14:5:2','eco6new20:5:2','final103eco02:3:0','qualityw15-04:5:1','realeco172-seagrass:5:1','realeco184-katydid-masquerade:3:2'])assert(bank.some(c=>key(c)===k),k);
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
for(let i=1;i<=20;i++)for(const r of [selectOlymp73(bank,byId,olympRequirements73,rng(i)),selectOlymp100(bank,byId,rng(i)),selectOlympVerified189(bank,byId,rng(i)),selectOlympHard220(bank,byId,rng(i))]){
 assert(r.complete);assert(!r.selected.some(c=>removed.has(key(c))));assert.equal(new Set(r.selected.map(c=>c.id)).size,r.selected.length)
}
console.log('PASS 3 trivial author projections excluded in 80 complete fresh variants/rounds; exact old keys/partial scoring preserved; 13 authentic or useful fields retained.');
