"""Actual long BioRaid answer sheets in disposable Chromium storage."""
import argparse,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
H=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('page',type=Path,nargs='?',default=H.parent/'source/base.html');args=ap.parse_args()
html=args.page.read_text();data=json.loads(html.split('const officialSheets236=')[1].split(';\n// Exact comparisons')[0])
base=args.page.resolve().as_uri()
def paper(stage,season):return next(p for p in data if p['stage']==stage and p['season']==season)
def key(p):return 'bioraid-official-answer-sheet-v1:'+p['stage']+':'+p['season']+':'+p['sourceSha256'][:12]
def url(p):return base+'#official-sheet-'+('final-' if p['stage']=='final' else '')+p['season'].replace('/','-')
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(12000);errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  def nav():return pg.locator('.os244-nav')
  def picker():return nav().locator('.os244-picker')
  def open_picker():
   if picker().get_attribute('open') is None:picker().locator('summary').click()
  def active():return pg.evaluate("()=>[document.activeElement?.dataset?.osKey||null,document.activeElement?.dataset?.osI||null,document.activeElement?.dataset?.osQuestion||null,document.activeElement?.dataset?.osPart||null]")
  def next_q():nav().locator('[data-os244-action="next"]').click()
  def last_q():nav().locator('[data-os244-action="last"]').click()
  def tab(n):pg.locator('.os236-tabs [data-os-part="%s"]'%n).click()
  def jump(n):
   open_picker();el=nav().locator('[data-os244-q="%s"]'%n);el.focus();el.press('Enter')
  def no_leak():
   assert not pg.locator('.os244-verified,.os244-review,.os244-manual').count()
   assert not pg.locator('.os236-feedback').count()
   assert 'баллов' not in nav().inner_text() or 'баллов' in nav().locator('.os244-legend').inner_text()
  p=paper('regional','2021/22');pg.goto(url(p),wait_until='domcontentloaded',timeout=30000)
  nav().wait_for();assert nav().locator('[data-os244-q]').count()==50 and nav().locator('[data-os244-q="1"]').get_attribute('class').endswith('os244-excluded')
  assert nav().locator('[data-os244-action="last"]').is_disabled()
  no_leak();next_q();assert active()[:2]==['1:2','0'],active()
  q2=p['sections'][0]['perQuestion'][1];pg.locator('[data-os-key="1:2"]').select_option(q2['answer']);assert nav().locator('[data-os244-q="2"]').get_attribute('class').endswith('os244-entered')
  next_q();assert active()[:2]==['1:3','0'],active()
  jump(49);assert active()[:2]==['1:49','0'] and picker().get_attribute('open') is None
  q49=p['sections'][0]['perQuestion'][48];pg.locator('[data-os-key="1:49"]').select_option(q49['answer'])
  assert pg.evaluate('window.scrollY')>200
  assert nav().evaluate('(n)=>n.getBoundingClientRect().top>=-1 && n.getBoundingClientRect().top<80'),nav().evaluate('(n)=>n.getBoundingClientRect().toJSON()')
  open_picker()
  sizes=nav().locator('[data-os244-q]').evaluate_all('(xs)=>xs.map(n=>[n.offsetWidth,n.offsetHeight])')
  assert len(sizes)==50 and min(v[0] for v in sizes)>=44 and min(v[1] for v in sizes)>=44
  assert nav().locator('[data-os244-q] > span').evaluate_all('(xs)=>xs.every(n=>getComputedStyle(n).display!=="none" && n.getBoundingClientRect().width>0 && n.getBoundingClientRect().height>0)')
  assert nav().locator('.os244-grid').evaluate('(n)=>n.scrollHeight>=n.clientHeight')
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  nav().screenshot(path=str(Path('/tmp')/(name+'-long-picker.png')))
  jump(20);assert active()[:2]==['1:20','0']
  last_q();assert active()[:2]==['1:49','0']
  tab(2);assert active()[3]=='2',active();next_q();assert active()[:2]==['2:1','0']
  ans=p['sections'][1]['perQuestion'][0]['answer']
  for i,val in enumerate(ans[:2]):pg.locator('[data-os-key="2:1"][data-os-i="%s"]'%i).select_option(val)
  assert nav().locator('[data-os244-q="1"]').get_attribute('class').endswith('os244-partial')
  next_q();assert active()[:2]==['2:2','0'];last_q();assert active()[:2]==['2:1','1']
  tab(3);assert active()[3]=='3';last_q();assert active()[:2]==['2:1','1']
  # Reload persisted last field, then open a different part and return to it.
  pg.reload(wait_until='domcontentloaded');nav().wait_for();tab(1);last_q();assert active()[:2]==['2:1','1']
  no_leak()
  # Check only after explicit user action; existing summary is focused.
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-os-act="check"]').first.click();pg.locator('.os236-score').wait_for()
  assert pg.evaluate("document.activeElement.classList.contains('os236-score')")
  assert nav().locator('[data-os244-q="1"]').get_attribute('class').endswith('os244-review')
  tab(1);assert nav().locator('[data-os244-q="2"]').get_attribute('class').endswith('os244-verified')
  open_picker();assert '1 из 1 баллов' in nav().locator('[data-os244-q="2"]').get_attribute('aria-label')
  jump(2);assert active()[2]=='2',active()
  # Last answered field is in part II, currently incomplete; filtered next works.
  pg.locator('[data-os-act="mistakes"]').check();assert pg.evaluate("document.activeElement.dataset.osAct==='mistakes'")
  last_q();assert active()[2]=='1'
  # For a fully correct last answer hidden by the errors filter, jump clears the filter and restores focus.
  pg.locator('[data-os-act="retry"]').first.click();tab(1);jump(49)
  pg.locator('[data-os-key="1:49"]').select_option('');pg.locator('[data-os-key="1:49"]').select_option(q49['answer'])
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-os-act="check"]').first.click();pg.locator('[data-os-act="mistakes"]').check()
  tab(2);last_q();assert active()[2]=='49' and not pg.locator('[data-os-act="mistakes"]').is_checked()
  pg.locator('[data-os-act="retry"]').first.click();no_leak()
  # Legacy earlier record has no lastQuestion; recover latest entered field logically.
  p0=paper('regional','2020/21');pg.evaluate("""([k,obj])=>localStorage.setItem(k,JSON.stringify(obj))""",[key(p0),dict(answers={'1:20':[p0['sections'][0]['perQuestion'][19]['answer']]},elapsed=0,started=0,part=1,checked=False)])
  pg.goto(url(p0),wait_until='domcontentloaded');nav().wait_for();last_q();assert active()[:2]==['1:20','0']
  next_q();assert active()[:2]==['1:22','0'];assert nav().locator('[data-os244-q="21"]').get_attribute('class').endswith('os244-excluded')
  assert 'ключ не установлен' in nav().locator('[data-os244-q="21"]').get_attribute('aria-label')
  # Latest final: finish all single questions, next unfilled crosses into II; numeric input return persists.
  pf=paper('final','2025/26');pg.goto(url(pf),wait_until='domcontentloaded');nav().wait_for()
  first={str(q['n']):q['answer'] for q in pf['sections'][0]['perQuestion']}
  pg.evaluate("""a=>{for(const e of document.querySelectorAll('[data-os-key^="1:"]')){e.value=a[e.dataset.osKey.split(':')[1]];e.dispatchEvent(new Event('change',{bubbles:true}));}}""",first)
  no_leak();next_q();assert active()[:2]==['2:1','0'],active()
  tab(5);jump(4);assert active()[:2]==['5:4','0'];pg.locator('[data-os-key="5:4"][data-os-i="1"]').fill('66')
  tab(4);last_q();assert active()[:2]==['5:4','1'];pg.reload(wait_until='domcontentloaded');nav().wait_for();last_q();assert active()[:2]==['5:4','1']
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  # Navigator should present manual ambiguous rows neutrally and no false correctness.
  pa=paper('final','2021/22');pg.goto(url(pa),wait_until='domcontentloaded');nav().wait_for();tab(3);open_picker()
  assert nav().locator('[data-os244-q="3"]').get_attribute('class').endswith('os244-empty');assert 'неясных' not in nav().locator('[data-os244-q="3"]').get_attribute('aria-label')
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-os-act="check"]').first.click()
  assert 'неясных' in nav().locator('[data-os244-q="3"]').get_attribute('aria-label')
  assert not errors,errors[:5]
  print(name,'passed 50-question oldest part, excluded/legacy partial, keyboard jumps, sticky nav, cross-part/last/reload, no draft correctness leaks, checked/filtered/retry, 13-part latest routes and responsive',flush=True)
  ctx.close()
 b.close()
