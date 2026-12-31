import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import assert from 'node:assert/strict';
const image={file:'test/a.jpg'};
const bird={id:'b1',group:'bird',name:'Большая синица',latin:'Parus major',order:'Воробьинообразные — Passeriformes',family:'Синицевые — Paridae',genus:'Синицы — Parus',species:'Большая синица — Parus major',images:[image],traits:[{label:'Чёрная голова',correct:true,explanation:'Признак'},{label:'Клюв как у утки',correct:false,explanation:'Не такой'}],features:[{label:'Дуплогнездник',correct:true},{label:'Полностью водная птица',correct:false}]};
const skull={id:'s1',group:'skull',name:'Обыкновенная лисица',latin:'Vulpes vulpes',acceptedNames:['Лисица','Лиса'],formula:{upper:[3,1,4,2],lower:[3,1,4,3]},formulaAlternatives:[{upper:[3,1,3,2],lower:[3,1,3,3]}],diet:'Хищное',dietOptions:['Растительноядное','Хищное'],images:[image]};
const amphibian={id:'a1',group:'amphibian',name:'Зелёные лягушки',latin:'Pelophylax',acceptedNames:['Зеленая лягушка','Pelophylax sp.'],images:[image]};
const ctx={ZOO_SPECIMENS:[bird,skull,amphibian],module:{exports:{}},crypto:webcrypto};vm.runInNewContext(readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8'),ctx);
const {grade,hasAnswer,norm,makeQueue,newZooQueue84,mixedZooQueue84,imageGeometry,imageAnchor,imageOffsets}=ctx.module.exports;
const keyBird={order:bird.order,family:bird.family,genus:bird.genus,species:bird.species,traits:[0],features:[0]};
let a=grade(bird,keyBird);assert.equal(a.total,6);assert.equal(a.score,6);assert.equal(a.results.every(x=>typeof x.correct==='boolean'),true);
assert.equal(grade(bird,{}).score,0,'blank must not score');
assert.equal(grade(bird,{...keyBird,traits:[0,1]}).score,5,'distractor spoils only its set');
assert.match(grade(bird,{...keyBird,traits:[0,1]}).results[4].explanation,/ошибка выбора/);
const canonical={animal:'лиса',diet:'Хищное',formula:[3,1,4,2,3,1,4,3]};a=grade(skull,canonical);assert.equal(a.total,10);assert.equal(a.score,10);
assert.equal(grade(skull,{...canonical,formula:[3,1,3,2,3,1,3,3]}).score,10,'accepted alternate whole formula');
assert.equal(grade(skull,{...canonical,formula:[3,1,4,2,3,1,3,3]}).score,9,'hybrid formula not accepted');
assert.equal(grade(skull,{}).score,0);
const noCanines={...skull,formula:{upper:[1,0,2,3],lower:[1,0,1,3]},formulaAlternatives:[]};assert.equal(grade(noCanines,{...canonical,formula:[1,'0',2,3,1,'',1,3]}).score,9,'blank is distinct from zero');
assert.equal(grade(amphibian,{animal:'ЗЕЛЕНАЯ ЛЯГУШКА'}).score,1);assert.equal(grade(amphibian,{animal:'Pelophylax sp.'}).score,1);assert.equal(grade(amphibian,{animal:'Жаба'}).score,0);
a=grade(amphibian,{},'exam','sampleRoundId');assert.equal(a.score,0);assert.equal(a.mode,'exam');assert.equal(a.roundId,'sampleRoundId');assert.match(a.id,/^[a-zA-Z0-9-]{10,80}$/);
assert.equal(hasAnswer({formula:['','','','','','','','']}),false);assert.equal(hasAnswer({formula:['0','','','','','','','']}),true);assert.equal(hasAnswer({traits:[0]}),true);
assert.equal(makeQueue('all','exam').length,3);assert.equal(makeQueue('bird','practice').length,1);assert.equal(makeQueue('all','practice',['s1']).length,1);
assert.equal(norm('  Ёж!  '),'еж');
assert.equal(newZooQueue84('bird',new Map()).length,1);assert.equal(newZooQueue84('bird',new Map([['b1',{score:6,total:6}]])).length,0);
assert.equal(new Set(mixedZooQueue84(new Map())).size,3);

console.log('Zoo UI: 4 taxonomy ranks, exact checkbox sets, 8 formula slots + complete variants, aliases, blank exam and round queue OK');

const g=imageGeometry(500,400,1000,250,1);assert.equal(g.iw,500);assert.equal(g.ih,125);const point=imageAnchor(g,0,0,300,200);const gt=imageGeometry(500,400,1000,250,2);const [x,y]=imageOffsets(gt,point,300,200);assert.equal(x,300);assert.equal(y,0);assert.equal(imageAnchor(gt,x,y,300,200)[0],point[0]);
const portrait=imageGeometry(400,500,250,1000,1);assert.equal(portrait.iw,125);assert.equal(portrait.ih,500);assert.equal(imageOffsets(portrait,[.5,.5],200,250)[0],0);console.log('Photo zoom anchors checked in landscape/portrait.');
const real=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json',import.meta.url),'utf8'));
const ctxReal={ZOO_SPECIMENS:real,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8'),ctxReal);
const recent=new Map(real.filter(q=>q.group==='bird').slice(0,5).map(q=>[q.id,{score:6,total:6}]));
const fresh=ctxReal.module.exports.newZooQueue84('bird',recent);assert.equal(fresh.length,10);assert(fresh.every(id=>!recent.has(id)));assert.equal(new Set(fresh).size,10);
const mixed=ctxReal.module.exports.mixedZooQueue84(recent);assert.equal(mixed.length,12);assert.equal(new Set(mixed).size,12);assert(mixed.every(id=>!recent.has(id)));
for(const group of ['bird','skull','amphibian'])assert.equal(mixed.filter(id=>real.find(q=>q.id===id).group===group).length,4);
console.log('PASS: real station bank, ten unseen per section and twelve balanced across groups, no repeats.');
const {grade:realGrade,photoMaskBoxes,speciesUncertainChoice}=ctxReal.module.exports;
for(const id of ['zoo-b106','zoo-b138','zoo-b02','zoo-b07','zoo-b107','zoo-b114','zoo-b122','zoo-b136','zoo-b20']){
 const b=real.find(q=>q.id===id);assert(b.speciesUncertain);
 const answers={order:b.order,family:b.family,genus:b.genus,species:speciesUncertainChoice,traits:b.traits.flatMap((x,i)=>x.correct?[i]:[]),features:b.features.flatMap((x,i)=>x.correct?[i]:[])};
 assert.equal(realGrade(b,answers).score,6);
 assert.equal(realGrade(b,{...answers,genus:'Неподходящий род'}).results[3].correct,false);
 assert.equal(realGrade(b,{...answers,species:b.species}).score,6);
}
assert.equal(grade(bird,{...keyBird,species:speciesUncertainChoice}).results[3].correct,false);
for(const id of ['amph-019','amph-023','zoo-b05']){
 const a=real.find(q=>q.id===id);const im=a.images[0];assert(im.masksBeforeAnswer.length);
 const g1=imageGeometry(600,300,1040,868,1),g4=imageGeometry(600,300,1040,868,4);
 const p1=photoMaskBoxes(im,false,g1),p4=photoMaskBoxes(im,false,g4);
 assert.equal(p1.length,im.masksBeforeAnswer.length);
 assert.equal(p4[0].width,p1[0].width*4);assert.equal(p4[0].height,p1[0].height*4);
 assert.equal(photoMaskBoxes(im,true,g4).length,0);
 assert(p4.every(p=>p.left>=g4.ox&&p.top>=g4.oy&&p.left+p.width<=g4.ox+g4.iw+.001&&p.top+p.height<=g4.oy+g4.ih+.001));
}
console.log('PASS: ambiguous species accepts honest genus-level identification, photograph label masks follow zoom and reveal only after checking.');
const goshawk=real.find(q=>q.id==='zoo-b142');
assert.equal(goshawk.latin,'Astur gentilis');
const oldAnswer={order:goshawk.order,family:goshawk.family,genus:'Ястребы — Accipiter',species:'Ястреб-тетеревятник — Accipiter gentilis',traits:goshawk.traits.flatMap((x,i)=>x.correct?[i]:[]),features:goshawk.features.flatMap((x,i)=>x.correct?[i]:[])};
assert.equal(realGrade(goshawk,oldAnswer).score,6);
assert.equal(ctxReal.module.exports.allDietChoices.length,6);
assert(ctxReal.module.exports.allDietChoices.includes('Питание кровью позвоночных')&&ctxReal.module.exports.allDietChoices.includes('Нектар и пыльца'));
console.log('PASS: modern goshawk catalogue taxonomy plus legacy synonyms; every skull uses the full six diet choices.');

for(const [id,genus] of [['amph-003','Bufo'],['amph-007','Lissotriton'],['amph-008','Triturus']]){const a=real.find(q=>q.id===id);assert.equal(realGrade(a,{animal:genus}).score,1);assert.equal(realGrade(a,{animal:'крокодил'}).score,0);assert.equal(realGrade(a,{animal:a.latin}).score,1);}
for(const q of real.filter(q=>!q.regionalSheet)){
 assert.equal(realGrade(q,{}).score,0,q.id+' blank');
 const choices=key=>q[key].flatMap((t,i)=>t.correct?[i]:[]);
 const answer=q.group==='bird'?{order:q.order,family:q.family,genus:q.genus,species:q.species,traits:choices('traits'),features:choices('features')}:q.group==='skull'?{animal:q.acceptedNames[0],diet:q.diet,formula:[...q.formula.upper,...q.formula.lower]}:{animal:q.acceptedNames[0]};
 const result=realGrade(q,answer);
 assert.equal(result.score,result.total,q.id+' canonical');
 if(q.group==='skull')for(const alt of q.formulaAlternatives||[]){
  const r=realGrade(q,{...answer,formula:[...alt.upper,...alt.lower]});
  assert.equal(r.score,r.total,q.id+' complete documented alternative');
 }
}
console.log('PASS: all ordinary station canonical keys and blank answers; complete dental variations remain accepted.');
const writtenWorksheet=real.find(q=>q.regionalSpecimen236);assert(writtenWorksheet&&writtenWorksheet.regionalSheet);assert.equal(realGrade(writtenWorksheet,{}).score,0);
const wKey={class236:'Птицы',order236:'Воробьинообразные',family236:'Воробьиные',genus236:'Воробьи',species236:'Полевой воробей',role236:'консумент',orders236:'1,2'};
assert.equal(realGrade(writtenWorksheet,wKey).score,9.5);
assert.equal(realGrade(writtenWorksheet,wKey).total,9.5);
assert.equal(realGrade(writtenWorksheet,wKey).manualMax236,6);
assert.ok(!ctxReal.module.exports.makeQueue('bird','practice').includes(writtenWorksheet.id));
assert.ok(ctxReal.module.exports.makeQueue('bird','exam',[writtenWorksheet.id]).includes(writtenWorksheet.id));
const kz=real.filter(q=>q.kuznetsovPack);
assert.equal(kz.length,645);assert(kz.some(q=>q.id==='amph-051'&&q.retired));assert(kz.some(q=>q.id==='amph-051-v252'&&!q.retired));assert(kz.some(q=>q.id==='skull-kuz-21'&&q.retired));assert(kz.some(q=>q.id==='skull-kuz-21-v250'&&!q.retired));assert(kz.some(q=>q.id==='skull-kuz-16'&&q.retired));assert(kz.some(q=>q.id==='skull-kuz-16-v250'&&!q.retired));assert(kz.some(q=>q.id==='zoo-b613'&&q.retired));assert(kz.some(q=>q.id==='zoo-b613-v249'&&!q.retired));assert(kz.some(q=>q.id==='skull-kuz-11'&&q.retired));assert(kz.some(q=>q.id==='skull-kuz-11-v246'&&!q.retired));assert.equal(kz.filter(q=>!q.retired).length,617);assert(kz.some(q=>q.id==='skull-kuz-91'&&q.retired));assert(kz.some(q=>q.id==='skull-kuz-91-v242'&&!q.retired));for(const id of ["skull-kuz-03-v217","skull-kuz-25-v217"])assert(kz.some(q=>q.id===id&&!q.retired));for(const n of [810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840,841,842,843,844,845,846,847,848,849,850,851,853,854,855,856,857,858,859,860,861,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882])assert(kz.some(q=>q.id==='zoo-b'+n));
for(const id of ['skull-33-v210','skull-36-v210','skull-37-v210','skull-27-v210','skull-31-v210'])assert(kz.some(q=>q.id===id&&!q.retired));
const kzLatest=new Map(kz.filter(q=>q.group==='bird').slice(0,2).map(q=>[q.id,{score:6,total:6}]));
const kzQueue=ctxReal.module.exports.mixedZooQueue84(kzLatest,kz);
assert.equal(kzQueue.length,12);assert(kzQueue.every(id=>kz.some(q=>q.id===id)));assert(kzQueue.every(id=>!kzLatest.has(id)));
for(const group of ['bird','skull','amphibian'])assert.equal(kzQueue.filter(id=>kz.find(q=>q.id===id).group===group).length,4);
console.log('PASS: new Kuznetsov practice round selects only verified extension stations with balanced groups and unseen priority.');

const retired=real.filter(q=>q.retired);
if(retired.length){const api=ctxReal.module.exports;for(const old of retired){let replacement=old;const seen=new Set();while(replacement.retired){assert(!seen.has(replacement.id));seen.add(replacement.id);const next=real.find(q=>q.revisionOf===replacement.id);assert(next&&next.group===replacement.group);replacement=next}assert(replacement&&!replacement.retired);assert(!api.makeQueue(old.group,'practice').includes(old.id));assert(!api.makeQueue('all','practice',[old.id,replacement.id]).includes(old.id));const saved={id:'archive-event-1',taskId:old.id,at:1,score:1,total:2};const snapshot=api.sanitizedLocal({history:[saved],pending:[saved.id],session:{mode:'practice',queue:[old.id,replacement.id],index:0,drafts:{},attempts:{}}});assert.equal(snapshot.history[0].taskId,old.id);assert.equal(snapshot.pending[0],saved.id);assert.equal(snapshot.session.queue[0],old.legacyRoundSafe?old.id:replacement.id);assert.equal(snapshot.session.queue.length,old.legacyRoundSafe?2:1);if(replacement.group==='bird'&&replacement.speciesUncertain){const a={order:replacement.order,family:replacement.family,genus:replacement.genus,species:speciesUncertainChoice,traits:replacement.traits.flatMap((x,i)=>x.correct?[i]:[]),features:replacement.features.flatMap((x,i)=>x.correct?[i]:[])};assert.equal(realGrade(replacement,a).score,6);const legacy={...a,species:old.species,traits:old.traits.flatMap((x,i)=>x.correct?[i]:[]),features:old.features.flatMap((x,i)=>x.correct?[i]:[])};assert.equal(realGrade(old,legacy).score,6);assert.equal(realGrade(old,{...legacy,species:speciesUncertainChoice}).score,old.speciesUncertain?6:5)}}console.log('PASS: retired stations excluded from new queues; original keys, submitted attempts and pending history preserved, new revised keys accepted.')}

const filtered=ctxReal.module.exports.filterRank(['Синицы — Parus','Вороны — Corvus','Лазоревки — Cyanistes'],'parus','Вороны — Corvus');assert.equal(filtered.length,2);assert(filtered.includes('Синицы — Parus')&&filtered.includes('Вороны — Corvus'));assert.equal(ctxReal.module.exports.filterRank(['Большая синица — Parus major','Большая ворона — Corvus'],'большая major','').length,1);console.log('PASS: independent taxonomy searches retain chosen values and match Latin/Russian terms.');

const wet=ctxReal.module.exports.wetAmphIds;assert(wet.length>=12);assert(wet.every(id=>real.find(q=>q.id===id).images.every(m=>m.specimen===true)));assert(!wet.includes('amph-084')&&!wet.includes('amph-087'));assert.equal(ctxReal.module.exports.makeQueue('amphibian','practice',wet).length,wet.length);console.log('PASS: wet-only practical mode excludes all comparative field photographs and preserved extinct/archived IDs.');

assert(wet.includes('amph-090')&&!wet.includes('amph-092'));assert(!ctxReal.module.exports.makeQueue('amphibian','exam',['amph-090']).length);console.log('PASS museum atlas retained in practice only, unconfirmed fluid excluded from wet-only filter.');

const displayOrders=new Set();for(const q of real.filter(q=>q.group==='bird'&&!q.retired&&!q.regionalSheet)){for(const key of ['traits','features']){const order=Array.from(ctxReal.module.exports.choiceOrder118(q.id,key,q[key].length));assert.deepEqual([...order].sort((a,b)=>a-b),q[key].map((_,i)=>i));assert.deepEqual(Array.from(ctxReal.module.exports.choiceOrder118(q.id,key,q[key].length)),order);if(key==='features')displayOrders.add(order.join(','))}}assert(displayOrders.size>8);
console.log('PASS stable visual shuffle preserves canonical checkbox indices and strengthens pattern resistance; safe archived active rounds retained.');
const familyLimited=real.find(q=>q.id==='zoo-b142-v2');assert(familyLimited.familyUncertain&&familyLimited.studyOnly);const qaFamily={order:familyLimited.order,family:familyLimited.family,genus:ctxReal.module.exports.genusUncertainChoice,species:speciesUncertainChoice,traits:familyLimited.traits.flatMap((x,i)=>x.correct?[i]:[]),features:familyLimited.features.flatMap((x,i)=>x.correct?[i]:[])};assert.equal(realGrade(familyLimited,qaFamily).score,6);assert(realGrade(familyLimited,{...qaFamily,family:'Воробьиные'}).score<6);assert(!ctxReal.module.exports.makeQueue('bird','exam',[familyLimited.id]).length);assert(ctxReal.module.exports.makeQueue('bird','practice',[familyLimited.id]).includes(familyLimited.id));const tax=real.find(q=>q.id==='zoo-b108-v2'),legacyTax=real.find(q=>q.id==='zoo-b108');assert.equal(tax.latin,'Nannus troglodytes');assert(legacyTax.retired&&legacyTax.latin==='Troglodytes troglodytes');const qaTax={order:tax.order,family:tax.family,genus:legacyTax.genus,species:legacyTax.species,traits:tax.traits.flatMap((x,i)=>x.correct?[i]:[]),features:tax.features.flatMap((x,i)=>x.correct?[i]:[])};assert.equal(realGrade(tax,qaTax).score,6);console.log('PASS family-only uncertainty needs correct family; restricted training excluded from blind exam; old scientific names remain aliases.');
assert(!ctxReal.module.exports.makeQueue('skull','exam',['skull-kuz-78']).length);assert(ctxReal.module.exports.makeQueue('skull','practice',['skull-kuz-78']).includes('skull-kuz-78'));console.log('PASS partial lower jaw available as explicitly instructional reference, excluded from blind control.');
for(const [id,diet] of [['skull-kuz-04-v2','Всеядное'],['skull-kuz-13-v2','Всеядное']]){const q=real.find(q=>q.id===id),old=real.find(x=>x.id===q.revisionOf);assert.equal(q.diet,diet);assert.notEqual(old.diet,q.diet);assert(old.retired);const a={animal:q.acceptedNames[0],formula:[...q.formula.upper,...q.formula.lower],diet};assert.equal(realGrade(q,a).score,10);assert.equal(realGrade(old,a).score,9)}
for(const id of ['12','13','17','23','24']){const q=real.find(q=>q.id==='skull-kuz-'+id+'-v2');assert(q.referenceAfterIdentity&&q.studyOnly&&q.identificationRank==='family');assert(!ctxReal.module.exports.makeQueue('skull','exam',[q.id]).length)}
const zooSrc=readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8');const seg=(a,b)=>zooSrc.slice(zooSrc.indexOf(a),zooSrc.indexOf(b,zooSrc.indexOf(a)+1));const panel={innerHTML:'',scrollIntoView(){}};const gatedQ=real.find(q=>q.id==='skull-kuz-13-v2'),draft={animal:'беличьи'};let saveFails=false;const zctx=vm.createContext({activeQ:gatedQ,session:{id:'qa',mode:'practice',index:0,queue:[gatedQ.id],attempts:{}},photoAtLeastOne:true,photoLoaded:true,readOnlyResult:null,localError:false,$:()=>panel,esc:String,renderAnimal:(q,d,disabled)=>disabled?'[LOCKED]':'[INPUT]',renderSkull:()=> '[FORMULA]',updateDentalNotation:()=>{},updateSubmit:()=>{},saveDraft:()=>{},currentDraft:()=>draft,saveLocal:()=>{zctx.localError=saveFails},showMessage:()=>{},showStationSaveIssue14:()=>{}});vm.runInContext(seg('function renderAnswer(','function showValue(')+seg('function submit(){','function move(')+'\nthis.view=renderAnswer;this.submitTest=submit;',zctx);zctx.view(gatedQ,draft,null);assert(!panel.innerHTML.includes(gatedQ.latin)&&!panel.innerHTML.includes('[FORMULA]'));assert.match(panel.innerHTML,/Зафиксировать определение/);saveFails=true;zctx.submitTest();assert(!draft.identityCommitted);assert(!panel.innerHTML.includes(gatedQ.latin));saveFails=false;zctx.submitTest();assert(draft.identityCommitted);assert(panel.innerHTML.includes('[LOCKED]')&&panel.innerHTML.includes('[FORMULA]')&&panel.innerHTML.includes(gatedQ.latin));console.log('PASS revised diet keys preserved historically; family diagnosis first, normative reference revealed only after durable commitment.');
// A completed sparse practice round never reveals or permits scoring a skipped specimen.
const raw124=readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8'),result124=raw124.slice(raw124.indexOf('function retryCurrentZoo40('),raw124.indexOf('let journalLimit125='));
let report124='',view124='';const session124={mode:'practice',finished:true,queue:['b1','s1'],attempts:{b1:{taskId:'b1',score:1,total:6}}},ctx124={session:session124,unique:v=>[...new Set(v)],byId:new Map([['b1',bird],['s1',skull]]),groupInfo:{bird:{name:'Птицы'},skull:{name:'Черепа'}},esc:String,scoreText:a=>a.score+'/'+a.total,setScreen:x=>view124=x,$:()=>({set innerHTML(x){report124=x}})};
vm.runInNewContext(result124+'\nshowResults()',ctx124);assert.equal(view124,'results');assert(report124.includes(bird.name));assert(!report124.includes(skull.name));assert.match(report124,/data-result-index="1" type="button" disabled/);assert.match(raw124,/if\(!session\|\|session.finished\|\|!activeQ\|\|!photoAtLeastOne\|\|session.mode===\'exam\'\&\&examSaveFailed14\)return/);assert.match(raw124,/if\(session.finished&&!session.attempts\[q.id\]\)return showResults/);console.log('PASS sparse practice finish masks skipped species and blocks attempts/results on finished round.');
const journal125=raw124.slice(raw124.indexOf('let journalLimit125='),raw124.indexOf('function goHome()'));let histMarkup='',lastScreen='home';const fakeHist=Array.from({length:135},(_,i)=>({id:'j'+i,taskId:'b1',at:1,score:1,total:6,title:'test'+i,group:'bird'}));const journalCtx={state:{history:fakeHist},location:{hash:'',pathname:'/zoology',search:''},window:{scrollY:10,scrollTo(){},history:{replaceState(){}}},lastScreen,setScreen(){},dateText:String,scoreText:a=>a.score+'/'+a.total,byId:new Map([['b1',bird]]),groupInfo:{bird:{name:'Птицы'}},esc:String,$:()=>({focus(){},set innerHTML(x){histMarkup=x}})};vm.runInNewContext(journal125+'\nshowJournal();',journalCtx);assert(histMarkup.includes('100 из 135'));assert(!histMarkup.includes('data-attempt="j134"'));assert(histMarkup.includes('journalMore125'));vm.runInNewContext('journalLimit125+=100; showJournal(true)',journalCtx);assert(histMarkup.includes('135 из 135'));assert(histMarkup.includes('data-attempt="j134"'));assert(!histMarkup.includes('journalMore125'));console.log('PASS zoo journal shows all 135 test attempts with bounded 100-record expansion.');
const b240v2=real.find(q=>q.id==='zoo-b240-v2'),b240legacy=real.find(q=>q.id==='zoo-b240');const falseFam='Paradoxornithidae';assert(b240legacy.retired&&b240legacy.rankAliases.family.includes(falseFam));assert(!b240v2.rankAliases.family.includes(falseFam));assert(!realGrade(b240v2,{family:falseFam}).results[1].correct);assert(realGrade(b240v2,{family:b240v2.family}).results[1].correct);console.log('PASS corrected long-tailed tit family, historical key retained in archive.');
const audit127=JSON.parse(readFileSync(new URL('../SKULL-AUDIT-WAVE13.json',import.meta.url),'utf8'));for(const m of audit127.versionedPatches){const old=real.find(q=>q.id===m.id),q=real.find(q=>q.id===m.newId);assert(old.retired&&old.legacyRoundSafe&&q.referenceAfterIdentity&&q.studyOnly);for(const [k,v] of Object.entries(m.guard))assert.deepEqual(old[k]??null,v);assert(!ctxReal.module.exports.makeQueue('skull','exam',[q.id]).length);if(q.retired){assert(!ctxReal.module.exports.makeQueue('skull','practice',[q.id]).length);const n=real.find(s=>s.id===q.supersededBy);assert(n&&!n.retired&&n.revisionOf===q.id&&ctxReal.module.exports.makeQueue('skull','practice',[n.id]).length)}else assert(ctxReal.module.exports.makeQueue('skull','practice',[q.id]).length);assert.equal(q.dietOptions.length,6)}const s32=real.find(q=>q.id==='skull-kuz-32-v2');assert(s32.formulaAlternatives.some(f=>f.lower.join(',')==='2,0,1,3'));const s69=real.find(q=>q.id==='skull-69-v2');assert(s69.traits.some(t=>t.label==='На фотографии можно непосредственно пересчитать нижние резцы'&&t.correct===false));assert.match(raw124,/q.identificationRank==='family'\?'семейства':'рода'/);console.log('PASS 17 versioned skull quality fixes: old field guards/keys and historical round support, new study-only rank, all six diet options, alternate whole formula.');
const audit131=JSON.parse(readFileSync(new URL('../SKULL-AUDIT-WAVE15.json',import.meta.url),'utf8'));for(const m of audit131.versionedPatches){const old=real.find(q=>q.id===m.id),q=real.find(q=>q.id===m.newId);assert(old.retired&&old.legacyRoundSafe&&q);for(const [k,v] of Object.entries(m.guard))assert.deepEqual(old[k]??null,v);assert.equal(q.dietOptions.length,6);if(q.identificationRank==='family'){assert(q.referenceAfterIdentity&&q.studyOnly);assert(!ctxReal.module.exports.makeQueue('skull','exam',[q.id]).length)}}for(const id of ['skull-18-v2','skull-52-v2','skull-kuz-80-v2']){const q=real.find(x=>x.id===id);assert(q.formulaAlternatives.length);for(const f of q.formulaAlternatives)assert.equal(realGrade(q,{animal:q.acceptedNames[0],diet:q.diet,formula:[...f.upper,...f.lower]}).score,10)}console.log('PASS 16 further archived/revised skulls: unchanged old guards and all documented complete dental alternatives accepted, family study restricted.');
const audit135=JSON.parse(readFileSync(new URL('../SKULL-AUDIT-WAVE19.json',import.meta.url),'utf8'));
for(const m of audit135.versionedPatches){
 const old=real.find(q=>q.id===m.id),q=real.find(q=>q.id===m.newId);
 assert(old.retired&&old.legacyRoundSafe&&q.referenceAfterIdentity&&q.studyOnly);
 for(const [k,v] of Object.entries(m.guard))assert.deepEqual(old[k]??null,v);
 assert.equal(q.dietOptions.length,6);assert(!ctxReal.module.exports.makeQueue('skull','exam',[q.id]).length);
 for(const alt of [q.formula,...(q.formulaAlternatives||[])]){const result=realGrade(q,{animal:q.acceptedNames[0],diet:q.diet,formula:[...alt.upper,...alt.lower]});assert.equal(result.score,result.total);}
}
const roe=real.find(q=>q.id==='skull-41-v2');assert(roe.formulaAlternatives.some(f=>2*[...f.upper,...f.lower].reduce((a,b)=>a+b,0)===34));
const audit153=JSON.parse(readFileSync(new URL('../SKULL-AUDIT-WAVE37.json',import.meta.url),'utf8'));
for(const m of audit135.safeClarifications){const q=real.find(q=>q.id===m.id);for(const [k,v] of Object.entries(m.set)){const next=audit153.sameKeyPatches.find(x=>x.id===m.id&&x.path.length===1&&x.path[0]===k);if(next){assert.deepEqual(next.old,v);assert.deepEqual(q[k],next.new)}else assert.deepEqual(q[k],v)}}
console.log('PASS 13 independently audited versioned skulls, 7 same-key clarifications and documented 34-tooth roe alternative; old round keys retained.');
for(const m of audit153.versionedPatches){const old=real.find(q=>q.id===m.id),q=real.find(q=>q.id===m.newId);assert(old.retired&&old.legacyRoundSafe&&q.identificationRank==='species');for(const [k,v] of Object.entries(m.guard))assert.deepEqual(old[k]??null,v);for(const formula of [q.formula,...(q.formulaAlternatives||[])]){const result=realGrade(q,{animal:q.acceptedNames[0],diet:q.diet,formula:[...formula.upper,...formula.lower]});assert.equal(result.score,result.total)}const answer={animal:old.latin.split(' ')[0],diet:old.diet,formula:[...old.formula.upper,...old.formula.lower]};assert.equal(realGrade(old,answer).score,realGrade(old,answer).total);assert(realGrade(q,answer).score<realGrade(q,answer).total);}
for(const m of ['BIRD-RANK-WAVE35.json','BIRD-RANK-WAVE36.json','BIRD-RANK-WAVE37.json','BIRD-RANK-WAVE38.json'].flatMap(f=>JSON.parse(readFileSync(new URL('../'+f,import.meta.url),'utf8')))){const old=real.find(q=>q.id===m.oldId),q=real.find(q=>q.id===m.newId);assert(old.retired&&old.legacyRoundSafe&&!q.retired&&!q.speciesUncertain);for(const k of ['order','family','genus','species','rankAliases','traits','features'])assert.deepEqual(old[k],m.oldSnapshot[k]);const ans={order:q.order,family:q.family,genus:q.genus,species:q.species,traits:q.traits.flatMap((x,i)=>x.correct?[i]:[]),features:q.features.flatMap((x,i)=>x.correct?[i]:[])};assert.equal(realGrade(q,ans).score,realGrade(q,ans).total);assert(realGrade(q,{...ans,species:'не определено'}).score<realGrade(q,ans).total);}
console.log('PASS ten strict rank promotions, archival old keys and full species scoring, 2 skull formula alternatives, unchanged history.');
