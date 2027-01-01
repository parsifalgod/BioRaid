import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=(label)=>{const i=h.indexOf(label)+label.length;return JSON.parse(h.slice(i,h.indexOf(';\n',i)))};
const key=c=>[c.id,c.part,c.index].join(':');
const removed=new Map([['carbexp12:5:2',10],['carbexp16:5:3',18],['carbexp20:5:2',16],['carbexp24:5:2',12],['carbexp24:5:3',12]]);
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
 const [id,part,index]=k.split(':'),q=byId.get(id);
 assert(q&&!q.legacyAmbiguous132&&q.fields[+index].value===v);
 const savedSelection={id,part:+part,index:+index,referenceIndices:[]};
 for(const finishedAt of [undefined,1]){
  const visible=olympExamQuestion73(q,{ids:[id],selection73:{[id]:savedSelection},tfBank95:true,tfBank98:true,finishedAt});
  assert.equal(visible.fields[0].value,v); assert.equal(visible.fields.length,1);
  assert.equal(olympCaseScore100(visible,{fields:{0:String(v)},units:{0:'мкмоль'}}).score,3);
  assert.equal(olympCaseScore100(visible,{fields:{0:String(v+1)},units:{0:'мкмоль'}}).score,0);
 }
}
for(const k of ['carbnew05:5:2','carbnew06:5:2','mito03:5:1','mito05:5:2','ph3new14:5:2','ph3new26:5:2','ph4new06:4:0','qualityphotoA39-01:3:1','realphoto163-pgr7:3:0','realcarbon165-ppp1:5:2','realcarbon189-ed-isoleucine:5:1'])assert(bank.some(c=>key(c)===k),k);
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
for(let i=1;i<=20;i++)for(const r of [selectOlymp73(bank,byId,olympRequirements73,rng(i)),selectOlymp100(bank,byId,rng(i)),selectOlympVerified189(bank,byId,rng(i)),selectOlympHard220(bank,byId,rng(i))]){
 assert(r.complete);assert(!r.selected.some(c=>removed.has(key(c))));assert.equal(new Set(r.selected.map(c=>c.id)).size,r.selected.length)
}
console.log('PASS five literal projections excluded from 80 fresh random complete variants/rounds, every old active/completed projection key and score intact; legitimate concise calculations retained.');
