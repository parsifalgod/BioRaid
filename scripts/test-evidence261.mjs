import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8'),clip=(start,end)=>{let a=h.indexOf(start), b=h.indexOf(end,a+start.length);assert(a>=0&&b>a);return h.slice(a,b)};
const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length)), {mark26,tfSegments94}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('function tfSegments94(','function tfOrder94('),'({mark26,tfSegments94})'].join('\n'));
const cases=JSON.parse(fs.readFileSync(new URL('evidence261-pinned.json',import.meta.url)));let n=0;
for(const q of cases){
 assert.deepEqual(d.tasks.filter(t=>t.id===q.id),[q]);assert(q.realData&&q.sources.length&&q.plot&&q.table);
 for(const f of q.fields){
  if(f.type==='num'){
   const v=f.value;
   for(const a of [String(v),v.toFixed(2),v.toFixed(1),v.toFixed(2).replace('.',','),v.toExponential(3)]){assert(mark26(f,a,f.unit),a);n++}
   if(f.label.includes('цел')){assert(mark26(f,v.toFixed(0),f.unit));n++}
   for(const a of ['NaN','',null,'-10000','0']){assert(!mark26(f,a,f.unit));n++}
   assert(!mark26(f,String(v),'ч'));n++;
  }else{
   if(f.type==='tf'){assert.equal(tfSegments94(f).length,5);assert.equal(f.options.length,5)}
   const choices=f.type==='match'?f.right.length:2; let row=[];
   function enumRows(){if(row.length===f.answer.length){assert.equal(mark26(f,row),f.answer.every((x,j)=>x===row[j]));n++;return}for(let a=0;a<choices;a++){row.push(a);enumRows();row.pop()}}
   enumRows();assert(!mark26(f,[]));n++;
  }
 }
}
// Independent worksheet: reconstruct individual events, use characteristic function and pressure differences, not keys.
let [syn,plant]=cases,events=syn.table[1].slice(1,-1).flatMap((f,k)=>Array(f).fill(k)),sum=a=>a.reduce((x,y)=>x+y,0);assert.equal(events.length,710);let mean=sum(events)/710;
assert.equal(sum(events),616);assert.equal(sum(events.map(v=>v*v)),966);
assert(Math.abs(710/Math.exp(mean)-syn.fields[0].value)<1e-8);
assert(Math.abs(100*sum(events.map(v=>1/5**v))/710-syn.fields[1].value)<1e-8);
for(let bad of ['250','460','356'])assert(!mark26(syn.fields[0],bad,'стимулов'));
for(let bad of ['35,21','45,8','48,17'])assert(!mark26(syn.fields[1],bad,'%'));
let a=plant.table[1].slice(1).map(s=>parseFloat(s.replace(',','.'))),p=plant.table[2].slice(1).map(s=>531*parseFloat(s.replace(',','.')));let G=a.map((x,j)=>x/(531-p[j]));assert(Math.abs(100*G[2]/G[0]-plant.fields[0].value)<1e-8);
let pm=p.map((v,j)=>v-a[j]);assert(Math.abs(pm[2]-pm[0]-plant.fields[2].value)<1e-8);
for(let bad of ['32,14','10','29,5'])assert(!mark26(plant.fields[0],bad,'%'));
for(let bad of ['228,33','-265','431,32'])assert(!mark26(plant.fields[2],bad,'мкбар'));
console.log('PASS:',cases.length,'native BioRaid cases; numeric models independently recalculated;',n,'production-grader / true-false review tests');
