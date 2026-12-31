'use strict';
(() => {
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const arr=v=>Array.isArray(v)?v:[];
const norm=v=>String(v??'').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const unique=v=>[...new Set(v.filter(Boolean).map(String))];
const order=v=>unique(v).sort((a,b)=>a.localeCompare(b,'ru'));
const shuffle=v=>{const a=v.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2,15)}-${Math.random().toString(36).slice(2,15)}`;
const scoreText=a=>`${a.score}/${a.total}${a.manualMax236?' · авто':''}`;
const safeLink=url=>{try{const u=new URL(String(url));return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}};
const dateText=at=>Number.isFinite(at)?new Intl.DateTimeFormat('ru-RU',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Samara'}).format(new Date(at)):'';
const groupInfo={bird:{name:'Птицы',small:'Птица',accent:'#ace6c8',desc:'Музейные тушки и сравнительная морфология. От отряда до вида, признаки и особенности биологии.',icon:'<path d="M8 32c5-14 17-22 32-24-1 16-13 30-28 32m-3 1L37 12M14 31l-2-9m10 2 12 1m-6-7-1-8"/>'},skull:{name:'Черепа',small:'Череп млекопитающего',accent:'#f1d4a9',desc:'Определение животного, зубная формула по половинам челюстей и тип питания.',icon:'<path d="M10 31c-4-1-6-7-4-12 3-9 10-13 19-13 12 0 20 9 19 18-1 6-5 8-11 8l-5 8H13L10 31Zm2 9h19l4-8M17 33v6m6-6v6m6-8v7"/><ellipse cx="19" cy="21" rx="6" ry="6"/><path d="m35 18 2 5-6 1z"/>'},amphibian:{name:'Земноводные',small:'Земноводное',accent:'#a6dbf4',desc:'Распознавание тела по силуэту, коже, конечностям, голове и другим внешним деталям.',icon:'<path d="M18 12c-8-4-13 0-13 7 0 5 5 8 9 11L7 39h12l8-6 8 6h11l-9-9c4-3 8-6 8-11 0-7-5-11-13-7-4-2-10-2-14 0Z"/><circle cx="14" cy="18" r="3"/><circle cx="34" cy="18" r="3"/><path d="M20 25c2 2 6 2 8 0"/>'}};
const icons=k=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${groupInfo[k].icon}</svg>`;
const ranks=[['order','Отряд'],['family','Семейство'],['genus','Род'],['species','Вид']];
const speciesUncertainChoice='Вид по фото не определяется однозначно';
const genusUncertainChoice='Род по фото не определяется однозначно';
const common={order:['Воробьинообразные — Passeriformes','Гусеобразные — Anseriformes','Курообразные — Galliformes','Голубеобразные — Columbiformes','Совообразные — Strigiformes','Дятлообразные — Piciformes','Ржанкообразные — Charadriiformes','Ястребообразные — Accipitriformes','Соколообразные — Falconiformes','Аистообразные — Ciconiiformes','Журавлеобразные — Gruiformes'],family:['Вьюрковые — Fringillidae','Синицевые — Paridae','Врановые — Corvidae','Дроздовые — Turdidae','Воробьиные — Passeridae','Трясогузковые — Motacillidae','Утиные — Anatidae','Фазановые — Phasianidae','Голубиные — Columbidae','Ястребиные — Accipitridae','Соколиные — Falconidae','Совиные — Strigidae','Дятловые — Picidae','Ржанковые — Charadriidae','Бекасовые — Scolopacidae'],genus:['Passer','Parus','Turdus','Corvus','Anas','Columba','Falco','Buteo','Dendrocopos','Motacilla','Fringilla','Emberiza','Strix','Sitta','Alauda'],species:['Домовый воробей — Passer domesticus','Полевой воробей — Passer montanus','Большая синица — Parus major','Чёрный дрозд — Turdus merula','Певчий дрозд — Turdus philomelos','Сорока — Pica pica','Сойка — Garrulus glandarius','Серая ворона — Corvus cornix','Кряква — Anas platyrhynchos','Серый гусь — Anser anser','Сизый голубь — Columba livia','Большой пёстрый дятел — Dendrocopos major']};
const identityAlternatives={skull:['Лисица','Волк','Собака','Кошка','Рысь','Барсук','Куница','Ласка','Горностай','Ёж','Крот','Заяц','Кролик','Белка','Крыса','Бобр','Лось','Косуля','Кабан','Бурый медведь'],amphibian:['Травяная лягушка','Остромордая лягушка','Озёрная лягушка','Прудовая лягушка','Зелёные лягушки','Серая жаба','Зелёная жаба','Обыкновенная квакша','Краснобрюхая жерлянка','Обыкновенная чесночница','Обыкновенный тритон','Гребенчатый тритон','Огненная саламандра']};
const letters=['I','C','P','M'],toothNames=['резцы','клыки','предкоренные','коренные'];
// BEGIN regional specimen rubric v236
function sanitizeSpecimen236(a){
 const o={};for(const k of ['class236','order236','family236','genus236','species236','role236','orders236'])o[k]=String(a[k]??'').slice(0,120);
 for(let i=0;i<6;i++)o['fact236-'+i]=String(a['fact236-'+i]??'').slice(0,560);
 return o;
}
function regionalSpecimenScore236(q,input){
 const a=sanitizeSpecimen236(input),results=[];
 const clean=x=>String(x??'').toLocaleLowerCase('ru').replace(/ё/g,'е').trim().replace(/\s+/gu,' ').replace(/\.$/,'');
 const part=(name,key,valid,weight,note,near=[])=>{const ans=a[key],c=clean(ans),match=valid.some(x=>clean(x)===c),miss=!match&&near.some(x=>clean(x)===c),points=match?weight:miss?1:0;results.push({label:name,answer:ans,expected:valid.slice(0,2).join(' / '),correct:match,points,weight,explanation:note});return points};
 const regionalModel237=q.regionalRubric237;let genusPoints,speciesPoints;
 if(regionalModel237){const earned=regionalModel237.ranks.map(row=>part(...row));genusPoints=earned[3];speciesPoints=earned[4];}else{
 part('Класс','class236',['Птицы','Aves','Птицы (Aves)','Птицы — Aves'],.5,'Перья, клюв и скелетные особенности передней конечности указывают на класс птиц.');
 part('Отряд','order236',['Воробьинообразные','Passeriformes','Воробьинообразные (Passeriformes)','Воробьинообразные — Passeriformes'],1,'По сочетанию мелкого зерноядного клюва, общей морфологии и известного вида — отряд воробьинообразных. Признак одного конического клюва не уникален для отряда.');
 part('Семейство','family236',['Воробьиные','Passeridae','Воробьиные (Passeridae)','Воробьиные — Passeridae'],1,'Современное семейство Passeridae, не Viduidae и не Fringillidae. Старые карточки Naturalis используют Ploceidae; это устаревшая классификация данного таксона, не современный ключ.');
 genusPoints=part('Род','genus236',['Воробьи','Passer','Воробей','Настоящие воробьи','Воробьи (Passer)','Воробьи — Passer'],2,'Полевой и домовый воробьи относятся к роду Passer. Однозначная орфографическая ошибка в роде по регламенту даёт 1, но другой таксон не засчитывается. Автоматически поддерживаем только несколько явных опечаток.', ['Paser','Passser','Passeer','Варобьи','Воробъй','Варобей']);
 speciesPoints=part('Вид','species236',['Полевой воробей','Passer montanus','Воробей полевой','Полевой воробей — Passer montanus','Полевой воробей (Passer montanus)','Passer montanus montanus'],2,'Совокупность каштанового темени, светлой щеки с отдельным чёрным пятном, рисунка верха и тёмного горла отличает этого взрослого от домового/черногрудого и рыжего воробьёв в принятом круге сравнения. Пол по этим фото не определяем; одного родового имени недостаточно.');
 }
 const role=['консумент','потребитель','consument','consumer'].includes(clean(a.role236));
 const tokens=clean(a.orders236).split(/[,;\s]+/u).filter(Boolean).map(x=>({i:1,ii:2,iii:3,iv:4,'1':1,'2':2,'3':3,'4':4})[x]||0);
 const unique=[...new Set(tokens)],bad=unique.some(n=>!(regionalModel237?.validOrders||[1,2,3]).includes(n)),pts=role?(bad?1:Math.min(3,1+unique.length)):0;
 results.push({label:'Место в пищевой цепи',answer:[a.role236,a.orders236].filter(Boolean).join(' · '),expected:regionalModel237?.trophicKey||'Консумент; 1 и 2 (также 3 в цепи с хищным членистоногим)',correct:pts===3,points:pts,weight:3,explanation:regionalModel237?.trophicNote||'Из семян/злаков — консумент 1; при питании растительноядными насекомыми — 2; при поедании паука или иной хищной мелкой добычи в заданном ограничении цепи — 3. Без роли или с неверной ролью — 0; только консумент — 1; один допустимый порядок — 2; два и более допустимых — 3; любой лишний неподходящий порядок — 1. Не путай порядки с номером трофического уровня.'});
 return {results,score:results.reduce((n,r)=>n+r.points,0),total:9.5,manualMax236:6,manualEligible236:genusPoints>0||speciesPoints===2};
}
// END regional specimen rubric v236

// BEGIN regional skull rubric v235 (also embedded into the API by build-game.py).
function regionalSkulls235(db){
 const models=[
  ['skull-kuz-44-v231','regional-skull-a-235','Грызуны','Rodentia','Травянистые растения','На фото А заметны долотообразные резцы, промежуток без клыков и четыре щёчные позиции в каждом ряду. У зайцеобразных позади передней пары верхних резцов была бы ещё одна небольшая пара. Поперечные складки распределены внутри коронок: нельзя принять каждую складку за отдельный зуб. У нутрии в первой щёчной позиции сохраняется dP4; в формуле он относится к столбцу P.','Такие коронки приспособлены к перетиранию. Одна лишь диастема не отличает травоядного зверя от семеноядного. Для нутрии характерны побеги, корневища и другие части травянистых растений, особенно водных.'],
  ['skull-21-v234','regional-skull-b-235','Хищные','Carnivora','Смешанное питание','Крупные клыки не являются диагнозом отряда сами по себе. Найди ряд щёчных зубов и хищническую пару P4 сверху и M1 снизу. Позади неё заметны широкие зубы с бугорками. У А первая малая предкоренная позиция лучше видна на одной стороне; у Б проверь число нижних моляров. Препараты А и Б независимы.','У енота клыки позволяют схватывать добычу, а широкие бугорчатые коронки помогают давить и перетирать пищу. В рационе есть и животная, и растительная пища. Отряд Хищные не означает, что зверь ест только мясо.']
 ];
 return models.flatMap(([source,id,ru,la,diet,teethNote,dietNote])=>{
  const q=db.find(x=>x.id===source);if(!q)return [];
  return [{...q,id,regionalSheet:true,regionalOrder:ru,regionalLatin:la,regionalDiet:diet,regionalTeeth:teethNote,regionalFood:dietNote,referenceAfterIdentity:false,studyOnly:false,name:'РЭ · череп: '+q.name,sources:[...(q.sources||[]),{title:'ВсОШ, регион 2025/26 · бланк, с. 7–8',url:'https://vos.olimpiada.ru/upload/files/Arhive_tasks/2025-26/reg/biol/tasks-biol-10-prak-reg-25-26.pdf#page=7'},{title:'ЦПМ · критерии 2025/26, с. 10–11',url:'https://biocpm.ru/web/moxiemanager/data/files/%D0%A0%D0%B5%D0%B3%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D1%8D%D1%82%D0%B0%D0%BF/krit-biol-10-prak-reg-25-26.pdf#page=10'}]}]
 });
}
function regionalScore235(q,ans){
 const results=[];const part=(label,answer,expected,points,weight,explanation)=>results.push({label,answer:answer??'',expected,correct:points===weight,points,weight,explanation});
 const clean=v=>String(v??'').trim().toLowerCase().replace(/^отряд\s+/u,'').replace(/ё/gu,'е');
 const rank=clean(ans.animal),ru=clean(q.regionalOrder),la=clean(q.regionalLatin);const rankOK=[ru,la,ru+' — '+la,ru+' ('+la+')'].includes(rank);
 part('Отряд',ans.animal,q.regionalOrder+' / '+q.regionalLatin,rankOK?2:0,2,q.regionalTeeth);
 const key=[...q.formula.upper,...q.formula.lower],given=Array.isArray(ans.formula)?ans.formula:[];
 const teeth=['I · резцы','C · клыки','P · предкоренные','M · коренные'];const allDoubled=key.every((v,i)=>/^\d+$/.test(String(given[i]??'').trim())&&Number(given[i])===2*v);const whole=ans.formulaScope==='whole'||allDoubled;
 key.forEach((v,i)=>{const label=(i<4?'Верхняя':'Нижняя')+' · '+teeth[i%4],w=i%4===3?1:.5,expected=whole?2*v:v;
  const raw=String(given[i]??'').trim();const ok=/^\d+$/.test(raw)&&+raw===expected;
  part(label,raw,expected,ok?w:0,w,'На одной стороне: '+v+'; на обеих сторонах этой челюсти: '+2*v+'. '+(i%4===2||i%4===3?'P и M оцениваются раздельно, не суммируй все щёчные зубы.':'Пропуск не равнозначен нулю.'));
 });
 const dietOK=ans.diet===q.regionalDiet, partial=q.regionalDiet==='Смешанное питание'&&ans.diet==='Хищник (преимущественно животная добыча)';
 part('Характерное питание',ans.diet,q.regionalDiet,dietOK?2:partial?1:0,2,q.regionalFood);
 return {results,score:results.reduce((n,r)=>n+r.points,0),total:9};
}
// END regional skull rubric v235

const allZoo=arr(globalThis.ZOO_SPECIMENS).concat(regionalSkulls235(arr(globalThis.ZOO_SPECIMENS))).filter(q=>q&&typeof q.id==='string'&&groupInfo[q.group]&&q.name&&arr(q.images).some(x=>typeof x.file==='string'&&x.file));
const zoo=allZoo.filter(q=>!q.retired&&!q.regionalSheet);
const byId=new Map(allZoo.map(q=>[q.id,q]));
const regionalCore28=unique(arr(globalThis.ZOO_REGIONAL_IDS?.core)).map(id=>byId.get(id)).filter(q=>q&&!q.retired);
const regionalCompare28=unique(arr(globalThis.ZOO_REGIONAL_IDS?.comparison)).map(id=>byId.get(id)).filter(q=>q&&!q.retired&&!regionalCore28.includes(q));
function regionalPool28(includeComparison=false){return includeComparison?[...regionalCore28,...regionalCompare28]:regionalCore28.slice()}
function regionalQueue28(latest,includeComparison=false){return mixedZooQueue84(latest,regionalPool28(includeComparison))}
const allDietChoices=unique(zoo.filter(q=>q.group==='skull').flatMap(q=>[...arr(q.dietOptions),q.diet]));
const museumAmphIds=zoo.filter(q=>q.group==='amphibian'&&q.images.some(a=>a.specimen===true)).map(q=>q.id);
const wetAmphIds=zoo.filter(q=>q.group==='amphibian'&&q.wetSpecimenOnly&&q.images.every(a=>a.specimen===true)).map(q=>q.id);
// BEGIN regional 40-point cabinet v238
const cabinetGroup238='regional-cabinet238', cabinetSkulls238=['regional-skull-a-235','regional-skull-b-235'], cabinetWritten238=['regional-specimen-236','regional-hoopoe-239','regional-amph-237','regional-natterjack-240'];
const cabinetBirds239=['regional-specimen-236','regional-hoopoe-239'],cabinetWet239=['regional-amph-237','regional-natterjack-240'];
function isCabinetQueue238(ids){return Array.isArray(ids)&&ids.length===3&&cabinetSkulls238.includes(ids[0])&&cabinetBirds239.includes(ids[1])&&cabinetWet239.includes(ids[2])&&ids.every(id=>byId.has(id)&&!byId.get(id).retired)}
function cabinetQueue238(skull,bird='regional-specimen-236',wet='regional-amph-237'){const ids=[skull,bird,wet];return isCabinetQueue238(ids)?ids:[]}
function cabinetAvailable238(){return cabinetSkulls238.some(skull=>cabinetBirds239.some(bird=>cabinetWet239.some(wet=>cabinetQueue238(skull,bird,wet).length)))}
function cabinetActive238(){return state.session?.group===cabinetGroup238&&state.session.mode==='exam'&&!state.session.finished}
function startCabinet238(){
 if(journalAccessLocked())return false;
 const ids=chooseCabinet239(state.history);
 return ids.length?start(cabinetGroup238,'exam',ids):false;
}
function chooseCabinet239(history){
 const latest=new Map();for(const a of arr(history)){if(![...cabinetSkulls238,...cabinetWritten238].includes(a.taskId)||!Number.isFinite(a.at))continue;latest.set(a.taskId,Math.max(latest.get(a.taskId)||0,a.at))}
 const pick=pool=>shuffle(pool.filter(id=>byId.has(id)&&!byId.get(id).retired)).sort((a,b)=>(latest.get(a)||0)-(latest.get(b)||0))[0];
 const skull=pick(cabinetSkulls238),bird=pick(cabinetBirds239),wet=pick(cabinetWet239);
 return skull&&bird&&wet?cabinetQueue238(skull,bird,wet):[];
}
function lastCabinet238(){
 const rounds=new Map();for(const a of state.history){if(a.mode!=='exam'||!a.roundId||![...cabinetSkulls238,...cabinetWritten238].includes(a.taskId))continue;if(!rounds.has(a.roundId))rounds.set(a.roundId,new Map());const m=rounds.get(a.roundId);if(!m.has(a.taskId))m.set(a.taskId,a)}
 let latest=null;for(const [id,m] of rounds){const skull=cabinetSkulls238.find(x=>m.has(x)),bird=cabinetBirds239.find(x=>m.has(x)),wet=cabinetWet239.find(x=>m.has(x));if(!skull||!bird||!wet)continue;const ids=cabinetQueue238(skull,bird,wet);if(m.size!==3||!ids.length||!ids.every(x=>m.has(x)))continue;const attempts=Object.fromEntries(m),at=Math.max(...ids.map(x=>m.get(x).at));
  if(!latest||at>latest.at)latest={id,at,mode:'exam',group:cabinetGroup238,minutes:45,queue:ids,index:0,drafts:Object.fromEntries(ids.map(x=>[x,attempts[x].answers||{}])),attempts,startedAt:Math.min(...ids.map(x=>m.get(x).at)),deadline:at,finished:true};
 }
 return latest;
}
function openLastCabinet238(){if(journalAccessLocked())return false;const last=lastCabinet238();if(!last)return false;session=last;showResults();return true}
function manualKey238(id){return storageKey+':specimen-manual236:'+id}
function manualState238(a){
 const facts=Array.from({length:6},(_,i)=>String(a.answers?.['fact236-'+i]||''));
 const clean=x=>x.toLowerCase().replace(/\s+/g,' ').trim(),first=facts.map((v,i)=>!!v.trim()&&facts.findIndex(x=>clean(x)===clean(v))===i),eligible=!!a.manualEligible236&&!a.answers?.fact236Missing;
 let saved=[],confirmation=null;try{saved=JSON.parse(localStorage.getItem(manualKey238(a.id))||'[]');confirmation=localStorage.getItem(manualKey238(a.id)+':confirmed')}catch{}
 if(!Array.isArray(saved))saved=[];
 const marked=[...new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<6&&first[i]&&eligible))].sort((a,b)=>a-b);
 return {facts,first,eligible,marked,confirmed:!eligible||confirmation===JSON.stringify(marked)};
}
function cabinetSummary238(attempts){
 const written=attempts.filter(a=>a.manualMax236),manual=written.map(a=>manualState238(a));
 const autoPoints=attempts.reduce((n,a)=>n+a.score,0),autoMax=attempts.reduce((n,a)=>n+a.total,0),manualMax=written.reduce((n,a)=>n+a.manualMax236,0);
 const checked=manual.filter(x=>x.confirmed).length,points=manual.reduce((n,x)=>n+(x.confirmed?x.marked.length:0),0),done=written.length===2&&checked===2&&autoMax===28;
 return {autoPoints,autoMax,manualMax,checked,points,done,conditional:autoPoints+points};
}
function cabinetSummaryMarkup238(attempts){
 const s=cabinetSummary238(attempts);
 return `<div class="explanation cabinet-summary238"><h3>Письменная часть · до ${s.manualMax} баллов</h3><p>Автоматический результат ${s.autoPoints}/${s.autoMax} подтверждён ключами. Ручной зачёт по каждому из двух бланков: до 6 баллов, только при верном роде или виде.</p><p><strong>${s.checked}/2 бланков с итогом ручной части (самооценка или 0 по допуску) · ${s.points}/${s.manualMax} подтверждено вручную</strong></p><p role="status">${s.done?`<strong>Условный итог тренировки: ${s.conditional}/40</strong>`:'Итог из 40 появится после подтверждения самооценки обоих письменных бланков. Если род и вид неверны, ручные 0 баллов начисляются по критериям.'}</p><p class="muted small">Самооценка сохранена на этом устройстве, оценка жюри не имитируется. Облачный журнал содержит исходные ответы и отдельно автопроверку из 28. Это один авторский кабинет, не весь практический тур.</p></div>`;
}
function manualStatusText238(a){if(!a.manualMax236)return '';const s=manualState238(a);return s.confirmed?` · ручн. ${s.marked.length}/6`:' · разбор 0–6'}
function confirmManual238(){
 const a=readOnlyResult||session?.attempts?.[activeQ?.id];if(!a||!a.manualMax236)return;
 const panel=$('regionalManual236');if(!panel)return;const s=manualState238(a);if(!s.eligible)return;
 const marks=[...panel.querySelectorAll('[data-manual236]:checked:not(:disabled)')].map(e=>Number(e.dataset.manual236)).filter(i=>s.first[i]).sort((a,b)=>a-b),key=manualKey238(a.id);
 try{localStorage.setItem(key,JSON.stringify(marks));localStorage.setItem(key+':confirmed',JSON.stringify(marks));$('manualConfirmStatus238').textContent='Самооценка подтверждена на этом устройстве.';}
 catch{showMessage('Не удалось сохранить подтверждение самооценки.','warning')}
}
// END regional 40-point cabinet v238

