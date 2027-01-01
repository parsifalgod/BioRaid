"""Actual four authored modes and blind regional stations: headings, partial grade, resume."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,unquote
from collections import Counter
import json,argparse,re
import tempfile
R=Path(__file__).resolve().parents[1];S=R/'source';H=Path(tempfile.mkdtemp(prefix='bioraid-blind-qa-'))
parser=argparse.ArgumentParser();parser.add_argument('checkout',type=Path,nargs='?',default=R);args=parser.parse_args()
base=(args.checkout/'source/base.html').read_text();data=json.JSONDecoder().raw_decode(base.split('const data22=',1)[1])[0]['tasks'];by={q['id']:q for q in data}
grades=json.JSONDecoder().raw_decode(base.split('const olympProjectedGrades154=',1)[1])[0]
script=base.replace("<script>\n'use strict';",'<script>window.BRKey="qa-blind";window.QAEvents=[];window.brRecord=e=>{QAEvents.push(e);return true;};let seed=123456;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);</script>'+"<script>\n'use strict';",1)
zoo=(R/'worker/zoology.html').read_bytes();zoojs=(R/'worker/zoo-ui.js').read_bytes();zd=json.loads((S/'zoo-specimens.json').read_text());zby={q['id']:q for q in zd};zdata='window.ZOO_SPECIMENS='+json.dumps(zd,ensure_ascii=False)+';window.ZOO_REGIONAL_IDS='+ (S/'zoo-regional-ids.json').read_text()+';'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc!='localhost':return r.abort()
 p=unquote(u.path)
 if p=='/game':return r.fulfill(body=script,content_type='text/html;charset=utf-8')
 if p=='/zoology':return r.fulfill(body=zoo,content_type='text/html;charset=utf-8')
 if p=='/zoo-ui.js':return r.fulfill(body=zoojs,content_type='application/javascript;charset=utf-8')
 if p=='/zoo-data.js':return r.fulfill(body=zdata,content_type='application/javascript;charset=utf-8')
 f=S/p.lstrip('/')
 if p.startswith(('/histo/','/zoo-assets/')) and f.is_file():return r.fulfill(path=f)
 return r.fulfill(status=404,body='{}')
def session(p):return p.evaluate('JSON.parse(JSON.stringify(exam28()))')
def zooSession(p):return p.evaluate("JSON.parse(localStorage.getItem('bioraid-zoology-v1:offline')).session")
modes=[
 ('exam-olymp-hard',6,40,'Сложный раунд A','РАУНД A · АВТОРСКИЙ',{3:2,4:2,5:2}),
 ('exam-olymp-verified',12,45,'Проверенный раунд A/B','РАУНД A/B · АВТОРСКИЙ',{2:2,3:4,4:4,5:2}),
 ('exam-olymp',80,180,'Авторский вариант по формату 2024/25','АВТОРСКИЙ · ФОРМАТ ЗЭ 2024/25',{1:20,2:30,3:12,4:15,5:3}),
 ('exam-olymp-2026',83,180,'Авторский вариант по формату 2025/26','АВТОРСКИЙ · ФОРМАТ ЗЭ 2025/26',{1:30,2:26,3:13,4:10,5:4}),
]
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,w,h in [('mobile',390,844),('desktop',1366,768),('small',320,700)]:
  c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();p.set_default_timeout(12000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept())
  for mode,n,goal,title,badge,partCounts in modes:
   p.goto('http://localhost/game#exam',wait_until='domcontentloaded');p.locator('[data-st="'+mode+'"]').click();p.locator('#examClock31').wait_for()
   e=session(p);assert len(e['ids'])==n and e['goalMin']==goal and not e.get('finishedAt');assert Counter(v['part'] for v in e['selection73'].values())==partCounts
   assert p.locator('.bxHead h1').inner_text()==title and p.locator('.bxCard .bxTag').first.inner_text()==badge+' · В ПРОЦЕССЕ'
   assert 'Не официальный вариант ВсОШ' in p.locator('.bxHead').inner_text()
   assert p.evaluate('document.documentElement.scrollWidth')<=w+1
   assert p.locator('.zList [data-bx^="to:examcase-"]').count()==n
   if n in (6,12):
    assert all(grades[f"{i}:{e['selection73'][i]['part']}:{e['selection73'][i]['index']}"] in ('A' if n==6 else ('A','B')) for i in e['ids'])
    qid=next(i for i in e['ids'] if e['selection73'][i]['part']==4 and by[i].get('photo'));q=by[qid];f=q['fields'][e['selection73'][qid]['index']]
    p.locator('.zList [data-bx="to:examcase-'+qid+'"]').click();p.locator('#zSolve').wait_for()
    assert q['title'] not in p.locator('.bxHead').inner_text() and p.locator('[data-assist]').count()==0 and p.locator('.explain26,.solutionPart31,.fieldReview73').count()==0
    assert not p.locator('a[href="'+q['photo']['url']+'"]').count()
    fig=p.locator('.zCase figure.photo28').first;fig.wait_for();im=fig.locator('img');p.wait_for_function("document.querySelector('.zCase figure.photo28 img')?.naturalWidth>0")
    assert 'без названия' in im.get_attribute('alt')
    assert 'описание изменений откроется после завершения' in fig.locator('figcaption').inner_text()
    fig.locator('[data-photo-hide]').click();assert im.is_hidden();fig.locator('[data-photo-hide]').click();assert im.is_visible()
    btn=fig.locator('[data-zoom31]');btn.click();zoom=p.locator('#visualZoom31');zoom.wait_for();assert 'без названия' in zoom.locator('.zoomCaption31').inner_text()
    p.keyboard.press('Escape');assert zoom.is_hidden() and btn.evaluate('(n)=>document.activeElement===n')
    assert p.locator('#zResponse').inner_text()=='' and not session(p).get('results')
    # One correct matching row, all others blank: score should be genuinely partial.
    row=p.locator('#zSolve .zField').first.locator('.matchRow79').first
    k=f['answer'][0]
    if row.locator('select').count():row.locator('select').select_option(str(k))
    else:row.locator('input[value="'+str(k)+'"]').check()
    p.locator('#zSolve button[type=submit]').click();p.wait_for_function("location.hash!=='#examcase-"+qid+"'")
    p.goto('http://localhost/game#exam',wait_until='domcontentloaded');p.reload(wait_until='domcontentloaded');p.locator('#examClock31').wait_for()
    same=session(p);assert same['ids']==e['ids'] and same['selection73']==e['selection73'] and same['sessionId']==e['sessionId'] and same['startedAt']==e['startedAt'] and same['saved'][qid]
    assert p.locator('.bxHead h1').inner_text()==title and same['drafts'][qid]['fields']['0'][0]==k
    assert not same.get('results') and p.evaluate('!studioState.done["'+qid+'"]')
    p.locator('[data-st="exam-finish"]').click();p.locator('.examReview116').first.wait_for()
    fin=session(p);graded=fin['results'][qid]['olymp73'];assert 0<graded['score']<graded['max'],graded
    assert fin['finishedAt'] and p.locator('.bxCard .bxTag').first.inner_text()==badge+' · ЗАВЕРШЕНА'
    assert p.locator('.bxHead h1').inner_text()==title and p.evaluate('!studioState.done["'+qid+'"]')
    assert p.locator('a[href="'+q['photo']['url']+'"]').count()>0
    caseCard=p.locator('.examReview116[data-exam-review="'+qid+'"]').locator('xpath=..')
    assert q['title'] in caseCard.inner_text()
    print(name,mode,'partial verified',graded,'original/title/source only after final submit',flush=True)
   else:
    # Full mode old/new labels and ids/format survive reload; leave untouched.
    p.reload(wait_until='domcontentloaded');p.locator('#examClock31').wait_for()
    saved=session(p);assert saved['ids']==e['ids'] and saved['selection73']==e['selection73'] and saved['startedAt']==e['startedAt'] and saved['format100']==e['format100']
    assert p.locator('.bxHead h1').inner_text()==title and not saved.get('results')
    p.locator('[data-st="exam-cancel"]').click();p.locator('[data-st="exam-olymp-hard"]').wait_for()
   print(name,mode,'correct label',title,'composition/time/resume',n,goal,flush=True)
  # Official archive unchanged and separate.
  p.goto('http://localhost/game#official-archive',wait_until='domcontentloaded');p.locator('.oa235').wait_for();assert p.locator('.bxHead h1').inner_text()=='Архив ВсОШ по биологии' and p.locator('.oa235-row').count()==14
  assert p.locator('.oa235-keys[open]').count()==0
  # Wood unknown (original source link is retained but inaccessible before review);
  # blind plant short exam masks title/alt and can resume exact draft and timer.
  p.goto('http://localhost/game#case-anregion246-wood-key',wait_until='domcontentloaded');p.locator('#zSolve').wait_for();wood=by['anregion246-wood-key']
  assert not p.locator('a[href="'+wood['photo']['url']+'"]').count()
  panel=p.locator('.zCase figure.photo28');labels=panel.locator('.photoPanels204 button').all_text_contents()
  assert labels==['А · Древесина','Б · Древесина','В · Древесина','Г · Два метода']
  p.goto('http://localhost/game#plantlab',wait_until='domcontentloaded');p.locator('[data-st="plantlab-exam"]').click();p.locator('#examClock31').wait_for()
  pe=session(p);assert pe['goalMin']==45 and len(pe['ids'])==5
  for i,qid in enumerate(pe['ids']):
   p.goto('http://localhost/game#examcase-'+qid,wait_until='domcontentloaded');p.locator('#zSolve').wait_for()
   assert p.locator('.bxHead h1').inner_text()=='Станция '+str(i+1) and not p.locator('.explain26,.fieldReview73').count()
   assert not p.locator('a[href="'+by[qid]['photo']['url']+'"]').count()
   assert 'без названия' in p.locator('.zCase img').first.get_attribute('alt')
  p.reload(wait_until='domcontentloaded');p.locator('#zSolve').wait_for();assert session(p)['ids']==pe['ids'] and session(p)['startedAt']==pe['startedAt']
  # Actual regional zoo three stations: retain exact timer/queue, sources masked
  # until explicit total submit. Fill one correct skull answer for partial score.
  p.goto('http://localhost/zoology#regional-cabinet',wait_until='domcontentloaded');p.locator('#regionalCabinet238').wait_for();p.locator('#regionalCabinet238').click();p.locator('#station').wait_for()
  sess=zooSession(p);assert sess['minutes']==45 and len(sess['queue'])==3
  skull=sess['queue'][0];p.locator('#animalAnswer').fill('Грызуны' if skull=='regional-skull-a-235' else 'Хищные')
  for i,qid in enumerate(sess['queue']):
   if i:p.locator('#stationNav button').nth(i).click()
   p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   q=zby.get(qid);visible=p.locator('#photoContext').inner_text()+' '+p.locator('#views').inner_text()
   if q:assert q['latin'].casefold() not in visible.casefold()
   assert p.locator('#feedback').is_hidden() and not p.locator('#station .source-list').count()
   assert 'Неопределённый' in p.locator('#specimenPhoto').get_attribute('alt')
   p.locator('#fullScreen').click();p.locator('#photoDialog').wait_for();assert p.locator('#feedback').is_hidden();p.keyboard.press('Escape');assert p.locator('#photoDialog').is_hidden()
  p.goto('http://localhost/game#regional-practicum',wait_until='domcontentloaded');p.locator('.pr243 a[href="/zoology#regional-cabinet"]').click();p.locator('#resumePanel').wait_for();p.locator('#resumeBtn').click();p.locator('#station').wait_for()
  same=zooSession(p);assert same['deadline']==sess['deadline'] and same['queue']==sess['queue'] and same['drafts'][skull]['animal'] in ('Грызуны','Хищные')
  assert not same['attempts'] and p.locator('#feedback').is_hidden()
  p.locator('#finishBtn').click();p.locator('#results').wait_for()
  fin=zooSession(p);assert fin['finished'] and len(fin['attempts'])==3
  score=fin['attempts'][skull];assert score['score']==2 and score['total']==9,(score['score'],score['total'])
  assert sum(a['total'] for a in fin['attempts'].values())==28
  # Restore first station in finished review; sources can be inspected.
  print(name,'zoo blind/resume/partial',score['score'],score['total'],'total auto denominator',sum(a['total'] for a in fin['attempts'].values()),flush=True)
  assert not errors,errors[:8]
  c.close()
 b.close()
