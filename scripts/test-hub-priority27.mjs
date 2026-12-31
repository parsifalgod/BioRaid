import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const at=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(at,h.indexOf(';\n',at))).tasks;
const q=tasks.find(x=>!x.legacyAmbiguous132&&x.levelCalibration?.grade==='A'),q2=tasks.find(x=>x.id!==q.id&&!x.legacyAmbiguous132),arch=tasks.find(x=>x.legacyAmbiguous132);assert(q&&q2&&arch);
const source=clip('// BEGIN REGIONAL PRACTICUM 243','// END REGIONAL PRACTICUM 243')+clip('function activeSprint28(){','function startSprint28(){')+clip('function exam28(){','function examTime31(')+clip('function pendingDraft28(','function draftCount28(')+clip('function openHub23(){','function routeCamp(){');
const mkSprint=(complete=false)=>({ids:[q.id,q2.id],completed:complete?[q.id,q2.id]:[q2.id],options:{level:'all'}});
const mkExam=(finished=false)=>({ids:[q.id,q2.id],drafts:{},saved:{[q.id]:true},finishedAt:finished?42:undefined});
const base=()=>({done:{},drafts:{}});
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
function render(studioState,errors=0,hosted=true){const links=[],camp={innerHTML:''};const saved=JSON.stringify(studioState);const ctx={case22:null,work22:null,flowUI:null,lastFeedback22:null,examMode22:false,recallMode31:false,edit:null,
 studioState,byId22:new Map(tasks.map(t=>[t.id,t])),tasks22:tasks,balance:()=>({atp:1,hp:3,max:5}),count22:list=>list.filter(t=>studioState.done[t.id]).length,records28:()=>Array.from({length:errors},()=>({fixed:false})),
 bxLink(go,label,cls=''){links.push({go,label,cls});return `<button class="${cls}" data-bx="to:${go}">${label}</button>`},safe:esc,icon:x=>`<i>${x}</i>`,pixel:x=>`<i>${x}</i>`,moduleArt3:()=>'',bosses:[['x']],bx:{bosses:{},done:{},contracts:{}},r:{phase:'new',total:0},unlocked:()=>[],mechanismState110:()=>({latest:{}}),mechanismRubrics110:[],plantLabCases:()=>[],photoSrc31(p){assert.equal(p.id,'h358','only verified archived plant thumb');return hosted?'/histo/h358.jpg':'data:image/jpeg;base64,AA=='},window:hosted?{brRecord(){throw Error('must not record on menu')}}:{},recallDue31:()=>[],pinned31:()=>[],activeRaidsMarkup31:()=>'',data22:{bosses:[]},scientists:[],school:{done:[]},course:[],chemistry:[],basePending:()=>false,draftCount28:()=>0,trackGroups31:()=>[['Раздел',[[q.track,'Тема']]]],inTrack22:()=>[q,q2],icon22:()=>'',groupName31:{},camp,$:()=>({}),campSky(){},heroSprite(){},state:{skin:0},save(){throw Error('home must not write')}
 };vm.runInNewContext(source+'\nopenHub23()',ctx);assert.equal(JSON.stringify(studioState),saved,'home must not mutate progress/drafts/exam/sprint');return [links,camp.innerHTML]}
const cases=[
 ['fresh',base(),0,'catalog','Решать задачи'],
 ['exam + sprint + error + draft',{...base(),last:q.id,drafts:{[q.id]:{fields:{0:'0'}}},exam28:mkExam(),sprint28:mkSprint()},2,'exam','Продолжить контрольную'],
 ['sprint + error',{...base(),sprint28:mkSprint()},3,'sprint','Продолжить тренировку'],
 ['actual draft before errors',{...base(),last:q.id,drafts:{[q.id]:{fields:{0:0}}}},2,'case-'+q.id,'Продолжить задачу'],
 ['errors before viewed but blank last',{...base(),last:q.id,drafts:{[q.id]:{fields:{0:' '}}}},2,'journal','Разобрать ошибки'],
 ['recent unsolved without draft',{...base(),last:q.id},0,'case-'+q.id,'Продолжить задачу'],
 ['last solved retained as history',{...base(),last:q.id,done:{[q.id]:true}},0,'catalog','Решать задачи'],
 ['retired last retained as history',{...base(),last:arch.id,drafts:{[arch.id]:{fields:{0:'x'}}}},0,'catalog','Решать задачи'],
 ['finished sprint/exam',{...base(),sprint28:mkSprint(true),exam28:mkExam(true)},0,'catalog','Решать задачи'],
 ['all exam answers saved, not submitted',{...base(),exam28:{...mkExam(),saved:{[q.id]:true,[q2.id]:true}}},0,'exam','Продолжить контрольную']
];
for(const [name,state,errors,wanted,title] of cases){const [links,markup]=render(state,errors);const hero=markup.slice(0,markup.indexOf('<section class="studyHub28">'));assert.match(hero,/aria-label="Ближайшее учебное действие"/);assert.match(hero,/aria-label="Игровая база"/);assert.equal(links[0].go,wanted,name);assert.equal(links[0].cls,'bxHot');assert(links[0].label.includes(title),name);assert.equal(links[1].go,'battle');assert.equal(links[1].cls,'');assert.equal(links[2].go,'wardrobe');assert.equal(links[2].cls,'');assert.equal((hero.match(/class="bxHot"/g)||[]).length,1,name+' single hot hero CTA');
 const hub=markup.slice(0,markup.indexOf('<div class="title23">'));assert.equal((hub.match(new RegExp('data-bx="to:'+wanted.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"','g'))||[]).length,1,name+' promoted route deduplicated');
 for(const go of ['sprint','exam','catalog','mechanisms','official-archive','regional-practicum','plantlab','journal','recall','pins','battle','wardrobe','lessons','raids','lab','shop','trophies','catalog?recent=12','catalog?status=draft','studio','track-'+q.track])assert(links.some(x=>x.go===go),name+' missing '+go);
 const sprintActive=state.sprint28?.ids.some(id=>!state.sprint28.completed.includes(id));assert.equal(links.some(x=>x.go==='sprint?level=A'),!sprintActive,name+' truthful expert shortcut');
 if(state.last)assert(links.some(x=>x.go==='case-'+state.last),'last task still reachable');
 assert.match(markup,/href="\/zoology"/);
}
assert(!render(base(),0,false)[1].includes('href="/zoology"'),'offline mode not offered cloud zoology');
for(const go of ['sprint','exam','catalog','journal','case-'])assert(h.includes(go));
assert.match(h,/\.hero23 \.heroStudyNote27\{[^}]*overflow-wrap:anywhere/);
console.log(`PASS ${cases.length} fresh/active/submitted/draft/archived combinations; one prioritized hot study route, all ordinary routes retained, no progress writes, expert link returns when sprint completes, hosted-only zoo.`);
