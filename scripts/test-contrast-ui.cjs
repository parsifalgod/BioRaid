const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'../worker/zoo-ui.js'),'utf8');
const stations=[{id:'a',group:'bird',name:'SECRET A',latin:'SECRET LATIN A',images:[
 {file:'birds/a.webp',credit:'SECRET CREDIT A',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',url:'https://example.test/a',masksBeforeAnswer:[[10,20,30,40]]},
 {file:'birds/a2.webp',credit:'SECRET CREDIT A2',license:'CC0',url:'https://example.test/a2'}
]},{id:'b',group:'bird',name:'SECRET B',latin:'SECRET LATIN B',images:[{file:'birds/b.webp',credit:'SECRET CREDIT B',license:'CC BY 4.0',url:'https://example.test/b'}]},{id:'bad',group:'bird',name:'MALFORMED',images:[{file:'birds/bad.webp',masksBeforeAnswer:[[90,0,20,10]]}]}];
const pair={id:'pair-1',group:'bird',stationIds:['a','b'],photos:['birds/a.webp','birds/b.webp'],photoSets:[['birds/a.webp','birds/a2.webp'],['birds/b.webp']],title:'Два образца',prompt:'Сравни А и Б',questions:[{label:'Признак 1?',options:['Наблюдение А','Наблюдение Б','Оба'],answer:1,explanation:'SECRET EXPLAIN 1'},{label:'Признак 2?',options:['Да','Нет'],answer:0,explanation:'SECRET EXPLAIN 2'}],comparison:'SECRET COMPARISON',limits:'SECRET LIMITS',sources:[{title:'SECRET SCIENCE',url:'https://example.test/science'}]};
const malformed={...pair,id:'bad-pair',stationIds:['a','bad'],photos:['birds/a.webp','birds/bad.webp'],photoSets:[['birds/a.webp'],['birds/bad.webp']]};
const fakeStorage=new Map([['bioraid-zoology-v1:owner-A',JSON.stringify({session:{queue:['a','b'],drafts:{a:{answer:1}}},history:[{id:'ordinary'}]})]]);
const ordinary=fakeStorage.get('bioraid-zoology-v1:owner-A');
let fails=false,network='offline',posts=[],server=new Map(),fixedTime=Date.now();
const storage={
 get length(){return fakeStorage.size},key(i){return [...fakeStorage.keys()][i]??null},getItem(k){return fakeStorage.get(k)??null},
 setItem(k,v){if(fails)throw Error('quota');fakeStorage.set(k,String(v))},removeItem(k){if(fails)throw Error('quota');fakeStorage.delete(k)}
};
function context(owner='owner-A'){
 const nodes=new Map(),selected=[1,1];
 function node(id){
  if(nodes.has(id))return nodes.get(id);
  const x={id,innerHTML:'',hidden:false,textContent:'',disabled:false,focus(){},querySelector(s){if(s==='h2')return {focus(){}};const m=s.match(/name="contrastAnswer(\d+)"/);return m?{value:String(selected[+m[1]])}:null}};
  nodes.set(id,x);return x
 }
 const ctx=vm.createContext({ZOO_SPECIMENS:stations,ZOO_CONTRASTS:[pair,malformed],module:{exports:{}},crypto:webcrypto,localStorage:storage,URL,AbortSignal,Date,document:{getElementById:node},window:{},requestAnimationFrame(){},setTimeout,fetch:async(url,opts)=>{
  if(network==='offline')throw Error('network');
  if(url!=='/api/zoo-contrast')throw Error('unexpected route '+url);
  if(opts.method==='GET'){
   const scope=network==='wrong-scope'?'owner-other':owner;
   return {ok:true,json:async()=>({scope,history:network==='missing-ack'?[]:[...server.values()].filter(x=>x.scope===owner).map(x=>x.attempt)})};
  }
  const b=JSON.parse(opts.body);posts.push(b);assert.equal(b.scope,owner);
  const existing=server.get(b.id),attempt=existing?.attempt||{id:b.id,taskId:b.taskId,at:b.at,answers:b.answers,score:b.answers.reduce((n,x,i)=>n+Number(x===pair.questions[i].answer),0),total:b.answers.length};
  if(existing){assert.deepEqual(existing.attempt.answers,b.answers);assert.equal(existing.attempt.at,b.at)}
  server.set(b.id,{scope:owner,attempt});
  if(network==='commit-drop')throw Error('lost response');
  return {ok:true,json:async()=>({ok:true,id:b.id,scope:owner,attempt})}
 }});
 vm.runInContext(source,ctx);const api=ctx.module.exports;api.setContrastScope(owner);
 return {api,node,selected};
}
(async()=>{
 let {api,node,selected}=context();
 const p=api.contrastById.get(pair.id);
 assert.equal(api.contrastById.size,1,'malformed mask pair rejected');
 assert.equal(api.contrastGrade(p,[1,0]),2);assert.equal(api.contrastGrade(p,[0,0]),1);assert.equal(api.contrastGrade(p,[1,null]),null);assert.equal(api.contrastGrade(p,[1,5]),null);
 const pre=api.contrastImageMarkup(p,0,0,false,true),post=api.contrastImageMarkup(p,0,0,true,true);
 assert.match(pre,/Образец A, ракурс 1/);assert.match(pre,/data-contrast-masked/);assert.match(pre,/left:10%;top:20%;width:30%;height:40%/);
 assert.doesNotMatch(post,/data-contrast-masked|left:10%/);assert.doesNotMatch(pre,/SECRET/);
 assert.equal(api.contrastPhotoSets(p)[0].length,2);
 const credits=api.contrastCredits(p);assert.match(credits,/SECRET CREDIT A2/);assert.match(credits,/SECRET SCIENCE/);assert.match(credits,/CC BY 4/);
 api.renderContrastPair(p.id);
 let html=node('contrastBody').innerHTML;
 assert.match(html,/data-contrast-view="0:1"/);assert.match(html,/id="contrastForm"/);assert.doesNotMatch(html,/SECRET|Верный ответ|Последняя проверка/);
 fails=true;
 api.contrastSubmit();
 assert.equal(api.contrastHistory().length,0);assert.doesNotMatch(node('contrastBody').innerHTML,/SECRET/);assert.match(node('contrastSaveIssue').textContent,/Разбор не открыт/);
 fails=false;api.contrastSubmit();
 html=node('contrastBody').innerHTML;
 assert.match(html,/Последняя проверка: 1 \/ 2/);assert.match(html,/SECRET EXPLAIN 1/);assert.match(html,/SECRET CREDIT A2/);assert.match(html,/SECRET LATIN A/);
 assert.match(html,/<details class="contrastPhotoDetails">/);assert.doesNotMatch(html,/id="contrastForm"/);
 const a=api.contrastLatest(pair.id);assert.equal(a.pending,true);assert.equal(posts.length,0);assert.equal(api.pendingContrastCount(),1);
 await new Promise(r=>setImmediate(r)); // first automatic sync fails
 // Reload persistence: reveal only this actually durable event, unchanged ordinary session.
 ({api,node}=context());api.renderContrastPair(pair.id);assert.match(node('contrastBody').innerHTML,/Последняя проверка: 1 \/ 2/);assert.equal(api.contrastLatest(pair.id).id,a.id);
 assert.equal(fakeStorage.get('bioraid-zoology-v1:owner-A'),ordinary);
 // First network submission is durably committed but loses its response.
 network='commit-drop';await api.syncContrast();assert.equal(posts.length,1);assert.equal(posts[0].id,a.id);assert.equal(api.pendingContrastCount(),1);assert.equal(server.size,1);
 // Reload GET recovers the already-committed result without duplicate POST.
 ({api,node}=context());network='ok';await api.syncContrast();assert.equal(api.pendingContrastCount(),0);assert.equal(posts.length,1);assert.equal(api.contrastLatest(pair.id).id,a.id);
 assert.equal(api.contrastLatest(pair.id).score,1);
 // Repeat persists its blank draft independently; no old solution leaks before check.
 assert(api.saveContrastDraft(pair.id,[null,null],a.id));api.renderContrastPair(pair.id);
 assert.match(node('contrastBody').innerHTML,/id="contrastForm"/);assert.doesNotMatch(node('contrastBody').innerHTML,/SECRET/);
 ({api,node,selected}=context());api.renderContrastPair(pair.id);assert.doesNotMatch(node('contrastBody').innerHTML,/SECRET/);
 selected.splice(0,2,1,0);network='offline';api.contrastSubmit();const b=api.contrastLatest(pair.id);assert.notEqual(b.id,a.id);assert.equal(b.score,2);assert.match(node('contrastBody').innerHTML,/Последняя проверка: 2 \/ 2/);
 await new Promise(r=>setImmediate(r));
 // GET omits a previous committed ID; stable POST idempotently returns the exact same event.
 network='commit-drop';await api.syncContrast();assert.equal(posts.length,2);assert.equal(posts[1].id,b.id);assert.equal(api.pendingContrastCount(),1);
 network='missing-ack';({api,node}=context());await api.syncContrast();assert.equal(posts.length,3);assert.equal(posts[2].id,b.id);assert.equal(server.size,2);assert.equal(api.pendingContrastCount(),0);
 // Wrong account GET must block all POST and preserve user's pending state.
 network='offline';assert(api.saveContrastDraft(pair.id,[null,null],b.id));api.renderContrastPair(pair.id);api.contrastSubmit();const c=api.contrastLatest(pair.id);await new Promise(r=>setImmediate(r));assert.equal(c.pending,true);
 network='wrong-scope';await api.syncContrast();assert.equal(posts.length,3);assert.equal(api.pendingContrastCount(),1);
 const other=context('owner-other').api;assert.equal(other.contrastHistory().length,0);assert.equal(other.pendingContrastCount(),0);
 assert.equal(fakeStorage.get('bioraid-zoology-v1:owner-A'),ordinary);
 console.log('PASS contrast: multi-view + mask rejection, neutral A/B, local write before solution, reload and repeat, durable separate outbox, lost-response GET recovery, same-ID POST retry, cross-account refusal, unchanged ordinary session');
})().catch(e=>{console.error(e);process.exitCode=1});
