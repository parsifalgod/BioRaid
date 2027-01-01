import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+a.length);assert(i>=0&&j>i);return h.slice(i,j)};
const data=JSON.parse(clip('const data22=',';\n').slice('const data22='.length)),q=data.tasks.find(t=>t.id==='qualitycarbon27-01');assert(q?.drawAll&&q.networks);
const fn=[clip('const valences=','function standard(id)'),clip('function hydrogens(','function formula('),clip('const blankGraph=','let edit;'),clip('const graphNow=','function chemSay('),clip('function remember(){','function boardControls31('),clip('function changed(){','function chemAct('),clip('function setupBoard(){','// Контракты с однократным расчётом.'),clip('function knownCheckedChem247(','function nextRaid31('),clip('const net22=','function afterFlow22('),clip('function openSketch22(','function moduleArt3(')].join('\n');
const graph=(a=[],e=[])=>({a,e}),atom=(t,x,y)=>({t,x,y});
function fixture({exam=true,mode='draw',g=graph(),saved=true,saveOK=true,previous=false,thumbInvoker=false,thumbAfter=true}={}){
 const n={kind:'mol',id:1,mode,name:'legacy',g:structuredClone(g)},work22={fields:{},units:{},net:{nodes:[n],edges:[],next:2},checked:true,...(previous?{lastSubmission:'old-signature'}:{})},e={ids:[q.id],saved:saved?{[q.id]:true}:{},drafts:{[q.id]:work22}},out={dataset:{previous:'0'}},summaries=[{textContent:'Разбор'}];
 const messages=[],calls={save:0,nav:0,feedback:0,success:0,focus:[],panel:0,paint:0,setup:0,show:0},notices=[],listeners={};
 const d={returnValue:'',isConnected:true,addEventListener:(k,cb)=>listeners[k]=cb,showModal(){calls.show++}},svg={viewBox:{baseVal:{height:340}},getScreenCTM:()=>({inverse:()=>({})}),setPointerCapture(){},querySelector:()=>null,insertAdjacentHTML(){}},zFlow={insertAdjacentHTML(){}};
 const thumb={focus:()=>calls.focus.push('thumbnail')},button={focus:()=>calls.focus.push('button')};
 const nodes={'#zResponse':out,'#zSketch':d,'#zFlow':zFlow,'#mol':svg,'#zFlow .zThumb':thumbAfter?thumb:null,'#zFlow [data-st="sketch"]':button};
 const ctx=vm.createContext({edit:null,flowUI:{selected:1,tool:'select',undo:[]},case22:q,work22,examMode22:exam,
  document:{activeElement:{closest:s=>s==='.zThumb'&&thumbInvoker?{}:null}},$:k=>nodes[k],$$:()=>summaries,
  button22:()=>'',bxBtn:()=>'',boardControls31:()=>'',safe:String,setupBoard(){calls.setup++},paintBoard(){calls.paint++},chemSay:(msg='')=>messages.push(msg),save(){calls.save++;return saveOK},notify:m=>notices.push(m),
  signature28:(q,w)=>JSON.stringify([w.fields,w.units,q.networks?w.net:null]),studioState:{done:{[q.id]:true}},lastFeedback22:null,paintFieldFeedback28:()=>{},success22:()=>{calls.success++},exam28:()=>e,updateExamNav116:(arg,id)=>{assert.equal(arg,e);assert.equal(id,q.id);calls.nav++},showFeedback28:(task,prior)=>{assert.equal(task,q);assert.equal(prior,true);calls.feedback++;out.dataset.previous='1'},flowPanel(){calls.panel++},chemAct:k=>{throw Error('unexpected command '+k)},
  DOMPoint:class{constructor(x,y){this.x=x;this.y=y}matrixTransform(){return this}}
 });
 // Actual editor pointer handlers and change pathways; only DOM rendering/storage are mocked.
 vm.runInContext(fn+'\nthis.api={openSketch22,changed,flowTool,setupBoard,graphNow,signature28,knownCheckedChem247}',ctx);
 const api=ctx.api;api.openSketch22(n);assert.equal(calls.show,1);assert.equal(typeof svg.onpointerdown,'function');
 const tap=(x,y,target={})=>{const event={clientX:x,clientY:y,button:0,pointerId:1,target:{dataset:target}};svg.onpointerdown(event);svg.onpointerup(event)};
 const drag=(x,y,X,Y)=>{const event={clientX:x,clientY:y,button:0,pointerId:1,target:{dataset:{}}};svg.onpointerdown(event);svg.onpointerup({...event,clientX:X,clientY:Y})};
 const close=(value='')=>{d.returnValue=value;listeners.close()};
 return {ctx,api,n,work22,e,out,summaries,messages,calls,notices,tap,drag,close,d};
}
{
 const f=fixture({thumbInvoker:true});f.tap(80,80);assert.equal(f.n.g.a.length,1);assert.equal(f.e.saved[q.id],undefined,'atomic edit invalidates previously ready exam');assert.equal(f.calls.nav,1);assert.equal(f.calls.save,1);assert(!f.work22.checked);assert.equal(f.ctx.flowUI.undo.length,1);
 f.drag(80,80,150,80);assert.equal(f.n.g.a.length,2);assert.equal(f.n.g.e.length,1);assert.equal(f.calls.save,2);assert.equal(f.ctx.flowUI.undo.length,1,'whole map undo keeps first pre-edit snapshot');
 f.api.flowTool('undo');assert.equal(f.n.g.a.length,1);assert.equal(f.calls.save,3,'molecular undo saves and follows normal draft invalidation');assert.equal(f.e.saved[q.id],undefined);f.close('done');assert.deepEqual(f.calls.focus,['thumbnail']);assert.equal(f.calls.save,3);
}
{
 const f=fixture({g:graph([atom('O',100,100),atom('C',50,100),atom('C',150,100)],[[0,1,1],[0,2,1]])});
 f.drag(100,100,100,160);assert.match(f.messages.at(-1),/Превышена валентность/);assert.equal(f.n.g.a.length,3);assert.equal(f.n.g.e.length,2);assert.equal(f.e.saved[q.id],true,'rejected pointer operation is not an edit');assert.equal(f.calls.save,0);f.close();assert.equal(f.calls.save,0);assert.deepEqual(f.calls.focus,['button']);
}
{
 const f=fixture({saveOK:false});f.tap(80,80);assert.equal(f.e.saved[q.id],undefined);assert.equal(f.calls.save,1);assert.match(f.notices.at(-1),/Не удалось сохранить черновик/);assert.match(f.messages.at(-1),/Не удалось сохранить рисунок/,'failure is visible inside modal as before');
}
{
 const f=fixture({exam:false,previous:true});f.tap(80,80);assert.equal(f.calls.feedback,1,'practice review explicitly becomes previous feedback');assert.equal(f.out.dataset.previous,'1');assert.equal(f.summaries[0].textContent,'Разбор по последней проверке');assert.equal(f.calls.save,1);assert.equal(f.calls.nav,0);f.tap(150,80);assert.equal(f.calls.feedback,1,'already previous feedback not replaced again');assert.equal(f.calls.save,2);
}
{
 const f=fixture({mode:'name',g:graph([atom('C',80,80)]),thumbInvoker:true,thumbAfter:false});f.close();assert.equal(f.n.mode,'name','escape without edits does not activate hidden drawing');assert.equal(f.e.saved[q.id],true);assert.equal(f.calls.save,0);assert.deepEqual(f.calls.focus,['button'],'missing former thumbnail falls back to actual visible sketch button');
}
{
 const f=fixture({mode:'name',g:graph([atom('C',80,80)])});f.close('done');assert.equal(f.n.mode,'draw','explicit Done activates preexisting hidden drawing');assert.equal(f.e.saved[q.id],undefined);assert.equal(f.calls.save,1);assert.deepEqual(f.calls.focus,['button']);
}
{
 const f=fixture();f.ctx.edit={flow:null,draft:{steps:[graph([atom('C',80,80)])],idx:0},element:'C',tool:'atom',from:-1,undo:[]};f.api.changed();assert.equal(f.calls.save,1);assert.equal(f.calls.nav,0);assert.equal(f.e.saved[q.id],true,'standalone legacy drawing stays separate');
}
{
 const f=fixture({thumbInvoker:true});f.d.isConnected=false;f.close('done');assert.equal(f.calls.panel,0);assert.equal(f.calls.focus.length,0,'navigation removed dialog; no stale focus restoration');
}

