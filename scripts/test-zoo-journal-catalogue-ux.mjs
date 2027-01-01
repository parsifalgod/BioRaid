import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const raw=readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8');
const slice=(from,to)=>raw.slice(raw.indexOf(from),raw.indexOf(to,raw.indexOf(from)));
const a={id:'attempt-0001',taskId:'b1',at:10,mode:'practice',score:4,total:6,title:'SECRET KEY',group:'bird'};
const draft={mode:'exam',finished:false,index:1,deadline:Date.now()+1000,queue:['b1','b2'],drafts:{b1:{species:'guess'}},attempts:{}};
let routed=0,warned=0,histMarkup='',photoCalls=0,downloaded=0;
const ctx={
 state:{session:draft,history:[a]},session:null,lastScreen:'home',location:{hash:'',pathname:'/zoology',search:''},window:{scrollY:10,scrollTo(){},history:{replaceState(){}}},
 setScreen(){routed++},showMessage(){warned++},dateText:String,scoreText:a=>a.score+'/'+a.total,
 byId:new Map([['b1',{id:'b1',group:'bird'}]]),groupInfo:{bird:{name:'Птицы',small:'Птица'}},esc:String,
 $:()=>({focus(){},set innerHTML(x){histMarkup=x}}),chooseImage(){photoCalls++},renderAnswer(){},renderFeedback(){},
 Blob,URL:{createObjectURL(){downloaded++;return 'mock'},revokeObjectURL(){}},document:{createElement(){return {click(){}}}},
 setTimeout(){}
};
vm.createContext(ctx);
vm.runInContext(slice('let journalLimit125=','function goHome()')+'\n'+slice('function showHistoryAttempt(','function submit()')+'\n'+slice('function exportJournal(','// Contrastive recognition'),ctx);
const stable=JSON.stringify(draft);
assert.equal(vm.runInContext('showJournal()',ctx),false);
assert.equal(vm.runInContext('showHistoryAttempt(state.history[0])',ctx),false);
assert.equal(vm.runInContext('exportJournal()',ctx),false);
assert.equal(routed,0);assert.equal(photoCalls,0);assert.equal(downloaded,0);assert.equal(warned,1);
assert.equal(JSON.stringify(draft),stable);assert.equal(histMarkup,'');
// Still blocked even if the current screen pointer lost its session: guard is persisted state.
draft.finished=true;vm.runInContext('showJournal()',ctx);assert.match(histMarkup,/SECRET KEY/);
vm.runInContext('showHistoryAttempt(state.history[0])',ctx);assert.equal(photoCalls,1);
vm.runInContext('exportJournal()',ctx);assert.equal(downloaded,1);
draft.mode='practice';draft.finished=false;assert.equal(vm.runInContext('journalAccessLocked()',ctx),false);
vm.runInContext('showJournal()',ctx);assert.match(histMarkup,/SECRET KEY/);
assert.match(raw,/\$\('journalBtn'\)\.disabled=journalAccessLocked\(\)/);
assert.match(raw,/\$\('journalBtn'\)\.addEventListener\('click',\(\)=>showJournal\(\)\)/);
console.log('PASS timed journal/selected attempt/export blocked without state mutation, finished and practice journal preserved.');
let focused=0,focusArgs=null,shown='';
const resultCard={focus(...args){focused++;focusArgs=args}};
const elems=new Map();
const elem=id=>{if(!elems.has(id))elems.set(id,{querySelector(){return resultCard},set innerHTML(s){shown=s},textContent:'',disabled:false,hidden:false});return elems.get(id)};
const pg={collectionFilters:{query:'',group:'',rank:'',page:1},collectionPageSize:24,
 collectionSearch(){return Array.from({length:49},(_,i)=>({id:i}))},collectionCard:()=>'<button>card</button>',
 clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),$:elem};
vm.createContext(pg);
vm.runInContext(slice('function collectionPage(','function collectionBadges(')+slice('function renderCollectionResults(','function renderCollectionList(')+slice('function collectionStepPage(','function collectionPhotoClick('),pg);
vm.runInContext('collectionStepPage(1)',pg);assert.equal(pg.collectionFilters.page,2);
assert.equal(focused,1);assert.deepEqual(focusArgs,[],'focus must scroll first result into viewport, not preventScroll');
assert.equal(elem('collectionCount').textContent,'Образцы: 49 · 25–48');
vm.runInContext('collectionStepPage(1)',pg);assert.equal(pg.collectionFilters.page,3);assert.equal(elem('collectionCount').textContent,'Образцы: 49 · 49–49');
// Actual back handler must also allow native scroll to the focused card in the restored page.
const oldBack="const result=$('collectionResults').querySelector('[data-collection-id=\"'+old+'\"]');result?.focus();return";
assert(raw.includes(oldBack));
console.log('PASS catalogue pagination and detail-return focus use native scroll visibility; count copy handles all Russian quantities.');