const EMPTY=()=>({history:[],pending:[],session:null});
let state=EMPTY(),storageKey='',scope=null,cloud=false,syncing=false,finishing=false,localError=false,examSaveFailed14=false,session=null,activeQ=null,activeView=0,zoom=1,photoLoaded=false,photoAtLeastOne=false,readOnlyResult=null,lastScreen='home';
function setScreen(id){if(id!=='station'&&$('photoDialog').open)closePhotoView();if(id!=='contrast'&&$('contrastDialog')?.open)$('contrastDialog').close();if(id!=='collection'&&$('collectionDialog')?.open)$('collectionDialog').close();for(const i of ['loading','home','station','results','journal','contrast','collection','fatal'])$(i).hidden=i!==id;lastScreen=id;$('menuBtn').hidden=id==='home'||id==='loading'||id==='fatal';if(id!=='station'){activeQ=null;readOnlyResult=null;document.title='Зоопрактикум · БиоРейд'}window.scrollTo({top:0,behavior:'instant'})}
function showMessage(msg,stateName=''){const e=$('syncStatus');e.textContent=msg;e.dataset.state=stateName}
function sanitizedLocal(s){if(!s||typeof s!=='object')return EMPTY();const clean=EMPTY();clean.history=arr(s.history).filter(a=>a&&typeof a.id==='string'&&byId.has(a.taskId)&&Number.isFinite(a.at)&&(byId.get(a.taskId)?.regionalSpecimen236?a.total===9.5&&Number.isInteger(a.score*2)&&a.score>=0&&a.score<=9.5:(Number.isInteger(a.score)||byId.get(a.taskId)?.regionalSheet&&Number.isInteger(a.score*2)&&a.score>=0&&a.score<=9)&&Number.isInteger(a.total)));clean.pending=unique(arr(s.pending).filter(x=>typeof x==='string'&&clean.history.some(a=>a.id===x)));const v=s.session;if(v?.group===cabinetGroup238&&(v.mode!=='exam'||!isCabinetQueue238(v.queue)||!Number.isFinite(v.deadline)))return clean;if(v&&['practice','exam'].includes(v.mode)&&Array.isArray(v.queue)&&v.queue.length&&v.queue.every(x=>byId.has(x))&&Number.isInteger(v.index)&&v.index>=0&&v.index<v.queue.length&&v.drafts&&v.attempts){if(v.finished)clean.session=v;else{const current=v.queue[v.index],queue=v.queue.filter(id=>!byId.get(id)?.retired||byId.get(id)?.legacyRoundSafe||!!v.attempts[id]);if(queue.length)clean.session={...v,queue,index:queue.includes(current)?queue.indexOf(current):Math.min(queue.length-1,v.queue.slice(0,v.index).filter(id=>queue.includes(id)).length)}}}return clean}
function loadLocal(){try{state=sanitizedLocal(JSON.parse(localStorage.getItem(storageKey)||'null'))}catch{state=EMPTY()}}
function saveLocal(){if(!storageKey)return false;try{localStorage.setItem(storageKey,JSON.stringify(state));localError=false;return true}catch{localError=true;showMessage('Не удалось записать локальное сохранение. Не закрывай вкладку до синхронизации.','warning');return false}}
function showStationSaveIssue14(msg){const p=$('stationSaveIssue14');if(p){p.hidden=!msg;p.textContent=msg}if(msg)showMessage(msg,'warning')}
function mergeHistory(remote){const map=new Map(state.history.map(x=>[x.id,x]));for(const a of arr(remote))if(a&&typeof a.id==='string'&&byId.has(a.taskId)){map.set(a.id,a);state.pending=state.pending.filter(id=>id!==a.id)}state.history=[...map.values()].sort((a,b)=>b.at-a.at||a.id.localeCompare(b.id));trimHistory()}
function trimHistory(){const keep=new Set(state.pending);const latest=new Set();for(const a of state.history)if(!latest.has(a.taskId)){latest.add(a.taskId);keep.add(a.id)}// ponytail: keep recent and latest-per-task rows plus all unsynced attempts; cloud is the full journal.
state.history=state.history.filter((a,i)=>i<500||keep.has(a.id))}
async function request(path,body){const r=await fetch(path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined,cache:'no-store',credentials:'same-origin',signal:typeof AbortSignal?.timeout==='function'?AbortSignal.timeout(8000):undefined});let j;try{j=await r.json()}catch{throw Error('Сервер не ответил JSON')};if(!r.ok)throw Error(j.error||`Ошибка ${r.status}`);return j}
async function sync(){if(syncing)return;if(!scope){showMessage('Локальный режим · облачный профиль недоступен. Перед повторным входом экспортируй локальный журнал: он не присоединяется к другому профилю автоматически.','warning');return}syncing=true;showMessage('Синхронизация…');try{const remote=await request('/api/zoo-progress');if(remote.scope!==scope)throw Error('Профиль изменился');mergeHistory(remote.history);saveLocal();for(const id of state.pending.slice()){const a=state.history.find(x=>x.id===id);if(!a){state.pending=state.pending.filter(x=>x!==id);continue}const r=await request('/api/zoo-progress',a);if(!r.ok||r.id!==id)throw Error('Попытка не подтверждена сервером');state.pending=state.pending.filter(x=>x!==id);saveLocal()}cloud=true;showMessage(localError?'В облаке сохранено; локальное хранение недоступно.':'Облачный журнал синхронизирован',localError?'warning':'')}catch{cloud=false;showMessage(`Облако недоступно · ${state.pending.length} ожидают отправки. ${localError?'Не закрывай вкладку: локальное сохранение тоже недоступно.':'Локальные данные сохранены.'}`, 'warning')}finally{syncing=false;if(lastScreen==='home')renderMetrics();if(cloud&&state.pending.length)setTimeout(sync,0)}}
function recordBatch(events){const oldHistory=state.history,oldPending=state.pending;state.history=oldHistory.slice();state.pending=oldPending.slice();for(const a of events){if(state.history.some(x=>x.id===a.id))continue;state.history.unshift(a);if(scope)state.pending.push(a.id)}trimHistory();if(!saveLocal()){state.history=oldHistory;state.pending=oldPending;return false}if(scope)void sync();return true}
function grade(q,ans,mode='practice',roundId=''){if(q.regionalSheet)return {id:uid(),group:q.group,taskId:q.id,title:q.name,mode:mode==='exam'?'exam':'practice',at:Date.now(),answers:JSON.parse(JSON.stringify(ans)),roundId,...(q.regionalSpecimen236?regionalSpecimenScore236(q,ans):regionalScore235(q,ans))};const results=[];const part=(label,answer,expected,correct,explanation)=>results.push({label,answer:answer??'',expected,correct:!!correct,explanation:explanation||''});const eq=(a,b)=>!!norm(a)&&norm(a)===norm(b);const rankEq=(k,a)=>[q[k],...arr(q.rankAliases?.[k])].some(x=>eq(a,x));const idNames=unique([q.name,q.latin,...arr(q.acceptedNames),!/не определяется/i.test(q.species||'')?q.species:'',q.latin?`${q.name} — ${q.latin}`:'']);const sameId=a=>idNames.some(n=>eq(a,n));
 if(q.group==='bird'){
  for(const [key,label] of ranks){const expected=q[key]||(key==='species'?(q.name||q.latin):''),uncertain=key==='species'&&q.speciesUncertain===true,familyLimited=key==='genus'&&q.familyUncertain===true;const familyOK=q.familyUncertain&&rankEq('family',ans.family),genusOK=rankEq('genus',ans.genus)||familyOK&&eq(ans.genus,genusUncertainChoice);if(expected)part(label,ans[key],uncertain?[expected,speciesUncertainChoice]:familyLimited?[expected,genusUncertainChoice]:expected,eq(ans[key],expected)||rankEq(key,ans[key])||familyLimited&&familyOK&&eq(ans[key],genusUncertainChoice)||uncertain&&eq(ans[key],speciesUncertainChoice)&&genusOK,uncertain||familyLimited?'Каталожный таксон: '+expected+'. '+(q.speciesUncertaintyNote||'Допустима неопределённость вида при правильно установленном роде.'):`Правильный ${label.toLocaleLowerCase('ru')}: ${expected}.`)}
  for(const [key,label] of [['traits','Диагностические признаки'],['features','Особенности вида']]){const data=arr(q[key]);if(!data.length)continue;const chosen=arr(ans[key]).map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<data.length);const expected=data.map((x,i)=>x.correct?i:-1).filter(i=>i>=0);const got=new Set(chosen);const exact=got.size===expected.length&&expected.every(i=>got.has(i));part(label,chosen.map(i=>data[i].label),expected.map(i=>data[i].label),exact,data.map((x,i)=>`${x.correct?'Да':'Нет'} — ${x.label}${x.explanation?`: ${x.explanation}`:''}${got.has(i)===!!x.correct?'':' (ошибка выбора)'}`).join('\n'))}
 }else{part('Определение животного',ans.animal,q.name+(q.latin?` — ${q.latin}`:''),sameId(ans.animal),q.explanation||`Это ${q.name}.`);
  if(q.group==='skull'&&q.formula){const variants=[q.formula,...arr(q.formulaAlternatives),...arr(q.formula.variants)].filter(f=>Array.isArray(f.upper)&&f.upper.length===4&&Array.isArray(f.lower)&&f.lower.length===4);const values=arr(ans.formula);const flat=f=>[...f.upper,...f.lower].map(Number);const match=(v,i,f)=>String(v??'').trim()!==''&&Number.isInteger(Number(v))&&Number(v)===flat(f)[i];const scores=variants.map(f=>values.reduce((n,v,i)=>n+(i<8&&match(v,i,f)?1:0),0));const selected=variants[scores.indexOf(Math.max(...scores))]||q.formula;const key=flat(selected);const fmt=f=>`${f.upper.join('·')} / ${f.lower.join('·')}`;for(let i=0;i<8;i++){const jaw=i<4?'Верхняя':'Нижняя',n=i%4;part(`${jaw} · ${letters[n]} (${toothNames[n]})`,values[i]??'',key[i],match(values[i],i,selected),`На одной половине ${i<4?'верхней':'нижней'} челюсти: ${key[i]}. ${variants.length>1?`Допустимые полные формулы: ${variants.map(fmt).join('; ')}. Оценка по одной согласованной формуле. `:''}`.trim())};if(q.diet)part('Тип питания',ans.diet,q.diet,eq(ans.diet,q.diet),q.dietExplanation||`Для этого животного характерен тип питания: ${q.diet}.`)}
 }
 return {id:uid(),group:q.group,taskId:q.id,title:q.name,mode:mode==='exam'?'exam':'practice',at:Date.now(),score:results.filter(x=>x.correct).length,total:results.length,answers:JSON.parse(JSON.stringify(ans)),results,roundId};
}
function summarize(){const latest=new Map(),archiveLatest=new Map();for(const a of state.history){const q=byId.get(a.taskId);if(!q||q.regionalSheet)continue;const map=q.retired?archiveLatest:latest;if(!map.has(a.taskId))map.set(a.taskId,a)}const mastered=m=>[...m.values()].filter(a=>a.score===a.total).length;const correct=mastered(latest),archiveMastered=mastered(archiveLatest);const total=state.history.reduce((s,a)=>s+a.total,0),score=state.history.reduce((s,a)=>s+a.score,0);return {latest,correct,total,score,wrong:[...latest.values()].filter(a=>a.score!==a.total),archiveLatest,archiveMastered}}
function renderMetrics(){const cabinet=$('regionalCabinetHome238');if(cabinet){cabinet.hidden=!cabinetAvailable238();$('regionalCabinet238').disabled=journalAccessLocked()||!cabinetAvailable238();$('regionalCabinetLast238').disabled=journalAccessLocked()||!lastCabinet238();$('cabinetLocked238').hidden=!cabinetActive238()}const wetObj=$('regionalAmphHome237');if(wetObj){wetObj.hidden=!(byId.has('regional-amph-237')||byId.has('regional-natterjack-240'));$('regionalAmph237').disabled=journalAccessLocked()||!byId.has('regional-amph-237');if($('regionalAmph240'))$('regionalAmph240').disabled=journalAccessLocked()||!byId.has('regional-natterjack-240')}const obj=$('regionalSpecimenHome236');if(obj){obj.hidden=!(byId.has('regional-specimen-236')||byId.has('regional-hoopoe-239'));$('regionalSpecimen236').disabled=journalAccessLocked()||!byId.has('regional-specimen-236');if($('regionalSpecimen239'))$('regionalSpecimen239').disabled=journalAccessLocked()||!byId.has('regional-hoopoe-239')}const rs=$('regionalSkullHome235');if(rs){rs.hidden=!allZoo.some(q=>q.regionalSheet);for(const [id,key] of [['regionalSkullA235','regional-skull-a-235'],['regionalSkullB235','regional-skull-b-235']])$(id).disabled=journalAccessLocked()||!byId.has(key)}const {latest,correct,total,score,wrong,archiveLatest,archiveMastered}=summarize();renderRegional28();$('metrics').innerHTML=`<div class="metric"><strong>${zoo.length}</strong><span>Активных образцов</span></div><div class="metric"><strong>${correct}/${zoo.length}</strong><span>Освоено активных · последняя попытка</span></div><div class="metric"><strong>${total?Math.round(score*100/total)+'%':'—'}</strong><span>Точность по сохранённой истории</span></div><div class="metric"><strong>${wrong.length}</strong><span>Активных к повторению</span></div>`;for(const k of Object.keys(groupInfo)){const group=zoo.filter(q=>q.group===k),done=group.filter(q=>{const a=latest.get(q.id);return a&&a.score===a.total}).length;const stat=$(`stats-${k}`),prog=$(`progress-${k}`);if(stat)stat.textContent=`${done} из ${group.length}`;const fresh=group.filter(q=>!latest.has(q.id)).length,newBtn=$(`new-${k}`);if(newBtn){newBtn.disabled=!fresh;newBtn.classList.toggle('primary',!!fresh);newBtn.textContent=fresh?`Новые ${Math.min(10,fresh)} · осталось ${fresh}`:'Новых образцов нет';$(`all-${k}`)?.classList.toggle('primary',!fresh&&group.length>0)}if(prog){prog.max=Math.max(1,group.length);prog.value=done}}$('journalBtn').disabled=journalAccessLocked();$('journalCount').textContent=journalAccessLocked()?'Журнал с ключами откроется после завершения контрольной.':state.history.length?`${state.history.length} сохранённых попыток · последние ответы, ошибки и разборы`+(archiveLatest.size?` · Архив: зачтено ${archiveMastered}/${archiveLatest.size} ранее проверенных версий. Новые версии проверяются отдельно.`:''):'Твои результаты сохраняются отдельно от основной игры.';$('reviewBtn').disabled=!wrong.length;$('mixedBtn').disabled=!zoo.length;const resumed=session&&!session.finished&&session.queue?.length;$('resumePanel').hidden=!resumed;if(resumed)$('resumeLabel').textContent=`${session.group===cabinetGroup238?'Кабинет РЭ · единый таймер':session.mode==='exam'?'Контрольная':'Тренировка'} · объект ${session.index+1} из ${session.queue.length}`;
 if(cabinetActive238()){for(const b of $('collections')?.querySelectorAll?.('button[data-start]')||[])b.disabled=true;for(const id of ['mixedBtn','reviewBtn','quickMixedBtn','kuzBtn'])if($(id))$(id).disabled=true;}else{if($('quickMixedBtn'))$('quickMixedBtn').disabled=!zoo.length;if($('kuzBtn'))$('kuzBtn').disabled=!zoo.some(q=>q.kuznetsovPack)}
}
function showHome(){setScreen('home');const ref=$('collectionBtn');if(ref){ref.disabled=!!(session?.mode==='exam'&&!session.finished);ref.textContent='Открыть коллекцию · '+zoo.length+' образцов'}const compare=$('contrastHome');if(compare){compare.hidden=!contrastPairs.length;$('contrastBtn').textContent='Начать сравнение · '+contrastPairs.length+' пар';$('contrastBtn').disabled=!!(session?.mode==='exam'&&!session.finished)}$('collections').innerHTML=Object.entries(groupInfo).map(([k,v])=>{const n=zoo.filter(q=>q.group===k).length;return `<article class="panel collection" style="--cardAccent:${v.accent}"><div class="collectionHead125"><div class="icon">${icons(k)}</div><div><h3>${v.name}</h3><span class="collectionCount125">${n} образцов</span></div></div><p>${v.desc}</p><div class="details"><div class="cardmeta"><span>Освоено</span><strong id="stats-${k}">0 из ${n}</strong></div><progress id="progress-${k}" value="0" max="${Math.max(1,n)}" aria-label="Освоено образцов"></progress></div><div class="buttons"><button class="btn primary" id="new-${k}" data-start="${k}" data-mode="practice" data-new="true" type="button">Новые</button><button class="btn" id="all-${k}" data-start="${k}" data-mode="practice" type="button" ${n?'':'disabled'}>Вся коллекция</button><button class="btn" data-start="${k}" data-mode="exam" type="button" ${n?'':'disabled'}>Контрольная</button>${k==='amphibian'&&museumAmphIds.length?`<button class="btn subtle" data-start="amphibian" data-mode="practice" data-museum="true" type="button">Музейные станции (${museumAmphIds.length})</button>${wetAmphIds.length?`<button class="btn subtle" data-start="amphibian" data-mode="practice" data-wet="true" type="button">Только влажные препараты (${wetAmphIds.length})</button>`:''}`:''}</div></article>`}).join('');renderMetrics();if(!scope)showMessage('Локальный режим · облачный профиль недоступен. Экспортируй журнал перед входом; локальные попытки не переносятся автоматически.','warning');else if(cloud&&!syncing)showMessage('Облачный журнал синхронизирован');else if(!syncing)showMessage(`Локальный журнал · ожидают отправки: ${state.pending.length}`,state.pending.length?'warning':'')}
function makeQueue(group,mode,onlyIds){if(group===cabinetGroup238)return mode==='exam'&&isCabinetQueue238(onlyIds)?onlyIds.slice():[];let selected=onlyIds?onlyIds.map(id=>byId.get(id)).filter(q=>q&&!q.retired):group==='all'?zoo:zoo.filter(q=>q.group===group);if(mode!=='exam')return shuffle(selected.map(q=>q.id));selected=selected.filter(q=>!q.studyOnly);if(group==='all'){let a=Object.keys(groupInfo).flatMap(k=>shuffle(selected.filter(q=>q.group===k)).slice(0,3));if(a.length<9)a=a.concat(shuffle(selected.filter(q=>!a.includes(q))).slice(0,9-a.length));return shuffle(a.map(q=>q.id))}return shuffle(selected.map(q=>q.id)).slice(0,9)}
function newZooQueue84(group,latest,limit=10){return shuffle(zoo.filter(q=>q.group===group&&!latest.has(q.id)).map(q=>q.id)).slice(0,limit)}
function mixedZooQueue84(latest,pool=zoo){
 const priority=q=>!latest.has(q.id)?0:latest.get(q.id).score!==latest.get(q.id).total?1:2;
 const selected=Object.keys(groupInfo).flatMap(k=>shuffle(pool.filter(q=>q.group===k&&!q.retired)).sort((a,b)=>priority(a)-priority(b)).slice(0,4));
 if(selected.length<12)selected.push(...shuffle(pool.filter(q=>!q.retired&&!selected.includes(q))).sort((a,b)=>priority(a)-priority(b)).slice(0,12-selected.length));
 return selected.map(q=>q.id)
}
function renderRegional28(){
 const el=$('regionalHome');if(!el)return;const core=regionalPool28(),all=regionalPool28(true),locked=journalAccessLocked();el.hidden=!core.length;
 const counts=p=>Object.keys(groupInfo).map(g=>groupInfo[g].name.toLocaleLowerCase('ru')+' — '+p.filter(q=>q.group===g).length).join(', ');
 $('regionalCounts').textContent='Базовые '+core.length+' ('+counts(core)+'). С эталонами '+all.length+' ('+counts(all)+').'+(locked?' Доступно после контрольной.':'');
 $('regionalCoreBtn').disabled=locked||!core.length;$('regionalAllBtn').disabled=locked||!regionalCompare28.length;
}
function startRegional28(includeComparison=false){
 if(journalAccessLocked()){showMessage('Региональная тренировка доступна после завершения контрольной.','warning');return false}
 return start('all','practice',regionalQueue28(summarize().latest,includeComparison));
}
function start(group,mode,onlyIds){
 if(cabinetActive238()){showMessage('Сначала вернись к действующему кабинету и сдай его. Таймер не останавливается.','warning');return false}const queue=makeQueue(group,mode,onlyIds),previous=state.session;if(!queue.length)return false;
 if(previous&&!previous.finished&&previous.queue?.length&&!confirm('Начать новый раунд? Незавершённый раунд будет заменён. Отправленные попытки останутся в журнале.'))return false;
 const minutes=group===cabinetGroup238?45:queue.length===1&&byId.get(queue[0])?.regionalSpecimen236?12:queue.length===1&&byId.get(queue[0])?.regionalSheet?8:15;const next={id:uid(),mode,minutes,group,queue,index:0,drafts:{},attempts:{},startedAt:Date.now(),deadline:mode==='exam'?Date.now()+minutes*60*1000:0,finished:false};
 state.session=next;
 if(!saveLocal()){state.session=previous;showMessage('Не удалось начать новый раунд.'+(previous?' Предыдущий раунд не заменён.':'')+' Повтори после восстановления сохранения.','warning');return false}
 session=next;examSaveFailed14=false;showStation();return true
}
function currentDraft(){if(!session||!activeQ)return {};return session.drafts[activeQ.id]||(session.drafts[activeQ.id]={})}
function saveDraft(){if(!activeQ||!session||session.finished||readOnlyResult||session.attempts?.[activeQ.id]||session.mode==='exam'&&examSaveFailed14)return;const d=currentDraft();for(const e of $('answerCard').querySelectorAll('[data-field]'))d[e.dataset.field]=e.value;for(const key of ['traits','features']){const els=$('answerCard').querySelectorAll(`[data-choice="${key}"]`);if(els.length)d[key]=Array.from(els).filter(e=>e.checked).map(e=>Number(e.value))}const formulas=$('answerCard').querySelectorAll('[data-tooth]');if(formulas.length)d.formula=Array.from(formulas).map(x=>x.value.trim());saveLocal();updateDentalNotation();renderSessionHead()}
function completeCount(){return session.queue.filter(id=>session.mode==='exam'?!!session.drafts[id]&&hasAnswer(session.drafts[id]):!!session.attempts[id]).length}
function hasAnswer(a){return !!a&&Object.entries(a).some(([k,v])=>k!=='formulaScope'&&k!=='identityCommitted'&&(Array.isArray(v)?v.some(x=>String(x).trim()!==''):String(v??'').trim()!==''))}
function renderSessionHead(){if(!session)return;const n=session.queue.length;const review=session.finished&&session.mode==='exam';$('modeBadge').textContent=(session.group===cabinetGroup238?(review?'Разбор кабинета · РЭ':'Кабинет РЭ · 45 мин'):review?'Разбор контрольной':session.mode==='exam'?(activeQ?.regionalSpecimen236?'РЭ · тушка · 12 мин':activeQ?.regionalSheet?'РЭ · череп · 8 мин':'Контрольная · 15 мин'):'Практика')+(activeQ?.retired?' · прежняя версия':'');$('stationNo').textContent= `${session.group===cabinetGroup238?'Объект':'Станция'} ${session.index+1} из ${n}`;$('roundStatus').textContent=session.mode==='exam'&&!review?`Заполнено: ${completeCount()} из ${n}`:`Проверено: ${Object.keys(session.attempts).length} из ${n}`;$('roundProgress').value=Math.round(completeCount()/n*100);$('finishBtn').hidden=session.mode!=='exam'||session.finished;$('finishBtn').textContent=session.group===cabinetGroup238?'Сдать весь кабинет':'Завершить контрольную';$('timer').hidden=session.mode!=='exam'||session.finished;const nav=$('stationNav'),oldScroll=nav.scrollLeft,changed=nav.dataset.round!==session.id||nav.dataset.index!==String(session.index);nav.innerHTML=session.queue.map((id,i)=>{const a=session.attempts[id];return `<button type="button" data-station-index="${i}" aria-label="${session.group===cabinetGroup238?`Объект ${i+1}: ${['череп','тушка','влажный препарат'][i]}`:`Станция ${i+1}`}" aria-current="${i===session.index}" data-filled="${hasAnswer(session.drafts[id])}" ${a?`data-grade="${a.score===a.total?'right':'wrong'}"`:''} ${session.finished&&!a?'disabled':''}>${session.group===cabinetGroup238?`<span aria-hidden="true">${i+1} · ${['череп','тушка','препарат'][i]}</span>`:i+1}</button>`}).join('');nav.dataset.round=session.id;nav.dataset.index=String(session.index);if(changed){const current=nav.querySelector('[aria-current=true]');if(current)nav.scrollLeft+=current.getBoundingClientRect().left-nav.getBoundingClientRect().left-(nav.clientWidth-current.clientWidth)/2}else nav.scrollLeft=oldScroll}
function updateClock(){if(!session||session.mode!=='exam'||session.finished||finishing)return;const left=Math.max(0,Math.ceil((session.deadline-Date.now())/1000));$('timer').textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;$('timer').classList.toggle('due',left<60);if(session.group==='regional-cabinet238'&&lastScreen==='home')$('resumeLabel').textContent=`Кабинет РЭ · объект ${session.index+1} из 3 · осталось ${$('timer').textContent}`;if(!left&&!examSaveFailed14)finishExam(false)}
// Only identical explicit Latin spellings are duplicates (one known Cyrillic-e typo in Strigidae is normalized). Distinct historical names stay separate.
function rankToken(key,label){let latin=String(label).split(/\s+[—–-]\s+/).pop().trim();if(key==='family'&&latin==='Strigidaе')latin='Strigidae';return (key==='species'?/^[A-Z][a-z]+ [a-z]+$/:/^[A-Z][a-z]+$/).test(latin)?'latin:'+latin:'label:'+label}
const rankBank26=Object.fromEntries(ranks.map(([key])=>{const counts=new Map(),values=[];for(const q of zoo)if(q.group==='bird'){const value=q[key]||(key==='species'?q.name:'');if(value)counts.set(value,(counts.get(value)||0)+1);values.push(value,...arr(q.rankAliases?.[key]))}return [key,{counts,values:unique(values)}]}));
function chooseRank(q,key,current){current=String(current??'');const correct=q[key]||(key==='species'?q.name:'');const {counts,values}=rankBank26[key],groups=new Map(),accepted=unique([correct,...arr(q.rankAliases?.[key])]);const add=v=>{if(!v)return;const t=rankToken(key,v);if(!groups.has(t))groups.set(t,[]);if(!groups.get(t).includes(v))groups.get(t).push(v)};
 for(const v of [...values,correct,key==='species'?speciesUncertainChoice:key==='genus'?genusUncertainChoice:''])add(v);
 if(groups.size<9)for(const alt of common[key]||[]){add(alt);if(groups.size>=9)break}
 add(current);
 return [...groups].map(([token,labels])=>{const bilingual=labels.filter(v=>token.startsWith('latin:')&&/\p{Script=Cyrillic}/u.test(v));const label=(bilingual.length?bilingual:labels.slice()).sort((a,b)=>(counts.get(b)||0)-(counts.get(a)||0)||a.localeCompare(b,'ru'))[0];
  // Keep the exact existing draft/archived value; fresh selections use a same-name key already accepted by this station.
  const value=current&&rankToken(key,current)===token?current:accepted.find(v=>rankToken(key,v)===token)||label;return {label:value===current?current:label,value,terms:labels.join(' ')}}).sort((a,b)=>a.label.localeCompare(b.label,'ru'));
}
function filterRank(values,query,current){const terms=norm(query).split(' ').filter(Boolean);return values.filter(v=>{const label=typeof v==='string'?v:v.terms,value=typeof v==='string'?v:v.value;return value===current||terms.every(t=>norm(label).includes(t))})}
function rankOptions(values,current,placeholder){current=String(current??'');return `<option value="">${esc(placeholder)}</option>`+values.map(v=>`<option value="${esc(v.value)}"${v.value===current?' selected':''}>${esc(v.label)}</option>`).join('')}
function options(values,current,placeholder='Выбрать'){return `<option value="">${esc(placeholder)}</option>`+order([...values,current||'']).map(v=>`<option value="${esc(v)}"${v===current?' selected':''}>${esc(v)}</option>`).join('')}
function identityPool(q){const pool=unique([...zoo.filter(a=>a.group===q.group).map(a=>a.name),q.name]);if(pool.length<8){for(const x of identityAlternatives[q.group]||[]){if(!pool.some(n=>norm(n).split(' ').includes(norm(x))||norm(n)===norm(x)))pool.push(x);if(pool.length>=8)break}}return order(pool)}
const assetPath=file=>`/zoo-assets/${String(file).split('/').map(encodeURIComponent).join('/')}`;
let photoGeometry=null,drag=null,returnAnchor=null,photoInvoker=null;
function revealPhotoLabel(){return !!(readOnlyResult||session?.attempts?.[activeQ?.id])}
function photoMaskBoxes(image,reviewed,g){
 if(reviewed||!g)return [];
 return arr(image?.masksBeforeAnswer).filter(r=>Array.isArray(r)&&r.length===4&&r.every(Number.isFinite)&&r.every(n=>n>=0)&&r[2]>0&&r[3]>0&&r[0]+r[2]<=100&&r[1]+r[3]<=100)
 .map(([x,y,w,h])=>({left:g.ox+g.iw*x/100,top:g.oy+g.ih*y/100,width:g.iw*w/100,height:g.ih*h/100}))
}
function applyPhotoMask(g){
 const mask=$('photoMask'),image=arr(activeQ?.images).filter(x=>x&&x.file)[activeView],boxes=photoMaskBoxes(image,revealPhotoLabel(),g);
 mask.replaceChildren(...boxes.map(b=>{const el=document.createElement('span');for(const [k,v] of Object.entries(b))el.style[k]=v+'px';return el}));mask.hidden=!boxes.length;
}
function chooseImage(index){if(!activeQ)return;const images=arr(activeQ.images).filter(x=>x&&x.file);if(!images.length)return;activeView=Math.max(0,Math.min(index,images.length-1));const image=images[activeView],pic=$('specimenPhoto');photoLoaded=false;photoGeometry=null;$('photoError').hidden=true;$('photoCanvas').hidden=false;$('fullScreen').disabled=true;if($('mobilePhoto'))$('mobilePhoto').disabled=true;
 $('photoCanvas').style.width='100%';$('photoCanvas').style.height='100%';pic.style.width='100%';pic.style.height='100%';pic.style.visibility='hidden';$('photoMask').hidden=true;$('photoMask').replaceChildren();pic.alt=activeQ.regionalSpecimen236?`Неопределённый объект, ракурс ${activeView+1}`:`Неопределённый ${groupInfo[activeQ.group].small.toLocaleLowerCase('ru')}, ракурс ${activeView+1}`;pic.src=assetPath(image.file);
 $('viewStatus').textContent=images.length===1?'1 снимок':`Ракурс ${activeView+1} / ${images.length}`;const context=$('photoContext');context.hidden=activeQ.group!=='amphibian'&&!activeQ.showPhotoContext&&!activeQ.studyOnly;context.textContent=(activeQ.group==='amphibian'?(image.specimen===true?'Музейный препарат · ':image.specimen===false?'Полевой снимок · ':'')+viewLabel(image,activeView,activeQ):activeQ.showPhotoContext?viewLabel(image,activeView,activeQ):'')+(activeQ.studyOnly?' · Учебный эталон, не контрольная':'');const rail=$('views');rail.hidden=images.length<2;rail.innerHTML=images.map((x,i)=>`<button class="viewbtn" type="button" data-view="${i}" aria-pressed="${i===activeView}" aria-label="${esc('Ракурс '+(i+1)+': '+viewLabel(x,i,activeQ))}">${!revealPhotoLabel()&&arr(x.masksBeforeAnswer).length?'<span class="masked-thumb" aria-hidden="true">Фото</span>':`<img src="${esc(assetPath(x.file))}" alt="" loading="lazy" draggable="false">`}<span>${esc(viewLabel(x,i,activeQ))}</span></button>`).join('');const selected=rail.querySelector('button[aria-pressed=true]');if(selected)rail.scrollLeft+=selected.getBoundingClientRect().left-rail.getBoundingClientRect().left-(rail.clientWidth-selected.clientWidth)/2;setZoom(1);updateSubmit()}
