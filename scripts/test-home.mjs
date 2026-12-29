import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../home.html',import.meta.url),'utf8'),js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
const response={profile:{name:'QA <script>',hasSave:true},metrics:{practiceDone:8,practiceTotal:1467,reviewDue:8,lessonsDone:1,lessonsTotal:59,unresolved:[{}],plantAnatomy:{total:119}},learning:{unresolved:3},zoology:{total:148}};
async function run(payload,ok=true){
 const els=Object.fromEntries(ids.map(id=>[id,{hidden:false,textContent:'',value:'QA',classList:{add(){},remove(){}},addEventListener(){}}]));
 const ctx=vm.createContext({document:{getElementById:id=>els[id]},fetch:async()=>({ok,json:async()=>payload}),location:{assign(){}}});
 await vm.runInContext(js.replace(/load\(\);\s*$/,'load()'),ctx);
 return els
}
let e=await run(response);assert.equal(e.study.hidden,false);assert.equal(e.welcome.textContent,'С возвращением, QA <script>!');assert.equal(e.metricTasks.textContent,'8 / 1467');assert.equal(e.metricErrors.textContent,'3');assert.equal(e.errorCount.textContent,'Ошибок практикума: 1');assert.equal(e.metricReview.textContent,'8');assert.equal(e.zooCount.textContent,'148 станций');assert.equal(e.plantCount.textContent,'119 станций');
e=await run({profile:null});assert.equal(e.new.hidden,false);assert.equal(e.study.hidden,true);
e=await run({error:'Недоступно'},false);assert.equal(e.error.hidden,false);assert.equal(e.study.hidden,true);assert.equal(e.status.textContent,'Недоступно');
for(const href of ['/game#studio','/game#catalog','/game#exam','/game#journal','/game#plantlab','/game#sprint','/zoology','/game','/progress','/progress?import=1','/download-migration'])assert.ok(html.includes('href="'+href+'"'),href);
console.log('PASS: home navigation, independent error counts, profile/result/error states, safe name display.');
