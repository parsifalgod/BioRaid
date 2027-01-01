from pathlib import Path
import json,re,base64,difflib,hashlib
root=Path(__file__).parent
base=(root/'source/base.html').read_text()
key="bioraid-game-2.2"

# Offline migration edition: nothing leaves the computer; the player picks the file to upload.
offline=base
off='''<div class="wrap" style="padding:8px 0;display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap"><span style="font-size:13px;color:#b1d5df">Локальная версия · экспортируй сохранение для переноса в аккаунт</span><button class="bxBtn" id="brOfflineExport" type="button">Экспорт сохранения</button></div>'''
assert offline.count('\n</header>\n')==1
offline=offline.replace('\n</header>\n','\n</header>'+off+'\n',1)
offline=offline.replace('routeCamp();\n\n</script>','''routeCamp();
document.getElementById('brOfflineExport').onclick=()=>{
 const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({format:'bioraid-save-v1',snapshot:state},null,2)],{type:'application/json'}));
 a.href=u;a.download='BioRaid-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
};
</script>''',1)
assert 'brOfflineExport' in offline
(root/'offline.html').write_text(offline)
s=base
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b)
rep("const KEY='bioraid-game-2.2',","const KEY=window.BRKey||'bioraid-game-2.2',")
rep("const source=currentSave??localStorage.getItem(OLD21)??localStorage.getItem(PRIOR_KEY)??localStorage.getItem(LEGACY_KEY);","const source=currentSave??(window.BRKey?null:localStorage.getItem(OLD21)??localStorage.getItem(PRIOR_KEY)??localStorage.getItem(LEGACY_KEY));")
rep("function save(){\n try{","function save(){\n if(window.brCloudConflict){$('#saving').textContent='Конфликт синхронизации: скачай локальную копию.';return false}\n try{")
rep("priorSave=next;\n  return true;","priorSave=next;\n  window.brQueueSave?.(next);\n  return true;")
rep("})){play(good?'win':'loss');contractPage(i)}","""})){
  const q=contractTask(i);window.brRecord?.({mode:'scientist',taskId:'scientist-'+i,topic:scientists[i][1],title:scientists[i][0],prompt:q.text,answer:q.type==='num'?raw:n,expected:q.correct,correct:good,errors:good?[]:['Ответ не совпал с ключом'],explanation:q.why});
  play(good?'win':'loss');contractPage(i)
 }""")
rep("if(draft.steps.length!==seq.length)return chemSay('Добавь недостающие стрелки и этапы.');","""if(draft.steps.length!==seq.length){
   window.brRecord?.({mode:'chemistry',taskId:'chem-'+i,topic:'Химические структуры',title:name,prompt:q,answer:draft.steps,expected:seq,correct:false,errors:['Добавь недостающие стрелки и этапы.'],explanation:explain});save();
   return chemSay('Добавь недостающие стрелки и этапы.');
  }""")
rep("return chemSay('Поле '+(j+1)+'. '+reason);","""window.brRecord?.({mode:'chemistry',taskId:'chem-'+i,topic:'Химические структуры',title:name,prompt:q,answer:draft.steps,expected:seq,correct:false,errors:['Поле '+(j+1)+'. '+reason],explanation:explain});save();
    return chemSay('Поле '+(j+1)+'. '+reason);""")
rep("bx.done[i]=true;const saved=save();","""window.brRecord?.({mode:'chemistry',taskId:'chem-'+i,topic:'Химические структуры',title:name,prompt:q,answer:draft.steps,expected:seq,correct:true,errors:[],explanation:explain});
  bx.done[i]=true;const saved=save();""")
