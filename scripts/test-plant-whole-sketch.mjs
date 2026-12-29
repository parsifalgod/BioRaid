import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
const a=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(a,h.indexOf(';\n',a))).tasks;
const bank=tasks.filter(q=>q.plantLab||/^botphoto\d+$/.test(q.id)),byId22=new Map(bank.map(q=>[q.id,q]));
const clip=h.slice(h.indexOf('const wholeSketchRefs98='),h.indexOf('function studyCase22('));
const refs=vm.runInNewContext(clip+'\nwholeSketchRefs98');assert.equal(Object.keys(refs).length,50);
assert.equal(new Set(Object.values(refs).map(x=>x.photo)).size,50);
for(const [id,r] of Object.entries(refs))assert.equal(byId22.get(id)?.photo?.id,r.photo);
const {pickWholeSketch98:pick,wholeSketchScore98:score}=vm.runInNewContext(clip+'\n({pickWholeSketch98,wholeSketchScore98})');
const history=new Set();assert.equal(score([0,2,2,0]),4);assert.equal(score([2,2,2,2]),8);assert.equal(score([0,0,0,0]),0);assert.equal(score([2,null,2,0]),null);assert.equal(score([1,1,1,1]),null);assert.equal(score([2,2,2]),null);
const first=pick(refs,bank,{},{},{},[],history);assert.equal(first,'anphoto06');
assert.notEqual(pick(refs,bank,{[first]:{}},{},{},[],history),first);
assert.notEqual(pick(refs,bank,{},{},{},[{[first]:{}}],history),first);
assert.notEqual(pick(refs,bank,{},{},{},[],new Set([first])),first);
const duplicate={id:'duplicate-h21',photo:{id:'h21'}};
assert.notEqual(pick(refs,[...bank,duplicate],{'duplicate-h21':{}},{},{},[],history),first);
assert.equal(pick(refs,bank,{'whole-sketch:anphoto07':{openedAt98:1}},{},{},[],history),'anphoto07','resumes hidden unfinished drawing');
assert.notEqual(pick(refs,bank,{'whole-sketch:anphoto06':{revealed98:true}},{},{},[],history),first);
assert.equal(pick(refs,bank,Object.fromEntries(Object.keys(refs).map(id=>[id,{}])),{},{},[],history),null,'no pretend blind fallback');
// Page wiring: review hidden until explicit hand drawing or paper action; saved score cannot inflate actual game marks.
let rendered='',viewTitle='',saveCount=0,afterEdit=null;
const elements=new Map(),obj=()=>({value:'',textContent:'',hidden:true,disabled:false,innerHTML:'',focus(){},scrollIntoView(){}});
const el=k=>{if(!elements.has(k))elements.set(k,obj());return elements.get(k)};
const marks=Array.from({length:4},(_,i)=>({...obj(),dataset:{sketchMark98:String(i)}}));
const obs=Array.from({length:12},(_,i)=>({...obj(),dataset:{sketchObs98:String(i)}}));
const studioState={drafts:{},done:{},attempts:{}},location={hash:''};
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ctx={studioState,plantLabCases:()=>bank,byId22,recallDrafts31:{},examHistoryList31:()=>[],exam28:()=>null,location,photoSrc31:()=>'/histo/photo.jpg',photoSize31:()=>'',zoomButton31:()=>'<button>Zoom</button>',photoCredit31:()=>'<small>CC-BY</small>',srcLink:(u,n)=>'<a href="'+u+'">'+n+'</a>',bxLink:(u,n)=>'<button data-hash="'+u+'">'+n+'</button>',sketchMarkup69:()=>'<canvas/>',bxPage:(title,desc,body)=>{viewTitle=title;rendered=body},save:()=>{saveCount++;return true},safe,$:el,$$:s=>s.includes('mark')?marks:obs,setupSketch69:(id,draft,fn)=>{afterEdit=fn},validSketch69:raw=>raw||[]};
const {wholeSketchPage98:page}=vm.runInNewContext(clip+'\n({wholeSketchPage98})',ctx);
page('');assert.equal(location.hash,'plant-draw-'+first);
page(first);assert.match(rendered,/<section id="sketchReview98" hidden>/);assert(!rendered.includes(refs[first].title));assert(!rendered.includes(refs[first].notes));assert(!rendered.includes(byId22.get(first).photo.url));
const draft=studioState.drafts['whole-sketch:'+first];assert(draft&&!draft.revealed98);
el('#sketchReveal98').onclick();assert(!draft.revealed98);assert.match(el('#sketchGate98').textContent,/Сначала/);
obs[0].value='unclear';obs[0].onchange();assert.equal(draft.observed98[0],'unclear');
el('#sketchPaper98').onclick();assert.equal(draft.revealed98,true);assert.equal(draft.paper98,true);assert.equal(el('#sketchReview98').hidden,false);assert(el('#sketchRef98').innerHTML.includes(refs[first].title));
marks.forEach((m,i)=>{m.value=i===0?'0':'2';m.onchange()});assert.equal(score(draft.rubric98),6);assert.match(el('#sketchScore98').textContent,/6 \/ 8/);assert.deepEqual(studioState.done,{});assert.deepEqual(studioState.attempts,{});
page('history');assert.equal(viewTitle,'Мои рисунки анатомии');assert(rendered.includes('Самооценка 6/8'));page(first);assert(!el('#sketchReview98').hidden);assert.equal(marks[0].value,'0');afterEdit();assert.equal(draft.rubric98,undefined);assert.equal(marks[0].value,'');
// Existing drawing codec and keyboard route: no fake score, a bounded normalized stroke persists, Escape cancels.
const sketchClip=h.slice(h.indexOf('const sketchColors69='),h.indexOf('// Blind outline practice'));
let callbacks={},events={},canvas={width:720,height:480,getContext:()=>new Proxy({}, {get:(_,p)=>()=>{},set:()=>true}),getBoundingClientRect:()=>({left:0,top:0,width:720,height:480}),setPointerCapture(){},addEventListener:(k,fn)=>events[k]=fn};
const cDraft={},state={drafts:{cDraft}},controls={'#plantSketch69':{querySelector:()=>canvas},'#sketchStatus69':obj(),'#sketchUndo69':obj(),'#sketchColor69':{value:'#18333c'},'#sketchExport69':obj()};
const draw=vm.runInNewContext(sketchClip+'\n({setupSketch69,decodeSketch69})',{btoa,atob,Blob,state,save:()=>true,$:k=>controls[k]});draw.setupSketch69('test',cDraft,()=>{});function key(key,extra={}){events.keydown({key,preventDefault(){},stopPropagation(){},...extra})}
events.focus();key(' ');key('ArrowRight');key('ArrowDown');key(' ');assert.equal(cDraft.sketch69.length,1);assert.deepEqual(Array.from(draw.decodeSketch69(cDraft.sketch69[0].path),x=>Array.from(x)),[[127,127],[131,127],[131,131]]);
key(' ');key('ArrowLeft');key('Escape');assert.equal(cDraft.sketch69.length,1,'cancelled unfinished stroke');
key(' ');key('ArrowUp');events.blur();assert.equal(cDraft.sketch69.length,2,'tab away commits the stroke');controls['#sketchUndo69'].onclick();assert.equal(cDraft.sketch69.length,1);
assert(saveCount>6);console.log('PASS 50 unique whole-section candidates, strict 0/2×4 rubric, unseen priority/photo duplicates, honest history/reveal gate, separate scores, keyboard drawing/undo.');

