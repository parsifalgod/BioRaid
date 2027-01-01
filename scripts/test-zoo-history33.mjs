import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {mockDB} from './mock-db.mjs';import site from '../worker/index.js';
const db=mockDB(),origin='https://bio-history.test',owner='qa-history-owner',other='qa-history-other';
const request=async(path,{id=owner,body}={})=>{const headers={};if(id)headers['oai-authenticated-user-id']=id;if(body){headers.Origin=origin;headers['Content-Type']='application/json'}return site.fetch(new Request(origin+path,{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined}),{DB:db})};
await request('/api/register',{body:{name:'History QA'}});await request('/api/register',{id:other,body:{name:'Other QA'}});
const q=JSON.parse(fs.readFileSync(new URL('../source/zoo-specimens.json',import.meta.url),'utf8'))[0],base=Date.now()-1000000,oldId='zoo-old-precise-event-33';
const old={id:oldId,taskId:q.id,group:q.group,mode:'practice',at:base,answers:{animal:'old wrong answer'},score:0,total:1,results:[{label:'Признак',answer:'old wrong answer',expected:'old saved key',correct:false,explanation:'old saved explanation'}]};
assert.equal((await request('/api/zoo-progress',{body:old})).status,200);
for(let i=0;i<202;i++){const newer={...old,id:'zoo-history-new-'+String(i).padStart(4,'0'),at:base+1000+i,answers:{animal:'new wrong answer'},results:[{...old.results[0],answer:'new wrong answer'}]};assert.equal((await request('/api/zoo-progress',{body:newer})).status,200)}
const bounded=await(await request('/api/zoo-progress')).json();assert.equal(bounded.history.length,200);assert(!bounded.history.some(x=>x.id===oldId),'old same-specimen attempt absent normal recent feed');
const snapshot=await(await request('/api/bootstrap')).json(),count=db.raw.prepare('SELECT COUNT(*) AS n FROM attempts').get().n;
const endpoint='/api/zoo-progress?attempt_id='+encodeURIComponent(oldId),response=await request(endpoint);assert.equal(response.status,200);const exact=await response.json();assert.equal(exact.scope,owner);assert.deepEqual(exact.attempt,{...old,title:q.name});assert.equal(exact.attempt.results[0].expected,'old saved key');assert.equal(db.raw.prepare('SELECT COUNT(*) AS n FROM attempts').get().n,count);assert.deepEqual(await(await request('/api/bootstrap')).json(),snapshot);
const wrong=await request(endpoint,{id:other}),missing=await request('/api/zoo-progress?attempt_id=zoo-not-found-event-33'),invalid=await request('/api/zoo-progress?attempt_id=bad');assert.equal(wrong.status,404);assert.equal(missing.status,404);assert.equal(invalid.status,404);const denial=await wrong.json();assert.deepEqual(await missing.json(),denial);assert.deepEqual(await invalid.json(),denial);assert.equal((await request(endpoint,{id:null})).status,401);
const latest=(await(await request('/api/progress')).json()).learning.latestWrong.find(x=>x.mode==='zoology');assert.equal(latest.attemptId,'zoo-history-new-0201');assert.equal(latest.taskId,q.id);
// An ID of a different mode must not open even when owned; deleted and not-owned remain indistinguishable.
db.raw.prepare('INSERT INTO attempts(user_id,event_id,at,mode,task_id,topic,correct,detail) VALUES(?,?,?,?,?,?,?,?)').run(owner,'other-mode-event-33',base,'practice','dna1','test',0,JSON.stringify({id:'other-mode-event-33',zoo:{...old,id:'other-mode-event-33'}}));
const otherMode=await request('/api/zoo-progress?attempt_id=other-mode-event-33');assert.equal(otherMode.status,404);assert.deepEqual(await otherMode.json(),denial);
db.raw.prepare('DELETE FROM attempts WHERE user_id=? AND event_id=?').run(owner,oldId);const deleted=await request(endpoint);assert.equal(deleted.status,404);assert.deepEqual(await deleted.json(),denial);
console.log('PASS real Worker + SQLite: exact 203rd-old record beyond bounded feed, same saved answers/key, owner only, no writes, absent/deleted/foreign/mode-invalid identical 404, unauthenticated 401, latest wrong exact ID.');
const src=fs.readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8'),clip=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i);return s.slice(i,j)};
const code=clip(src,'let journalLimit125=','function goHome()')+'\n'+clip(src,'function showHistoryAttempt(','function submit()');
function fixture({history=[],mode='practice',locked=false,hash='#attempt-'+oldId,remote=null,scope=owner}={}){
 const calls={requests:[],renders:[],warnings:[],focus:[],routes:[]},state={history,session:{mode,finished:!locked,queue:[q.id],index:0,drafts:{[q.id]:{animal:'active draft'}},attempts:{}}},location={pathname:'/zoology',search:'',hash},nodes=new Map();let ctx;
 const rowNodes=()=>[...String(node('journal').innerHTML||'').matchAll(/data-attempt="([^"]+)"/g)].map(m=>({dataset:{attempt:m[1]},focus(){calls.focus.push(m[1])}}));
 function node(id){if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,innerHTML:'',focus(){calls.focus.push(id)},querySelectorAll:s=>s==='[data-attempt]'?rowNodes():[]});return nodes.get(id)}
 ctx=vm.createContext({state,session:state.session,lastScreen:'home',scope,location,window:{scrollY:10,scrollTo(){},history:{replaceState(a,b,url){location.hash=new URL(url,origin).hash}}},byId:new Map([[q.id,q]]),groupInfo:{[q.group]:{small:'Группа',name:'Группа'}},dateText:String,scoreText:a=>a.score+'/'+a.total,esc:String,$:node,
  setScreen(id){ctx.lastScreen=id;calls.routes.push(id)},showMessage:m=>calls.warnings.push(m),chooseImage(){},renderAnswer(q,answers,a){calls.renders.push({id:a.id,answers,key:a.results?.[0]?.expected})},renderFeedback(){},request:async url=>{calls.requests.push(url);return typeof remote==='function'?remote():remote},saveLocal(){throw Error('history read must not save')}
 });
 vm.runInContext(code+'\nthis.api={openHistoryLink33,showHistoryAttempt,showJournal,journalAccessLocked,historyHash33}',ctx);return {ctx,api:ctx.api,calls,state,location,node};
}
{
 const f=fixture({remote:{scope:owner,attempt:old}}),prior=JSON.stringify(f.state);assert.equal(await f.api.openHistoryLink33(oldId),true);assert.deepEqual(f.calls.requests,[endpoint]);assert.deepEqual(f.calls.renders,[{id:oldId,answers:old.answers,key:'old saved key'}]);assert.equal(f.location.hash,'#attempt-'+oldId);assert.equal(f.ctx.session,null);assert.equal(JSON.stringify(f.state),prior);assert.equal(f.state.history.length,0,'older exact read does not alter current local history');f.api.showJournal();assert.equal(f.location.hash,'');assert.equal(JSON.stringify(f.state),prior);
}
{
 const f=fixture({history:[old]}),prior=JSON.stringify(f.state);assert.equal(await f.api.openHistoryLink33(oldId),true);assert.equal(f.calls.requests.length,0);assert.equal(JSON.stringify(f.state),prior);
}
{
 const f=fixture({mode:'exam',locked:true,remote:{scope:owner,attempt:old}}),prior=JSON.stringify(f.state);assert.equal(await f.api.openHistoryLink33(oldId),false);assert.equal(f.calls.requests.length,0);assert.equal(f.calls.renders.length,0);assert.equal(f.location.hash,'');assert.equal(JSON.stringify(f.state),prior);
}
{
 let resolve;const f=fixture({remote:()=>new Promise(r=>resolve=r)});const pending=f.api.openHistoryLink33(oldId);f.state.session.mode='exam';f.state.session.finished=false;resolve({scope:owner,attempt:old});assert.equal(await pending,false);assert.equal(f.calls.requests.length,1);assert.equal(f.calls.renders.length,0,'exam started during request blocks reveal');
}
for(const remote of [{scope:other,attempt:old},{scope:owner,attempt:{...old,id:'not-requested-event-33'}},()=>{throw Error('404')}]){const f=fixture({remote});assert.equal(await f.api.openHistoryLink33(oldId),false);assert.equal(f.calls.renders.length,0);assert.equal(f.calls.warnings.length,1);assert.equal(f.location.hash,'')}
{
 let resolve;const f=fixture({remote:()=>new Promise(r=>resolve=r)});const pending=f.api.openHistoryLink33(oldId);f.ctx.lastScreen='station';f.location.hash='#'+q.id;resolve({scope:owner,attempt:old});assert.equal(await pending,false);assert.equal(f.calls.renders.length,0,'new navigation not interrupted by stale request');assert.equal(f.location.hash,'#'+q.id);
}
{
 const history=Array.from({length:200},(_,i)=>({...old,id:'zoo-journal-row-'+String(i).padStart(4,'0')})),target=history[199];const f=fixture({history,hash:''});f.api.showJournal();vm.runInContext('journalLimit125=200;showJournal(true)',f.ctx);assert.equal(f.api.showHistoryAttempt(target),true);assert.equal(f.location.hash,'#attempt-'+target.id);f.state.history.unshift({...old,id:'zoo-recent-new-row-33'});f.api.showJournal();assert.equal(f.calls.focus.at(-1),target.id,'back restores exact mobile row even if it moved across batch boundary');assert.match(f.node('journal').innerHTML,/zoo-journal-row-0199/);assert.equal(f.location.hash,'');
}
console.log('PASS actual zoo routing: local/exact remote read, no writes/round replacement, exam before+after guard, scope/id/missing rejection, stale navigation ignored, stable archive hash and back focus at 200-row boundary.');
const page=fs.readFileSync(new URL('../dashboard.html',import.meta.url),'utf8');function el(tag,text,cls){return {tag,text,cls,children:[],style:{},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x}}}const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,el('div'));return nodes.get(id)};
const dash=vm.runInNewContext(clip(page,'function zooAttemptLink33(','function catalogHref(')+clip(page,'function textValue(','function attemptQuery(')+'\n({learningData,attemptCard,zooAttemptLink33})',{el,$:node,fmt:String,pct:()=>'',modes:{zoology:'Зоопрактикум'},taskHistory(){},document:{createTextNode:text=>({text})}});
const card=dash.attemptCard({id:oldId,taskId:q.id,mode:'zoology',title:'old',at:base,answer:[],correct:false});assert(card.children.some(x=>x.href==='/zoology#attempt-'+oldId&&x.text.includes('этой попытки')));assert.equal(dash.zooAttemptLink33('bad'),null);
dash.learningData({firstCorrect:0,distinct:1,corrected:0,unresolved:1,days:[],topics:[],latestWrong:[{mode:'zoology',taskId:q.id,attemptId:oldId,title:'old',topic:'zoo',at:base}]});const actions=node('latestWrong').children[0].children.at(-1);assert(actions.children.some(x=>x.href==='/zoology#attempt-'+oldId));assert(actions.children.some(x=>x.href==='/zoology#'+q.id),'distinct retry route stays available');
console.log('PASS dashboard arbitrary attempt and latest wrong link exact event ID, not taxon; retry remains separate.');
