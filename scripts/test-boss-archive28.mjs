import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const dAt=h.indexOf('const data22=')+'const data22='.length,data=JSON.parse(h.slice(dAt,h.indexOf(';\n',dAt)));
const old='histop02',fresh='histop02-roi28',first='histop01',third='histop03',boss=data.bosses.find(b=>b.id==='histo-point'),oldTask=data.tasks.find(q=>q.id===old);assert(boss&&oldTask);
// Before integration exercise the exact source contract with a local synthetic revision; after integration require real mapping.
if(!data.tasks.some(q=>q.id===fresh)){assert(boss.taskIds.includes(old));data.tasks.push({...oldTask,id:fresh,revisionOf:old,qualityRevisionOf:old});oldTask.legacyAmbiguous132=true;oldTask.correctedVersion135=fresh;boss.taskIds=boss.taskIds.map(id=>id===old?fresh:id);boss.bossCreditFrom={[fresh]:[old]}}
assert.deepEqual(boss.taskIds,[first,fresh,third]);assert.deepEqual(boss.bossCreditFrom[fresh],[old]);assert(oldTask.legacyAmbiguous132);const byId=new Map(data.tasks.map(q=>[q.id,q]));assert(!byId.get(fresh).legacyAmbiguous132);
// Execute the actual build's metadata validation and compilation without building/deploying artifacts.
const build=fs.readFileSync(new URL('../build-game.py',import.meta.url),'utf8'),block=build.slice(build.indexOf('# Boss credit is separate'),build.indexOf("parts=['const MECHANISM_IDS="));
const brief={bosses:data.bosses,tasks:data.tasks.map(q=>Object.fromEntries(['id','track','bossId','revisionOf','qualityRevisionOf','legacyAmbiguous132','correctedVersion135'].filter(k=>k in q).map(k=>[k,q[k]])))};
function compile(d){return spawnSync('python3',['-c','import json,sys\nd=json.load(sys.stdin)\n'+block+'\nprint(json.dumps(boss_credits))'],{input:JSON.stringify(d),encoding:'utf8'})}
const compiled=compile(brief);assert.equal(compiled.status,0,compiled.stderr);const credits=JSON.parse(compiled.stdout);assert.deepEqual(credits[fresh],[old]);
const invalid=structuredClone(brief);invalid.bosses.find(b=>b.id==='histo-point').bossCreditFrom[fresh]=[third];assert.notEqual(compile(invalid).status,0,'active same-boss id cannot grant archival credit');
const invalid2=structuredClone(brief);invalid2.tasks.find(q=>q.id===old).bossId='wrong';assert.notEqual(compile(invalid2).status,0,'other boss cannot grant credit');
const functions=clip('// BEGIN REGIONAL PRACTICUM 243','// END REGIONAL PRACTICUM 243')+clip('function bossSlotDone28(','function isPlantCabinet88(')+clip('function encounter31(','function partNavMarkup28(')+clip('function nextRaid31(','function type26(')+clip('function trophyRows31(','function trophyStatusMatch31(')+clip('function studioRoute(','function plantLabCases(')+clip('function openHub23(){','function routeCamp(){')+clip('function sprintLiveIds41(','function startSprint28(');
const q=byId.get(first),qNew=byId.get(fresh),track=q.track,esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const backend=fs.readFileSync(new URL('../worker/backend.js',import.meta.url),'utf8'),metricFunction=backend.slice(backend.indexOf('const taskIndex41='),backend.indexOf('async function learningAnalytics('));
const backendTasks=data.tasks.map(t=>({id:t.id,title:t.title,track:t.track,topic:t.topic,archived:!!t.legacyAmbiguous132,plantCabinet:!!t.plantLab,photoId:t.photo?.id,composite:!!t.photo?.composite}));
const tracks=Object.fromEntries([...new Set(data.tasks.map(t=>t.track))].map(k=>[k,k]));
const backendAPI=vm.runInNewContext(metricFunction+'\nsnapshotMetrics',{TASKS:backendTasks,TRACKS:tracks,PRACTICE_BOSSES:data.bosses.map(b=>b.taskIds),PRACTICE_BOSS_CREDITS:credits,LESSON_KEYS:[]});
function simulate(done,next,credit,won,expectedN,attempted=false){
  const studioState={done:{...done},attempts:attempted?{[old]:1}:{},drafts:attempted?{[old]:{fields:{0:'old answer'}}}:{}};
  const journal28=attempted?{[old]:{id:old,fixed:false,tries:1,errors:1,parts:[0],topic:'old topic'}}:{};
  const prior=JSON.stringify({studioState,journal28}),calls=[],nodes={zResponse:{dataset:{},innerHTML:''},encounter31:{innerHTML:''}},camp={innerHTML:''};
  const count22=list=>list.filter(t=>studioState.done[t.id]).length;
  const ctx={studioState,journal28,data22:data,tasks22:data.tasks,byId22:byId,camp,case22:null,work22:null,flowUI:null,lastFeedback22:null,examMode22:false,recallMode31:false,edit:null,
   bxLink(go,label,cls=''){calls.push({go,label,cls});return `<button class="bxBtn ${cls}" data-bx="to:${go}">${label}</button>`},safe:esc,bossArt3:()=>'',moduleArt3:()=>'',track22:k=>[k,k],bosses:[],scientists:[],bx:{bosses:{},contracts:{},done:{}},spacing31:{},
   $:k=>nodes[k.startsWith('#')?k.slice(1):k]??={},drawPartNav28(){},inTrack22:k=>data.tasks.filter(t=>t.track===k),scoreNotice22:()=>'',explain26:()=>'',count22,activeSprint28:()=>null,reviewTime31:()=>'',icon:x=>x,
   studyCase22:t=>calls.push({opened:t.id}),beginRecall31:()=>{throw Error('unexpected recall')},balance:()=>({atp:2,hp:3,max:5}),exam28:()=>null,records28:()=>Object.values(journal28),pendingDraft28:()=>false,pixel:x=>x,unlocked:()=>[],mechanismState110:()=>({latest:{}}),mechanismRubrics110:[],plantLabCases:()=>[],photoSrc31(p){assert.equal(p.id,'h358','only verified archived plant thumb');return 'data:image/jpeg;base64,AA=='},window:{},recallDue31:()=>[],pinned31:()=>[],r:{phase:'new',total:0},school:{done:[]},course:[],chemistry:[],basePending:()=>false,draftCount28:()=>0,trackGroups31:()=>[],campSky(){},heroSprite(){},state:{skin:0},save(){throw Error('read-only view wrote progress')}
  };
  const api=vm.runInNewContext(functions+'\n({bossSlotDone28,groups22,encounter31,nextRaid31,raidVictory31,success22,trophyRows31,activePracticeBosses31,activeRaidsMarkup31,studioRoute,openHub23})',ctx);
  assert.equal(api.bossSlotDone28(boss,fresh,studioState.done),credit);
  const rows=api.trophyRows31(),row=rows.find(t=>t.kind==='practice'&&t.name===boss.name);assert.equal(row.n,expectedN);assert.equal(row.won,won);assert.equal(row.go,'case-'+(next||first));
  assert.equal(api.nextRaid31([boss],studioState.done,track,'other',byId)?.next??null,next??null);
  const summary=api.groups22(track);assert.match(summary,new RegExp('data-bx="to:case-'+(next||first)+'"'));assert.doesNotMatch(summary,/data-bx="to:case-histop02"/);
  const encounter=api.encounter31(qNew);assert.match(encounter,/data-bx="to:case-histop02-roi28"/);assert.doesNotMatch(encounter,/data-bx="to:case-histop02"/);assert.match(encounter,new RegExp('Этапы · '+expectedN+' / 3 зачтено'));
  assert.equal(encounter.includes('зачёт из архива, новая версия ещё не решена'),!!(done[old]&&!done[fresh]));
  assert.equal(!!api.raidVictory31(boss),won);
  const active=api.activePracticeBosses31(data.bosses,studioState.done).find(x=>x.b.id===boss.id);assert.equal(!!active,expectedN>0&&!won);if(active)assert.equal(active.next,next);
  const raids=api.activeRaidsMarkup31();if(active)assert.match(raids,new RegExp('data-bx="to:case-'+next+'"'));assert.doesNotMatch(raids,/data-bx="to:case-histop02"/);
  if(done[first]){api.success22(q);const result=nodes.zResponse.innerHTML;if(next)assert.match(result,new RegExp('data-bx="to:case-'+next+'"'));else assert.match(result,/РЕЙД ЗАВЕРШЁН/);assert.doesNotMatch(result,/data-bx="to:case-histop02"/)}
  api.openHub23();assert.match(camp.innerHTML,new RegExp('Зал трофеев · '+Number(won)+'/'+data.bosses.length));
  // Archived direct URL and existing error/draft history still use old ID and are never silently redirected.
  assert.equal(api.studioRoute('case-'+old),true);assert.equal(calls.at(-1).opened,old);
  assert.equal(api.studioRoute('case-'+fresh),true);assert.equal(calls.at(-1).opened,fresh);
  assert.equal(JSON.stringify({studioState,journal28}),prior,'boss credit views must never write new done/drafts or old history');
  const snap={practicum:{...studioState,journal28}},metrics=backendAPI(snap);assert.equal(metrics.practiceBossWins,Number(won));assert.equal(metrics.practiceBossTotal,data.bosses.length);assert.equal(metrics.practiceDone,Object.values(done).filter(Boolean).length,'ordinary task count independent of boss alias');
  if(attempted)assert(metrics.unresolved.some(x=>x.taskId===old));assert.equal(metrics.sections.find(s=>s.id===track).solved,Object.keys(done).filter(id=>done[id]&&byId.get(id)?.track===track).length);
}
simulate({},first,false,false,0);
simulate({[first]:true},fresh,false,false,1,true);
simulate({[old]:true},first,true,false,1);
simulate({[first]:true,[old]:true},third,true,false,2,true);
simulate({[first]:true,[old]:true,[third]:true},null,true,true,3);
simulate({[first]:true,[fresh]:true,[third]:true},null,true,true,3);
simulate({[first]:true,[old]:true,[fresh]:true,[third]:true},null,true,true,3);
console.log('PASS 7 raid states, front/back counts & all route consumers agree; old history direct route intact; existing slot/trophy survives archive and new task not marked solved; compiler rejects invalid alias.');