rep('БИОРЕЙД · CHROMA / 3.0','БИОРЕЙД · CHROMA / 3.1')
rep('<title>БиоРейд 2.8 · Практикум финала</title>','<title>БиоРейд 3.1 · Облачный профиль</title>')
bar='''<div id="brBar" class="wrap" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 0;font-size:13px;color:#b8d7e1">
<span id="brStatus" role="status">Загрузка облачного профиля…</span><span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><a href="/zoology" style="color:#9ff8df;font-weight:700">Зоопрактикум</a><a id="brOpenProgress" href="/progress" style="color:#9ff8df;font-weight:700">Проверить БиоРейд</a><button id="brExport" type="button" class="bxBtn" style="min-height:32px;padding:5px 9px">Резервная копия</button></span><div id="brDetail" hidden style="flex-basis:100%;padding:12px;border:1px solid #986d72;border-radius:12px"></div></div><style>#brStatus[data-state=ok]{color:#72f1cf}#brStatus[data-state=error]{color:#ffb0ca}#brDetail button{margin:4px;padding:9px;color:white;background:#294653;border:1px solid #4d7884;border-radius:9px;font:inherit;cursor:pointer}</style>'''
rep('\n</header>\n','\n</header>'+bar+'\n')
# Serve scripts separately: avoids dynamic inline script restrictions on hosted pages.
start=s.index("<script>\n'use strict';")
end=s.index("</script>",start)
game_js=s[start+len("<script>"):end]
s=s[:start]+'<script src="/bridge.js" defer></script>'+s[end+len("</script>"):]
(root/'game.html').write_text(s)
d=json.JSONDecoder().raw_decode(base.split('const data22=',1)[1])[0]
tasks=[{**{k:q[k] for k in ['id','title','track','topic']},'plantCabinet':q['track']=='botany' and (bool(q.get('plantLab')) or bool(re.fullmatch(r'botphoto\d+',q['id']))),'photoId':q.get('photo',{}).get('id'),'composite':bool(q.get('photo',{}).get('composite')),'archived':bool(q.get('legacyAmbiguous132')),**{k:q[k] for k in ('correctedVersion135','revisionOf','qualityRevisionOf') if q.get(k)}} for q in d['tasks']]
lesson_keys=re.findall(r"""^(?:L|plant|humanLesson|scienceLesson)\(['"]([^'"]+)['"]""",base,re.M)
assert lesson_keys and len(set(lesson_keys))==len(lesson_keys), 'Lesson IDs must be unique'
tracks={'dna':'Молекулярная биология','photo':'Фотохимия','plant':'Физиология растений','carbon':'Биохимия','human':'Физиология человека','micro':'Микробиология','gen':'Генетика','histo':'Гистология','botany':'Ботаника','zoo':'Зоология позвоночных','inv':'Зоология беспозвоночных','eco':'Экология, эволюция и этология','cell':'Цитология и развитие'}
photo_bytes={f.stem:f.read_bytes() for f in sorted((root/'source/histo').glob('*.jpg'))}
verified=set(json.loads((root/'source/assets-r2-verified.json').read_text()))
photo_keys={k:{'key':'histo/'+hashlib.sha256(v).hexdigest(),'size':len(v)} for k,v in photo_bytes.items()}
photos={k:base64.b64encode(v).decode('ascii') for k,v in photo_bytes.items() if photo_keys[k]['key'] not in verified}
assert all(q.get('photo',{}).get('id') in photo_keys for q in d['tasks'] if 'photo' in q)
mechanisms=json.JSONDecoder().raw_decode(base.split('const mechanismRubrics110=',1)[1])[0]
mechanism_ids=[q['id'] for q in mechanisms];assert len(set(mechanism_ids))==len(mechanism_ids)
# Boss credit is separate from task completion and only follows explicit archived slot lineage.
by_task={q['id']:q for q in d['tasks']}
boss_slots={id for b in d['bosses'] for id in b['taskIds']}
boss_credits={}; credited_old=set()
def boss_credit_reaches(old, target, boss_id):
    seen=set()
    while old not in seen and old in by_task:
        if old==target: return True
        seen.add(old); q=by_task[old]
        if not q.get('legacyAmbiguous132') or q.get('bossId')!=boss_id or q['track']!=by_task[target]['track']: return False
        old=q.get('correctedVersion135')
    return False
