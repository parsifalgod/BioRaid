const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const h=fs.readFileSync(process.argv[2]||path.join(__dirname,'../worker/zoo-ui.js'),'utf8');
const stations=JSON.parse(fs.readFileSync(process.argv[3]||path.join(__dirname,'../source/zoo-specimens.json'),'utf8'));
const history=Object.fromEntries([[stations[0].id,{historicalName:'Palaeotaxon distinctus',modernName:stations[0].latin,page:999,scope:'genus-only',note:'Исторический концепт не равен диагнозу.'}]]);
let storageWrites=0,fetches=0;
const ctx={ZOO_SPECIMENS:stations,ZOO_HISTORICAL:history,module:{exports:{}},URL,localStorage:{setItem(){storageWrites++;throw Error('read-only test')}},fetch(){fetches++;throw Error('read-only test')}};
vm.runInNewContext(h,ctx);const api=ctx.module.exports;
const active=stations.filter(q=>!q.retired),all=api.collectionSearch();assert.equal(all.length,active.length);
assert.equal(new Set(all.map(q=>q.id)).size,all.length);assert(!all.some(q=>q.retired));
const pages=api.collectionPage(all,1).pages;
assert.equal(pages,Math.ceil(active.length/24));assert.equal(api.collectionPage(all,1).rows.length,24);
const ids=[];for(let p=1;p<=pages;p++){const rows=api.collectionPage(all,p).rows;assert(rows.length<=24);ids.push(...rows.map(q=>q.id))}
assert.equal(ids.length,active.length);assert.equal(new Set(ids).size,active.length);
assert.equal(api.collectionPage(all,0).page,1);assert.equal(api.collectionPage(all,9999).page,pages);assert.equal(api.collectionPage([],999).page,1);assert.equal(api.collectionPage([],1).rows.length,0);
for(const group of ['bird','skull','amphibian']){
 assert.equal(api.collectionSearch('',group).length,active.filter(q=>q.group===group).length);
 assert(api.collectionSearch('',group).every(q=>q.group===group));
}
for(const rank of ['species','genus','family','order','unknown'])assert.equal(api.collectionSearch('','',rank).length,active.filter(q=>api.collectionRank(q)===rank).length);
assert.equal(api.collectionSearch('','','study').length,active.filter(q=>api.collectionStudy(q)).length);
const bird=active.find(q=>q.id==='zoo-b01'),skull=active.find(q=>q.group==='skull'&&q.formula),amph=active.find(q=>q.group==='amphibian'&&q.identificationRank==='order'),uncertain=active.find(q=>q.group==='bird'&&q.familyUncertain);
assert(api.collectionSearch('PARUS MAJOR','bird').some(q=>q.id===bird.id));assert(api.collectionSearch('большая синица','bird').some(q=>q.id===bird.id));
assert(api.collectionSearch('paridae','bird').some(q=>q.id===bird.id));assert(api.collectionSearch('passeriformes','bird').some(q=>q.id===bird.id));
assert(api.collectionSearch('gymnophiona','amphibian','order').some(q=>q.id===amph.id));assert.equal(api.collectionRank(uncertain),'family');
assert(api.collectionSearch('Palaeotaxon distinctus').some(q=>q.id===stations[0].id));assert.equal(api.collectionSearch('невозможный-поиск-123456').length,0);
const retired=stations.find(q=>q.retired);assert(!api.collectionSearch(retired.id).some(q=>q.id===retired.id));
const birdHtml=api.collectionDetailMarkup(bird),skullHtml=api.collectionDetailMarkup(skull),amphHtml=api.collectionDetailMarkup(amph);
assert.match(birdHtml,/Каталожная систематика/);assert.match(birdHtml,/Palaeotaxon distinctus/);assert.match(birdHtml,/999/);assert.match(birdHtml,/историческая запись/i);assert.match(birdHtml,/Источники и лицензии/);assert.match(birdHtml,/проверка|БЕЗ ОЦЕНКИ/i);assert.match(birdHtml,/collectionZoomRange/);assert.match(birdHtml,/collectionFullScreen/);
assert.doesNotMatch(skullHtml,/Каталожная систематика/);assert.match(skullHtml,/Зубная формула эталонного таксона/);assert.match(skullHtml,/не утверждение, что все зубы видны/);assert.match(skullHtml,/collectionZoomBox/);
assert.match(amphHtml,/Границы определения/);assert.match(amphHtml,/только до отряда/);assert.doesNotMatch(api.collectionDetailMarkup(uncertain),/предусмотрено определение до вида/);
for(const q of active){
 const card=api.collectionCard(q),detail=api.collectionDetailMarkup(q);
 assert(card.includes(q.id));assert(card.includes('loading="lazy"'));assert(detail.includes('collectionPhoto'));assert(detail.includes('БЕЗ ОЦЕНКИ'));assert(!detail.includes('id="submitAnswer"'));assert(!detail.includes('id="nextStation"'));assert(!detail.includes('id="finishBtn"'));
 if(q.group==='skull')assert(!detail.includes('Каталожная систематика'));
}
assert.equal(storageWrites,0);assert.equal(fetches,0);
const noHistory={ZOO_SPECIMENS:stations,module:{exports:{}},URL};vm.runInNewContext(h,noHistory);assert.equal(noHistory.module.exports.collectionSearch().length,active.length);assert(!noHistory.module.exports.collectionDetailMarkup(bird).includes('Palaeotaxon distinctus'));
const open=h.slice(h.indexOf('function openCollection('),h.indexOf('function restoreCollectionHome('));
const session={mode:'exam',finished:false,queue:['a','b'],index:1,drafts:{a:{animal:'x'}},attempts:{}};
let routed=0,warned=0,cleared=0,focus=0,detail=0;
const mock={session,showMessage(){warned++},window:{history:{replaceState(){cleared++}}},location:{pathname:'/zoology',search:''},setScreen(){routed++},renderCollectionDetail(){detail++;return true},collectionHash(){},renderCollectionList(){},collectionHeadingFocus(){focus++}};
vm.createContext(mock);vm.runInContext(open+'\nthis.go=openCollection;',mock);
const stable=JSON.stringify(session);assert.equal(mock.go('zoo-b01'),false);assert.equal(routed,0);assert.equal(warned,1);assert.equal(cleared,1);assert.equal(JSON.stringify(session),stable);
session.mode='practice';const work=JSON.stringify(session);assert.equal(mock.go('zoo-b01'),true);assert.equal(routed,1);assert.equal(detail,1);assert.equal(focus,1);assert.equal(JSON.stringify(session),work);
console.log('PASS reference catalogue: '+active.length+' active rows, '+pages+' bounded pages, all levels/group filters, Russian/Latin/historical search, every detail read-only, real source and formula caveats, optional map fallback, timed-round block and ordinary session unchanged.');