function viewLabel(x,i,q){const v=String(x.view||'').trim(),n=norm(v);const secrets=[q.name,q.latin,q.species,q.genus,q.family].flatMap(a=>String(a||'').split(/\s+[—–-]\s+|\(|\)/)).map(norm).filter(a=>a.length>2);return v&&!secrets.some(t=>n.includes(t))?v:`Ракурс ${i+1}`}
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
function imageGeometry(w,h,nw,nh,z){const factor=Math.min(w/nw,h/nh)*z,iw=nw*factor,ih=nh*factor,cw=Math.max(w,Math.ceil(iw)),ch=Math.max(h,Math.ceil(ih));return {w,h,iw,ih,cw,ch,ox:(cw-iw)/2,oy:(ch-ih)/2}}
function imageAnchor(g,left,top,x,y){return [clamp((left+x-g.ox)/g.iw,0,1),clamp((top+y-g.oy)/g.ih,0,1)]}
function imageOffsets(g,a,x,y){return [clamp(g.ox+g.iw*a[0]-x,0,g.cw-g.w),clamp(g.oy+g.ih*a[1]-y,0,g.ch-g.h)]}
function centerAnchor(){const g=photoGeometry,box=$('photoWindow');return g?imageAnchor(g,box.scrollLeft,box.scrollTop,g.w/2,g.h/2):[.5,.5]}
function setZoom(next,x,y,keep){zoom=clamp(Number(next)||1,1,4);const box=$('photoWindow'),pic=$('specimenPhoto'),old=photoGeometry,w=box.clientWidth,h=box.clientHeight;
 $('zoomRange').value=zoom;$('zoomPercent').value=`${Math.round(zoom*100)}%`;$('zoomOut').disabled=zoom<=1;$('zoomIn').disabled=zoom>=4;$('fitZoom').disabled=zoom<=1;box.dataset.zoomed=String(zoom>1);
 if(!photoLoaded||!pic.naturalWidth||!pic.naturalHeight||!w||!h)return;
 const anchor=keep||(old?imageAnchor(old,box.scrollLeft,box.scrollTop,x??old.w/2,y??old.h/2):[.5,.5]),g=imageGeometry(w,h,pic.naturalWidth,pic.naturalHeight,zoom),canvas=$('photoCanvas');
 canvas.style.width=g.cw+'px';canvas.style.height=g.ch+'px';pic.style.width=g.iw+'px';pic.style.height=g.ih+'px';applyPhotoMask(g);pic.style.visibility='visible';const [left,top]=imageOffsets(g,anchor,x??w/2,y??h/2);box.scrollLeft=left;box.scrollTop=top;photoGeometry=g;
}
function pointOnPhoto(e){const box=$('photoWindow'),r=box.getBoundingClientRect();return [clamp(e.clientX-r.left-box.clientLeft,0,box.clientWidth),clamp(e.clientY-r.top-box.clientTop,0,box.clientHeight)]}
function openPhotoView(){const d=$('photoDialog');if(d.open)return closePhotoView();if(!arr(activeQ?.images).some(x=>x?.file))return;photoInvoker=document.activeElement;const keep=centerAnchor();$('photoSlot').append($('photoInspector'));d.showModal();$('fullScreen').textContent='К станции';requestAnimationFrame(()=>setZoom(zoom,undefined,undefined,keep));$('closePhoto').focus()}
function closePhotoView(){const d=$('photoDialog');if(!d.open)return;returnAnchor=centerAnchor();d.close()}
function updateSubmit(){const b=$('submitAnswer');if(b)b.disabled=!photoAtLeastOne||!!(session?.mode==='exam'&&examSaveFailed14);const note=$('photoReq');if(note)note.hidden=photoAtLeastOne}
function lockExpiredExam14(){if(session?.mode!=='exam'||!examSaveFailed14)return;for(const e of $('answerCard').querySelectorAll('input,select,textarea'))e.disabled=true;updateSubmit()}
function updateDentalNotation(){const v=Array.from($('answerCard').querySelectorAll('[data-tooth]')).map(e=>e.value.trim()||'·');if(!$('dentalText')||v.length!==8)return;$('dentalText').innerHTML=`<span>2 ×</span><span class="fraction"><span class="upper">${esc(v.slice(0,4).join(' · '))}</span><span>${esc(v.slice(4).join(' · '))}</span></span><span>= ${v.every(s=>/^\d+$/.test(s))?2*v.reduce((a,b)=>a+Number(b),0):'?'}</span>`}
function renderTaxonomy(q,d,disabled){return `<fieldset><legend>1. Систематическая принадлежность</legend><p class="muted small">Каждый ранг проверяется отдельно. Если изображение не позволяет надёжно определить род или вид, выбери соответствующий вариант. Укажи только тот ранг, который подтверждается признаками.</p><table class="taxonomy"><tbody><tr><th scope="row">Тип</th><td>Хордовые · Chordata</td></tr><tr><th scope="row">Класс</th><td>Птицы · Aves</td></tr>${ranks.map(([key,label])=>{const values=chooseRank(q,key,d[key]);return `<tr><th scope="row"><label for="rank-${key}">${label}</label></th><td>${!disabled&&values.length>30?`<input class="rank-filter" type="search" data-rank-filter="${key}" placeholder="Найти по названию" aria-label="Поиск: ${label}" autocomplete="off">`:''}<select id="rank-${key}" data-field="${key}" ${disabled?'disabled':''}>${rankOptions(values,d[key],`Выбери ${label.toLocaleLowerCase('ru')}`)}</select></td></tr>`}).join('')}</tbody></table></fieldset>`}
function choiceOrder118(id,key,n){const order=Array.from({length:n},(_,i)=>i);let h=2166136261;for(const c of id+':'+key)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;for(let i=n-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;const j=h%(i+1);[order[i],order[j]]=[order[j],order[i]]}return order}
function renderChoiceGroup(q,d,key,label,hint,num,disabled){const data=arr(q[key]);return data.length?`<fieldset><legend>${num}. ${label}</legend><p class="muted small" style="margin-bottom:9px">${hint}</p><div class="choices">${choiceOrder118(q.id,key,data.length).map(i=>{const x=data[i];return `<label class="check"><input type="checkbox" data-choice="${key}" value="${i}" ${arr(d[key]).map(Number).includes(i)?'checked':''} ${disabled?'disabled':''}><span>${esc(x.label)}</span></label>`}).join('')}</div></fieldset>`:''}
function skullRankHint40(q){return ({species:'Укажи животное до вида; русское или латинское название.',genus:'Достаточно определения до рода; русское или латинское название.',family:'Достаточно определения до семейства; русское или латинское название.',order:'Достаточно определения до отряда; русское или латинское название.'})[q.identificationRank]||'Достаточно названия животного; латинское название тоже принимается.'}
function renderAnimal(q,d,disabled){return `<fieldset><legend>1. Определение</legend><div class="field"><label for="animalAnswer">Какое это животное?</label><input id="animalAnswer" data-field="animal" type="text" list="animalOptions" value="${esc(d.animal)}" placeholder="Начни вводить название или выбери из списка" autocomplete="off" ${disabled?'disabled':''}><datalist id="animalOptions">${identityPool(q).map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist><small>${q.group==='skull'?skullRankHint40(q):'Определи таксон по изображению; используй русское или латинское название.'}</small></div></fieldset>`}
function renderSkull(q,d,disabled){const values=arr(d.formula);return `<fieldset><legend>2. Зубная формула</legend><p class="muted small">Укажи типичную полную формулу постоянных зубов взрослого животного, не только сохранившиеся на образце: число зубов на <strong>одной половине</strong> верхней и нижней челюсти. Если зубов этого типа нет, поставь 0.</p><table class="dental"><thead><tr><th>Челюсть</th>${letters.map((l,i)=>`<th scope="col" title="${toothNames[i]}">${l}<br><span class="small">${toothNames[i]==='предкоренные'?'премол.':toothNames[i]}</span></th>`).join('')}</tr></thead><tbody>${['Верхняя','Нижняя'].map((jaw,j)=>`<tr><th scope="row">${jaw}</th>${letters.map((l,i)=>{const index=j*4+i;return `<td><label class="visually-hidden" for="tooth-${index}">${jaw} ${l} ${toothNames[i]}</label><input id="tooth-${index}" data-tooth="${index}" type="number" min="0" max="12" step="1" inputmode="numeric" value="${esc(values[index]??'')}" placeholder="?" ${disabled?'disabled':''}></td>`}).join('')}</tr>`).join('')}</tbody></table><div class="dental-notation" id="dentalText" aria-label="Зубная формула и общее число зубов"></div></fieldset><fieldset><legend>3. Тип питания</legend><label class="field" for="dietAnswer"><span>Какой тип питания наиболее характерен?</span><select id="dietAnswer" data-field="diet" ${disabled?'disabled':''}>${options(allDietChoices,d.diet,'Выбери тип питания')}</select></label></fieldset>`}
function regionalAnswer235(q,d){
 const field=(id,label,arr,current)=>`<label class="field" for="${id}"><span>${label}</span><select id="${id}" data-field="${id}">${options(arr,current,'Выбрать')}</select></label>`;
 const grid=renderSkull(q,d,false).split('<fieldset><legend>3. Тип питания')[0].replace('Укажи типичную полную формулу постоянных зубов взрослого животного, не только сохранившиеся на образце: число зубов на <strong>одной половине</strong> верхней и нижней челюсти. Если зубов этого типа нет, поставь 0.',`Укажи типичную формулу взрослого животного, даже если на данном экземпляре зуб утрачен. Укажи число зубов каждого типа; если тип отсутствует, впиши 0. Для каждого ряда выбери один общий способ записи.<label class="field" for="formulaScope235"><span>Как ты считаешь зубы?</span><select id="formulaScope235" data-field="formulaScope"><option value="half">На одной стороне челюсти</option><option value="whole" ${d.formulaScope==='whole'?'selected':''}>На обеих сторонах вместе</option></select></label>`).replace('id="dentalText"','id="regionalDentalStatic235" hidden');
 return `<fieldset><legend>1. Отряд · 2 балла</legend><label class="field" for="animalAnswer"><span>К какому отряду относится животное?</span><input id="animalAnswer" data-field="animal" value="${esc(d.animal)}" autocomplete="off" placeholder="Русское или латинское название"></label><p class="muted small">Имя вида не требуется. Используй разные ракурсы; А и Б обозначают разные экземпляры.</p></fieldset>`+grid.replace('2. Зубная формула','2. Зубная формула · 5 баллов')+`<fieldset><legend>3. Рацион · 2 балла</legend>${field('diet','Чем животное питается преимущественно?',regionalDiets235,d.diet)}</fieldset>`;
}
const regionalDiets235=['Хищник (преимущественно животная добыча)','Преимущественно насекомые','Травянистые растения','Преимущественно семена','Преимущественно ветви, кора и листья древесных растений','Смешанное питание'];