for b in d['bosses']:
    for id, old_ids in b.get('bossCreditFrom',{}).items():
        assert id in b['taskIds'] and id not in boss_credits and id in by_task and not by_task[id].get('legacyAmbiguous132'), (b['id'],id)
        assert isinstance(old_ids,list) and old_ids and all(isinstance(old,str) for old in old_ids), (b['id'],id)
        for old in old_ids:
            assert old not in boss_slots and old not in credited_old and old in by_task and by_task[old].get('legacyAmbiguous132') and by_task[old]['track']==by_task[id]['track'], (b['id'],id,old)
            assert by_task[old].get('bossId')==b['id'] and by_task[id].get('bossId')==b['id'] and (boss_credit_reaches(old,id,b['id']) or by_task[id].get('revisionOf')==old or by_task[id].get('qualityRevisionOf')==old), (b['id'],id,old)
            credited_old.add(old)
        boss_credits[id]=old_ids
parts=['const MECHANISM_IDS='+json.dumps(mechanism_ids)+';','const PHOTO_ASSETS='+json.dumps(photos)+';','const PHOTO_KEYS='+json.dumps(photo_keys)+';','const TRACKS='+json.dumps(tracks,ensure_ascii=False)+';','const LESSON_KEYS='+json.dumps(lesson_keys)+';','const TASKS='+json.dumps(tasks,ensure_ascii=False)+';','const PRACTICE_BOSSES='+json.dumps([b['taskIds'] for b in d['bosses']])+';','const PRACTICE_BOSS_CREDITS='+json.dumps(boss_credits)+';']
def split_html_script(content,filename):
 a=content.index('<script>');b=content.index('</script>',a)
 return content[:a]+'<script src="/'+filename+'" defer></script>'+content[b+len('</script>'):],content[a+len('<script>'):b]
