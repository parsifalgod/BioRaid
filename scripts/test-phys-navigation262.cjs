/* Exercise the actual selector, button callbacks and strip with isolated v1 storage.
   Usage: node scripts/test-phys-navigation262.cjs [source/base.html] */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');
const code=html.split('// BEGIN PHYS REGIONAL 240\n')[1].split('\n// END PHYS REGIONAL 240')[0];
const ids=['human-region239-agglutination','human-region236-neubauer','human-region240-retinal-flow'];
const key='bioraid-phys-regional-cabinet-v1',store=new Map(),storageWrites=[],nodes=new Map(),events={};
const state=Object.freeze({done:Object.freeze({}),drafts:Object.freeze({[ids[0]]:{inputs:['existing draft']}}),attempts:Object.freeze({[ids[2]]:2})});
const journal=Object.freeze({[ids[2]]:Object.freeze({correct:false})});
let strip,checks=0;
function node(k){if(!nodes.has(k))nodes.set(k,{dataset:{},classList:{toggle(){}},after(n){strip=n;}});return nodes.get(k);}
const root={querySelector:node,querySelectorAll:()=>[],addEventListener:(name,fn)=>{events[name]=fn;}};
const ctx={Date,localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>{storageWrites.push(k);store.set(k,v);}},
  byId22:new Map(ids.map(id=>[id,{id,title:id}])),studioState:state,journal28:journal,safe:String,
  bxLink:(id,label)=>'<button data-go="'+id+'">'+label+'</button>',bxPage(){},camp:{querySelector:s=>s==='#physRegional240'?root:node(s)},
  document:{createElement:()=>({})},setInterval:()=>0,clearInterval(){}};
vm.createContext(ctx);vm.runInContext(code,ctx);
const run=s=>vm.runInContext(s,ctx),page=()=>run('physRegional240Page()'),summary=()=>node('#pc240Resume').innerHTML;
const stripFor=id=>{strip=null;run('physRegional240Strip({id:'+JSON.stringify(id)+'})');return strip;};
const check=(id,v)=>events.change({target:{dataset:{physCheck:id},checked:v}});
const open=id=>events.click({target:{closest:()=>({dataset:{physGo:id}})}});
const expect=(value,message)=>{assert.ok(value,message);checks++;};
function target(id){expect(summary().includes('data-phys-go="'+id+'"'),'expected next station '+id+': '+summary());}
function noGo(){expect(!summary().includes('<button'),'expected no continuation: '+summary());}
function seed(s){store.set(key,JSON.stringify({version:1,active:true,ms:0,from:0,checks:{},resume:'',finished:false,...s}));}
seed({});page();target(ids[0]);expect(summary().includes('Начать:'),'first named start');
open(ids[1]);const remembered=store.get(key),priorWrites=storageWrites.length;
expect(!stripFor(ids[2]),'regular unrelated station should not acquire a cabinet strip');
expect(remembered===store.get(key)&&storageWrites.length===priorWrites,'ordinary visit cannot write or hijack cabinet progress');
expect(stripFor(ids[1])?.innerHTML.includes('не запущен'),'explicit cabinet station retains return and idle clock');
expect(storageWrites.length===priorWrites,'reading a connected station is also read-only');
page();target(ids[1]);expect(summary().includes('Продолжить:'),'named resume');
check(ids[1],true);target(ids[0]);expect(summary().includes('Дальше:'),'after review, proceed to unmarked');
check(ids[0],true);target(ids[2]);check(ids[2],true);noGo();expect(summary().includes('все доступные станции разобраны'),'all available marked');
expect(!JSON.parse(store.get(key)).finished,'manual checks must not end the session or timer');
check(ids[1],false);target(ids[1]);page();target(ids[1]);
ctx.byId22.delete(ids[1]);page();noGo();expect(summary().includes('2 из 2 доступных')&&summary().includes('всего в плане 3'),'absent station not counted');
ctx.byId22.get(ids[2]).legacyAmbiguous132=true;page();noGo();expect(summary().includes('1 из 1 доступных'),'archived station excluded');
ctx.byId22.clear();page();noGo();expect(!summary().includes('все доступные станции разобраны'),'empty build makes no completion claim');
ctx.byId22=new Map(ids.map(id=>[id,{id,title:id}]));
seed({resume:ids[1],ms:12500,checks:{[ids[0]]:true}});page();expect(stripFor(ids[1])?.innerHTML.includes('на паузе'),'actual paused clock');
seed({resume:ids[1],from:Date.now()-4000});page();expect(stripFor(ids[1])?.innerHTML.includes('идёт'),'running clock');
seed({resume:ids[2],finished:true});page();noGo();expect(!stripFor(ids[2]),'finished practice stays separate');expect(node('#pc240Status').textContent==='Занятие завершено','manual finish preserved');
expect(storageWrites.every(k=>k===key),'only original local checklist key can be written');
expect(JSON.stringify(state)===JSON.stringify({done:{},drafts:{[ids[0]]:{inputs:['existing draft']}},attempts:{[ids[2]]:2}})&&!journal[ids[2]].correct,'actual draft, attempts and mistakes preserved');
console.log('PASS '+checks+' regional-physiology navigation assertions; no migration or grade writes.');