{
 const g=graph([atom('C',80,80),atom('C',150,80),atom('O',230,80)],[[0,1,1],[1,2,1]]);
 const f=fixture({g}),old=JSON.stringify(f.n.g);
 // Exact no-op: same element touch, reassert same bond by two taps or edge tap, exact move.
 f.tap(80,80);assert.equal(JSON.stringify(f.n.g),old);assert.equal(f.calls.save,0);
 f.ctx.edit.tool='bond';f.ctx.edit.bond=1;f.tap(80,80);f.tap(150,80);assert.equal(JSON.stringify(f.n.g),old);assert.equal(f.calls.save,0);
 f.tap(110,80,{edge:'0'});assert.equal(JSON.stringify(f.n.g),old);assert.equal(f.calls.save,0);
 f.ctx.edit.tool='move';f.tap(80,80);f.tap(88,85);assert.equal(JSON.stringify(f.n.g),old);assert.equal(f.calls.save,0);
 // Bond mode requires a second existing atom; blank tap must not invent one.
 f.ctx.edit.tool='bond';f.tap(80,80);f.tap(80,160);assert.match(f.messages.at(-1),/второй существующий атом/);assert.equal(JSON.stringify(f.n.g),old);assert.equal(f.calls.save,0);
 // No mutation preserves readiness, prior checked state, and undo stack.
 assert.equal(f.e.saved[q.id],true);assert.equal(f.work22.checked,true);assert.equal(f.ctx.edit.undo.length,0);assert.equal(f.ctx.flowUI.undo.length,0);
 // Existing intended drag-to-create still works, actual graph change invalidates.
 f.ctx.edit.tool='atom';f.ctx.edit.element='N';f.drag(80,80,80,160);assert.equal(f.n.g.a.length,4);assert.equal(f.n.g.e.length,3);assert.equal(f.calls.save,1);assert.equal(f.e.saved[q.id],undefined);assert.equal(f.work22.checked,false);
}
{
 const f=fixture({g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});
 f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);
 assert.equal(f.n.g.e[0][2],2,'real change of bond order remains accepted');assert.equal(f.calls.save,1);assert.equal(f.e.saved[q.id],undefined);
}