function specimenAnswer236(q,d){
 const field=(k,label,ph='Русское или латинское название')=>`<label class="field" for="${k}"><span>${label}</span><input id="${k}" data-field="${k}" maxlength="120" autocomplete="off" value="${esc(d[k])}" placeholder="${ph}"></label>`;
 return `<fieldset><legend>1. Систематика · 6,5 балла</legend><p class="muted small">Заполни все ранги самостоятельно, без списка вариантов. Вид указывай полным названием. ${esc(q.regionalPrompt237||'Сравни признаки музейной тушки с близкими видами нашей фауны.')}</p>${field('class236','Класс · 0,5')}${field('order236','Отряд · 1')}${field('family236','Семейство · 1')}${field('genus236','Род · 2')}${field('species236','Вид · 2')}</fieldset><fieldset><legend>2. Трофическая роль · 3 балла</legend>${field('role236','Название роли объекта в пищевой цепи','Название роли')}${field('orders236','Укажи характерные порядки консумента, если применимо','Номера через запятую (можно римскими цифрами)')}<p class="muted small">${esc(q.regionalTrophicPrompt237||'Возможны несколько порядков. Рассматривай обычные наземные цепи с максимум тремя передачами энергии от продуцента.')}</p></fieldset><fieldset><legend>3. Биология · до 6 баллов вручную</legend><p class="muted small">Запиши до шести независимых конкретных фактов. Голое описание видимого признака не засчитывается: объясни отличие от близкого вида или его функцию. Не повторяй пищевую роль. Сначала сдай письменный ответ; затем сверишь факты по критериям. Самооценка не выдаётся за автоматическую проверку жюри.</p>${Array.from({length:6},(_,i)=>`<label class="field" for="fact236-${i}"><span>Особенность ${i+1}</span><textarea rows="2" maxlength="560" id="fact236-${i}" data-field="fact236-${i}" placeholder="Конкретный факт и, если нужно, объяснение">${esc(d['fact236-'+i]||'')}</textarea></label>`).join('')}</fieldset>`;
}
const specimenExamples236=[
 'Сравнение: у взрослого самца домового воробья обычно серое темя, у данного вида каштановое; отдельное чёрное щёчное пятно помогает отличать его от домового и черногрудого воробьёв. Только название цвета без сравнения не засчитывай.',
 'Половой диморфизм в рисунке оперения развит слабо: самка и самец имеют сходный рисунок головы, в отличие от домового воробья с более явными различиями полов.',
 'Массивный конический клюв приспособлен к раскалыванию оболочек и обработке семян; форма клюва сама по себе вид не доказывает.',
 'Гнездится в полостях: дупла, отверстия построек или искусственные гнездовья; может образовывать разреженные гнездовые колонии. Не выдалбливает дупло самостоятельно.',
 'Выражена сезонная смена корма: существенная доля беспозвоночных в корме птенцов и весеннем рационе связана с ростом и размножением; в осенне-зимний период особенно важны семена. Одно лишь «консумент I/II» не считай.',
 'Вне сезона размножения часто кормится и ночует стаями; групповой поиск пищи и коллективные ночёвки отличают его от строго территориальных одиночных моделей поведения.',
 'Оба партнёра участвуют в строительстве и выращивании потомства; пара использует закрытую полость и чашу из травы/перья. Не удваивай балл за тот же факт о гнезде (см. выше).',
 'Характерен сельскохозяйственный ландшафт с живыми изгородями и придорожными зарослями; в отличие от часто связанного с густой застройкой домового воробья, тенденция предпочтения открытых сельских местообитаний выражена во многих регионах, но не абсолютно.'
];
function specimenManual236(q,a){
 const {facts,first,eligible:can,marked,confirmed}=manualState238(a);
 return `<section class="explanation" id="regionalManual236" data-manual-id="${esc(a.id)}" data-auto="${a.score}"><h3>Письменная биология · ручная рубрика (0–6)</h3><p>${can?'Зачёт возможен: определение рода или вида верно. Отметь только реальные самостоятельные, не повторяющиеся факты, сверив формулировку.':'По критериям РЭ засчитать эти пункты нельзя: для них нужен правильно установленный род или вид.'}</p><p class="muted small">Ниже — примеры возможных ответов (не исчерпывающий ключ). Точные совпадения текста не нужны. Не начисляй два балла за один смысл, общую характеристику всего класса, повтор трофического порядка или непояснённый внешний признак.</p><ol>${(q.regionalRubric237?.examples||specimenExamples236).map(t=>`<li>${esc(t)}</li>`).join('')}</ol><div class="choices">${facts.map((x,i)=>`<label class="check"><input type="checkbox" data-manual236="${i}" ${can&&first[i]?'':'disabled'} ${marked.includes(i)?'checked':''}><span><strong>Факт ${i+1}:</strong> ${esc(x.trim()||'Не заполнено')}${x.trim()&&!first[i]?' · повтор':''}</span></label>`).join('')}</div><output id="manualScore236" aria-live="polite">${marked.length}/6 вручную · условный итог ${a.score+marked.length}/15,5</output><div class="actions manual-confirm238"><button class="btn primary" type="button" id="confirmManual238" ${can?'':'disabled'}>Подтвердить самооценку</button><span id="manualConfirmStatus238" aria-live="polite">${!can?'По критериям ручная часть равна 0.':confirmed?'Самооценка подтверждена на этом устройстве.':'Отметь верные факты, затем подтверди (можно 0).'}</span></div><p class="muted small">Это отдельная самооценка, сохранённая на данном устройстве. В облачный журнал записываются исходный ответ и авторская автоматическая часть ${a.score}/9,5, а не неподтверждённый вручную итог.</p></section>`;
}
function saveManual236(e){
 if(!e.target.matches('[data-manual236]'))return;const p=$('regionalManual236');if(!p)return;
 const ids=[...p.querySelectorAll('[data-manual236]:checked:not(:disabled)')].map(e=>Number(e.dataset.manual236));
 const n=ids.length;try{localStorage.setItem(storageKey+':specimen-manual236:'+p.dataset.manualId,JSON.stringify(ids))}catch{showMessage('Самооценка не сохранена локально.','warning')}
 $('manualScore236').textContent=n+'/6 вручную · условный итог '+(Number(p.dataset.auto)+n)+'/15,5';
 const a=readOnlyResult||session?.attempts?.[activeQ?.id];if(a&&$('manualConfirmStatus238'))$('manualConfirmStatus238').textContent=manualState238(a).confirmed?'Самооценка подтверждена на этом устройстве.':'Отметки изменены. Подтверди самооценку.';
}

