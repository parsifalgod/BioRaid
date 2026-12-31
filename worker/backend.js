const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'};
const json = (body,status=200)=>new Response(JSON.stringify(body),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}});
const javascript=body=>new Response(body,{headers:{...headers,'Content-Type':'application/javascript; charset=utf-8'}});
const html = body => new Response(body,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
const user = req => req.headers.get('oai-authenticated-user-id')?.trim() || null;
const saneName = s=>typeof s==='string' && s.trim().length>=1 && s.trim().length<=60;
const parseObject = val=>{try {const a=JSON.parse(val);return a&&typeof a==='object'&&!Array.isArray(a)?a:null}catch{return null}};
const modes = new Set(['practice','battle','boss','scientist','lesson','chemistry','exam','zoology','mechanism','contrast']);
// D1 row limit is 2 MB; only oversized logical snapshots use native gzip.
const MAX_STORED_SAVE_BYTES=1650000, MAX_SAVE_BYTES=2200000, MAX_PACKET_BYTES=2600000;
const SAVE_PREFIX='gz1:';
const enc = new TextEncoder();
const bytes = v=>enc.encode(JSON.stringify(v)).length;
const own = (o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function validSnapshot(s){
 if(!s||typeof s!=='object'||Array.isArray(s)||!s.run||!s.stats) return false;
 const r=s.run,st=s.stats,finite=x=>typeof x==='number'&&Number.isFinite(x),map=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(![r.qid,r.hp,r.max,r.enemy,r.atp,r.stage,r.streak,r.right,r.total].every(finite)||!Array.isArray(r.route)||!r.route.every(finite)||!Array.isArray(r.history)||!r.history.every(finite)||!Array.isArray(r.selected)||!r.selected.every(finite)||!Array.isArray(r.removed)||!r.removed.every(finite)||!Array.isArray(r.options)||!r.options.every(x=>typeof x==='string'||finite(x)))return false;
 if(!map(st.seen)||![st.wins,st.cleared,st.top,st.mastered].every(finite)||!Array.isArray(st.errors)||!st.errors.every(finite))return false;
 if(Object.values(st.seen).some(x=>!map(x)||!finite(x.all)||!finite(x.right)))return false;
 if(s.practicum&&(!map(s.practicum.done)||!map(s.practicum.attempts)||!map(s.practicum.drafts)||Object.values(s.practicum.attempts).some(x=>!finite(x))))return false;
 if(s.camp&&(!Array.isArray(s.camp.done)||!s.camp.done.every(x=>typeof x==='string')||!map(s.camp.page)))return false;
 if(s.bx&&(!map(s.bx.done)||!map(s.bx.drafts)||!map(s.bx.contracts)||!map(s.bx.bosses)))return false;
 return bytes(s)<=MAX_SAVE_BYTES;
}
function eventValue(x){
 if(!x||typeof x!=='object'||typeof x.id!=='string'||!/^[a-zA-Z0-9-]{10,80}$/.test(x.id)||!modes.has(x.mode)||['zoology','contrast'].includes(x.mode)||typeof x.taskId!=='string'||x.taskId.length>100||typeof x.topic!=='string'||x.topic.length>200||typeof x.correct!=='boolean'||typeof x.title!=='string'||x.title.length>500||!Number.isFinite(x.at)||x.at<1577836800000||x.at>Date.now()+86400000||bytes(x)>60000)return null;
 if(x.reasoning!==undefined&&(typeof x.reasoning!=='string'||x.reasoning.length>600))return null;
 if(x.mode==='mechanism'&&(!MECHANISM_IDS.includes(x.taskId)||x.selfAssess!==true||x.partsTotal!==4||!Number.isInteger(x.partsCorrect)||x.partsCorrect<0||x.partsCorrect>4||x.correct!==(x.partsCorrect===4)||typeof x.oral!=='boolean'||(!x.oral&&String(x.reasoning||'').trim().length<12)||!Array.isArray(x.answer?.fields)||x.answer.fields.length!==4||!x.answer.fields.every(f=>f&&typeof f.correct==='boolean')||x.answer.fields.filter(f=>f.correct).length!==x.partsCorrect))return null;
 if(x.olymp73!==undefined){const o=x.olymp73;if(x.mode!=='exam'||!o||!Number.isInteger(o.part)||o.part<1||o.part>5||!Number.isFinite(o.score)||!Number.isFinite(o.max)||o.score<0||o.score>o.max||o.max<=0||o.max>100)return null;}
 return x;
}
async function packSnapshot(save){
 const raw=JSON.stringify(save),data=enc.encode(raw);
 if(data.length<=MAX_STORED_SAVE_BYTES)return raw;
 const packed=new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 const encoded=SAVE_PREFIX+binary64(packed);
 if(encoded.length>MAX_STORED_SAVE_BYTES)throw Object.assign(new Error('Сохранение слишком велико даже после сжатия. Скачай резервную копию; прежнее облачное сохранение не изменено.'),{status:413});
 return encoded;
}
async function getProfile(db,id){
 const p=await db.prepare('SELECT * FROM profiles WHERE user_id = ?').bind(id).first();
 if(!p?.snapshot?.startsWith(SAVE_PREFIX))return p;
 const packed=Uint8Array.from(atob(p.snapshot.slice(SAVE_PREFIX.length)),c=>c.charCodeAt(0));
 const decoded=await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 if(decoded.byteLength>MAX_SAVE_BYTES)throw new Error('Stored snapshot size invalid');
 const raw=new TextDecoder('utf-8',{fatal:true}).decode(decoded);
 if(!parseObject(raw))throw new Error('Stored snapshot not valid JSON');
 return {...p,snapshot:raw};
}
function emptySave(p){
 if(!p?.snapshot)return true;
 const s=parseObject(p.snapshot),r=s?.run;
 const empty=o=>!o||Object.keys(o).length===0;
 if(!r)return false;
 return r.total===0&&r.atp===2&&r.hp===r.max&&!r.practice&&!r.hint&&!r.draft&&!r.selected?.length&&!r.bought?.length&&!s.backup&&empty(s.stats?.seen)&&!s.camp?.done?.length&&empty(s.camp?.page)&&empty(s.bx?.done)&&empty(s.bx?.drafts)&&empty(s.bx?.contracts)&&empty(s.bx?.bosses)&&empty(s.bx?.cosmetics)&&empty(s.practicum?.drafts)&&empty(s.practicum?.attempts)&&empty(s.practicum?.done)&&empty(s.practicum?.exam28)&&empty(s.practicum?.examHistory31)&&empty(s.practicum?.pins31);
}
function viewProfile(p){return p?{name:p.name,createdAt:p.created_at,updatedAt:p.updated_at,revision:p.revision,hasSave:p.snapshot!==null,canImport:emptySave(p)}:null}
async function requestJson(req,max=MAX_PACKET_BYTES){
 if(!req.headers.get('content-type')?.toLowerCase().startsWith('application/json'))throw new Error('Требуется JSON');
 const len=Number(req.headers.get('content-length')||0);if(len>max)throw Object.assign(new Error('Данные слишком велики'),{status:413});
 const buf=await req.arrayBuffer();if(buf.byteLength>max)throw Object.assign(new Error('Данные слишком велики'),{status:413});
 return JSON.parse(new TextDecoder().decode(buf))
}
const taskIndex41=new Map(TASKS.map(q=>[q.id,q]));
function mainTaskInfo41(id){const q=taskIndex41.get(id);if(q&&!q.archived)return {archived:false,retryId:q.id};let at=q;const seen=new Set();while(at?.archived){if(seen.has(at.id)){at=null;break}seen.add(at.id);const next=taskIndex41.get(at.correctedVersion135);if(!next||next.track!==at.track||(next.revisionOf!==at.id&&next.qualityRevisionOf!==at.id)){at=null;break}at=next}return {archived:true,historyAvailable:!!q,...(at&&!at.archived?{retryId:at.id}:{})}};
const zooRetryInfo=taskId=>{const q=ZOO_SPECIMENS.find(x=>x.id===taskId);if(q&&!q.retired)return {zooRetired:false,zooRetryId:q.id};let next=q;const seen=new Set();while(next?.retired){if(seen.has(next.id)){next=null;break}seen.add(next.id);const successor=ZOO_SPECIMENS.find(x=>x.id===next.supersededBy);if(!successor||successor.group!==next.group||successor.revisionOf!==next.id){next=null;break}next=successor}return {zooRetired:true,...(next&&!next.retired?{zooRetryId:next.id}:{})}};
function archiveLearning41(mode,id){return mode==='practice'||mode==='exam'?mainTaskInfo41(id).archived:mode==='zoology'?!!ZOO_SPECIMENS.find(q=>q.id===id)?.retired:false}
function snapshotMetrics(s){
 const done=s?.practicum?.done||{}, attempts=s?.practicum?.attempts||{},journal=s?.practicum?.journal28||{};
 const seen=s?.stats?.seen||{},bosses=s?.bx?.bosses||{},contracts=s?.bx?.contracts||{};
 const schedule=s?.practicum?.spacing31||{}, now=Date.now();
 const planned=TASKS.filter(q=>done[q.id]).map(q=>Number(schedule[q.id]?.due)||0);
 const future=planned.filter(v=>v>now),activePlanned=TASKS.filter(q=>!q.archived&&done[q.id]).map(q=>Number(schedule[q.id]?.due)||0),activeFuture=activePlanned.filter(v=>v>now);
 // Keep legacy totals/solved as all historical records; give the active catalogue its own denominator and numerator.
 const counts=tasks=>{const solved=tasks.filter(q=>done[q.id]).length,active=tasks.filter(q=>!q.archived),activeSolved=active.filter(q=>done[q.id]).length,unresolved=tasks.filter(q=>journal[q.id]&&!journal[q.id].fixed).length,activeUnresolved=active.filter(q=>journal[q.id]&&!journal[q.id].fixed).length;
  return {total:tasks.length,solved,attempts:tasks.reduce((a,q)=>a+(Number(attempts[q.id])||0),0),unresolved,activeUnresolved,archivedUnresolved:unresolved-activeUnresolved,activeTotal:active.length,activeSolved,archivedTotal:tasks.length-active.length,archivedSolved:solved-activeSolved}};
 const practice=counts(TASKS);
 const sections=Object.entries(TRACKS).map(([id,name])=>({id,name,...counts(TASKS.filter(x=>x.track===id))}));
 const plantCabinet=TASKS.filter(q=>q.plantCabinet),botanyTheory=TASKS.filter(q=>q.track==='botany'&&!q.plantCabinet);
 const plantAnatomy={...counts(plantCabinet),photoStations:plantCabinet.filter(q=>q.photoId).length,uniquePhotos:new Set(plantCabinet.filter(q=>q.photoId).map(q=>q.photoId)).size};
 plantAnatomy.repeatPhotoStations=plantAnatomy.photoStations-plantAnatomy.uniquePhotos;plantAnatomy.primaryStations=plantAnatomy.total-plantAnatomy.repeatPhotoStations;
 const livePlant=plantCabinet.filter(q=>!q.archived);plantAnatomy.activeStations=plantAnatomy.activeTotal;plantAnatomy.archiveStations=plantAnatomy.archivedTotal;plantAnatomy.uniqueOriginalPhotos=new Set(livePlant.filter(q=>q.photoId&&!q.composite).map(q=>q.photoId)).size;plantAnatomy.compositePanels=new Set(livePlant.filter(q=>q.photoId&&q.composite).map(q=>q.photoId)).size;
 const unresolved=Object.values(journal).filter(x=>!x.fixed).map(x=>({taskId:x.id,title:taskIndex41.get(x.id)?.title||x.id,topic:x.topic,tries:x.tries,errors:x.errors,parts:x.parts,time:x.time}));const scoped=unresolved.map(x=>({...x,...mainTaskInfo41(x.taskId)}));
 return {sections,plantAnatomy,botanyTheory:counts(botanyTheory),practiceDone:practice.solved,practiceTotal:practice.total,practiceActiveTotal:practice.activeTotal,practiceArchiveTotal:practice.archivedTotal,practiceActiveSolved:practice.activeSolved,practiceArchiveSolved:practice.archivedSolved,bookmarked:TASKS.filter(q=>s?.practicum?.pins31?.[q.id]).length,practiceBossWins:PRACTICE_BOSSES.filter(ids=>ids.every(id=>done[id]||(PRACTICE_BOSS_CREDITS[id]||[]).some(old=>done[old]))).length,practiceBossTotal:PRACTICE_BOSSES.length,reviewPlanned:planned.length,reviewDue:planned.length-future.length,nextReview:future.length?Math.min(...future):null,reviewActivePlanned:activePlanned.length,reviewActiveDue:activePlanned.length-activeFuture.length,reviewArchivePlanned:planned.length-activePlanned.length,reviewArchiveDue:(planned.length-future.length)-(activePlanned.length-activeFuture.length),nextActiveReview:activeFuture.length?Math.min(...activeFuture):null,lessonsDone:LESSON_KEYS.filter(key=>Array.isArray(s?.camp?.done)&&s.camp.done.includes(key)).length,lessonsTotal:LESSON_KEYS.length,chemistryDone:Object.keys(s?.bx?.done||{}).filter(k=>s.bx.done[k]).length,bossWins:Object.values(bosses).filter(x=>x.won).length,scientistsWon:Object.values(contracts).filter(x=>x.status==='won').length,battleAttempts:Object.values(seen).reduce((a,x)=>a+(Number(x.all)||0),0),battleCorrect:Object.values(seen).reduce((a,x)=>a+(Number(x.right)||0),0),unresolved,activeUnresolved:scoped.filter(x=>!x.archived),archivedUnresolved:scoped.filter(x=>x.archived)};
}
async function learningAnalytics(db,id){
 // One row per distinct game task (mode+ID). Preserve historical first attempts
 // even when a learner studies the explanation and corrects the answer.
 const ranked=await db.prepare(`WITH attempts_ranked AS (
  SELECT mode,task_id,topic,correct,at,event_id AS attemptId,json_extract(detail,'$.title') AS title,CASE WHEN mode='exam' THEN json_extract(detail,'$.expected.fields[0].part') ELSE NULL END AS projectionLabel,
   json_extract(detail,'$.partsTotal') AS partsTotal,json_extract(detail,'$.partsCorrect') AS partsCorrect,json_extract(detail,'$.hintUsed') AS hintUsed,json_extract(detail,'$.solutionRevealed') AS solutionRevealed,
   FIRST_VALUE(correct) OVER(PARTITION BY mode,task_id,CASE WHEN mode='exam' THEN COALESCE(json_extract(detail,'$.expected.fields'),'') ELSE '' END ORDER BY at,event_id) AS firstCorrect,
   MAX(1-correct) OVER(PARTITION BY mode,task_id,CASE WHEN mode='exam' THEN COALESCE(json_extract(detail,'$.expected.fields'),'') ELSE '' END) AS everWrong,
   ROW_NUMBER() OVER(PARTITION BY mode,task_id,CASE WHEN mode='exam' THEN COALESCE(json_extract(detail,'$.expected.fields'),'') ELSE '' END ORDER BY at DESC,event_id DESC) AS lastRow
  FROM attempts WHERE user_id=? AND mode<>'mechanism'
 ) SELECT mode,task_id AS taskId,topic,correct,at,title,attemptId,projectionLabel,firstCorrect,everWrong,partsTotal,partsCorrect,hintUsed,solutionRevealed
 FROM attempts_ranked WHERE lastRow=1 ORDER BY at DESC`).bind(id).all();
 const rows=ranked.results||[];
 const totals={distinct:rows.length,firstCorrect:0,corrected:0,unresolved:0,lastCorrect:0,activeUnresolved:0,archivedUnresolved:0};
 const parts={measuredTasks:0,correct:0,total:0,latestCorrectAssisted:0,latestCorrectAfterReveal:0};
 const byTopic=new Map();
 for(const x of rows){
  if(x.mode==='practice'&&Number.isInteger(x.partsTotal)&&x.partsTotal>0&&x.partsTotal<=100&&Number.isInteger(x.partsCorrect)&&x.partsCorrect>=0&&x.partsCorrect<=x.partsTotal){
   parts.measuredTasks++;parts.total+=x.partsTotal;parts.correct+=x.partsCorrect;
   if(x.correct&&x.hintUsed===1)parts.latestCorrectAssisted++;
   if(x.correct&&x.solutionRevealed===1)parts.latestCorrectAfterReveal++;
  }
  const t=byTopic.get(x.topic)||{topic:x.topic,distinct:0,firstCorrect:0,corrected:0,unresolved:0,lastCorrect:0,activeUnresolved:0,archivedUnresolved:0};
  t.distinct++;if(x.firstCorrect){totals.firstCorrect++;t.firstCorrect++}
  if(x.correct){totals.lastCorrect++;t.lastCorrect++;if(x.everWrong){totals.corrected++;t.corrected++}}
  else {totals.unresolved++;t.unresolved++;const k=archiveLearning41(x.mode,x.taskId)?'archivedUnresolved':'activeUnresolved';totals[k]++;t[k]++}byTopic.set(x.topic,t)
 }
 const now=Date.now(),offset=4*3600000,localMidnight=Math.floor((now+offset)/86400000)*86400000-offset;
 const cutoff=localMidnight-6*86400000;
 const byDay=await db.prepare("SELECT date(at/1000,'unixepoch','+4 hours') AS day,COUNT(*) AS attempts,SUM(correct) AS correct FROM attempts WHERE user_id=? AND at>=? AND mode<>'mechanism' GROUP BY day ORDER BY day").bind(id,cutoff).all();
 const dayMap=new Map((byDay.results||[]).map(x=>[x.day,x]));
 const days=Array.from({length:7},(_,i)=>{const day=new Date(cutoff+i*86400000+offset).toISOString().slice(0,10);return dayMap.get(day)||{day,attempts:0,correct:0}});
 const wrong=rows.filter(x=>!x.correct),wrongRow=({mode,taskId,topic,title,at,attemptId,projectionLabel})=>({mode,taskId,topic,title,at,...(mode==='zoology'?{attemptId,...zooRetryInfo(taskId)}:mode==='practice'||mode==='exam'?{...mainTaskInfo41(taskId)}:{}),...(projectionLabel?{projectionLabel}:{})});
 return {...totals,practiceParts:parts,topics:[...byTopic.values()].sort((a,b)=>b.unresolved-a.unresolved||b.distinct-a.distinct),latestWrong:wrong.slice(0,100).map(wrongRow),latestActiveWrong:wrong.filter(x=>!archiveLearning41(x.mode,x.taskId)).slice(0,100).map(wrongRow),latestArchivedWrong:wrong.filter(x=>archiveLearning41(x.mode,x.taskId)).slice(0,100).map(wrongRow),days,timezone:'Europe/Samara'};
}
async function progress(db,id){
 const p=await getProfile(db,id);if(!p)return {profile:null,metrics:snapshotMetrics(null),totals:{attempts:0,correct:0,wrong:0},topics:[]};
 const totals=await db.prepare("SELECT COUNT(*) AS attempts, COALESCE(SUM(correct),0) AS correct, COUNT(*)-COALESCE(SUM(correct),0) AS wrong FROM attempts WHERE user_id=? AND mode<>'mechanism'").bind(id).first();
 const mechanism=await db.prepare("SELECT COUNT(*) AS attempts,COUNT(DISTINCT task_id) AS distinctTasks,COALESCE(SUM(json_extract(detail,'$.partsCorrect')),0) AS points FROM attempts WHERE user_id=? AND mode='mechanism'").bind(id).first();
 const mechanismLatest=(await db.prepare("SELECT task_id AS taskId,title,topic,score,at FROM (SELECT task_id,json_extract(detail,'$.title') AS title,topic,json_extract(detail,'$.partsCorrect') AS score,at,ROW_NUMBER() OVER(PARTITION BY task_id ORDER BY at DESC,event_id DESC) AS n FROM attempts WHERE user_id=? AND mode='mechanism') WHERE n=1 ORDER BY score,at DESC").bind(id).all()).results||[];
 const topics=await db.prepare("SELECT topic,COUNT(*) AS attempts,SUM(correct) AS correct,COUNT(*)-SUM(correct) AS wrong,MAX(at) AS lastAt FROM attempts WHERE user_id=? AND mode<>'mechanism' GROUP BY topic ORDER BY wrong DESC,attempts DESC").bind(id).all();
 const topicRows=(await db.prepare("SELECT topic,mode,task_id,COUNT(*) AS attempts,COUNT(*)-SUM(correct) AS wrong FROM attempts WHERE user_id=? AND mode<>'mechanism' GROUP BY topic,mode,task_id").bind(id).all()).results||[];
 const topicScopes=new Map();for(const x of topicRows){const v=topicScopes.get(x.topic)||{activeAttempts:0,activeWrong:0,archivedAttempts:0,archivedWrong:0},k=archiveLearning41(x.mode,x.task_id)?'archived':'active';v[k+'Attempts']+=x.attempts;v[k+'Wrong']+=x.wrong;topicScopes.set(x.topic,v)}
 const recent=await db.prepare('SELECT mode,COUNT(*) as attempts,SUM(correct) as correct FROM attempts WHERE user_id=? GROUP BY mode ORDER BY attempts DESC').bind(id).all();
 const zooRows=(await db.prepare("SELECT task_id,correct AS mastered,attempts FROM (SELECT task_id,correct,COUNT(*) OVER(PARTITION BY task_id) AS attempts,ROW_NUMBER() OVER(PARTITION BY task_id ORDER BY at DESC,event_id DESC) AS n FROM attempts WHERE user_id=? AND mode='zoology') WHERE n=1").bind(id).all()).results||[];
 const activeZoo=ZOO_SPECIMENS.filter(q=>!q.retired&&!q.regionalSheet),archiveZoo=ZOO_SPECIMENS.filter(q=>q.retired),zooByRow=new Map(zooRows.map(r=>[r.task_id,r]));
 const zooCounts=list=>({total:list.length,mastered:list.filter(q=>zooByRow.get(q.id)?.mastered).length,attempts:list.reduce((n,q)=>n+(zooByRow.get(q.id)?.attempts||0),0)});
 const zooScope=(active,archive)=>{const a=zooCounts(active),b=zooCounts(archive);return {total:a.total,mastered:a.mastered,activeAttempts:a.attempts,archivedTotal:b.total,archivedMastered:b.mastered,archivedAttempts:b.attempts}};
 const zoology={...zooScope(activeZoo,archiveZoo),attempts:zooRows.reduce((n,x)=>n+x.attempts,0),sections:Object.entries(ZOO_GROUPS).map(([group,name])=>({group,name,...zooScope(activeZoo.filter(q=>q.group===group),archiveZoo.filter(q=>q.group===group))}))};
 const contrastRows=(await db.prepare("SELECT task_id,correct AS mastered,attempts FROM (SELECT task_id,correct,COUNT(*) OVER(PARTITION BY task_id) AS attempts,ROW_NUMBER() OVER(PARTITION BY task_id ORDER BY at DESC,event_id DESC) AS n FROM attempts WHERE user_id=? AND mode='contrast') WHERE n=1").bind(id).all()).results||[];
 const contrast={total:ZOO_CONTRASTS.length,mastered:ZOO_CONTRASTS.filter(q=>contrastRows.some(r=>r.task_id===q.id&&r.mastered)).length,attempts:contrastRows.reduce((n,x)=>n+x.attempts,0)};
 return {profile:viewProfile(p),metrics:snapshotMetrics(p.snapshot?parseObject(p.snapshot):null),zoology,contrast,mechanism:{...mechanism,total:MECHANISM_IDS.length,latestMastered:mechanismLatest.filter(x=>x.score===4).length,latestWeak:mechanismLatest.filter(x=>x.score<4).map(x=>({...x,max:4}))},totals,topics:(topics.results||[]).map(x=>({...x,...topicScopes.get(x.topic)})),modes:recent.results||[],learning:await learningAnalytics(db,id),note:'Подробный журнал содержит отправленные решения после подключения облачного аккаунта; импорт старого сохранения переносит агрегаты, но не восстанавливает неизвестные ответы.'};
}
function attemptFilters(id,params={}){
 const where=['user_id=?'],values=[id];
 if(params.status==='wrong'||params.status==='correct'){where.push('correct=?');values.push(params.status==='correct'?1:0)}
 if(typeof params.topic==='string'&&params.topic.length<=200&&params.topic){where.push('topic=?');values.push(params.topic)}
 if(modes.has(params.mode)){where.push('mode=?');values.push(params.mode)}
 if(typeof params.task_id==='string'&&params.task_id.length<=100&&params.task_id){where.push('task_id=?');values.push(params.task_id)}
 if(typeof params.exam_id==='string'&&/^[a-zA-Z0-9-]{10,80}$/.test(params.exam_id)){where.push("mode='exam' AND json_extract(detail,'$.examId')=?");values.push(params.exam_id)}
 if(Number.isFinite(+params.days)&&+params.days>0&&+params.days<=3650){where.push('at>=?');values.push(Date.now()-Math.floor(+params.days*86400000))}
 return {sql:where.join(' AND '),values};
}
async function attempts(db,id,params={}){
 const limit=Math.max(1,Math.min(50,Number.isInteger(+params.limit)?+params.limit:20)),offset=Math.max(0,Math.min(100000,Number.isInteger(+params.offset)?+params.offset:0));
 const {sql,values}=attemptFilters(id,params);
 const total=await db.prepare('SELECT COUNT(*) AS n FROM attempts WHERE '+sql).bind(...values).first();
 const rows=await db.prepare('SELECT detail FROM attempts WHERE '+sql+' ORDER BY at DESC,event_id DESC LIMIT ? OFFSET ?').bind(...values,limit,offset).all();
 const attempts=(rows.results||[]).map(r=>parseObject(r.detail)).filter(Boolean);
 // Derive view metadata from today's bank, never alter the stored historical attempt.
 const taskVersions=Object.fromEntries(attempts.flatMap(x=>{
  if(x.mode==='practice'||x.mode==='exam')return [[x.id,mainTaskInfo41(x.taskId)]];
  if(x.mode==='zoology'){const z=zooRetryInfo(x.taskId);return [[x.id,{archived:z.zooRetired,historyAvailable:ZOO_SPECIMENS.some(q=>q.id===x.taskId),...(z.zooRetryId?{retryId:z.zooRetryId}:{})}]]}
  return [];
 }));
 return {total:total.n,offset,limit,nextOffset:offset+(rows.results?.length||0)<total.n?offset+(rows.results?.length||0):null,attempts,taskVersions};
}
const csvCell=v=>{
 let t=v==null?'':typeof v==='string'?v:typeof v==='object'?JSON.stringify(v):String(v);
 // Quoting alone is not protection against spreadsheet formula injection.
 if(typeof v!=='number'&&/^[\s\uFEFF]*[=+\-@\t\r\n]/u.test(t))t="'"+t;
 return '"'+t.replace(/"/g,'""')+'"';
};
async function attemptsCsv(db,id,params){
 const {sql,values}=attemptFilters(id,params);
 const count=await db.prepare('SELECT COUNT(*) AS n FROM attempts WHERE '+sql).bind(...values).first();
 if(count.n>1000)return json({error:'В выборке больше 1000 попыток. Выбери меньший период, режим или тему.'},413);
 const data=await db.prepare('SELECT detail FROM attempts WHERE '+sql+' ORDER BY at DESC,event_id DESC LIMIT 1001').bind(...values).all();
 if(data.results.length>1000)return json({error:'В выборке больше 1000 попыток. Уточни фильтр.'},413);
 const names={practice:'Практикум',exam:'Контрольная',battle:'Боевые задачи',boss:'Арена боссов',scientist:'Учёные',lesson:'Уроки',chemistry:'Химические схемы',zoology:'Зоопрактикум',contrast:'Сравнение образцов',mechanism:'Самооценка механизма'};
 const cols=['Дата и время (Самара)','Идентификатор записи','Режим','Идентификатор контрольной','Идентификатор задачи','Тема','Задача','Результат','Верных частей','Всего частей','Подсказка/разбор','Условие','Ответ','Ключ','Ошибки','Пояснение','Часть олимпиадного формата','Учебный балл','Максимальный учебный балл','Собственное объяснение (самопроверка)'];
 const fmt=new Intl.DateTimeFormat('ru-RU',{dateStyle:'short',timeStyle:'medium',timeZone:'Europe/Samara'});
 const rows=[cols,...data.results.map(r=>parseObject(r.detail)).filter(Boolean).map(e=>[fmt.format(new Date(e.at)),e.id,names[e.mode]||e.mode,e.examId||'',e.taskId,e.topic,e.title,e.mode==='mechanism'?'Самооценка':e.correct?'Верно':'Ошибка',e.partsCorrect??'',e.partsTotal??'',e.solutionRevealed?'Открыт разбор':e.hintUsed?'Подсказка':'',e.prompt,e.answer,e.expected,Array.isArray(e.errors)?e.errors.join(' · '):e.errors,e.explanation,e.olymp73?.part??'',e.olymp73?.score??'',e.olymp73?.max??'',e.reasoning??''])];
 return new Response('\uFEFF'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n')+'\r\n',{headers:{...headers,'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="BioRaid-attempts.csv"'}});
}
async function sync(db,id,body){
 if(body?.save&&bytes(body.save)>MAX_SAVE_BYTES)return json({error:'Сохранение слишком велико. Скачай резервную копию и освободи место в черновиках, не удаляя нужные решения.'},413);
 if(!body||!Number.isInteger(body.expectedRev)||body.expectedRev<0||typeof body.nonce!=='string'||!/^[a-zA-Z0-9-]{10,80}$/.test(body.nonce)||!validSnapshot(body.save)||!Array.isArray(body.events)||body.events.length>80||!body.events.every(eventValue))return json({error:'Некорректное сохранение или журнал'},400);
 const p=await getProfile(db,id);if(!p)return json({error:'Сначала создай профиль'},409);
 if(p.last_sync===body.nonce)return json({ok:true,revision:p.revision,updatedAt:p.updated_at});
 if(p.revision!==body.expectedRev)return json({error:'Обнаружена более свежая облачная версия',conflict:true,revision:p.revision},409);
 const now=Date.now(),rev=p.revision+1;
 const stmts=[db.prepare('UPDATE profiles SET snapshot=?,updated_at=?,revision=revision+1,last_sync=? WHERE user_id=? AND revision=?').bind(await packSnapshot(body.save),now,body.nonce,id,p.revision)];
 for(const e of body.events)stmts.push(db.prepare('INSERT OR IGNORE INTO attempts(user_id,event_id,at,mode,task_id,topic,correct,detail) SELECT ?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM profiles WHERE user_id=? AND revision=? AND last_sync=?)').bind(id,e.id,e.at,e.mode,e.taskId,e.topic,e.correct?1:0,JSON.stringify(e),id,rev,body.nonce));
 const result=await db.batch(stmts);
 if(!result[0]?.meta?.changes){const latest=await getProfile(db,id);if(latest?.last_sync===body.nonce)return json({ok:true,revision:latest.revision,updatedAt:latest.updated_at});return json({error:'Облачная версия изменилась в другом окне',conflict:true,revision:latest?.revision},409)}
 return json({ok:true,revision:rev,updatedAt:now});
}
const ZOO_GROUPS={bird:'Птицы',skull:'Черепа млекопитающих',amphibian:'Земноводные'};
// Retrieve exactly one owned zoology attempt, including records outside the bounded recent feed.
async function zooAttempt33(db,id,key){
 const missing=()=>json({error:'Попытка не найдена'},404);
 if(typeof key!=='string'||!/^[a-zA-Z0-9-]{10,80}$/.test(key))return missing();
 const row=await db.prepare("SELECT detail FROM attempts WHERE user_id=? AND event_id=? AND mode='zoology'").bind(id,key).first();
 const attempt=row?parseObject(row.detail)?.zoo:null;
 return attempt?.id===key?json({scope:id,attempt}):missing();
}
async function zooProgress(db,id){
 const profile=await getProfile(db,id);
 const rows=await db.prepare("SELECT detail FROM (SELECT detail,at,event_id,ROW_NUMBER() OVER(ORDER BY at DESC,event_id DESC) AS recent,ROW_NUMBER() OVER(PARTITION BY task_id ORDER BY at DESC,event_id DESC) AS latest FROM attempts WHERE user_id=? AND mode='zoology') WHERE recent<=200 OR latest=1 ORDER BY at DESC,event_id DESC").bind(id).all();
 return {scope:id,profile:viewProfile(profile),history:(rows.results||[]).map(r=>parseObject(r.detail)?.zoo).filter(Boolean)};
}
async function zooSubmit(db,id,b){
 if(!await getProfile(db,id))return json({error:'Сначала создай профиль БиоРейда'},409);
 const q=ZOO_SPECIMENS.find(x=>x.id===b?.taskId&&x.group===b?.group)||(b?.group==='skull'&&regionalSkulls235(ZOO_SPECIMENS).concat(regionalKeySkulls241(ZOO_SPECIMENS)).find(x=>x.id===b.taskId));
 if(q?.regionalSheet){
  if(!b.answers||typeof b.answers!=='object'||Array.isArray(b.answers)||bytes(b)>50000)return json({error:'Некорректный бланк'},400);
  if(q.regionalKey241){b={...b,answers:sanitizeKey241(b.answers)};Object.assign(b,regionalKeyScore241(q,b.answers));}else if(q.regionalSpecimen236){b={...b,answers:sanitizeSpecimen236(b.answers)};Object.assign(b,regionalSpecimenScore236(q,b.answers));}else{
  const a=b.answers;b={...b,answers:{animal:String(a.animal??'').slice(0,120),formula:Array.isArray(a.formula)?a.formula.slice(0,8).map(x=>String(x??'').slice(0,8)):[],diet:String(a.diet??'').slice(0,110),formulaScope:a.formulaScope==='whole'?'whole':'half',...(q.regionalSeason257?{diet257:sanitizeDiet257(a.diet257)}:{})}};
  Object.assign(b,regionalScore235(q,b.answers));}
 }
 if(!q||!['practice','exam'].includes(b.mode)||typeof b.id!=='string'||!/^[a-zA-Z0-9-]{10,80}$/.test(b.id)||!Number.isFinite(b.at)||b.at<1577836800000||b.at>Date.now()+86400000||!Number.isInteger(q.regionalSheet?2*b.score:b.score)||!Number.isInteger(q.regionalSpecimen236?2*b.total:b.total)||b.total<1||b.total>100||b.score<0||b.score>b.total||!Array.isArray(b.results)||(!q.regionalSheet&&b.results.length!==b.total)||b.results.some(x=>!x||typeof x.correct!=='boolean')||(!q.regionalSheet&&b.results.filter(x=>x.correct).length!==b.score)||!b.answers||typeof b.answers!=='object'||bytes(b)>50000)return json({error:'Некорректная попытка зоопрактикума'},400);
 const parts=b.results.map((r,i)=>({part:String(r.label??r.part??`Часть ${i+1}`).slice(0,200),answer:r.answer??r.given??'',key:r.expected??r.key??'',correct:r.correct,explanation:String(r.explanation??'').slice(0,2000)}));
 const detail={id:b.id,at:b.at,mode:'zoology',taskId:q.id,topic:q.regionalSeason257?'Зоопрактикум · РЭ 2022/23–23/24 · череп и рацион':q.regionalPhoto247?'Зоопрактикум · РЭ 2021/22 · предел определения (авто)':q.regionalKey241?'Зоопрактикум · РЭ 2020/21 · определительная таблица':q.regionalSpecimen236?'Зоопрактикум · РЭ · письменная станция (авто)':('Зоопрактикум · '+ZOO_GROUPS[q.group]),title:q.name+' · '+ZOO_GROUPS[q.group],correct:b.score===b.total,partsTotal:b.total,partsCorrect:b.score,answer:parts.map(({part,answer,correct})=>({part,answer,correct})).concat(q.regionalSpecimen236?Array.from({length:6},(_,i)=>({part:'Письменный факт '+(i+1)+' · ручная рубрика',answer:b.answers['fact236-'+i],correct:null})):[]),expected:parts.map(({part,key})=>({part,key})),errors:parts.filter(r=>!r.correct).map(r=>r.part+': '+r.explanation),explanation:q.explanation,zoo:{...b,title:q.name}};
 const result=await db.prepare('INSERT OR IGNORE INTO attempts(user_id,event_id,at,mode,task_id,topic,correct,detail) VALUES(?,?,?,?,?,?,?,?)').bind(id,b.id,b.at,'zoology',q.id,detail.topic,detail.correct?1:0,JSON.stringify(detail)).run();
 if(!result.meta?.changes){const prev=await db.prepare('SELECT detail FROM attempts WHERE user_id=? AND event_id=?').bind(id,b.id).first();if(parseObject(prev?.detail)?.zoo?.taskId!==q.id)return json({error:'Конфликт идентификатора попытки'},409)}
 return json({ok:true,id:b.id});
}
// The comparison mode has independent IDs and a server-graded rubric; it never
// changes specimen mastery or the adventure snapshot.
async function contrastProgress(db,id){
 if(!await getProfile(db,id))return json({error:'Сначала создай профиль БиоРейда'},409);
 const rows=await db.prepare("SELECT detail FROM (SELECT detail,at,event_id,ROW_NUMBER() OVER(ORDER BY at DESC,event_id DESC) AS recent,ROW_NUMBER() OVER(PARTITION BY task_id ORDER BY at DESC,event_id DESC) AS latest FROM attempts WHERE user_id=? AND mode='contrast') WHERE recent<=200 OR latest=1 ORDER BY at DESC,event_id DESC").bind(id).all();
 return json({scope:id,history:(rows.results||[]).map(r=>parseObject(r.detail)?.contrast).filter(Boolean)});
}
async function contrastSubmit(db,id,b){
 if(!await getProfile(db,id))return json({error:'Сначала создай профиль БиоРейда'},409);
 if(b?.scope!==id)return json({error:'Профиль изменился'},409);
 const q=ZOO_CONTRASTS.find(x=>x.id===b.taskId);
 if(!q||typeof b.id!=='string'||!/^[a-zA-Z0-9-]{10,80}$/.test(b.id)||!Number.isFinite(b.at)||b.at<1577836800000||b.at>Date.now()+86400000||!Array.isArray(b.answers)||b.answers.length!==q.questions.length||b.answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=q.questions[i].options.length))return json({error:'Некорректная попытка сравнения'},400);
 const rows=q.questions.map((f,i)=>({part:f.label,answer:f.options[b.answers[i]],key:f.options[f.answer],correct:b.answers[i]===f.answer,explanation:f.explanation}));
 const a={id:b.id,taskId:q.id,at:b.at,answers:b.answers,score:rows.filter(r=>r.correct).length,total:rows.length};
 const topic='Зоопрактикум · Сравнение · '+ZOO_GROUPS[q.group];
 const detail={id:a.id,at:a.at,mode:'contrast',taskId:q.id,topic,title:q.title,correct:a.score===a.total,partsTotal:a.total,partsCorrect:a.score,prompt:q.prompt,answer:rows.map(({part,answer,correct})=>({part,answer,correct})),expected:rows.map(({part,key})=>({part,key})),errors:rows.filter(r=>!r.correct).map(r=>r.part+': '+r.explanation),explanation:([q.comparison,q.limits].filter(Boolean).join(' ')),contrast:a};
 const result=await db.prepare('INSERT OR IGNORE INTO attempts(user_id,event_id,at,mode,task_id,topic,correct,detail) VALUES(?,?,?,?,?,?,?,?)').bind(id,a.id,a.at,'contrast',q.id,topic,detail.correct?1:0,JSON.stringify(detail)).run();
 if(!result.meta?.changes){
  const prev=await db.prepare('SELECT detail FROM attempts WHERE user_id=? AND event_id=?').bind(id,a.id).first();
  const old=parseObject(prev?.detail)?.contrast;
  if(!old||old.taskId!==a.taskId||old.at!==a.at||JSON.stringify(old.answers)!==JSON.stringify(a.answers))return json({error:'Конфликт идентификатора попытки'},409);
  return json({ok:true,id:a.id,scope:id,attempt:old});
 }
 return json({ok:true,id:a.id,scope:id,attempt:a});
}
const mcpTools=[
 {name:'bioraid_progress',description:'Проверить актуальную подготовку владельца БиоРейда: сколько задач, уроков и боссов решено, точность, темы с ошибками, нерешённые ошибки, дата синхронизации. Самооценка механизмов возвращается отдельно от автоматической точности. Только чтение. Используй перед составлением плана ВсОШ.',inputSchema:{type:'object',properties:{},additionalProperties:false}},
 {name:'bioraid_attempts',description:'Получить журнал ответов БиоРейда: условия, фактическое решение, результат, ошибки и разбор. Фильтруй по теме, режиму, дням или ошибкам; используй nextOffset для следующих страниц. Только чтение.',inputSchema:{type:'object',properties:{status:{type:'string',enum:['all','wrong','correct']},topic:{type:'string'},mode:{type:'string',enum:[...modes]},task_id:{type:'string'},days:{type:'integer',minimum:1,maximum:3650},limit:{type:'integer',minimum:1,maximum:50},offset:{type:'integer',minimum:0}},additionalProperties:false}}
];
async function mcp(req,db,id){
 let msg;try{msg=await requestJson(req,100000)}catch{return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}},400)}
 if(!msg||msg.jsonrpc!=='2.0')return json({jsonrpc:'2.0',id:msg?.id??null,error:{code:-32600,message:'Invalid request'}},400);
 const send=result=>json({jsonrpc:'2.0',id:msg.id??null,result});
 if(msg.method==='server/discover')return send({supportedVersions:['2026-07-28'],capabilities:{tools:{}}});
 if(msg.method==='initialize')return send({protocolVersion:msg.params?.protocolVersion||'2026-07-28',capabilities:{tools:{}},serverInfo:{name:'БиоРейд',version:'3.1'}});
 if(msg.method==='notifications/initialized')return new Response(null,{status:204});
 if(msg.method==='tools/list')return send({tools:mcpTools});
 if(msg.method==='tools/call'){
  if(!id)return send({content:[{type:'text',text:'Для доступа к прогрессу войди в аккаунт.'}],isError:true});
  const name=msg.params?.name,args=msg.params?.arguments||{};
  if(!mcpTools.some(t=>t.name===name))return send({content:[{type:'text',text:'Неизвестный инструмент'}],isError:true});
  const result=name==='bioraid_progress'?await progress(db,id):await attempts(db,id,args);
  return send({content:[{type:'text',text:JSON.stringify(result)}],isError:false});
 }
 return json({jsonrpc:'2.0',id:msg.id??null,error:{code:-32601,message:'Method not found'}});
}
// Integrity verification of immutable reference images. Histo bytes remain embedded during first-stage copy.
async function assetHash(buffer){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function verifyReferenceAssets(bucket,entries,start){
 if(!bucket)return json({error:'Хранилище недоступно'},503);
 if(!Number.isInteger(start)||start<0||start>=entries.length)return json({error:'Неверная порция'},400);
 let verified=0;
 for(const a of entries.slice(start,start+12)){
  let obj=await bucket.get(a.key);
  let valid=obj&&obj.size===a.size&&a.key.endsWith('/'+await assetHash(await obj.arrayBuffer()));
  if(!valid&&a.data){
   await bucket.put(a.key,Uint8Array.from(atob(a.data),c=>c.charCodeAt(0)),{httpMetadata:{contentType:a.mime||'image/jpeg'}});
   obj=await bucket.get(a.key);
   valid=obj&&obj.size===a.size&&a.key.endsWith('/'+await assetHash(await obj.arrayBuffer()));
  }
  if(!valid)return json({error:'Проверка контрольной суммы изображения не пройдена'},500);
  verified++;
 }
 return json({verified,next:start+verified,total:entries.length,keys:entries.slice(start,start+verified).map(x=>x.key)});
}
function binary64(bytes){
 let out='';for(let i=0;i<bytes.length;i+=32768)out+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(out)
}
async function refResponse(bucket,a,fallback,mime){
 const h={...headers,'Content-Type':mime,'Cache-Control':'private, max-age=86400'};
 try{const obj=await bucket?.get(a.key);if(obj&&obj.size===a.size)return new Response(obj.body,{headers:h})}catch(e){if(!fallback)throw e}
 return fallback?new Response(Uint8Array.from(atob(fallback),c=>c.charCodeAt(0)),{headers:h}):null;
}
// Stream unchanged JPEG bytes as inert raw text before the main script.
// A selected photo becomes a data URL on demand; the browser no longer has
// to compile all base64 strings as part of the executable game script.
function offlineDownload82(bucket){
 const base=offlineHtml(),placeholder='const photoAssets28={};',i=base.indexOf(placeholder),slot=base.lastIndexOf('<script>\n',i);
 if(i<0||slot<0)throw new Error('Offline asset slot missing');
 const entries=Object.entries(PHOTO_KEYS);let pos=-1;
 const body=new ReadableStream({async pull(controller){
  try{
   if(pos<0){controller.enqueue(enc.encode(base.slice(0,slot)));pos=0;return}
   if(pos===entries.length){controller.enqueue(enc.encode(base.slice(slot)));controller.close();pos++;return}
   const [id,a]=entries[pos];let data=PHOTO_ASSETS[id];
   if(!data){const obj=await bucket?.get(a.key);if(!obj||obj.size!==a.size)throw Error('Missing reference image '+id);data=binary64(new Uint8Array(await obj.arrayBuffer()))}
   if(!/^h[0-9]+$/.test(id))throw Error('Invalid offline image ID '+id);
   controller.enqueue(enc.encode('<script type="application/octet-stream" id="br-photo-'+id+'">'+data+'</script>\n'));pos++;
  }catch(e){controller.error(e)}
 }});
 return new Response(body,{headers:{...headers,'Content-Type':'text/html;charset=utf-8','Content-Disposition':"attachment; filename=BioRaid-3.1-offline.html; filename*=UTF-8''BioRaid-3.1-offline.html"}});
}
function offlineHtml(){
 const base=GAME.replace('<script src="/bridge.js" defer></script>',()=>'<script>'+GAME_JS+'</script>');let out='',last=0;
 for(const [start,end,insert] of OFFLINE_DELTA){out+=base.slice(last,start)+insert;last=end}
 return out+base.slice(last);
}
export default {async fetch(req,env){
 const u=new URL(req.url),path=u.pathname,id=user(req);
 try{
  if(path==='/mcp'&&req.method==='POST')return await mcp(req,env.DB,id);
  // Owner-private Sites service access is validated by dispatch before this worker.
  // This route verifies reference images only, has no access to user-owned records.
  if((path==='/api/asset-maintenance'||path==='/api/histo-maintenance')&&req.method==='POST'){
   if(id&&req.headers.get('origin')!==u.origin)return json({error:'Запрос из другого источника заблокирован'},403);
   const entries=path==='/api/asset-maintenance'?Object.values(ZOO_ASSETS):Object.entries(PHOTO_KEYS).map(([id,k])=>({...k,data:PHOTO_ASSETS[id]}));
   return await verifyReferenceAssets(env.BUCKET,entries,(await requestJson(req,1024))?.start);
  }
  // Shared artifact has no visitor-specific data; private Sites dispatch authorizes the owner or its service access.
  if(path==='/download-migration'&&req.method==='GET')return offlineDownload82(env.BUCKET);
  if(!id){
   if(path.startsWith('/api/'))return json({error:'Войди через ChatGPT'},401);
   return html('<!doctype html><meta charset="utf-8"><h1>БиоРейд — личный кабинет</h1><p><a href="/signin-with-chatgpt?return_to=/" target="_top">Войти через ChatGPT</a></p>');
  }
  if(req.method==='GET'){
   if(path==='/')return html(HOME);
   if(path==='/progress')return html(DASHBOARD);
   if(path==='/zoology'){const p=await getProfile(env.DB,id);return html(p?ZOO_HTML:HOME)}
   if(path==='/zoo-ui.js')return javascript(ZOO_UI);
   if(path==='/zoo-data.js')return javascript('window.ZOO_SPECIMENS='+JSON.stringify(ZOO_SPECIMENS)+';window.ZOO_CONTRASTS='+JSON.stringify(ZOO_CONTRASTS)+';window.ZOO_HISTORICAL='+JSON.stringify(ZOO_HISTORICAL)+';window.ZOO_REGIONAL_IDS='+JSON.stringify(ZOO_REGIONAL_IDS)+';');
   if(path==='/api/zoo-progress'){const key=u.searchParams.get('attempt_id');return key===null?json(await zooProgress(env.DB,id)):await zooAttempt33(env.DB,id,key);}
   if(path==='/api/zoo-contrast')return await contrastProgress(env.DB,id);
   const zooAsset=path.match(/^\/zoo-assets\/([a-z0-9_-]+\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp|avif))$/);
   if(zooAsset){const key=zooAsset[1],a=ZOO_ASSETS[key]??ZOO_ASSETS[key.replace(/\.webp$/,'.avif')];if(a){
    const response=await refResponse(env.BUCKET,a,a.data,a.mime);if(response)return response;
   }}

   if(path==='/game'){
    const p=await getProfile(env.DB,id);
    if(!p)return html(HOME);
    return html(GAME);
   }
   if(path==='/home.js')return javascript(HOME_JS);
   if(path==='/dashboard.js')return javascript(DASHBOARD_JS);
   if(path==='/bridge.js')return javascript(BRIDGE);
   if(path==='/game.js'){
    // This route is past the authenticated-user gate; the shared generated script
    // contains no profile or save. Never cache personalized HTML or API responses.
    const h={...headers,'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'private, no-cache','ETag':GAME_JS_ETAG,'Vary':'Accept-Encoding'};
    const tags=(req.headers.get('if-none-match')||'').split(',').map(x=>x.trim());
    return tags.includes(GAME_JS_ETAG)?new Response(null,{status:304,headers:h}):new Response(GAME_JS,{headers:h});
   }
   const photo=path.match(/^\/histo\/(h\d{2,4})\.jpg$/);
   if(photo&&own(PHOTO_KEYS,photo[1])){const response=await refResponse(env.BUCKET,PHOTO_KEYS[photo[1]],PHOTO_ASSETS[photo[1]],'image/jpeg');if(response)return response;}
   if(path==='/api/bootstrap'){const p=await getProfile(env.DB,id);return json({profile:viewProfile(p),scope:id,snapshot:p?.snapshot?parseObject(p.snapshot):null})}
   if(path==='/api/progress')return json(await progress(env.DB,id));
   if(path==='/api/attempts')return json(await attempts(env.DB,id,Object.fromEntries(u.searchParams)));
   if(path==='/api/attempts.csv')return attemptsCsv(env.DB,id,Object.fromEntries(u.searchParams));
   if(path==='/api/backup'){const p=await getProfile(env.DB,id);if(!p?.snapshot)return json({error:'Нет сохранения'},404);return json({format:'bioraid-save-v1',snapshot:parseObject(p.snapshot)})}
  }
  if(req.method==='POST'&&path.startsWith('/api/')){
   if(req.headers.get('origin')!==u.origin)return json({error:'Запрос из другого источника заблокирован'},403);
   const body=await requestJson(req);
   if(path==='/api/register'){
    if(!saneName(body.name))return json({error:'Введи имя длиной 1–60 символов'},400);
    const now=Date.now();await env.DB.prepare('INSERT OR IGNORE INTO profiles(user_id,name,created_at,updated_at) VALUES(?,?,?,?)').bind(id,body.name.trim(),now,now).run();
    return json({profile:viewProfile(await getProfile(env.DB,id))});
   }
   if(path==='/api/sync')return await sync(env.DB,id,body);
   if(path==='/api/zoo-progress')return await zooSubmit(env.DB,id,body);
   if(path==='/api/zoo-contrast')return await contrastSubmit(env.DB,id,body);
   if(path==='/api/import'){
    if(body?.snapshot&&bytes(body.snapshot)>MAX_SAVE_BYTES)return json({error:'Файл сохранения слишком велик для облачного профиля. Оригинал не изменён.'},413);
    if(!validSnapshot(body.snapshot))return json({error:'Файл не является подходящим сохранением БиоРейда'},400);
    const p=await getProfile(env.DB,id);if(!p)return json({error:'Создай профиль'},409);
    if(!emptySave(p))return json({error:'В облаке уже есть прогресс. Импорт возможен только в пустой профиль, чтобы не потерять решения.'},409);
    const count=await env.DB.prepare('SELECT COUNT(*) AS n FROM attempts WHERE user_id=?').bind(id).first();
    if(count.n)return json({error:'В облачном профиле уже есть решения'},409);
    const n=Date.now();const res=await env.DB.prepare('UPDATE profiles SET snapshot=?,revision=revision+1,updated_at=?,last_sync=NULL WHERE user_id=? AND revision=?').bind(await packSnapshot(body.snapshot),n,id,p.revision).run();
    return res.meta?.changes?json({ok:true}):json({error:'В облаке уже есть сохранение'},409);
   }
  }
  return json({error:'Страница не найдена'},404)
 }catch(e){if(e?.status===413)return json({error:e.message},413);console.error('BioRaid request failed',path, e instanceof Error?e.message:'unknown');return json({error:'Не удалось обработать запрос. Попробуй позже.'},500)}
}};