// Fresh exact prior proof: current draft was checked, and its exact submitted signature is known.
{
 const f=fixture({exam:false,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});
 f.work22.lastSubmission=f.api.signature28(q,f.work22);const prior=f.work22.lastSubmission;
 f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);
 assert.equal(f.work22.checked,false);assert.equal(f.work22.lastSubmission,prior);
 f.api.flowTool('undo');
 assert.equal(f.work22.checked,true);assert.equal(f.api.signature28(q,f.work22),prior);assert.equal(f.work22.lastSubmission,prior);
 assert.equal(f.calls.save,2);assert.equal(f.calls.success,1);
}
{
 const f=fixture({exam:true,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});
 const prior=f.api.signature28(q,f.work22);f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);
 assert.equal(f.e.saved[q.id],undefined);f.api.flowTool('undo');
 assert.equal(f.e.saved[q.id],true);assert.equal(f.api.signature28(q,f.work22),prior);assert.equal(f.calls.save,2);assert.equal(f.calls.nav,2);
}
{
 const f=fixture({exam:false,previous:true,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});
 // Historical unknown signature is not proof: no fake checked result.
 f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);f.api.flowTool('undo');assert.equal(f.work22.checked,false);assert.equal(f.calls.success,0);
}
{
 const f=fixture({exam:false,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});f.work22.lastSubmission=f.api.signature28(q,f.work22);
 f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);f.work22.lastSubmission='intervening-latest-submission';f.api.flowTool('undo');assert.equal(f.work22.checked,false);assert.equal(f.calls.success,0);
}
{
 const f=fixture({exam:true,saveOK:false,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);f.api.flowTool('undo');assert.equal(f.e.saved[q.id],undefined);assert.equal(f.work22.checked,false);assert(f.notices.some(s=>s.includes('Не удалось сохранить')));
}

{
 const f=fixture({exam:false,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});
 const total=(q.fields||[]).length+1;f.work22.lastSubmission=f.api.signature28(q,f.work22);f.work22.lastGrade={total,correct:total};f.work22.checked=false; // persisted valid proof, no transient checked flag
 assert(f.api.knownCheckedChem247(q,f.work22));assert(!f.api.knownCheckedChem247({...q,legacyAmbiguous132:true},f.work22));f.ctx.studioState.done[q.id]=false;assert(!f.api.knownCheckedChem247(q,f.work22));f.ctx.studioState.done[q.id]=true;
 f.ctx.edit.tool='bond';f.ctx.edit.bond=2;f.tap(80,80);f.tap(150,80);assert.equal(f.work22.checked,false);
 f.api.flowTool('undo');assert.equal(f.work22.checked,true);assert.equal(f.calls.success,1);assert.equal(f.calls.save,2);
}
{
 const f=fixture({exam:false,g:graph([atom('C',80,80),atom('C',150,80)],[[0,1,1]])});const total=(q.fields||[]).length+1;f.work22.checked=false;f.work22.lastSubmission=f.api.signature28(q,f.work22);f.work22.lastGrade={total,correct:total-1};
 assert(!f.api.knownCheckedChem247(q,f.work22));f.work22.lastGrade={total:total+1,correct:total+1};assert(!f.api.knownCheckedChem247(q,f.work22));f.work22.lastGrade={total,correct:total};f.work22.fields['0']='changed';assert(!f.api.knownCheckedChem247(q,f.work22));
}
console.log('PASS exact stored graded signature or transient pre-edit proof restores checked and exam-ready without grading, refuses stale/intervening/failed-save/wrong-grade proof, genuine edits still invalidate.');