function renderAnswer(q,d,result){const display=!!result,reference=!!(q.referenceAfterIdentity&&q.group==='skull'),committed=!!d.identityCommitted;$('answerCard').innerHTML=(display?'':`<button class="btn smallbtn mobilePhotoBtn" id="mobilePhoto" type="button" ${photoLoaded?'':'disabled'}>Смотреть фото</button><header><div class="eyebrow">РАБОЧИЙ ЛИСТ</div><h2>${q.regionalSpecimen236?'Систематика объекта и биология':q.group==='bird'?'Классификация и признаки':q.group==='skull'?'Определение и зубы':'Распознавание земноводного'}</h2><p>${display?'Ответ зафиксирован. Разбор доступен ниже.':q.regionalSpecimen236?'Авторский вариант второго/третьего объекта РЭ 2025/26. Не полный тур. Автопроверка 9,5 + письменная биология 6 вручную.':q.regionalSheet?'Авторский вариант первого объекта РЭ 2025/26, не полный тур. Зачёт: отряд 2; резцы, клыки и предкоренные по 0,5 за клетку, коренные по 1; питание 2. Итог из 9.':'Заполни ответ до открытия ключа.'}</p></header>`+(q.regionalSpecimen236?specimenAnswer236(q,d):q.regionalSheet?regionalAnswer235(q,d):q.group==='bird'?renderTaxonomy(q,d,display)+renderChoiceGroup(q,d,'traits','Диагностические признаки','Осмотри все доступные ракурсы. Отметь только признаки, которые действительно различимы на представленных фотографиях.',2,display)+renderChoiceGroup(q,d,'features','Особенности вида','Отметь верные утверждения о биологии этого животного.',3,display):renderAnimal(q,d,display||reference&&committed)+(reference&&!display&&!committed?'<p class="notice">Учебный эталон: достаточно обоснованного определения до '+(q.identificationRank==='family'?'семейства':'рода')+'. Сначала зафиксируй определение; затем откроется каталожный вид для формулы.</p>':q.group==='skull'&&q.formula?(reference?'<p class="notice">Каталожный эталон для нормативной формулы и питания: '+esc(q.latin)+'. Определение уже зафиксировано.</p>':'')+renderSkull(q,d,display):'')))+`<div class="answer-actions">${!display?`<button id="submitAnswer" class="btn primary" type="button">${reference&&!committed?'Зафиксировать определение':session?.mode==='exam'?(session.group==='regional-cabinet238'?(session.index===2?'Сдать весь кабинет':'Сохранить и дальше'):'Сохранить ответ'):'Проверить определение'}</button> <p id="photoReq" class="errorText small" role="status" hidden>Дождись загрузки фотографии.</p>`:''}${result&&session?.mode==='practice'&&!session.finished&&!readOnlyResult?`<button class="btn" id="retryStation" type="button">Попробовать ещё раз</button>`:''}${session&&!readOnlyResult?`${session.finished?'<button class="btn" id="reviewBack" type="button">К итогам</button>':''}<button id="prevStation" class="btn" type="button" ${session.index>0?'':'disabled'}>Предыдущая</button><button id="nextStation" class="btn" type="button">${session.index===session.queue.length-1?(session.group==='regional-cabinet238'&&!session.finished?'Сдать весь кабинет':'К итогам'):'Следующая'}</button>`:'<button class="btn" id="backJournal" type="button">К журналу</button>'}</div>`;updateDentalNotation();updateSubmit();if(session?.mode==='exam'&&examSaveFailed14)lockExpiredExam14()}
function showValue(v){return Array.isArray(v)?(v.length?v.map(x=>String(x)).join('; '):'Ничего не выбрано'):(String(v??'').trim()||'Нет ответа')}
function sourceMarkup(q){const safe=arr(q.images).map((x,i)=>({text:`Фото ${i+1}: ${x.credit||'Автор указан в источнике'}${x.license?' · '+x.license:''}`,url:safeLink(x.url)}));const licenses=arr(q.images).filter(x=>x.licenseUrl).map(x=>({text:'Условия лицензии: '+x.license,url:safeLink(x.licenseUrl)})).filter((x,i,a)=>a.findIndex(y=>y.url===x.url)===i);const links=[...safe,...licenses,...arr(q.sources).map(x=>({text:x.title||x.url,url:safeLink(x.url)}))];return links.length?`<details class="source-list" open><summary>Источники и лицензии</summary>${links.map(x=>`<div>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.text)}</a>`:esc(x.text)}</div>`).join('')}</details>`:''}
function renderFeedback(q,result){const el=$('feedback');el.hidden=!result;el.parentElement.dataset.review=String(!!result);if(!result)return;const parts=arr(result.results);el.innerHTML=`<div class="review-head"><div><div class="eyebrow">РАЗБОР ОПРЕДЕЛЕНИЯ</div><h2>${esc(q.name)}${q.latin?` · <i>${esc(q.latin)}</i>`:''}</h2></div><div class="actions"><button type="button" id="reviewPhoto" class="btn smallbtn">Открыть фото</button><div class="review-result ${result.score===result.total?'':'incomplete'}" role="status">${scoreText(result)} · ${result.score===result.total?'верно':result.score>0?'частично':'неверно'}</div></div></div>${q.retired?`<div class="explanation"><h3>Архивная станция</h3><p>${esc(q.retireReason||'В новых раундах эта станция больше не используется.')} Зачёт относится к этой версии; актуальная версия проверяется отдельно.</p></div>`:''}<div class="review-grid">${parts.map(p=>`<article class="review-item ${p.correct?'right':'wrong'}"><div class="result-label">${p.correct?'✓ Верно':p.points>0?'◐ Частично':'✗ Ошибка'}${q.regionalSheet?' · '+esc(p.points)+'/'+esc(p.weight):''}</div><h3>${esc(p.label)}</h3><p class="useranswer">Твой ответ: ${esc(showValue(p.answer))}</p><p class="key">Ключ: ${esc(showValue(p.expected))}</p><p style="white-space:pre-line">${esc(p.explanation)}</p></article>`).join('')}</div>${q.explanation?`<div class="explanation"><h3>Как определить экземпляр</h3><p style="margin-top:7px;white-space:pre-line">${esc(q.explanation)}</p></div>`:''}${q.group==='amphibian'&&q.order?`<div class="explanation"><h3>Систематическое положение</h3><p>${esc(q.order)} · ${esc(q.family)} · ${esc(q.genus)} · ${esc(q.species)}</p></div>`:''}${q.group!=='bird'&&arr(q.traits).length?`<div class="explanation"><h3>Признаки для повторения</h3><ul>${q.traits.filter(x=>x.correct).map(x=>`<li>${esc(x.label)}${x.explanation?' — '+esc(x.explanation):''}</li>`).join('')}</ul></div>`:''}${q.regionalSpecimen236?specimenManual236(q,result):''}${sourceMarkup(q)}`}
function showStation(){if(!session||!session.queue.length)return showHome();const q=byId.get(session.queue[session.index]);if(!q)return showHome();if(session.finished&&!session.attempts[q.id])return showResults();readOnlyResult=null;setScreen('station');showStationSaveIssue14(session.mode==='exam'&&examSaveFailed14?'Время истекло. Ответы зафиксированы в памяти; повтори завершение после восстановления сохранения.':'');activeQ=q;document.title=`Зоопрактикум · станция ${session.index+1}`;photoAtLeastOne=false;$('specimenGroup').textContent=q.regionalSpecimen236?'НЕОПРЕДЕЛЁННЫЙ ОБЪЕКТ':groupInfo[q.group].small.toLocaleUpperCase('ru');$('viewerNote').textContent='Осмотри фотографию, используй ракурсы и масштаб. Название и источник снимка откроются после проверки.'+(q.retired?' Станция из ранее начатого раунда: оценка по прежнему ключу. Новая версия проверяется отдельно.':'');const result=session.attempts[q.id]||null;renderSessionHead();chooseImage(0);renderAnswer(q,session.drafts[q.id]||{},result);renderFeedback(q,result);updateClock()}
function showHistoryAttempt(a){if(journalAccessLocked())return false;const q=byId.get(a.taskId);if(!q)return false;journalReturnId33=lastScreen==='journal'?a.id:null;setScreen('station');historyHash33(a.id);activeQ=q;readOnlyResult=a;session=null;$('modeBadge').textContent='Архив ответа';$('stationNo').textContent=dateText(a.at);$('roundStatus').textContent=a.mode==='exam'?'Контрольная':'Практика';$('roundProgress').value=a.total?100*a.score/a.total:0;$('stationNav').innerHTML='';$('timer').hidden=true;$('finishBtn').hidden=true;$('specimenGroup').textContent=groupInfo[q.group].small.toLocaleUpperCase('ru');$('viewerNote').textContent='Разбор сохранённой попытки · ответ и оценка не изменяются.';photoAtLeastOne=false;chooseImage(0);renderAnswer(q,a.answers||{},a);renderFeedback(q,a);return true}
function submit(){if(!session||session.finished||!activeQ||!photoAtLeastOne||session.mode==='exam'&&examSaveFailed14)return;saveDraft();const q=activeQ,d=currentDraft();if(q.referenceAfterIdentity&&!d.identityCommitted){if(!String(d.animal||'').trim()){showMessage('Сначала введи определение.','warning');return}d.identityCommitted=true;saveLocal();if(localError){delete d.identityCommitted;showStationSaveIssue14('Не удалось зафиксировать определение. Повтори после восстановления сохранения.');return}showStationSaveIssue14('');renderAnswer(q,d,null);$('answerCard').scrollIntoView({block:'start'});return}if(session.mode==='exam'){if(session.index===session.queue.length-1)finishExam(true);else move(1);return}if(session.attempts[q.id])return;const a=grade(q,currentDraft(),'practice',session.id);if(!a.total)return;session.attempts[q.id]=a;if(!recordBatch([a])){delete session.attempts[q.id];showStationSaveIssue14('Не удалось сохранить ответ. Черновик остался; повтори проверку после восстановления сохранения.');return}showStation();$('feedback').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function move(delta){if(!session)return;if(session.mode==='practice'&&!session.finished&&!session.attempts[activeQ?.id]&&delta>0&&!confirm('Перейти без проверки? Черновик ответа сохранится.'))return;if(!session.finished)saveDraft();let n=session.index+delta;if(session.finished){while(n>=0&&n<session.queue.length&&!session.attempts[session.queue[n]])n+=delta;if(n<0||n>=session.queue.length)return showResults()}if(n<0)return;if(n>=session.queue.length){if(session.mode==='exam'&&!session.finished)return finishExam(true);if(session.mode==='practice'){const complete=Object.keys(session.attempts).length===session.queue.length;if(!complete&&!confirm('Показать итог по уже проверенным станциям? Непроверенные не войдут в результат.'))return;session.finished=true;if(!saveLocal()){session.finished=false;showStationSaveIssue14('Не удалось сохранить завершение раунда. Повтори после восстановления сохранения.');return}}showResults();return}selectStation21(n)}
function selectStation21(n){
 if(!session||!Number.isInteger(n)||n<0||n>=session.queue.length||session.finished&&!session.attempts[session.queue[n]])return false;
 const previous=session.index;
 if(n===previous){if(lastScreen!=='station')showStation();return true}
 session.index=n;
 if(!saveLocal()){session.index=previous;showStationSaveIssue14('Не удалось сохранить переход. Текущий раунд не изменён; повтори после восстановления сохранения.');return false}
 showStation();return true
}
function retryStation21(){
 if(!session||session.mode!=='practice'||session.finished||!activeQ||readOnlyResult||!session.attempts[activeQ.id])return false;
 const id=activeQ.id,oldAttempts=session.attempts,oldDrafts=session.drafts;
 session.attempts={...oldAttempts};session.drafts={...oldDrafts};delete session.attempts[id];delete session.drafts[id];
 if(!saveLocal()){session.attempts=oldAttempts;session.drafts=oldDrafts;showStationSaveIssue14('Не удалось начать повтор. Проверенный ответ и черновик сохранены в памяти; повтори после восстановления сохранения.');return false}
 showStation();return true
}
function finishExam(ask=true){if(!session||session.finished||session.mode!=='exam'||finishing)return;if(ask&&!confirm('Завершить контрольную? После этого ответы нельзя изменить, а ключи будут открыты. Незавершённые поля оцениваются как неверные.'))return;finishing=true;if(activeQ)saveDraft();const previousAttempts=session.attempts;session.attempts={...previousAttempts};const batch=[];for(const id of session.queue){const q=byId.get(id);if(!q)continue;const a=grade(q,session.drafts[id]||{},'exam',session.id);if(a.total){session.attempts[id]=a;batch.push(a)}}session.finished=true;if(!recordBatch(batch)){session.attempts=previousAttempts;session.finished=false;finishing=false;if(session.deadline<=Date.now()){examSaveFailed14=true;if(activeQ)lockExpiredExam14()}showStationSaveIssue14('Не удалось сохранить контрольную. Черновики остались; повтори сдачу после восстановления сохранения.');return}examSaveFailed14=false;finishing=false;showResults()}
function retryCurrentZoo40(attempts){const ids=[],revised=[],unavailable=[];for(const a of attempts){if(a.score===a.total&&!a.manualMax236)continue;const q=byId.get(a.taskId);if(q&&!q.retired)ids.push(q.id);else {let next=q;const seen=new Set();while(next?.retired){if(seen.has(next.id)){next=null;break}seen.add(next.id);const successor=byId.get(next.supersededBy);if(!successor||successor.group!==next.group||successor.revisionOf!==next.id){next=null;break}next=successor}if(next&&!next.retired){ids.push(next.id);revised.push(q.id)}else unavailable.push(a.taskId)}}return {ids:unique(ids),revised:unique(revised),unavailable:unique(unavailable)}}
function showResults(){if(!session)return showHome();const cabinet=session.group==='regional-cabinet238';setScreen('results');const a=session.queue.map(id=>session.attempts[id]).filter(Boolean),retry=retryCurrentZoo40(a);const score=a.reduce((n,x)=>n+x.score,0),total=a.reduce((n,x)=>n+x.total,0);$('results').innerHTML=`<div class="eyebrow">ИТОГ РАУНДА</div><h2>${cabinet?'Кабинет завершён · авторская тренировка':session.mode==='exam'?'Контрольная завершена':'Итог практики'}</h2><div class="result-summary"><div class="result-score"><strong>${score}/${total}</strong><span>${a.some(x=>x.manualMax236)?'Автопроверка · ещё до '+a.reduce((n,x)=>n+(x.manualMax236||0),0)+' баллов вручную':(total?Math.round(score/total*100):0)+'% по частям'}</span></div><div><h3>${cabinet?'Открой каждый бланк для подробного разбора':a.some(x=>x.manualMax236)?'Письменная рубрика откроется по строке ниже':`Полностью решено: ${a.filter(x=>x.score===x.total).length} из ${session.queue.length} станций`}</h3><p class="muted">${a.length} проверенных станций. Разбери каждый неверный пункт.</p></div></div>${cabinet?cabinetSummaryMarkup238(a):''}<div class="results-list">${session.queue.map((id,i)=>{const x=session.attempts[id],q=byId.get(id);return `<button class="resultrow" data-result-index="${i}" type="button" ${x?'':'disabled'}><span><strong>${cabinet?'Объект '+(i+1)+' · ':''}${x?esc(q.name):'Станция '+(i+1)}</strong><br><span class="muted small">${groupInfo[q.group].name}</span></span><span class="badge ${x&&x.score===x.total?'':'wrong'}">${x?scoreText(x)+(cabinet?manualStatusText238(x):''):'Не проверено'}</span></button>`}).join('')}</div><div class="actions"><button class="btn primary" id="resultHome" type="button">Меню практикума</button><button class="btn" id="resultErrors" type="button" ${retry.ids.length?'':'disabled'}>${cabinet?'Повторить письменные и ошибки':retry.revised.length?'Повторить ошибки · актуальные версии':'Повторить ошибки'}</button><button id="resultJournal" class="btn" type="button">Журнал попыток</button></div>${retry.revised.length?'<p class="muted small">Для архивных ошибок откроются актуальные версии — это новые независимые попытки. Старые ответы сохранены.</p>':''}${retry.unavailable.length?'<p class="muted small">Архивные ошибки без активной версии доступны в журнале.</p>':''}`}
let journalLimit125=100,journalReturnId33=null;
function journalAccessLocked(){return state.session?.mode==='exam'&&!state.session.finished}
const validHistoryId33=id=>typeof id==='string'&&/^[a-zA-Z0-9-]{10,80}$/.test(id);
function historyHash33(id){if(validHistoryId33(id))window.history.replaceState(null,'',location.pathname+location.search+'#attempt-'+encodeURIComponent(id));else if(location.hash.startsWith('#attempt-'))window.history.replaceState(null,'',location.pathname+location.search)}
async function openHistoryLink33(id){
 const blocked=()=>{historyHash33(null);showMessage('Журнал с ключами доступен после завершения контрольной.','warning');return false};
 const missing=()=>{historyHash33(null);showMessage('Не удалось открыть сохранённую попытку. Проверь журнал или синхронизацию.','warning');return false};
 if(journalAccessLocked())return blocked();if(!validHistoryId33(id))return missing();
 let a=state.history.find(x=>x.id===id);
 if(!a&&scope){
  const owner=scope,screen=lastScreen,hash=location.hash;
  try{const r=await request('/api/zoo-progress?attempt_id='+encodeURIComponent(id));if(scope===owner&&r.scope===owner&&r.attempt?.id===id)a=r.attempt}catch{}
  if(lastScreen!==screen||location.hash!==hash)return false;
  if(journalAccessLocked())return blocked();
 }
 return a&&a.id===id&&byId.has(a.taskId)&&Array.isArray(a.results)?showHistoryAttempt(a):missing();
}
function showJournal(more=false){if(journalAccessLocked()){showMessage('Журнал с ключами доступен после завершения контрольной.','warning');return false}const pos=more?window.scrollY:0,restore=!more&&lastScreen==='station'?journalReturnId33:null;journalReturnId33=null;if(!more&&lastScreen!=='station')journalLimit125=100;if(restore){const i=state.history.findIndex(a=>a.id===restore);if(i>=journalLimit125)journalLimit125=Math.ceil((i+1)/100)*100}historyHash33(null);setScreen('journal');const entries=state.history.slice(0,journalLimit125);$('journal').innerHTML=`<div class="eyebrow">ИСТОРИЯ ЗООПРАКТИКУМА</div><h2>Журнал попыток</h2><p class="muted">Показано ${entries.length} из ${state.history.length} сохранённых локальных попыток. Нажми на запись, чтобы увидеть исходные ответы и ключ.</p>${entries.length?`<div class="results-list">${entries.map(a=>`<button class="resultrow" type="button" data-attempt="${esc(a.id)}"><span><strong>${esc(a.title||byId.get(a.taskId)?.name||a.taskId)}</strong><br><span class="muted small">${dateText(a.at)} · ${esc(groupInfo[a.group]?.name||'Зоопрактикум')} · ${a.mode==='exam'?'контрольная':'практика'}${byId.get(a.taskId)?.retired?' · архивная версия':''}</span></span><span class="badge ${a.score===a.total?'':'wrong'}">${scoreText(a)}</span></button>`).join('')}</div>`:'<p class="notice">Пока нет проверенных станций. Попробуй любую коллекцию.</p>'}<div class="actions"><button class="btn primary" id="journalHome" type="button">Меню практикума</button><button class="btn" id="journalExport" type="button" ${entries.length?'':'disabled'}>Скачать результаты</button>${entries.length<state.history.length?'<button class="btn primary" id="journalMore125" type="button">Ещё до 100 попыток</button>':''}</div>`;if(more){$('journalMore125')?.focus({preventScroll:true});window.scrollTo({top:pos,behavior:'instant'})}else if(restore){[...$('journal').querySelectorAll('[data-attempt]')].find(b=>b.dataset.attempt===restore)?.focus()}}
function goHome(){restoreContrastHome();restoreCollectionHome();historyHash33(null);journalReturnId33=null;if(session&&!session.finished&&activeQ&&!readOnlyResult)saveDraft();session=state.session;showHome()}
function exportJournal(){if(journalAccessLocked())return false;const b=new Blob([JSON.stringify({format:'bioraid-zoology-v1',history:state.history},null,2)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='ZooPracticum-journal.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
// Contrastive recognition is independent of ordinary specimens/rounds/history.
const contrastPairs=arr(globalThis.ZOO_CONTRASTS).filter(p=>{
 if(!p||typeof p.id!=='string'||!/^[a-zA-Z0-9._-]{1,90}$/.test(p.id)||p.retired||!['bird','skull','amphibian'].includes(p.group)||typeof p.title!=='string'||typeof p.prompt!=='string'||arr(p.stationIds).length!==2||p.stationIds[0]===p.stationIds[1]||arr(p.photos).length!==2||arr(p.questions).length<2||p.questions.length>3)return false;
 const sets=contrastPhotoSets(p);
 return sets.length===2&&sets.every((files,i)=>files.length>=1&&files.length<=4&&new Set(files).size===files.length&&files.every(file=>{
  const q=byId.get(p.stationIds[i]),im=q?.images.find(x=>x.file===file);
  return q?.group===p.group&&im&&(!ownContrastMask(im)||Array.isArray(im.masksBeforeAnswer)&&im.masksBeforeAnswer.length===photoMaskBoxes(im,false,{ox:0,oy:0,iw:100,ih:100}).length);
 }))&&(!p.photoSets||Array.isArray(p.photoSets)&&p.photos.every((f,i)=>sets[i][0]===f))&&p.questions.every(q=>q&&typeof q.label==='string'&&arr(q.options).length>=2&&q.options.length<=10&&q.options.every(o=>typeof o==='string')&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&typeof q.explanation==='string');
});
const contrastById=new Map(contrastPairs.map(p=>[p.id,p]));
function contrastPhotoSets(p){return Array.isArray(p.photoSets)?p.photoSets.map(arr):p.photos.map(f=>[f])}
function ownContrastMask(im){return Object.prototype.hasOwnProperty.call(im,'masksBeforeAnswer')&&im.masksBeforeAnswer!=null}
function validContrastAttempt(a){return a&&typeof a.id==='string'&&/^[a-zA-Z0-9-]{10,80}$/.test(a.id)&&typeof a.taskId==='string'&&Number.isFinite(a.at)&&Number.isInteger(a.total)&&a.total>=2&&a.total<=3&&Number.isInteger(a.score)&&a.score>=0&&a.score<=a.total&&arr(a.answers).length===a.total&&a.answers.every(v=>Number.isInteger(v)&&v>=0&&v<10)}
function validContrastAnswers(p,answers){return !!p&&Array.isArray(answers)&&answers.length===p.questions.length&&answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<p.questions[i].options.length)}
function contrastGrade(p,answers){return validContrastAnswers(p,answers)?answers.reduce((n,a,i)=>n+Number(a===p.questions[i].answer),0):null}
function sameContrastEvent(a,b){return !!a&&!!b&&a.id===b.id&&a.taskId===b.taskId&&a.at===b.at&&JSON.stringify(a.answers)===JSON.stringify(b.answers)}
let contrastScope=null,contrastPrefix='',contrastRemote=new Map(),contrastSyncing=false,contrastPairId=null,contrastResult=null,contrastViews=[0,0],contrastOpener=null,contrastZoom=1,contrastZoomGeometry=null;
function setContrastScope(value){contrastScope=typeof value==='string'&&value?value:null;contrastPrefix='bioraid-zoo-contrast-v1:'+(contrastScope?'owner-'+encodeURIComponent(contrastScope):'offline')+':';contrastRemote.clear()}
function contrastKey(type,id){return contrastPrefix+type+':'+id}
function contrastLocal(){
 const list=[];if(!contrastPrefix)return list;
 try{const prefix=contrastKey('attempt','');for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k?.startsWith(prefix))continue;const a=JSON.parse(localStorage.getItem(k)||'null');if(validContrastAttempt(a)&&k===contrastKey('attempt',a.id))list.push(a)}}catch{}
 return list;
}
function contrastHistory(){
 const map=new Map(contrastRemote);for(const a of contrastLocal())if(a.pending||!map.has(a.id))map.set(a.id,a);
 return [...map.values()].sort((a,b)=>b.at-a.at||a.id.localeCompare(b.id));
}
function contrastLatest(id){return contrastHistory().find(a=>a.taskId===id)}
function storeContrastAttempt(a){if(!contrastPrefix)return false;try{localStorage.setItem(contrastKey('attempt',a.id),JSON.stringify(a));return true}catch{return false}}
function commitContrastAttempt(p,answers){
 const score=contrastGrade(p,answers);if(score===null)return null;
 const a={id:uid(),taskId:p.id,at:Math.max(Date.now(),(contrastLatest(p.id)?.at||0)+1),answers:answers.slice(),score,total:p.questions.length,pending:!!contrastScope};
 return storeContrastAttempt(a)?a:null; // The solution must never be shown before this succeeds.
}
function contrastDraft(id){try{return JSON.parse(localStorage.getItem(contrastKey('draft',id))||'null')}catch{return null}}
function saveContrastDraft(id,answers,afterId){
 if(!contrastPrefix)return false;try{localStorage.setItem(contrastKey('draft',id),JSON.stringify({answers,afterId}));return true}catch{return false}
}
function pendingContrastCount(){return contrastLocal().filter(a=>a.pending).length}
function trimContrastCache(){
 const rows=contrastLocal().filter(a=>!a.pending).sort((a,b)=>b.at-a.at),latest=new Set();
 if(rows.length<=500)return;try{for(const [i,a] of rows.entries()){if(i>=500&&latest.has(a.taskId))localStorage.removeItem(contrastKey('attempt',a.id));latest.add(a.taskId)}}catch{}
}
function contrastStatus(msg=''){
 const e=$('contrastStatus');if(!e)return;const n=pendingContrastCount();
 e.textContent=msg||(!contrastScope?'Локальный профиль · попытки не переносятся в облачный аккаунт автоматически.':n?'Ожидают синхронизации: '+n:'Попытки сохранены отдельно от раундов.');
}
async function syncContrast(){
 if(contrastSyncing||!contrastScope)return;contrastSyncing=true;let success=false;const owned=contrastScope;contrastStatus('Синхронизация сравнений…');
 try{
  const remote=await request('/api/zoo-contrast');if(remote.scope!==owned||contrastScope!==owned)throw Error('Профиль изменился');
  for(const a of arr(remote.history))if(validContrastAttempt(a))contrastRemote.set(a.id,a);
  for(const a of contrastLocal().filter(a=>a.pending)){
   if(contrastScope!==owned)throw Error('Профиль изменился');
   let ack=contrastRemote.get(a.id);
   if(!ack){const r=await request('/api/zoo-contrast',{scope:owned,id:a.id,taskId:a.taskId,at:a.at,answers:a.answers});if(!r.ok||r.id!==a.id||r.scope!==owned||contrastScope!==owned)throw Error('Попытка не подтверждена сервером');ack=r.attempt}
   if(!validContrastAttempt(ack)||!sameContrastEvent(a,ack))throw Error('Конфликт сохранения попытки');
   contrastRemote.set(ack.id,ack);if(!storeContrastAttempt({...ack,pending:false}))throw Error('Локальное подтверждение недоступно; попытка остаётся в очереди');
  }
  trimContrastCache();success=true;contrastStatus('Сравнения синхронизированы.');
  if(lastScreen==='contrast'&&!contrastPairId){const id=document.activeElement?.dataset.contrastPair;renderContrastList();if(id)$('contrastBody').querySelector('[data-contrast-pair="'+id+'"]')?.focus({preventScroll:true})}
  else if(lastScreen==='contrast'&&!contrastResult&&!contrastDraft(contrastPairId)&&contrastLatest(contrastPairId)&&!readContrastAnswers().some(Number.isInteger))renderContrastPair(contrastPairId,false);
 }catch(e){contrastStatus('Синхронизация не завершена. '+(pendingContrastCount()?'Очередь сохранена локально; повтори синхронизацию.':'Попробуй ещё раз.'))}
 finally{contrastSyncing=false;if(success&&pendingContrastCount())setTimeout(syncContrast,0)}
}
function contrastText(v){return (Array.isArray(v)?v:[v]).filter(x=>typeof x==='string'&&x.trim()).flatMap(x=>x.split('\n')).filter(x=>x.trim()).map(x=>'<p>'+esc(x)+'</p>').join('')}
function contrastImage(p,side,index){return byId.get(p.stationIds[side])?.images.find(x=>x.file===contrastPhotoSets(p)[side][index])}
const contrastSide=side=>side===0?'A':'B';
function contrastImageMarkup(p,side,index,reviewed,main){
 const im=contrastImage(p,side,index),letter=contrastSide(side),boxes=photoMaskBoxes(im,reviewed,{ox:0,oy:0,iw:100,ih:100});
 if(!im)return '';
 const src=assetPath(im.file);
 return '<div class="contrastPhotoWrap"><img src="'+esc(src)+'" alt="Образец '+letter+', ракурс '+(index+1)+'" '+(main?'data-contrast-main="'+side+'" ':'')+(boxes.length?'data-contrast-masked="true" ':'')+'draggable="false"><div class="contrastMasks" aria-hidden="true">'+boxes.map(b=>'<span style="left:'+b.left+'%;top:'+b.top+'%;width:'+b.width+'%;height:'+b.height+'%"></span>').join('')+'</div></div>';
}
function contrastPhotoMarkup(p,side,reviewed){
 const files=contrastPhotoSets(p)[side],index=contrastViews[side],letter=contrastSide(side);
 return '<figure class="contrastFigure"><figcaption><b>Образец '+letter+'</b><button type="button" class="btn smallbtn" data-contrast-zoom="'+side+'">Увеличить</button></figcaption>'+
 (files.length>1?'<div class="contrastViews" role="group" aria-label="Ракурсы образца '+letter+'">'+files.map((_,i)=>'<button type="button" class="btn smallbtn" data-contrast-view="'+side+':'+i+'" aria-pressed="'+(i===index)+'">Ракурс '+(i+1)+'</button>').join('')+'</div>':'')+
 '<div class="contrastPhotoFrame" id="contrastImage'+side+'">'+contrastImageMarkup(p,side,index,reviewed,true)+'</div></figure>';
}
function contrastApplyMask(img){
 if(!img?.matches?.('[data-contrast-masked]')||!img.complete||!img.naturalWidth||!img.offsetWidth||!img.offsetHeight)return;
 const m=img.parentElement.querySelector('.contrastMasks');Object.assign(m.style,{left:img.offsetLeft+'px',top:img.offsetTop+'px',width:img.offsetWidth+'px',height:img.offsetHeight+'px'});img.dataset.contrastMaskReady='true';
}
function setContrastZoom(next){
 const box=$('contrastDialogImage'),img=box?.querySelector('img');
 contrastZoom=clamp(Number(next)||1,1,4);
 const ready=!!(img?.complete&&img.naturalWidth&&img.naturalHeight&&box.clientWidth&&box.clientHeight);
 $('contrastZoomPercent').textContent=Math.round(contrastZoom*100)+'%';$('contrastZoomOut').disabled=!ready||contrastZoom<=1;$('contrastZoomIn').disabled=!ready||contrastZoom>=4;$('contrastZoomFit').disabled=!ready||contrastZoom<=1;
 $('contrastZoomIssue').hidden=!(img?.complete&&!img.naturalWidth);
 if(!ready)return;
 const old=contrastZoomGeometry,anchor=old?imageAnchor(old,box.scrollLeft,box.scrollTop,old.w/2,old.h/2):[.5,.5],g=imageGeometry(box.clientWidth,box.clientHeight,img.naturalWidth,img.naturalHeight,contrastZoom);
 Object.assign(img.parentElement.style,{width:g.cw+'px',height:g.ch+'px'});Object.assign(img.style,{width:g.iw+'px',height:g.ih+'px',left:g.ox+'px',top:g.oy+'px'});
 contrastApplyMask(img);img.dataset.contrastZoomReady='true';
 const [left,top]=imageOffsets(g,anchor,g.w/2,g.h/2);box.scrollLeft=left;box.scrollTop=top;contrastZoomGeometry=g;
}
function contrastZoomKey(e){if(['+','=','Add','-','Subtract','0'].includes(e.key)){e.preventDefault();setContrastZoom(e.key==='0'?1:contrastZoom+(['-','Subtract'].includes(e.key)?-.25:.25))}}
function contrastRefreshPhotos(){
 if($('contrastDialog')?.open)setContrastZoom(contrastZoom);
 for(const img of document.querySelectorAll('#contrast img[data-contrast-masked],#contrastDialog img[data-contrast-masked]'))contrastApplyMask(img);
 updateContrastSubmit();
}
function updateContrastSubmit(){
 const submit=$('contrastSubmitBtn');if(!submit)return;
 const photos=[...$('contrast').querySelectorAll('[data-contrast-main]')],ready=photos.length===2&&photos.every(im=>im.complete&&im.naturalWidth&&(!im.hasAttribute('data-contrast-masked')||im.dataset.contrastMaskReady==='true'));
 const answers=readContrastAnswers();submit.disabled=!ready||!validContrastAnswers(contrastById.get(contrastPairId),answers);
 const error=$('contrastPhotoIssue');if(error)error.hidden=!photos.some(im=>im.complete&&!im.naturalWidth);
}
function readContrastAnswers(){const p=contrastById.get(contrastPairId);return p?p.questions.map((_,i)=>{const a=$('contrastBody').querySelector('input[name="contrastAnswer'+i+'"]:checked');return a?Number(a.value):null}):[]}
function contrastHash(id){window.history.replaceState(null,'',location.pathname+location.search+(id?'#contrast-'+encodeURIComponent(id):'#contrast'))}
function contrastHeadingFocus(){$('contrastBody').querySelector('h2')?.focus()}
function renderContrastList(){
 contrastPairId=null;contrastResult=null;
 const latest=new Map();for(const a of contrastHistory())if(!latest.has(a.taskId))latest.set(a.taskId,a);
 const wrong=new Set(summarize().wrong.map(a=>a.taskId));
 const priority=p=>p.priority||p.stationIds.some(id=>wrong.has(id))?0:!latest.has(p.id)?1:latest.get(p.id).score!==latest.get(p.id).total?2:3;
 const groups=Object.keys(groupInfo).map(group=>{const rows=contrastPairs.filter(p=>p.group===group).sort((a,b)=>priority(a)-priority(b));return rows.length?'<h3>'+esc(groupInfo[group].name)+'</h3><div class="contrastGrid">'+rows.map(p=>{const a=latest.get(p.id);return '<button class="btn contrastTile" type="button" data-contrast-pair="'+esc(p.id)+'"><span><strong>'+esc(p.title)+'</strong><small>'+p.questions.length+' вопроса · '+(p.priority||p.stationIds.some(id=>wrong.has(id))?'рекомендуем по ошибкам':a?'последняя проверка '+a.score+'/'+a.total:'новая пара')+'</small></span><span aria-hidden="true">→</span></button>'}).join('')+'</div>':''}).join('');
 $('contrastBody').innerHTML='<div class="eyebrow">СРАВНИТЕЛЬНАЯ МОРФОЛОГИЯ</div><h2 tabindex="-1">Сравни похожие образцы</h2><p class="muted">Два настоящих препарата. Выбери наблюдаемые различия и оцени, когда точный диагноз невозможен. '+contrastPairs.length+' пар · отдельный журнал, обычный раунд сохраняется.</p>'+groups;
}
function contrastCredits(p){
 const photos=contrastPhotoSets(p).flatMap((files,side)=>files.map((_,i)=>({im:contrastImage(p,side,i),side,i})));
 const credit=photos.map(({im,side,i})=>{const url=safeLink(im.url||im.originalUrl),license=safeLink(im.licenseUrl);return '<li>Образец '+contrastSide(side)+', ракурс '+(i+1)+': '+esc(im.credit||'Автор указан в источнике')+' · '+esc(im.license||'Лицензия указана в источнике')+(url?' · <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Оригинал</a>':'')+(license?' · <a href="'+esc(license)+'" target="_blank" rel="noopener noreferrer">Лицензия</a>':'')+'</li>'}).join('');
 const sources=arr(p.sources).filter(x=>safeLink(x?.url)).map(x=>'<li><a href="'+esc(safeLink(x.url))+'" target="_blank" rel="noopener noreferrer">'+esc(x.title||'Источник')+'</a></li>').join('');
 return '<details class="contrastSources"><summary>Фотографии и научные источники</summary><ul>'+credit+sources+'</ul></details>';
}
function renderContrastPair(id,resetViews=true){
 const p=contrastById.get(id);if(!p)return renderContrastList();contrastPairId=id;if(resetViews)contrastViews=[0,0];
 const latest=contrastLatest(id),d=contrastDraft(id),editable=d?.afterId===(latest?.id||null);contrastResult=latest&&!editable?latest:null;
 const reviewed=!!contrastResult,shown=editable?arr(d.answers):[];
 const images='<div class="contrastPhotos">'+contrastPhotoMarkup(p,0,reviewed)+contrastPhotoMarkup(p,1,reviewed)+'</div>';
 const review=reviewed?'<div class="notice contrastResult" role="status"><strong>Последняя проверка: '+contrastResult.score+' / '+contrastResult.total+'</strong><span>Учебные баллы за сравнение; не прибавляются к освоенным экземплярам.</span></div>'+
 '<div class="contrastReview">'+p.questions.map((q,i)=>{const given=contrastResult.answers[i],ok=given===q.answer;return '<article class="review-item"><strong class="'+(ok?'contrastCorrect':'contrastWrong')+'">'+(ok?'✓ Верно':'✕ Ошибка')+' · '+esc(q.label)+'</strong><p>Твой ответ: '+esc(q.options[given]??'Не отвечено')+'</p><p><b>Верный ответ:</b> '+esc(q.options[q.answer])+'</p><p>'+esc(q.explanation)+'</p></article>'}).join('')+'</div>'+
 '<h3>Сопоставление экземпляров</h3>'+p.stationIds.map((id,i)=>{const q=byId.get(id);return '<p><b>Образец '+contrastSide(i)+':</b> '+esc(q.name)+(q.latin?' · '+esc(q.latin):'')+' (каталожная подпись)</p>'}).join('')+contrastText(p.comparison)+'<h3>Границы определения</h3>'+contrastText(p.limits)+contrastCredits(p)+'<button type="button" class="btn primary" id="contrastRepeat">Решить заново</button>':'';
 const form=reviewed?'':'<p class="muted small">Осмотри оба образца. Вопросы могут опираться на дополнительные ракурсы; увеличивай снимки при необходимости.</p><form id="contrastForm">'+p.questions.map((q,i)=>'<fieldset class="contrastQuestion"><legend>'+esc((i+1)+'. '+q.label)+'</legend><div class="choices">'+q.options.map((o,j)=>'<label class="check"><input type="radio" name="contrastAnswer'+i+'" value="'+j+'" '+(shown[i]===j?'checked':'')+'><span>'+esc(o)+'</span></label>').join('')+'</div></fieldset>').join('')+'<p class="errorText" id="contrastPhotoIssue" role="alert" hidden>Не удалось загрузить фото. <button type="button" class="btn smallbtn" id="contrastPhotoRetry">Повторить загрузку</button></p><p id="contrastSaveIssue" class="errorText" role="alert" hidden></p><button class="btn primary" id="contrastSubmitBtn" type="submit" disabled>Проверить ответы</button></form>';
 $('contrastBody').innerHTML='<div class="actions"><button type="button" class="btn subtle" id="contrastBack">Все пары</button><span class="tag">'+esc(groupInfo[p.group].name)+'</span></div><h2 tabindex="-1">'+esc(p.title)+'</h2><p>'+esc(p.prompt)+'</p>'+(reviewed?'<details class="contrastPhotoDetails"><summary>Открыть фотографии A и B</summary>'+images+'</details>'+review:images+form);
 if(!reviewed)requestAnimationFrame(contrastRefreshPhotos);
}
function openContrast(id=null,syncNow=false){
 if(!contrastPairs.length)return;
 if(session?.mode==='exam'&&!session.finished){showMessage('Сначала заверши действующую контрольную, чтобы не открывать подсказки.','warning');window.history.replaceState(null,'',location.pathname+location.search);return}
 setScreen('contrast');if(contrastById.has(id)){contrastHash(id);renderContrastPair(id)}else{contrastHash();renderContrastList()}
 contrastStatus();contrastHeadingFocus();if(syncNow)void syncContrast();
}
function switchContrastView(side,index){
 const p=contrastById.get(contrastPairId);if(!p||![0,1].includes(side)||!Number.isInteger(index)||!contrastPhotoSets(p)[side]?.[index])return;
 contrastViews[side]=index;$('contrastImage'+side).innerHTML=contrastImageMarkup(p,side,index,!!contrastResult,true);
 for(const b of $('contrast').querySelectorAll('[data-contrast-view]'))if(b.dataset.contrastView.startsWith(side+':'))b.setAttribute('aria-pressed',String(b.dataset.contrastView===side+':'+index));
 requestAnimationFrame(contrastRefreshPhotos);
}
function openContrastPhoto(side,invoker){
 const p=contrastById.get(contrastPairId);if(!p||![0,1].includes(side))return;contrastOpener=invoker;contrastZoom=1;contrastZoomGeometry=null;
 $('contrastDialogTitle').textContent='Образец '+contrastSide(side)+' · ракурс '+(contrastViews[side]+1);
 $('contrastDialogImage').innerHTML=contrastImageMarkup(p,side,contrastViews[side],!!contrastResult,false);$('contrastDialog').showModal();setContrastZoom(1);requestAnimationFrame(contrastRefreshPhotos)
}
function contrastSubmit(){
 const p=contrastById.get(contrastPairId),answers=readContrastAnswers(),saveIssue=$('contrastSaveIssue'),submit=$('contrastSubmitBtn');
 if(!p||contrastResult||!submit||submit.disabled)return;
 const a=commitContrastAttempt(p,answers);if(!a){saveIssue.hidden=false;saveIssue.textContent='Не удалось сохранить ответы на устройстве. Разбор не открыт. Освободи место и повтори сохранение.';return}
 // A leftover draft cannot hide this attempt: its afterId is from the previous result, not a.id.
 try{localStorage.removeItem(contrastKey('draft',p.id))}catch{}
 renderContrastPair(p.id,false);contrastStatus();contrastHeadingFocus();void syncContrast()
}
function restoreContrastHome(){if(lastScreen==='contrast')window.history.replaceState(null,'',location.pathname+location.search)}
function bindContrast(){
 $('contrastBtn').addEventListener('click',()=>openContrast(null,true));$('contrastSync').addEventListener('click',()=>void syncContrast());
 $('contrast').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.contrastPair)openContrast(b.dataset.contrastPair);
  if(b.id==='contrastBack')openContrast();
  if(b.dataset.contrastView){const [side,index]=b.dataset.contrastView.split(':').map(Number);switchContrastView(side,index)}
  if(b.dataset.contrastZoom!==undefined)openContrastPhoto(Number(b.dataset.contrastZoom),b);
  if(b.id==='contrastRepeat'){const p=contrastById.get(contrastPairId);if(p&&saveContrastDraft(p.id,Array(p.questions.length).fill(null),contrastResult?.id||null)){renderContrastPair(p.id,false);contrastHeadingFocus()}else contrastStatus('Не удалось начать новое сохранение; прежний разбор остаётся доступен.')}
  if(b.id==='contrastPhotoRetry'){for(const img of $('contrast').querySelectorAll('[data-contrast-main]'))if(img.complete&&!img.naturalWidth){delete img.dataset.contrastMaskReady;const u=new URL(img.src);u.searchParams.set('retry',Date.now());img.src=u.href}updateContrastSubmit()}
 });
 $('contrast').addEventListener('change',e=>{if(e.target.matches('input[type="radio"][name^="contrastAnswer"]')){const p=contrastById.get(contrastPairId);if(p&&!saveContrastDraft(p.id,readContrastAnswers(),contrastLatest(p.id)?.id||null))contrastStatus('Не удалось сохранить черновик. Не закрывай вкладку до проверки.');updateContrastSubmit()}});
 $('contrast').addEventListener('submit',e=>{if(e.target.id==='contrastForm'){e.preventDefault();contrastSubmit()}});
 for(const id of ['contrast','contrastDialog']){const el=$(id);el.addEventListener('load',e=>{if(e.target.tagName==='IMG')contrastRefreshPhotos()},true);el.addEventListener('error',e=>{if(e.target.tagName==='IMG')contrastRefreshPhotos()},true)}
 $('contrastZoomOut').addEventListener('click',()=>setContrastZoom(contrastZoom-.25));$('contrastZoomIn').addEventListener('click',()=>setContrastZoom(contrastZoom+.25));$('contrastZoomFit').addEventListener('click',()=>setContrastZoom(1));$('contrastDialogImage').addEventListener('keydown',contrastZoomKey);
 $('contrastDialogClose').addEventListener('click',()=>$('contrastDialog').close());$('contrastDialog').addEventListener('close',()=>{contrastOpener?.focus({preventScroll:true});contrastOpener=null});
 window.addEventListener('resize',()=>{if(lastScreen==='contrast')contrastRefreshPhotos()});window.addEventListener('online',()=>{if(contrastScope&&pendingContrastCount())void syncContrast()});
}

// Read-only catalogue. Never creates, grades, resumes or saves a practice attempt.
const collectionRanks={species:'До вида',genus:'До рода',family:'До семейства',order:'До отряда',unknown:'Уровень не уточнён'};
const collectionPageSize=24;
function collectionRank(q){
 if(q.familyUncertain)return 'family';if(q.speciesUncertain)return 'genus';
 if(Object.prototype.hasOwnProperty.call(collectionRanks,q.identificationRank))return q.identificationRank;
 return q.group==='bird'?'species':'unknown';
}
function collectionStudy(q){return !!(q.studyOnly||q.museumReferenceOnly)}
function collectionHistorical(q){const h=globalThis.ZOO_HISTORICAL?.[q.id];return h&&typeof h==='object'&&typeof h.historicalName==='string'&&h.historicalName.trim()?h:null}
function collectionTerms(q){
 const h=collectionHistorical(q),base=[q.id,q.name,q.latin,q.referenceSpecies,q.historicalConcept?.name,h?.historicalName,...[h?.modernName].flat(),...arr(q.acceptedNames)];
 if(q.group==='bird'||q.group==='amphibian')base.push(q.order,q.family,q.genus,q.species,...Object.values(q.rankAliases||{}).flatMap(arr));
 return norm(base.filter(Boolean).join(' '));
}
const collectionIndex=zoo.map(q=>({q,rank:collectionRank(q),terms:collectionTerms(q)})).sort((a,b)=>a.q.name.localeCompare(b.q.name,'ru')||(a.q.latin||'').localeCompare(b.q.latin||'')||a.q.id.localeCompare(b.q.id));
function collectionSearch(query='',group='',rank=''){
 const terms=norm(query).split(' ').filter(Boolean);
 return collectionIndex.filter(x=>(!group||x.q.group===group)&&(!rank||rank==='study'&&collectionStudy(x.q)||x.rank===rank)&&terms.every(t=>x.terms.includes(t))).map(x=>x.q);
}
function collectionPage(rows,page){
 const pages=Math.max(1,Math.ceil(rows.length/collectionPageSize)),current=clamp(Number.isInteger(page)?page:1,1,pages);
 return {pages,page:current,rows:rows.slice((current-1)*collectionPageSize,current*collectionPageSize),total:rows.length};
}
function collectionBadges(q){
 return [groupInfo[q.group].name,collectionRanks[collectionRank(q)],q.studyOnly?'Учебный эталон':'',q.museumReferenceOnly?'Музейный эталон':''].filter(Boolean).map(s=>'<span class="tag">'+esc(s)+'</span>').join('');
}
function collectionCard(q){
 const im=q.images.find(x=>x.file);
 const taxonomy=q.group==='bird'||q.group==='amphibian'?[q.order,q.family].filter(Boolean).join(' · '):'',h=collectionHistorical(q),historical=h&&norm(h.historicalName)!==norm(q.latin)?h.historicalName:'';
 return '<button class="btn collectionSampleCard" data-collection-id="'+esc(q.id)+'" type="button"><img loading="lazy" decoding="async" src="'+esc(assetPath(im.file))+'" alt=""><span class="collectionSampleText"><strong>'+esc(q.name)+'</strong>'+(q.latin?'<i>'+esc(q.latin)+'</i>':'')+(taxonomy?'<small>'+esc(taxonomy)+'</small>':'')+(historical?'<small>Кузнецов: '+esc(historical)+'</small>':'')+'<span class="collectionBadges">'+collectionBadges(q)+'</span></span><span class="collectionCardArrow" aria-hidden="true">→</span></button>';
}
function collectionTraits(rows,title){
 return arr(rows).length?'<section class="collectionInfo"><h3>'+esc(title)+'</h3><div class="collectionTraitList">'+rows.map(x=>'<article class="review-item '+(x.correct?'right':'wrong')+'"><strong>'+esc(x.correct?'✓ Характерно для ключа':'✕ Не соответствует ключу')+' · '+esc(x.label)+'</strong>'+(x.explanation?'<p>'+esc(x.explanation)+'</p>':'')+'</article>').join('')+'</div></section>':'';
}
function collectionFormula(q){
 if(!q.formula)return '';
 const formulas=[q.formula,...arr(q.formulaAlternatives),...arr(q.formula.variants)].filter(f=>Array.isArray(f.upper)&&f.upper.length===4&&Array.isArray(f.lower)&&f.lower.length===4);
 const distinct=[...new Map(formulas.map(f=>[JSON.stringify([f.upper,f.lower]),f])).values()];
 return distinct.length?'<section class="collectionInfo"><h3>Зубная формула эталонного таксона</h3><p class="muted small">I — резцы, C — клыки, P — предкоренные, M — коренные. На одну половину каждой челюсти. Это эталонный ключ, а не утверждение, что все зубы видны на данном снимке.</p><div class="collectionDental">'+distinct.map((f,i)=>'<div><span class="tag">'+(i?'Допустимый вариант '+i:'Основной вариант')+'</span><span class="collectionDentalFormula"><span>2 ×</span><span class="fraction"><span class="upper">'+esc(f.upper.join(' · '))+'</span><span class="lower">'+esc(f.lower.join(' · '))+'</span></span></span></div>').join('')+'</div>'+(q.diet?'<p><b>Тип питания в ключе:</b> '+esc(q.diet)+'</p>':'')+(q.dietExplanation?'<p>'+esc(q.dietExplanation)+'</p>':'')+'</section>':'';
}
function collectionTaxonomy(q){
 if(!['bird','amphibian'].includes(q.group))return '';
 const list=ranks.filter(([k])=>typeof q[k]==='string'&&q[k].trim());
 return list.length?'<section class="collectionInfo"><h3>Каталожная систематика</h3><p class="muted small">Подписи из базы; точность определения по фотографии отмечена отдельно.</p><dl class="collectionTaxonomy">'+list.map(([k,label])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(q[k])+'</dd></div>').join('')+'</dl></section>':'';
}
function collectionHistoricalMarkup(q){
 const h=collectionHistorical(q);if(!h)return '';const statuses={'verified-species':'Вид подтверждён по фото','genus-only':'Совпадение на уровне рода','family-only':'Совпадение на уровне семейства','order-only':'Совпадение на уровне отряда','head-only-review':'Нужен дополнительный ракурс','partial':'Частичное совпадение','candidate':'Каталожный кандидат','museum-reference':'Музейный эталон'};
 return '<section class="collectionInfo"><h3>Определитель Кузнецова · историческая запись</h3><dl class="collectionTaxonomy"><div><dt>Историческое имя</dt><dd>'+esc(h.historicalName)+'</dd></div>'+(h.modernName?'<div><dt>Современное имя</dt><dd>'+esc(Array.isArray(h.modernName)?h.modernName.join('; '):h.modernName)+'</dd></div>':'')+(h.page!==null&&h.page!==undefined&&h.page!==''?'<div><dt>Страница</dt><dd>'+esc(h.page)+'</dd></div>':'')+(statuses[h.scope]?'<div><dt>Сопоставление</dt><dd>'+esc(statuses[h.scope])+'</dd></div>':'')+'</dl><p class="muted small">Историческая запись отражает концепт из указателя, а не автоматически доказанный вид по фотографии.</p>'+(typeof h.note==='string'&&h.note.trim()?'<p class="collectionExplanation">'+esc(h.note)+'</p>':'')+'</section>';
}
function collectionDetailMarkup(q){
 const rank=collectionRank(q),specific=q.speciesUncertaintyNote||'';
 const caution=rank==='species'?'В ключе этой станции предусмотрено определение до вида. Учитывай ракурс, сохранность и совокупность признаков.':rank==='unknown'?'Уровень определения по фото в базе не уточнён. Не делай видовой вывод только по подписи.':'В ключе этой станции предусмотрено определение только '+collectionRanks[rank].toLocaleLowerCase('ru')+'. Более точное каталожное имя не доказывается одним снимком.';
 const views=q.images.filter(x=>x.file),viewButtons=views.map((x,i)=>'<button type="button" class="viewbtn" data-collection-view="'+i+'" aria-pressed="'+(i===0)+'"><span>Ракурс '+(i+1)+'</span></button>').join('');
 return '<div class="actions collectionDetailNav"><button type="button" class="btn subtle" id="collectionBack">← К списку</button><span class="tag">СПРАВОЧНЫЙ ОБРАЗЕЦ · БЕЗ ОЦЕНКИ</span></div><div class="collectionTitle"><div class="eyebrow">КАТАЛОЖНОЕ НАЗВАНИЕ</div><h2 tabindex="-1">'+esc(q.name)+'</h2>'+(q.latin?'<p class="collectionLatin">'+esc(q.latin)+'</p>':'')+'<div class="collectionBadges">'+collectionBadges(q)+'</div></div><div class="collectionDetailGrid"><section class="collectionVisual"><div id="collectionPhotoHost"><div id="collectionPhotoInspector"><div class="viewer-tools collectionZoomTools"><button type="button" class="btn smallbtn" id="collectionZoomOut" aria-label="Уменьшить фото">−</button><label class="zoom"><span class="visually-hidden">Масштаб</span><input id="collectionZoomRange" type="range" min="1" max="4" step="0.25" value="1"><output id="collectionZoomPercent" class="percent" for="collectionZoomRange">100%</output></label><button type="button" class="btn smallbtn" id="collectionZoomIn" aria-label="Увеличить фото">+</button><button type="button" class="btn smallbtn" id="collectionZoomFit">Вписать</button><button type="button" class="btn smallbtn wide-btn" id="collectionFullScreen">Во весь экран</button></div><div class="views" id="collectionViews" aria-label="Ракурсы образца">'+viewButtons+'</div><p id="collectionViewContext" class="muted small"></p><div id="collectionZoomBox" class="collectionZoomBox" tabindex="0" aria-label="Фотография и масштабирование"><div id="collectionZoomCanvas"><img id="collectionPhoto" alt="" draggable="false"></div><p id="collectionPhotoError" class="photo-error" hidden>Фото не загрузилось. <button type="button" class="btn smallbtn" id="collectionPhotoRetry">Повторить</button></p></div><p class="viewer-help">Масштаб: +, −, 0 или ползунок. При увеличении перемещай снимок прокруткой, пальцем или стрелками.</p></div></div></section><div class="collectionFacts"><div class="explanation collectionCaution"><h3>Границы определения</h3><p>'+esc(caution)+'</p>'+(specific?'<p>'+esc(specific)+'</p>':'')+(q.studyOnly?'<p><b>Учебный эталон:</b> не используется как строгая контрольная станция.</p>':'')+(q.museumReferenceOnly?'<p><b>Музейный эталон:</b> каталожный объект и границы определения по фото различаются.</p>':'')+(q.referenceSpecies?'<p><b>Эталон:</b> '+esc(q.referenceSpecies)+'</p>':'')+'</div>'+collectionTaxonomy(q)+collectionHistoricalMarkup(q)+(q.group==='skull'?collectionFormula(q):'')+'</div></div>'+(q.explanation?'<section class="collectionInfo"><h3>Как определить экземпляр</h3><p class="collectionExplanation">'+esc(q.explanation)+'</p></section>':'')+collectionTraits(q.traits,'Диагностические признаки и отличия')+collectionTraits(q.features,'Биология и особенности вида')+sourceMarkup(q);
}
let collectionFilters={query:'',group:'',rank:'',page:1},collectionActiveId=null,collectionView=0,collectionZoom=1,collectionGeometry=null,collectionReady=false,collectionPhotoInvoker=null;
function collectionHash(id){window.history.replaceState(null,'',location.pathname+location.search+(id?'#collection-'+encodeURIComponent(id):'#collection'))}
function collectionHeadingFocus(){$('collectionBody')?.querySelector('h2')?.focus({preventScroll:true})}
function renderCollectionResults(focus=false){
 const result=collectionPage(collectionSearch(collectionFilters.query,collectionFilters.group,collectionFilters.rank),collectionFilters.page);collectionFilters.page=result.page;
 $('collectionCount').textContent=result.total?'Образцы: '+result.total+' · '+((result.page-1)*collectionPageSize+1)+'–'+Math.min(result.page*collectionPageSize,result.total):'Нет подходящих образцов';
 $('collectionResults').innerHTML=result.rows.length?result.rows.map(collectionCard).join(''):'<p class="notice">Ничего не найдено. Измени запрос или сбрось фильтры.</p>';
 $('collectionPageLabel').textContent='Страница '+result.page+' из '+result.pages;$('collectionPrev').disabled=result.page<=1;$('collectionNext').disabled=result.page>=result.pages;
 $('collectionPagination').hidden=result.pages<=1;if(focus)$('collectionResults').querySelector('[data-collection-id]')?.focus();
 return result;
}
function renderCollectionList(){
 collectionActiveId=null;collectionGeometry=null;
 const opts=(values,selected)=>values.map(([value,label])=>'<option value="'+esc(value)+'" '+(selected===value?'selected':'')+'>'+esc(label)+'</option>').join('');
 $('collectionBody').innerHTML='<div class="eyebrow">СПРАВОЧНАЯ КОЛЛЕКЦИЯ</div><h2 tabindex="-1">Найди нужный образец</h2><p class="muted">Названия и ключи открыты. Просмотр не создаёт попыток и не влияет на освоение или баллы.</p><div class="collectionFilters"><label class="field">Название, отряд, семейство<input id="collectionSearch" type="search" maxlength="160" placeholder="Например, Parus major, синицевые" value="'+esc(collectionFilters.query)+'"></label><label class="field">Группа<select id="collectionGroup">'+opts([['','Все группы'],...Object.entries(groupInfo).map(([k,v])=>[k,v.name])],collectionFilters.group)+'</select></label><label class="field">Границы определения<select id="collectionRank">'+opts([['','Все уровни'],...Object.entries(collectionRanks),['study','Учебные / музейные эталоны']],collectionFilters.rank)+'</select></label><button type="button" class="btn" id="collectionReset">Сбросить</button></div><p class="muted small" id="collectionCount" role="status" aria-live="polite"></p><div id="collectionResults" class="collectionResults"></div><div id="collectionPagination" class="collectionPagination" aria-label="Страницы коллекции"><button type="button" class="btn" id="collectionPrev">← Назад</button><span id="collectionPageLabel" role="status"></span><button type="button" class="btn" id="collectionNext">Далее →</button></div>';
 return renderCollectionResults();
}
function collectionQueryFromForm(){
 collectionFilters={query:$('collectionSearch').value,group:$('collectionGroup').value,rank:$('collectionRank').value,page:1};renderCollectionResults();
}
function collectionCurrent(){const q=byId.get(collectionActiveId);return q&&!q.retired?q:null}
function selectCollectionPhoto(index){
 const q=collectionCurrent(),files=arr(q?.images).filter(x=>x.file);if(!files[index])return;
 collectionView=index;collectionZoom=1;collectionGeometry=null;collectionReady=false;
 const img=$('collectionPhoto');img.style.visibility='hidden';$('collectionPhotoError').hidden=true;$('collectionZoomCanvas').hidden=false;
 const im=files[index];img.alt=q.name+', ракурс '+(index+1);img.src=assetPath(im.file);
 $('collectionViewContext').textContent='Ракурс '+(index+1)+' из '+files.length+(im.view?' · '+im.view:'');
 for(const b of $('collectionViews').querySelectorAll('[data-collection-view]'))b.setAttribute('aria-pressed',String(Number(b.dataset.collectionView)===index));
 setCollectionZoom(1);if(img.complete&&img.naturalWidth){collectionReady=true;setCollectionZoom(1)}
}
function setCollectionZoom(next){
 const img=$('collectionPhoto'),box=$('collectionZoomBox'),canvas=$('collectionZoomCanvas');if(!img||!box||!canvas)return;
 collectionZoom=clamp(Number(next)||1,1,4);$('collectionZoomRange').value=collectionZoom;$('collectionZoomPercent').value=Math.round(collectionZoom*100)+'%';$('collectionZoomOut').disabled=collectionZoom<=1;$('collectionZoomIn').disabled=collectionZoom>=4;$('collectionZoomFit').disabled=collectionZoom<=1;
 if(!collectionReady||!img.naturalWidth||!img.naturalHeight||!box.clientWidth||!box.clientHeight)return;
 const old=collectionGeometry,anchor=old?imageAnchor(old,box.scrollLeft,box.scrollTop,old.w/2,old.h/2):[.5,.5],g=imageGeometry(box.clientWidth,box.clientHeight,img.naturalWidth,img.naturalHeight,collectionZoom);
 canvas.style.width=g.cw+'px';canvas.style.height=g.ch+'px';Object.assign(img.style,{width:g.iw+'px',height:g.ih+'px',left:g.ox+'px',top:g.oy+'px',visibility:'visible'});
 const [left,top]=imageOffsets(g,anchor,g.w/2,g.h/2);box.scrollLeft=left;box.scrollTop=top;collectionGeometry=g;
}
function renderCollectionDetail(id){
 const q=byId.get(id);if(!q||q.retired)return false;collectionActiveId=id;collectionView=0;collectionZoom=1;collectionGeometry=null;
 $('collectionBody').innerHTML=collectionDetailMarkup(q);selectCollectionPhoto(0);return true;
}
function openCollection(id=null){
 if(session?.mode==='exam'&&!session.finished){showMessage('Сначала заверши действующую контрольную, чтобы не открывать ключи.','warning');window.history.replaceState(null,'',location.pathname+location.search);return false}
 setScreen('collection');if(id&&renderCollectionDetail(id)){collectionHash(id)}else{collectionHash();renderCollectionList()}
 collectionHeadingFocus();return true;
}
function restoreCollectionHome(){if(lastScreen==='collection')window.history.replaceState(null,'',location.pathname+location.search)}
function openCollectionPhoto(invoker){
 if(!collectionCurrent()||$('collectionDialog').open)return;collectionPhotoInvoker=invoker;
 $('collectionDialogTitle').textContent=collectionCurrent().name+' · фотографии';$('collectionDialogSlot').append($('collectionPhotoInspector'));$('collectionDialog').showModal();$('collectionFullScreen').textContent='К образцу';requestAnimationFrame(()=>setCollectionZoom(collectionZoom));$('collectionDialogClose').focus();
}
function collectionStepPage(delta){
 collectionFilters.page+=delta;renderCollectionResults(true);
}
function collectionPhotoClick(e){
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.collectionView!==undefined){selectCollectionPhoto(Number(b.dataset.collectionView));return}
 if(b.id==='collectionZoomOut')setCollectionZoom(collectionZoom-.25);
 if(b.id==='collectionZoomIn')setCollectionZoom(collectionZoom+.25);
 if(b.id==='collectionZoomFit')setCollectionZoom(1);
 if(b.id==='collectionFullScreen'){if($('collectionDialog').open)$('collectionDialog').close();else openCollectionPhoto(b)}
 if(b.id==='collectionPhotoRetry'){selectCollectionPhoto(collectionView);const im=$('collectionPhoto'),u=new URL(im.src);u.searchParams.set('retry',Date.now());im.src=u.href}
}
function collectionPhotoInput(e){if(e.target.id==='collectionZoomRange')setCollectionZoom(e.target.value)}
function collectionPhotoKey(e){
 if(e.target.id!=='collectionZoomBox')return;
 if(['+','=','Add','-','Subtract','0'].includes(e.key)){e.preventDefault();setCollectionZoom(e.key==='0'?1:collectionZoom+(['-','Subtract'].includes(e.key)?-.25:.25))}
}
function collectionPhotoState(e){
 if(e.target.id!=='collectionPhoto')return;
 collectionReady=e.type==='load';$('collectionPhotoError').hidden=collectionReady;$('collectionZoomCanvas').hidden=!collectionReady;
 if(collectionReady)setCollectionZoom(collectionZoom);
}
function bindCollection(){
 $('contrastHome').insertAdjacentHTML('afterend','<div class="panel secondary" id="collectionHome"><div><h3>Справочная коллекция</h3><p>Найди нужный таксон, изучи фотографии, признаки и границы определения. Названия открыты, баллы и раунд не меняются.</p></div><button class="btn primary" type="button" id="collectionBtn">Открыть коллекцию</button></div>');
 $('collectionBtn').addEventListener('click',()=>openCollection());
 const el=$('collection');el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.collectionId){openCollection(b.dataset.collectionId);return}
  if(b.id==='collectionBack'){const old=collectionActiveId;openCollection();const result=$('collectionResults').querySelector('[data-collection-id="'+old+'"]');result?.focus();return}
  if(b.id==='collectionPrev')collectionStepPage(-1);
  if(b.id==='collectionNext')collectionStepPage(1);
  if(b.id==='collectionReset'){collectionFilters={query:'',group:'',rank:'',page:1};renderCollectionList();$('collectionSearch').focus()}
 });
 el.addEventListener('input',e=>{if(e.target.id==='collectionSearch')collectionQueryFromForm()});
 el.addEventListener('change',e=>{if(['collectionGroup','collectionRank'].includes(e.target.id))collectionQueryFromForm()});
 el.addEventListener('keydown',e=>{if(e.target.id==='collectionSearch'&&e.key==='Enter'){e.preventDefault();$('collectionResults').querySelector('[data-collection-id]')?.focus();return}
  const b=e.target.closest('[data-collection-id]');if(!b||!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End','PageDown','PageUp'].includes(e.key))return;e.preventDefault();
  if(e.key==='PageDown'||e.key==='PageUp'){collectionStepPage(e.key==='PageDown'?1:-1);return}
  const buttons=[...$('collectionResults').querySelectorAll('[data-collection-id]')],i=buttons.indexOf(b),grid=$('collectionResults'),cols=Math.max(1,getComputedStyle(grid).gridTemplateColumns.split(' ').length);
  const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:e.key==='ArrowDown'?cols:-cols;buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:clamp(i+delta,0,buttons.length-1)]?.focus();
 });
 for(const node of [el,$('collectionDialog')]){node.addEventListener('click',collectionPhotoClick);node.addEventListener('input',collectionPhotoInput);node.addEventListener('keydown',collectionPhotoKey);node.addEventListener('load',collectionPhotoState,true);node.addEventListener('error',collectionPhotoState,true)}
 $('collectionDialogClose').addEventListener('click',()=>$('collectionDialog').close());$('collectionDialog').addEventListener('close',()=>{const host=$('collectionPhotoHost'),inspector=$('collectionPhotoInspector');if(host&&inspector){host.append(inspector);$('collectionFullScreen').textContent='Во весь экран';requestAnimationFrame(()=>setCollectionZoom(collectionZoom));if(lastScreen==='collection')collectionPhotoInvoker?.focus({preventScroll:true})}collectionPhotoInvoker=null});
 window.addEventListener('resize',()=>{if(lastScreen==='collection'&&collectionActiveId)setCollectionZoom(collectionZoom)});
}

// Lightweight Node VM self-checks exercise the same grade function as both modes.
if(typeof module!=='undefined'&&module.exports){module.exports={grade,chooseCabinet239,isCabinetQueue238,cabinetQueue238,cabinetSummary238,manualState238,lastCabinet238,hasAnswer,norm,makeQueue,newZooQueue84,mixedZooQueue84,regionalPool28,regionalQueue28,imageGeometry,imageAnchor,imageOffsets,photoMaskBoxes,speciesUncertainChoice,genusUncertainChoice,allDietChoices,sanitizedLocal,chooseRank,rankToken,rankOptions,filterRank,wetAmphIds,choiceOrder118,contrastById,contrastGrade,contrastPhotoSets,contrastImageMarkup,contrastCredits,setContrastScope,commitContrastAttempt,contrastHistory,contrastLatest,contrastDraft,saveContrastDraft,pendingContrastCount,syncContrast,renderContrastPair,contrastSubmit,collectionRank,collectionStudy,collectionTerms,collectionSearch,collectionPage,collectionCard,collectionDetailMarkup,renderCollectionList,renderCollectionDetail,openCollection};return}
const photoBox=$('photoWindow');
$('specimenPhoto').addEventListener('load',()=>{photoLoaded=true;photoAtLeastOne=true;$('fullScreen').disabled=false;for(const id of ['mobilePhoto','reviewPhoto'])if($(id))$(id).disabled=false;$('photoError').hidden=true;setZoom(zoom);updateSubmit()});
$('specimenPhoto').addEventListener('error',()=>{photoLoaded=false;$('photoError').hidden=false;$('photoCanvas').hidden=true;$('fullScreen').disabled=true;if($('mobilePhoto'))$('mobilePhoto').disabled=true;updateSubmit()});
$('zoomOut').addEventListener('click',()=>setZoom(zoom-.25));$('zoomIn').addEventListener('click',()=>setZoom(zoom+.25));$('zoomRange').addEventListener('input',e=>setZoom(e.target.value));$('fitZoom').addEventListener('click',()=>setZoom(1));$('retryPhoto').addEventListener('click',()=>chooseImage(activeView));$('views').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;const focused=document.activeElement===b;chooseImage(Number(b.dataset.view));if(focused)$('views').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})});$('fullScreen').addEventListener('click',openPhotoView);$('closePhoto').addEventListener('click',closePhotoView);
$('photoDialog').addEventListener('cancel',()=>{returnAnchor=centerAnchor()});$('photoDialog').addEventListener('close',()=>{const keep=returnAnchor||[.5,.5];returnAnchor=null;$('photoHost').append($('photoInspector'));$('fullScreen').textContent='Во весь экран';requestAnimationFrame(()=>{setZoom(zoom,undefined,undefined,keep);if(lastScreen==='station'){const target=photoInvoker?.isConnected?photoInvoker:$('reviewPhoto')&&!$('feedback').hidden?$('reviewPhoto'):$('fullScreen');target?.focus({preventScroll:true})}photoInvoker=null})});
photoBox.addEventListener('wheel',e=>{if(!photoLoaded||!e.ctrlKey&&!e.metaKey)return;e.preventDefault();setZoom(zoom+(e.deltaY<0?.25:-.25),...pointOnPhoto(e))},{passive:false});photoBox.addEventListener('dblclick',e=>{if(photoLoaded)setZoom(zoom>1?1:2,...pointOnPhoto(e))});
photoBox.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||zoom<=1||!photoLoaded)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:photoBox.scrollLeft,top:photoBox.scrollTop};photoBox.setPointerCapture(e.pointerId);photoBox.dataset.dragging='true'});
photoBox.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;photoBox.scrollLeft=drag.left+drag.x-e.clientX;photoBox.scrollTop=drag.top+drag.y-e.clientY});const stopDrag=e=>{if(drag?.id===e.pointerId){drag=null;photoBox.dataset.dragging='false'}};for(const k of ['pointerup','pointercancel','lostpointercapture'])photoBox.addEventListener(k,stopDrag);
photoBox.addEventListener('keydown',e=>{if(!photoLoaded)return;if(['+','=','Add','-','Subtract','0'].includes(e.key)){e.preventDefault();setZoom(e.key==='0'?1:zoom+(['-','Subtract'].includes(e.key)?-.25:.25));return}if(zoom>1&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();photoBox.scrollLeft+=(e.key==='ArrowRight'?48:e.key==='ArrowLeft'?-48:0);photoBox.scrollTop+=(e.key==='ArrowDown'?48:e.key==='ArrowUp'?-48:0)}});
if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>{if(photoLoaded)setZoom(zoom)});observer.observe(photoBox)}
for(const [id,key] of [['regionalSkullA235','regional-skull-a-235'],['regionalSkullB235','regional-skull-b-235']])$(id)?.addEventListener('click',()=>{if(!journalAccessLocked())start('skull','exam',[key])});
$('regionalCabinet238')?.addEventListener('click',startCabinet238);$('regionalCabinetLast238')?.addEventListener('click',openLastCabinet238);
$('regionalAmph240')?.addEventListener('click',()=>{if(!journalAccessLocked())start('amphibian','exam',['regional-natterjack-240'])});
$('regionalAmph237')?.addEventListener('click',()=>{if(!journalAccessLocked())start('amphibian','exam',['regional-amph-237'])});
$('regionalSpecimen239')?.addEventListener('click',()=>{if(!journalAccessLocked())start('bird','exam',['regional-hoopoe-239'])});
$('regionalSpecimen236')?.addEventListener('click',()=>{if(!journalAccessLocked())start('bird','exam',['regional-specimen-236'])});
$('regionalCoreBtn')?.addEventListener('click',()=>startRegional28());$('regionalAllBtn')?.addEventListener('click',()=>startRegional28(true));
$('menuBtn').addEventListener('click',goHome);$('syncBtn').addEventListener('click',()=>void sync());$('kuzBtn').textContent='Раунд до 12 из '+zoo.filter(q=>q.kuznetsovPack).length+' станций';$('kuzBtn').addEventListener('click',()=>start('all','practice',mixedZooQueue84(summarize().latest,zoo.filter(q=>q.kuznetsovPack))));$('mixedBtn').addEventListener('click',()=>start('all','exam'));$('quickMixedBtn').addEventListener('click',()=>start('all','practice',mixedZooQueue84(summarize().latest)));$('reviewBtn').addEventListener('click',()=>start('all','practice',summarize().wrong.map(a=>a.taskId)));$('journalBtn').addEventListener('click',()=>showJournal());$('resumeBtn').addEventListener('click',()=>{session=state.session;if(session?.mode==='exam'&&Date.now()>=session.deadline){finishExam(false)}else showStation()});$('finishBtn').addEventListener('click',()=>finishExam(true));$('collections').addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)start(b.dataset.start,b.dataset.mode,b.dataset.new==='true'?newZooQueue84(b.dataset.start,summarize().latest):b.dataset.wet==='true'?wetAmphIds:b.dataset.museum==='true'?museumAmphIds:undefined)});$('stationNav').addEventListener('click',e=>{const b=e.target.closest('[data-station-index]');if(!b||!session||b.disabled||(session.finished&&!session.attempts[session.queue[Number(b.dataset.stationIndex)]]))return;const focused=document.activeElement===b,n=Number(b.dataset.stationIndex);if(!session.finished)saveDraft();selectStation21(n);if(focused&&lastScreen==='station')$('stationNav').querySelector('[aria-current=true]')?.focus({preventScroll:true})});$('feedback').addEventListener('change',saveManual236);$('feedback').addEventListener('click',e=>{if(e.target.closest('#reviewPhoto'))openPhotoView();if(e.target.closest('#confirmManual238'))confirmManual238()});$('answerCard').addEventListener('input',e=>{const key=e.target.dataset.rankFilter;if(key&&activeQ){const select=$('rank-'+key),current=select.value,label=ranks.find(r=>r[0]===key)?.[1]||'';select.innerHTML=rankOptions(filterRank(chooseRank(activeQ,key,current),e.target.value,current),current,`Выбери ${label.toLocaleLowerCase('ru')}`);return}saveDraft()});$('answerCard').addEventListener('change',saveDraft);$('answerCard').addEventListener('click',e=>{const id=e.target.closest('button')?.id;if(id==='mobilePhoto')openPhotoView();if(id==='submitAnswer')submit();if(id==='nextStation')move(1);if(id==='reviewBack')showResults();if(id==='prevStation')move(-1);if(id==='backJournal'){session=state.session;showJournal()}if(id==='retryStation')retryStation21()});$('results').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.resultIndex!==undefined&&session&&session.attempts[session.queue[Number(b.dataset.resultIndex)]])selectStation21(Number(b.dataset.resultIndex));if(b.id==='resultHome')goHome();if(b.id==='resultJournal')showJournal();if(b.id==='resultErrors'&&session){const retry=retryCurrentZoo40(Object.values(session.attempts));if(retry.ids.length)start('all','practice',retry.ids)}});$('journal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.attempt){const a=state.history.find(a=>a.id===b.dataset.attempt);if(a)showHistoryAttempt(a)}if(b.id==='journalHome')goHome();if(b.id==='journalExport')exportJournal();if(b.id==='journalMore125'){journalLimit125+=100;showJournal(true)}});$('retryLoad').addEventListener('click',()=>location.reload());window.addEventListener('online',()=>void sync());setInterval(updateClock,1000);
bindContrast();bindCollection();
async function init(){if(!zoo.length){$('fatalText').textContent='Нет доступных фотографий в коллекции. Попробуй обновить страницу.';setScreen('fatal');return}try{const remote=await request('/api/zoo-progress');if(typeof remote.scope!=='string'||!remote.scope)throw Error('Нет профиля');scope=remote.scope;storageKey=`bioraid-zoology-v1:${scope}`;loadLocal();mergeHistory(remote.history);cloud=true;saveLocal()}catch{scope=null;cloud=false;storageKey='bioraid-zoology-v1:offline';loadLocal()}session=state.session;setContrastScope(scope);showHome();if(session?.mode==='exam'&&!session.finished&&Date.now()>=session.deadline){finishExam(false);return}let target='';try{target=decodeURIComponent(location.hash.slice(1))}catch{}if(target==='collection'||target.startsWith('collection-'))openCollection(target==='collection'?null:target.slice(11));else if(target==='contrast'||target.startsWith('contrast-'))openContrast(target==='contrast'?null:target.slice(9),true);else if(target==='regional-cabinet'){const panel=cabinetActive238()?$('resumePanel'):$('regionalCabinetHome238');if(panel&&!panel.hidden){panel.scrollIntoView({block:'start'});panel.querySelector('button:not(:disabled)')?.focus({preventScroll:true});}else showMessage('Кабинет сейчас недоступен. Проверь доступность коллекции.','warning');}else if(target.startsWith('attempt-'))await openHistoryLink33(target.slice(8));else if(byId.has(target)){if(session&&!session.finished&&session.queue.includes(target))selectStation21(session.queue.indexOf(target));else if(byId.get(target).retired)showMessage('Эта версия станции в архиве. Сохранённые ответы доступны в журнале; новые раунды используют актуальные версии.','warning');else if(!byId.get(target).regionalSheet||!journalAccessLocked())start(byId.get(target).group,byId.get(target).regionalSheet?'exam':'practice',[target])}if(scope&&state.pending.length)void sync();if(contrastScope&&pendingContrastCount()&&!contrastSyncing)void syncContrast()}
void init();
})();