const newId='anblind200',newRef=refs[newId];assert.equal(newRef.specific.length,4);page(newId);assert(!rendered.includes(newRef.title));assert(!rendered.includes(newRef.specific[0].full));assert(!rendered.includes(byId22.get(newId).photo.author));assert(!rendered.includes(byId22.get(newId).photo.url));el('#sketchPaper98').onclick();assert(el('#sketchRef98').innerHTML.includes(newRef.title));assert(el('#sketchRef98').innerHTML.includes(newRef.specific[0].full));assert(el('#sketchRef98').innerHTML.includes(byId22.get(newId).photo.url));console.log('PASS new specimen-specific criteria, author and source hidden until saved reveal.');
const aud=JSON.parse(fs.readFileSync(new URL('../PLANT-WHOLE-ORIENTATION-WAVE22.json',import.meta.url),'utf8'));
assert.equal(aud.length,49);assert.equal(Object.values(refs).filter(r=>r.audit.strictTransverseEligible).length,34);assert.equal(Object.values(refs).filter(r=>r.audit.futureBlindEligible&&r.audit.orientation==='longitudinal').length,6);
assert.equal(Object.values(refs).filter(r=>r.audit.futureBlindEligible).length,40);
const used=Object.fromEntries(Object.keys(refs).filter(id=>refs[id].audit.futureBlindEligible).map(id=>[id,{}]));
assert.equal(pick(refs,bank,used,{},{},[],history),null,'supplementary fields cannot become new blind selection');
assert.equal(pick(refs,bank,{...used,'whole-sketch:anblind224':{openedAt98:1}},{},{},[],history),'anblind224','resume prior work even if excluded from fresh selection');
const panel={id:'known-panel',photo:{id:'h999',composite:true},compositeSourceIds:[refs[first].photo]};assert.notEqual(pick(refs,[...bank,panel],{'known-panel':{}},{},{},[],history),first,'seen composite constituent not falsely blind');
page('anblind224');assert(rendered.includes('Дополнительное поле'));assert(!rendered.includes('полного поперечного среза'));assert(!rendered.includes(refs.anblind224.audit.scale));el('#sketchPaper98').onclick();assert(el('#sketchRef98').innerHTML.includes('200 мкм'));assert(el('#sketchRef98').innerHTML.includes('На отображаемом кадре шкалы нет'));
console.log('PASS 50 source-audited fields: 34 strict transverse + 6 complete longitudinal, 10 supplementary only; prior drafts and scores retained, no false blind composite constituent.');

assert(refs.anblind251.audit.futureBlindEligible&&refs.anblind251.audit.strictTransverseEligible);assert.equal(refs.anblind251.photo,'h251');assert.match(refs.anblind251.audit.limits,/не определённость органа/);assert.match(refs.anblind251.specific[3].full,/не требуются точный вид, название органа/);assert.equal(refs.anblind251.specific.length,4);console.log('PASS one newly source-audited complete transverse profile, organ not assessed.');
