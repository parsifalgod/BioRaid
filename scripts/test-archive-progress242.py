"""Actual BioRaid archive and sheet return paths. Disposable browser storage only."""
import argparse,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('page',type=Path,nargs='?',default=here.parent/'source/base.html');args=ap.parse_args()
html=args.page.read_text();data=json.loads(html.split('const officialSheets236=')[1].split(';\n// Exact comparisons')[0])
def key(p):return 'bioraid-official-answer-sheet-v1:'+p['stage']+':'+p['season']+':'+p['sourceSha256'][:12]
base=args.page.resolve().as_uri()
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(10000);errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  pg.goto(base+'#official-archive',wait_until='domcontentloaded',timeout=30000)
  pg.locator('.oa242-status').first.wait_for()
  assert pg.locator('.oa242-status.oa242-new').count()==13 and pg.locator('.oa235-row').count()==14
  assert pg.locator('.oa242-result').count()==0
  assert pg.locator('.oa235-row').last.locator('.oa242-status').count()==0
  # The old timer can run and be manually marked without changing the new sheet status.
  first=pg.locator('.oa235-row').first
  first.locator('[data-oa-action="checked"]').check()
  first.locator('[data-oa-action="timer"]').click();pg.wait_for_timeout(500);first.locator('[data-oa-action="timer"]').click()
  assert first.locator('.oa242-status.oa242-new').count()==1
  records={}
  # Seed exact persisted old-format records for all sheets, with checked/draft/new variety.
  for i,p in enumerate(data):
   q=next(q for q in p['sections'][0]['perQuestion'] if not q.get('excluded'))
   answers={'1:'+str(q['n']):[q['answer']]}
   if p['season']=='2020/21' and p['stage']=='regional':mode='checked'
   elif p['stage']=='final' and p['season']=='2021/22':mode='checked'
   else:mode=['new','draft','checked'][i%3]
   if mode!='new':records[key(p)]=dict(answers=answers,checked=mode=='checked',part=1,elapsed=1000,started=0)
   else:records[key(p)]=dict(answers={},checked=False,part=1,elapsed=0,started=0)
  pg.evaluate("recs=>{for(const [k,v] of Object.entries(recs))localStorage.setItem(k,JSON.stringify(v));}",records)
  pg.reload(wait_until='domcontentloaded')
  saved=pg.evaluate("()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('bioraid-official-answer-sheet-v1:')))")
  checked=sum(v['checked'] for v in records.values());draft=sum(bool(v['answers']) and not v['checked'] for v in records.values());new=13-checked-draft
  assert pg.locator('.oa242-status.oa242-checked').count()==checked and pg.locator('.oa242-status.oa242-draft').count()==draft and pg.locator('.oa242-status.oa242-new').count()==new
  assert pg.locator('.oa242-result').count()==checked
  # Expand the exact denominator-uncertain card and verified-manual final card, no false percentage.
  stage=pg.locator('#oa235-stage');season=pg.locator('#oa235-season');tour=pg.locator('#oa235-tour');progress=pg.locator('#oa235-progress')
  stage.select_option('regional');season.select_option('2020/21');tour.select_option('theory')
  assert '164' in pg.locator('.oa242-result').inner_text() and '165' in pg.locator('.oa242-result').inner_text()
  assert 'знаменатель не установлен' in pg.locator('.oa242-result').inner_text() and '100%' not in pg.locator('.oa242-result').inner_text()
  assert pg.locator('.oa242-entry button').inner_text()=='Открыть разбор'
  pg.locator('.oa242-entry').screenshot(path=str(Path('/tmp')/(name+'-uncertain.png')))
  stage.select_option('final');season.select_option('2021/22')
  assert '199,5' in pg.locator('.oa242-result').inner_text() and '10 баллов — ручная сверка' in pg.locator('.oa242-result').inner_text() and '209,5' in pg.locator('.oa242-result').inner_text()
  pg.locator('.oa242-entry').screenshot(path=str(Path('/tmp')/(name+'-checked.png')))
  # Filter-only use must not touch the actual saved answer-sheet records.
  pg.get_by_role('button',name='Сбросить',exact=True).click()
  for state,n in [('checked',checked),('draft',draft),('new',new)]:
   progress.select_option(state);assert pg.locator('.oa235-row').count()==n
   assert 'progress='+state in pg.url
  tour.select_option('practical');assert progress.is_disabled() and progress.input_value()=='' and not pg.locator('.oa242-status').count()
  pg.get_by_role('button',name='Сбросить',exact=True).click()
  now=pg.evaluate("()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('bioraid-official-answer-sheet-v1:')))")
  assert saved==now,'Archive read/list/filter mutated answer storage'
  # Actual old draft resumes with the value and no feedback, then real grading updates archive card.
  p=next(p for p in data if records[key(p)]['answers'] and not records[key(p)]['checked'])
  stage.select_option(p['stage']);season.select_option(p['season']);tour.select_option('theory')
  assert pg.locator('.oa242-entry button').inner_text()=='Продолжить бланк'
  assert not pg.locator('.oa242-result').count()
  pg.locator('.oa242-entry').screenshot(path=str(Path('/tmp')/(name+'-draft.png')))
  pg.locator('.oa242-entry button').click();pg.locator('.os236').wait_for()
  q=next(q for q in p['sections'][0]['perQuestion'] if not q.get('excluded'))
  assert pg.locator('[data-os-key="1:%s"]'%q['n']).input_value()==q['answer']
  assert not pg.locator('.os236-feedback').count()
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-os-act="check"]').first.click();pg.locator('.os236-score').wait_for()
  pg.locator('.bxBar [data-bx^="to:official-archive"]').click();pg.locator('.oa242-result').wait_for()
  assert pg.locator('.oa242-status.oa242-checked').count()==1 and pg.locator('.oa242-entry button').inner_text()=='Открыть разбор'
  pg.locator('.oa242-entry button').click();pg.locator('[data-os-act="retry"]').first.click()
  pg.locator('.bxBar [data-bx^="to:official-archive"]').click();pg.locator('.oa242-status.oa242-draft').wait_for()
  assert not pg.locator('.oa242-result').count()
  # Fresh blank open/return is not a started variant.
  p=next(p for p in data if not records[key(p)]['answers'])
  stage=pg.locator('#oa235-stage');season=pg.locator('#oa235-season')
  stage.select_option(p['stage']);season.select_option(p['season'])
  assert pg.locator('.oa242-status.oa242-new').count()==1
  pg.locator('.oa242-entry button').click();pg.locator('.os236').wait_for();pg.locator('.bxBar [data-bx^="to:official-archive"]').click()
  assert pg.locator('.oa242-status.oa242-new').count()==1
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  pg.get_by_role('button',name='Сбросить',exact=True).click()
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  pg.locator('.oa235').scroll_into_view_if_needed();pg.screenshot(path=str(Path('/tmp')/(name+'-archive.png')))
  assert not errors,errors[:5]
  print(name,'passed 13 status states + canceled card, state filters, read-only archive, independent PDF timer, continue/checked/retry/blank return, no misleading total and responsive',flush=True)
  ctx.close()
 b.close()
