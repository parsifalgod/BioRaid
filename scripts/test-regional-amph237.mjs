import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import vm from 'node:vm';import crypto from 'node:crypto';
const root=process.argv[2]||new URL('../',import.meta.url).pathname;const rd=p=>fs.readFileSync(path.join(root,p),'utf8');const ui=rd('worker/zoo-ui.js'),db=JSON.parse(rd('source/zoo-specimens.json')),backend=rd('worker/backend.js'),build=rd('build-game.py');
const shared=n=>ui.split('// BEGIN regional '+n)[1].split('\n').slice(1).join('\n').split('// END regional '+n)[0];
assert.ok(build.includes("parts.append(zoo_ui.split('// BEGIN regional specimen rubric v236',1)"));
const ctx={ZOO_SPECIMENS:db,bytes:x=>JSON.stringify(x).length,json:(x,status=200)=>({x,status}),getProfile:async()=>({}),ZOO_GROUPS:{skull:'Черепа',bird:'Птицы',amphibian:'Земноводные'},console};
vm.createContext(ctx);vm.runInContext(shared('specimen rubric v236')+'\n'+shared('skull rubric v235')+'\n'+backend.slice(backend.indexOf('async function zooSubmit('),backend.indexOf('// The comparison mode'))+'\nthis.grade=regionalSpecimenScore236;this.submit=zooSubmit;',ctx);
const q=db.find(q=>q.id==='regional-amph-237'),ref=db.find(q=>q.id==='amph-009');assert(q.regionalWet237&&q.regionalSheet&&q.regionalSpecimen236);assert.equal(q.images.length,5);assert.deepEqual(q.images.slice(0,3),ref.images);assert(!q.identificationRank&&!q.wetSpecimenOnly&&!q.kuznetsovPack);assert(q.sources.some(s=>s.url.startsWith('https://id.zfmk.de/')));assert(q.regionalPrompt237.includes('Моншике'));
for(const im of q.images.slice(3)){assert.equal(im.license,'CC BY-SA 4.0');assert.equal(im.url,'https://www.gbif.org/occurrence/3770755595');assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'source/zoo-assets',im.file))).digest('hex'),im.sha256);assert.equal(im.sourceSize.length,2);assert(im.cropSource.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=im.sourceSize[i%2]));assert(im.specimen)}
const full={class236:'Amphibia',order236:'Urodela',family236:'Salamandridae',genus236:'Salamandra',species236:'Salamandra salamandra',role236:'Консумент',orders236:'II III','fact236-0':'Паротидные железы служат химической защите'};
const fields=['class236','order236','family236','genus236','species236'],weights=[.5,1,1,2,2];let checks=0;
for(let mask=0;mask<32;mask++)for(const [role,o,trophic] of [['консумент','1,2',1],['консумент','2,3',3],['консумент','I III',1],['консумент','2',2],['консумент','3',2],['консумент','1',1],['консумент','',1],['консумент','2,4',1],['консумент','2,2',2],['продуцент','2,3',0],['','II,III',0],['консумент','II, неправильное',1]]){
 const a={...full,role236:role,orders236:o};
 fields.forEach((f,i)=>{if(!(mask>>i&1))a[f]='неверный таксон'});
 const g=ctx.grade(q,a),pts=weights.reduce((sum,w,i)=>sum+((mask>>i&1)?w:0),trophic);
 assert.equal(g.score,pts);assert.equal(g.total,9.5);assert.equal(g.manualMax236,6);assert.equal(g.manualEligible236,!!(mask&24));checks++;
}
assert.equal(ctx.grade(q,{...full,genus236:'Salamanda'}).score,8.5);assert.equal(ctx.grade(q,{...full,species236:'Salamandra'}).score,7.5);assert.equal(ctx.grade(q,{...full,species236:'Salamandra algira'}).score,7.5);assert.equal(ctx.grade(q,{...full,species236:'Salamandra salamandra crespoi'}).score,9.5);
assert.equal(ctx.grade(q,{genus236:'Salamanddra'}).manualEligible236,true);assert.equal(ctx.grade(q,{genus236:'Triturus'}).manualEligible236,false);
const a={id:'test-regional-amph-237',group:'amphibian',taskId:q.id,at:Date.now(),mode:'exam',score:15.5,total:15.5,manualEligible236:true,results:[],answers:{...full,genus236:'не тот',species236:'Salamandra',orders236:'1,2'},roundId:'r'};
let row;const fake={prepare:()=>({bind:(...x)=>({run:()=>{row=JSON.parse(x.at(-1));return {meta:{changes:1}}}})})};
assert.equal((await ctx.submit(fake,'u',a)).status,200);assert.equal(row.zoo.score,3.5);assert.equal(row.zoo.total,9.5);assert.equal(row.zoo.manualEligible236,false);assert.equal(row.partsTotal,9.5);assert.equal(row.zoo.answers['fact236-0'],full['fact236-0']);assert.equal(row.answer.at(-6).answer,full['fact236-0']);assert.equal(row.answer.at(-6).correct,null);
const local={globalThis:null,module:{exports:{}},ZOO_SPECIMENS:db,crypto:{randomUUID:()=>a.id}};local.globalThis=local;vm.createContext(local);vm.runInContext(ui,local);
const tools=local.module.exports;assert.equal(tools.sanitizedLocal({history:[row.zoo],pending:[]}).history.length,1);assert.equal(tools.sanitizedLocal({history:[{...row.zoo,taskId:'amph-009'}],pending:[]}).history.length,0);
assert.ok(!tools.makeQueue('amphibian','practice').includes(q.id));assert.ok(tools.makeQueue('amphibian','exam',[q.id]).includes(q.id));assert.ok(!tools.wetAmphIds.includes(q.id));assert.ok(tools.wetAmphIds.includes(ref.id));assert.equal(tools.grade(ref,{animal:'Salamandra salamandra'}).score,1);
assert.ok(/activeZoo=ZOO_SPECIMENS.filter\(q=>!q.retired&&!q.regionalSheet\)/.test(backend));
assert.equal((await ctx.submit(fake,'u',{...a,answers:{...a.answers,'fact236-0':'x'.repeat(51000)}})).status,400);
console.log(checks,'exact rank × trophic combinations for adult amphibian, strict genus/species, conditional manual, source/derivative checkpoints, server recomputation, old key and museum queue preserved.');
