import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import vm from 'node:vm';
const root=process.argv[2]||new URL('../',import.meta.url).pathname;const rd=p=>fs.readFileSync(path.join(root,p),'utf8');const ui=rd('worker/zoo-ui.js'),db=JSON.parse(rd('source/zoo-specimens.json')),backend=rd('worker/backend.js'),build=rd('build-game.py');
const shared=ui.split('// BEGIN regional skull rubric v235')[1].split('\n').slice(1).join('\n').split('// END regional skull rubric v235')[0];
assert.ok(build.includes("parts.append(zoo_ui.split('// BEGIN regional skull rubric v235',1)"));
const ctx={ZOO_SPECIMENS:db,bytes:x=>JSON.stringify(x).length,json:(x,status=200)=>({x,status}),getProfile:async()=>({}),ZOO_GROUPS:{skull:'Черепа'},console};
vm.createContext(ctx);vm.runInContext(shared+'\n'+backend.slice(backend.indexOf('async function zooSubmit('),backend.indexOf('// The comparison mode'))+'\nthis.r=regionalSkulls235(ZOO_SPECIMENS);this.grade=regionalScore235;this.submit=zooSubmit;',ctx);
assert.equal(ctx.r.length,2);let checks=0;
for(const q of ctx.r){const key=[...q.formula.upper,...q.formula.lower];
 for(let mask=0;mask<256;mask++)for(const how of ['half','whole'])for(const order of [q.regionalLatin,'xxx'])for(const diet of [q.regionalDiet,'xxx']){
  const a={animal:order,formulaScope:how,formula:key.map((v,i)=>mask>>i&1?String(v*(how==='whole'?2:1)):''),diet};const got=ctx.grade(q,a);
  const pts=key.reduce((n,_,i)=>n+((mask>>i&1)?(i%4===3?1:.5):0),0)+(order==='xxx'?0:2)+(diet==='xxx'?0:2);
  assert.equal(got.score,pts);assert.equal(got.total,9);assert.equal(got.results.length,10);checks++;
 }
 const doubled=ctx.grade(q,{animal:q.regionalOrder,formula:key.map(x=>2*x),diet:q.regionalDiet});assert.equal(doubled.score,9);
 assert.equal(ctx.grade(q,{animal:'Хищники'}).score,0);
 assert.equal(ctx.grade(q,{formula:Array(8).fill(' ')}).score,0);assert.equal(ctx.grade(q,{formulaScope:'whole',formula:Array(8).fill('2–3')}).score,0);
}
const q=ctx.r[1],a={id:'test-regional-skull-235',group:'skull',taskId:q.id,at:Date.now(),mode:'exam',score:9,total:9,results:[],answers:{animal:'Carnivora',formula:['3'],diet:'Хищник (преимущественно животная добыча)'},roundId:'r'};
let row;const fake={prepare:()=>({bind:(...x)=>({run:()=>{row=JSON.parse(x.at(-1));return {meta:{changes:1}}}})})};
assert.equal((await ctx.submit(fake,'u',a)).status,200);assert.equal(row.zoo.score,3.5);assert.equal(row.zoo.results.length,10);assert.equal(row.zoo.results.at(-1).points,1);assert.equal(row.partsTotal,9);
assert.equal((await ctx.submit(fake,'u',{...a,answers:{...a.answers,animal:'x'.repeat(51000)}})).status,400);
assert.equal((await ctx.submit(fake,'u',{...a,taskId:'skull-21-v234',score:3.5})).status,400);
assert.equal((await ctx.submit(fake,'u',{...a,group:'bird'})).status,400);
const vm2={globalThis:null,module:{exports:{}},ZOO_SPECIMENS:db,crypto:{randomUUID:()=>a.id}};vm2.globalThis=vm2;vm.createContext(vm2);vm.runInContext(ui,vm2);
const tools=vm2.module.exports,hist={...row.zoo};assert.equal(tools.sanitizedLocal({history:[hist],pending:[]}).history.length,1);assert.equal(tools.sanitizedLocal({history:[{...hist,taskId:'skull-21-v234'}],pending:[]}).history.length,0);
assert.ok(!tools.makeQueue('skull','practice').includes(q.id));assert.ok(tools.makeQueue('skull','exam',[q.id]).includes(q.id));
const source=JSON.parse(rd('source/zoo-specimens.json'));for(const x of ctx.r)for(const im of x.images){assert.ok(/^CC (BY-SA [34]\.0|0)$/.test(im.license)||im.license==='CC0');assert.ok(fs.existsSync(path.join(root,'source/zoo-assets',im.file)));assert.ok(/^https?:\/\//.test(im.url)&&im.credit);}
console.log(checks,'weighted masks with scoring scope, orders and diets; full doubles, blanks, strict taxon, source and legacy IDs; real API server recomputes 3.5/9 from forged 9/9. All passed.');
