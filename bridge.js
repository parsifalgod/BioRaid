(() => {
 const status=document.getElementById('brStatus'), detail=document.getElementById('brDetail');
 let meta,key,metaKey,ready=false,busy=false,timer,paused=false;
 const setStatus=(s,cls='')=>{status.textContent=s;status.dataset.state=cls};
 const dl=(value,name)=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
 const safeParse=s=>{try{return JSON.parse(s)}catch{return null}};
 const persist=()=>{try{localStorage.setItem(metaKey,JSON.stringify(meta));return true}catch{setStatus('Хранилище заполнено: сохрани резервную копию','error');return false}};
 const getState=()=>safeParse(localStorage.getItem(key));
 const request=async(path,data)=>{const res=await fetch(path,{method:data?'POST':'GET',headers:data?{'Content-Type':'application/json'}:undefined,body:data?JSON.stringify(data):undefined,cache:'no-store',credentials:'same-origin'});let j;try{j=await res.json()}catch{throw Error('Не удалось связаться с облаком')};if(!res.ok){const e=new Error(j.error||'Ошибка сервера');e.conflict=!!j.conflict;e.status=res.status;throw e}return j};
 function makeConflict(msg){
  paused=true;setStatus('Конфликт сохранений','error');detail.hidden=false;detail.replaceChildren();
  const p=document.createElement('p');p.textContent=msg+' Локальная копия не удалена. Скачай её перед переходом к облачной.';detail.append(p);
  const a=document.createElement('button');a.textContent='Скачать локальную копию';a.onclick=()=>dl({format:'bioraid-save-v1',snapshot:getState()||meta.pending?.save,unsyncedAttempts:meta.events||[]},'BioRaid-local-backup.json');detail.append(a);
  const b=document.createElement('button');b.textContent='Загрузить облачную версию';b.onclick=async()=>{if(!confirm('Переключиться на облачную версию? Локальные изменения останутся только в резервной копии.'))return;try{const boot=await request('/api/bootstrap');if(boot.snapshot)localStorage.setItem(key,JSON.stringify(boot.snapshot));else localStorage.removeItem(key);localStorage.setItem(metaKey,JSON.stringify({rev:boot.profile.revision,dirty:false,events:[],seq:0,pending:null}));location.reload()}catch(e){setStatus(e.message,'error')}};detail.append(b);
  window.brCloudConflict=true;
 }
 function isValidationError(e){return e.status===400||e.status===413}
 function rejectPacket(e){
  meta.pending=null;meta.dirty=true;meta.rejectedSeq=meta.seq;meta.rejection=e.message;persist();
  setStatus(e.message+' Локальные ответы сохранены; скачай резервную копию.','error');
 }
 function queue(){if(paused||!ready||meta.rejectedSeq===meta.seq)return;clearTimeout(timer);timer=setTimeout(flush,650)}
 function sameSnapshot120(a,b){if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&sameSnapshot120(a[k],b[k]))}
 function prepare(){
  if(meta.pending)return meta.pending;
  const save=getState();if(!save)return null;
  let length=0;const ev=[];for(const e of meta.events){const n=new TextEncoder().encode(JSON.stringify(e)).length;if(ev.length&&length+n>260000||ev.length>=75)break;ev.push(e);length+=n}
  meta.pending={expectedRev:meta.rev,nonce:crypto.randomUUID(),save,events:ev,seq:meta.seq};if(!persist()){meta.pending=null;return null}return meta.pending;
 }
 async function flush(){
  if(!ready||paused||busy||meta.rejectedSeq===meta.seq||(!meta.dirty&&!meta.events.length&&!meta.pending))return;
  const packet=prepare();if(!packet)return;
  busy=true;setStatus('Синхронизация…','wait');
  try{
   const res=await request('/api/sync',packet);
   const sent=new Set(packet.events.map(e=>e.id));meta.events=meta.events.filter(e=>!sent.has(e.id));meta.rev=res.revision;meta.pending=null;delete meta.rejectedSeq;delete meta.rejection;meta.dirty=meta.seq!==packet.seq||meta.events.length>0;
   if(persist())setStatus(meta.dirty?'Есть изменения…':'Сохранено в облаке','ok');
   if(meta.dirty)queue()
  }catch(e){if(e.conflict)makeConflict(e.message);else if(isValidationError(e))rejectPacket(e);else{setStatus(e.status===401?'Сессия истекла, локальная копия сохранена':'Нет связи: локальная копия сохранена','error');clearTimeout(timer);timer=setTimeout(flush,12000)}}finally{busy=false}
 }
 window.brRecord=(event)=>{
  if(!ready||paused)return;
  const stable=(event.mode==='exam'&&/^exam-[a-zA-Z0-9-]{10,76}$/.test(event.id||'')||event.mode==='mechanism'&&/^mechanism-[a-zA-Z0-9-]{10,68}$/.test(event.id||'')||event.mode==='practice'&&/^practice-[a-zA-Z0-9-]{10,68}$/.test(event.id||'')||['battle','boss','lesson'].includes(event.mode)&&/^game-[a-zA-Z0-9-]{10,68}$/.test(event.id||''))&&Number.isFinite(event.at);
  const item=JSON.parse(JSON.stringify({...event,id:stable?event.id:crypto.randomUUID(),at:stable?event.at:Date.now()}));
  if(stable&&meta.events.some(x=>x.id===item.id)){meta.dirty=true;const queued=persist();queue();return queued}
  if(new TextEncoder().encode(JSON.stringify(item)).length>59000){
   item.answer=String(JSON.stringify(item.answer)).slice(0,20000);item.expected=String(JSON.stringify(item.expected??'')).slice(0,10000);item.errors=(item.errors||[]).map(String).slice(0,30);
  }
  meta.events.push(item);meta.seq++;meta.dirty=true;const queued=persist();queue();return queued;
 };
 window.brQueueSave=(next)=>{if(!ready||paused)return;meta.seq++;meta.dirty=true;setStatus('Сохраняю…','wait');persist();queue()};
 document.getElementById('brExport').onclick=()=>{const save=getState();if(save)dl({format:'bioraid-save-v1',snapshot:save,unsyncedAttempts:meta?.events||[]},'BioRaid-backup.json')};
 document.getElementById('brOpenProgress').onclick=async e=>{e.preventDefault();await flush();if(meta?.dirty||meta?.pending){if(!confirm('Синхронизация ещё не закончена. Перейти к журналу?'))return;}location.href='/progress'};
 window.addEventListener('online',flush);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
 window.addEventListener('pagehide',()=>{
  if(!ready||paused||!meta.dirty||busy||meta.rejectedSeq===meta.seq)return;
  const packet=prepare();if(!packet)return;const body=JSON.stringify(packet);
  if(new TextEncoder().encode(body).length<=60000)fetch('/api/sync',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,credentials:'same-origin'}).catch(()=>{});
 });
 async function init(){
  try{
   const boot=await request('/api/bootstrap');
   if(!boot.profile){location.replace('/?register=1');return}
   key='bioraid-cloud:'+boot.scope;metaKey=key+':meta';window.BRKey=key;
   meta=safeParse(localStorage.getItem(metaKey))||{rev:boot.profile.revision,dirty:false,events:[],seq:0,pending:null};
   meta.events=Array.isArray(meta.events)?meta.events:[];meta.seq=Number(meta.seq)||0;
   // If the previous response was lost, retry the same nonce before deciding there is a conflict.
   const hadPending=!!meta.pending;
   if(meta.pending){
    try{
     const res=await request('/api/sync',meta.pending);const ids=new Set(meta.pending.events.map(e=>e.id));
     meta.events=meta.events.filter(e=>!ids.has(e.id));meta.rev=res.revision;meta.dirty=meta.seq!==meta.pending.seq||meta.events.length>0;meta.pending=null;persist();
     if(!meta.dirty&&boot.profile.revision>meta.rev){meta.rev=boot.profile.revision;if(boot.snapshot)localStorage.setItem(key,JSON.stringify(boot.snapshot));persist()}
    }catch(e){if(e.conflict){makeConflict(e.message);return}if(isValidationError(e))rejectPacket(e);else throw e}
   }
   if(meta.dirty&&meta.rev!==boot.profile.revision&&!meta.pending&&meta.rev<boot.profile.revision){makeConflict('С другой вкладки или устройства пришло более новое сохранение.');return}
   const local=getState();if(!meta.dirty&&meta.rev===boot.profile.revision&&local&&!sameSnapshot120(local,boot.snapshot??null)){makeConflict('Локальное сохранение отличается от облачного при той же ревизии.');return}
   if(!meta.dirty&&(!hadPending||boot.profile.revision>=meta.rev)){if(boot.snapshot)localStorage.setItem(key,JSON.stringify(boot.snapshot));else localStorage.removeItem(key);meta.rev=boot.profile.revision}
   persist();ready=true;if(meta.rejectedSeq===meta.seq)setStatus((meta.rejection||'Облако отклонило сохранение')+' Локальные ответы сохранены; скачай резервную копию.','error');else setStatus(meta.dirty?'Есть локальные изменения':'Облачный профиль: '+boot.profile.name,meta.dirty?'wait':'ok');
   const node=document.createElement('script');node.src='/game.js';node.onload=()=>{if(meta.dirty||meta.events.length)queue()};node.onerror=()=>{setStatus('Не удалось загрузить игру. Обнови страницу.','error');detail.hidden=false;detail.textContent='Облачное сохранение не изменено.'};document.body.appendChild(node);
   if(meta.dirty||meta.events.length)queue();
  }catch(e){setStatus(e.message||'Облако недоступно','error');detail.hidden=false;detail.textContent='Не удалось загрузить сохранение. Обнови страницу. Существующий прогресс не перезаписан.'}
 }
 init();
})();
