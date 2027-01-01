import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import vm from 'node:vm';import crypto from 'node:crypto';
const root=process.argv[2]||new URL('../',import.meta.url).pathname;const rd=p=>fs.readFileSync(path.join(root,p),'utf8');const ui=rd('worker/zoo-ui.js'),db=JSON.parse(rd('source/zoo-specimens.json')),backend=rd('worker/backend.js'),build=rd('build-game.py');
const shared=n=>ui.split('// BEGIN regional '+n)[1].split('\n').slice(1).join('\n').split('// END regional '+n)[0];
assert.ok(build.includes("parts.append(zoo_ui.split('// BEGIN regional specimen rubric v236',1)"));
const ctx={ZOO_SPECIMENS:db,bytes:x=>JSON.stringify(x).length,json:(x,status=200)=>({x,status}),getProfile:async()=>({}),ZOO_GROUPS:{skull:'Черепа',bird:'Птицы'},console};
vm.createContext(ctx);vm.runInContext(shared('specimen rubric v236')+'\n'+shared('skull rubric v235')+'\n'+backend.slice(backend.indexOf('async function zooSubmit('),backend.indexOf('// The comparison mode'))+'\nthis.grade=regionalSpecimenScore236;this.submit=zooSubmit;',ctx);
const q=db.find(q=>q.id==='regional-specimen-236');assert.equal(q.images.length,5);const ref=db.find(q=>q.id==='zoo-b17-v233');assert.deepEqual(q.images.slice(0,3),ref.images);assert.ok(q.regionalSheet);for(const im of q.images.slice(3)){assert.equal(im.license,'CC0');assert.ok(/^https:\/\/commons.wikimedia.org/.test(im.url));assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'source/zoo-assets',im.file))).digest('hex'),im.sha256)}
const full={class236:'Aves',order236:'Passeriformes',family236:'Passeridae',genus236:'Passer',species236:'Passer montanus',role236:'Консумент',orders236:'I, II', 'fact236-0':'Гнездится в полостях деревьев'};
const fields=['class236','order236','family236','genus236','species236'],weights=[.5,1,1,2,2];let checks=0;
for(let mask=0;mask<32;mask++)for(const [role,o,trophic] of [['консумент','1,2',3],['консумент','1,2,3',3],['консумент','I III',3],['консумент','2',2],['консумент','',1],['консумент','1,4',1],['консумент','4',1],['консумент','2,2',2],['продуцент','1,2',0],['','1,2',0],['консумент','I, чепуха',1]]){
 const a={...full,role236:role,orders236:o};
 fields.forEach((f,i)=>{if(!(mask>>i&1))a[f]='неверный таксон'});
 const g=ctx.grade(q,a),pts=weights.reduce((sum,w,i)=>sum+((mask>>i&1)?w:0),trophic);
 assert.equal(g.score,pts);assert.equal(g.total,9.5);assert.equal(g.manualMax236,6);assert.equal(g.manualEligible236,!!(mask&24));checks++;
}
assert.equal(ctx.grade(q,{...full,genus236:'Paser'}).score,8.5);assert.equal(ctx.grade(q,{...full,species236:'Passer'}).score,7.5);assert.equal(ctx.grade(q,{...full,species236:'montanus'}).score,7.5);
assert.equal(ctx.grade(q,{genus236:'Paser'}).manualEligible236,true);assert.equal(ctx.grade(q,{genus236:'Pica'}).manualEligible236,false);
const a={id:'test-regional-specimen-236',group:'bird',taskId:q.id,at:Date.now(),mode:'exam',score:15.5,total:15.5,manualEligible236:true,results:[],answers:{...full,genus236:'не тот',species236:'Passer',role236:'редуцент',orders236:'1'},roundId:'r'};
let row;const fake={prepare:()=>({bind:(...x)=>({run:()=>{row=JSON.parse(x.at(-1));return {meta:{changes:1}}}})})};
assert.equal((await ctx.submit(fake,'u',a)).status,200);assert.equal(row.zoo.score,2.5);assert.equal(row.zoo.total,9.5);assert.equal(row.zoo.manualEligible236,false);assert.equal(row.partsTotal,9.5);assert.equal(row.zoo.answers['fact236-0'],full['fact236-0']);assert.equal(row.answer.at(-6).answer,full['fact236-0']);assert.equal(row.answer.at(-6).correct,null);
const local={globalThis:null,module:{exports:{}},ZOO_SPECIMENS:db,crypto:{randomUUID:()=>a.id}};local.globalThis=local;vm.createContext(local);vm.runInContext(ui,local);
const tools=local.module.exports;assert.equal(tools.sanitizedLocal({history:[row.zoo],pending:[]}).history.length,1);assert.equal(tools.sanitizedLocal({history:[{...row.zoo,taskId:'zoo-b17-v233'}],pending:[]}).history.length,0);
assert.ok(!tools.makeQueue('bird','practice').includes(q.id));assert.ok(tools.makeQueue('bird','exam',[q.id]).includes(q.id));
assert.ok(/activeZoo=ZOO_SPECIMENS.filter\(q=>!q.retired&&!q.regionalSheet\)/.test(backend));
assert.equal((await ctx.submit(fake,'u',{...a,answers:{...a.answers,'fact236-0':'x'.repeat(51000)}})).status,400);
console.log(checks,'exact rank × food score combinations; genus spelling, no incomplete species, open eligibility, independent source hashes, server score/manual flag recomputation, preserved raw written answers, existing species mastery unchanged: pass.');