# The standalone theory/plant-anatomy file includes all reference JPEGs, so show
# its actual rounded size before users start a large download. The separate
# authenticated zoology practicum and cloud progress remain online.
offline_bytes=len(offline.encode('utf-8'))+sum(4*((a['size']+2)//3)+len(('<script type="application/octet-stream" id="br-photo-'+k+'"></script>\n').encode()) for k,a in photo_keys.items())
offline_mb=(offline_bytes+999999)//1000000
def offline_notice(content,label):
 marker=label+'</a>';assert content.count(marker)==1
 return content.replace(marker,label+' · ≈'+str(offline_mb)+' МБ</a><p class="muted">Большой файл: лучше скачивать на компьютере при стабильном интернете. Зоопрактикум и облачный журнал доступны в онлайн-версии.</p>',1)
home,home_js=split_html_script(offline_notice((root/'home.html').read_text().replace('%TASK_COUNT%',str(len(tasks))),'Скачать HTML для офлайна'),'home.js')
dashboard,dashboard_js=split_html_script(offline_notice((root/'dashboard.html').read_text(),'Скачать игру (HTML)'),'dashboard.js')
for name,content in [('GAME',s),('GAME_JS',game_js),('BRIDGE',(root/'bridge.js').read_text()),('HOME',home),('HOME_JS',home_js),('DASHBOARD',dashboard),('DASHBOARD_JS',dashboard_js)]:parts.append('const '+name+'='+json.dumps(content,ensure_ascii=False)+';')
# This validator represents exact generated JS, not user data. Keep it weak
# because transport compression may change representation bytes.
parts.append('const GAME_JS_ETAG='+json.dumps('W/"'+hashlib.sha256(game_js.encode('utf-8')).hexdigest()+'"')+';')
# The hosted and offline games are almost identical. Store only a small, byte-verified
# offline delta so the picture collection has room in the Worker deployment.
hosted_inline=s.replace('<script src="/bridge.js" defer></script>','<script>'+game_js+'</script>')
old_lines=hosted_inline.splitlines(keepends=True); new_lines=offline.splitlines(keepends=True)
offsets=[0]
for line in old_lines: offsets.append(offsets[-1]+len(line.encode('utf-16-le'))//2)
changes=[[offsets[i],offsets[j],''.join(new_lines[k:l])] for tag,i,j,k,l in difflib.SequenceMatcher(a=old_lines,b=new_lines,autojunk=False).get_opcodes() if tag!='equal']
parts.append('const OFFLINE_DELTA='+json.dumps(changes,ensure_ascii=False)+';')
# The separate zoology game uses the same account, but never changes the adventure snapshot.
zoo=json.loads((root/'source/zoo-specimens.json').read_text())
zoo_assets={}
for task in zoo:
    for img in task['images']:
        f=img['file'];assert re.fullmatch(r'[a-z0-9_-]+/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|avif)',f),f
        ext=f.rsplit('.',1)[-1];mime={'jpg':'image/jpeg','jpeg':'image/jpeg','png':'image/png','webp':'image/webp','avif':'image/avif'}[ext]
        if f not in zoo_assets:
            data=(root/'source/zoo-assets'/f).read_bytes()
            key='zoo/'+hashlib.sha256(data).hexdigest()
            zoo_assets[f]={'mime':mime,'key':key,'size':len(data)}
            if key not in verified: zoo_assets[f]['data']=base64.b64encode(data).decode('ascii')
zoo_ui=(root/'worker/zoo-ui.js').read_text()
for name,content in [('ZOO_HTML',(root/'worker/zoology.html').read_text()),('ZOO_UI',zoo_ui)]:parts.append('const '+name+'='+json.dumps(content,ensure_ascii=False)+';')
parts.append('const ZOO_SPECIMENS='+json.dumps(zoo,ensure_ascii=False)+';')
# Regional practice metadata contains specimen IDs only; no extra names, clues or grades.
regional_ids=json.loads((root/'source/zoo-regional-ids.json').read_text())
assert set(regional_ids)=={'core','comparison'} and all(isinstance(v,list) and all(isinstance(i,str) for i in v) for v in regional_ids.values())
regional_all=regional_ids['core']+regional_ids['comparison']
assert len(regional_all)==len(set(regional_all)) and set(regional_all)<=({q['id'] for q in zoo if not q.get('retired')})
parts.append('const ZOO_REGIONAL_IDS='+json.dumps(regional_ids,separators=(',',':'))+';')
# Historical names/pages are reference-only metadata; never used in grading.
historical_data=json.loads((root/'source/kuznetsov-coverage.json').read_text())
active_zoo={q['id']:q for q in zoo if not q.get('retired')}
historical={}
hist_scope={'verified-species':'Вид подтверждён по доступным ракурсам','genus-only':'Фотографическое определение ограничено родом','family-only':'Учебный эталон семейства; не видовая диагностика','head-only-review':'Ограниченный ракурс головы','candidate-awaits-blind-review':'Требуется независимая проверка'}
def hist_add(station,name,page,scope,note=''):
    if station not in active_zoo or not isinstance(name,str) or not name.strip():return
    old=historical.get(station)
    if old:
        # A modern specimen may be associated with more than one historical
        # concept; its reference does not prove a unique species.
        names=old['historicalName'].split('; ')
        pages=str(old.get('page') or '').split('; ')
        if name not in names:names.append(name)
        if page is not None and str(page) not in pages:pages.append(str(page))
        old['historicalName']='; '.join(names)
        old['page']='; '.join(x for x in pages if x)
        old['scope']='Несколько исторических соответствий; не считать отдельными подтверждёнными видами.'
        if note and note not in old['note']:old['note']+=' '+note
        return
    historical[station]={'historicalName':name,'page':page,'modernName':active_zoo[station]['latin'],'scope':scope,'note':note}
for r in historical_data['bird']['records']:
    note=r.get('reviewNote','')
    if r.get('historicalConcept',{}).get('relationship')=='modern-split-member':
        note+=' Современный вид представляет один из таксонов, выделенных из широкого исторического концепта; это не синонимы современных видов.'
    hist_add(r['stationId'],r['historicalName'],r.get('page'),hist_scope.get(r.get('speciesIdentification'),'Историческое каталожное соответствие'),note)
for station,q in active_zoo.items():
    concept=q.get('historicalConcept',{})
    if q.get('supplemental') and concept.get('relationship')=='supplemental-modern-member-of-covered-historical-concept':
        hist_add(station,concept['name'],concept.get('page'),'Дополнительный современный вид внутри уже учтённого исторического концепта; не увеличивает охват','Старая широкая трактовка включает обе современные формы. Это не синонимы современных видов.')
for r in historical_data['skull']['stationCandidates']:
    if r.get('status')=='outside-or-domestic-bonus':continue
    hist_add(r['stationId'],r.get('historicalName'),r.get('page'),hist_scope.get(r.get('status'),'Историческое каталожное соответствие'),r.get('reviewNote',''))
for r in historical_data['amphibian']['records']:
    for key,scope in [('speciesStationIds','Видовой диагноз с доступными признаками и контекстом'),('partialStationIds','Частичное историческое соответствие'),('museumReferenceStationIds','Музейный справочный эталон; не видовая диагностика'),('supersededPartialStationIds','Сопоставительное или уточнённое историческое соответствие')]:
        for station in r.get(key,[]):hist_add(station,r['historicalName'],r.get('page'),scope,'Современные соответствия: '+', '.join(r.get('mappedModernNames',[])))
assert set(historical).issubset(active_zoo)
parts.append('const ZOO_HISTORICAL='+json.dumps(historical,ensure_ascii=False)+';')

contrast=json.loads((root/'source/zoo-contrasts.json').read_text())
zoo_by_id={q['id']:q for q in zoo}
assert len({q['id'] for q in contrast})==len(contrast)
for q in contrast:
    assert re.fullmatch(r'[a-z0-9-]{4,80}',q['id']) and q['group'] in ('bird','skull','amphibian')
    assert len(q['stationIds'])==len(q['photos'])==len(q['photoSets'])==2 and len(set(q['stationIds']))==2 and len(set(q['photos']))==2
    for station,img,views in zip(q['stationIds'],q['photos'],q['photoSets']):
        x=zoo_by_id[station];assert x['group']==q['group'] and (not x.get('retired') or (q.get('historicalPhotoReference') is True and x.get('legacyRoundSafe') is True)) and 1<=len(views)<=4 and img==views[0] and len(set(views))==len(views)
        assert all(v in [a['file'] for a in x['images']] for v in views)
    assert 2<=len(q['questions'])<=3 and all(isinstance(q[k],str) and q[k] for k in ['title','prompt','comparison','limits'])
    for f in q['questions']:
        assert 2<=len(f['options'])<=6 and len(set(f['options']))==len(f['options']) and all(isinstance(v,str) and v for v in f['options'])
        assert type(f['answer']) is int and 0<=f['answer']<len(f['options']) and f['label'] and f['explanation']
    assert q['sources'] and all(r['title'] and re.match(r'https?://',r['url']) for r in q['sources'])
parts.append('const ZOO_CONTRASTS='+json.dumps(contrast,ensure_ascii=False)+';')

parts.append('const ZOO_ASSETS='+json.dumps(zoo_assets)+';')
parts.append(zoo_ui.split('// BEGIN regional skull rubric v235',1)[1].split('\n',1)[1].split('// END regional skull rubric v235',1)[0])
parts.append(zoo_ui.split('// BEGIN regional specimen rubric v236',1)[1].split('\n',1)[1].split('// END regional specimen rubric v236',1)[0])
parts.append((root/'worker/backend.js').read_text())
(root/'worker/index.js').write_text('\n'.join(parts))
import subprocess
for name,js in [('game',game_js),('bridge',(root/'bridge.js').read_text()),('home',home_js),('dashboard',dashboard_js),('zoo',zoo_ui)]:
    subprocess.run(['node','--check','-'],input=js,text=True,check=True)
    print('Browser script checked:',name)
print('Site bundle ready',len((root/'worker/index.js').read_bytes()),'bytes')
