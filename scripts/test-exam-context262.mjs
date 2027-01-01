import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),read=(l)=>JSON.parse(h.split(l)[1].split(';\n')[0]),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),bank=read('const olympBank73='),byId=new Map(read('const data22=').tasks.map(q=>[q.id,q]));
const r=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(')+'\n({olympExamQuestion73,olympCaseScore100,selectOlympRegional255})',{isPlantCabinet88:()=>false});
const q=byId.get('mol2611'),c=bank.find(c=>c.id===q.id&&c.index===1&&c.part===1);assert(c?.context262);
assert.equal(bank.filter(c=>c.context262).length,1);assert.deepEqual(q.fields[0].right,['Оператор Oᶜ','Суперрепрессор Iˢ','Потеря I']);
assert.match(q.text,/из указанного списка/);const old={...c};delete old.context262;
const json=x=>JSON.parse(JSON.stringify(x));
for(const [stored,current] of [[old,false],[c,true]])for(const finishedAt of [undefined,1234]){
 const e={ids:[q.id],tfBank95:true,tfBank98:true,selection73:{[q.id]:structuredClone(stored)},finishedAt};
 const p=r.olympExamQuestion73(q,e);
 assert.equal(p.text,q.text+(current?' '+c.context262:''));assert.deepEqual(json(p.table),q.table);
 assert.equal(p.fields.length,1);assert.deepEqual(json(p.fields[0]),q.fields[1]);assert.equal(p.examVisual73.length,0);
 assert(!/включ[её]н|выключен|[ABC] [—=]|линия [АAБBCС]/i.test(c.context262));
 for(const ans of [0,1,2,3,null])assert.deepEqual(json(r.olympCaseScore100(p,{fields:{0:ans},units:{}})),{part:1,score:ans===3?1:0,max:1});
}
assert.equal(r.olympExamQuestion73(q,null),q);
let selected=0;for(let seed=1;seed<=20;seed++){let x=seed;const random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296),res=r.selectOlympRegional255(bank,byId,random);assert(res.complete);assert.deepEqual(json(res.counts),{1:40,2:30,4:11});const entry=res.selected.find(c=>c.id===q.id);if(entry){assert.equal(entry.context262,c.context262);selected++;}}
assert(selected>0);
// The original C profile does NOT identify the outcome under unrestricted failure modes.
// Binary model for a functional reporter: two distinct latent causes give the same four observations.
const promoterOff=(i,addI,replaceO)=>0,superrepressor=(i,addI,replaceO)=>+replaceO;
const profile=f=>[false,true].flatMap(addI=>[false,true].map(i=>f(i,addI,false)));
assert.deepEqual(profile(promoterOff),[0,0,0,0]);assert.deepEqual(profile(superrepressor),profile(promoterOff));
assert.notEqual(promoterOff(false,false,true),superrepressor(false,false,true));
console.log('PASS isolated lac case: 4 old/new blind/graded projections × 5 responses; original intact, 20 complete regional variants (target appeared '+selected+'), ambiguity witness verified.');
