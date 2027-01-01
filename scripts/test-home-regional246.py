"""Actual signed-in landing, native game/archive/cabinets, disposable profile mocks."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import argparse,json
import tempfile
ROOT=Path(__file__).resolve().parents[1]
H=Path(tempfile.mkdtemp(prefix="bioraid-browser-qa-"))
ap=argparse.ArgumentParser();ap.add_argument('checkout',type=Path,nargs='?',default=ROOT);ap.add_argument('--assets',type=Path,default=ROOT/'source');args=ap.parse_args()
source=args.assets.resolve();home=(args.checkout/'home.html').read_text().replace('%TASK_COUNT%','2091')
game=(args.checkout/'source/base.html').read_text().replace("<script>\n'use strict';",'<script>window.BRKey="test";window.brRecord=()=>{};</script>'+"<script>\n'use strict';",1)
zoo=(args.checkout/'worker/zoology.html').read_bytes();zoojs=(args.checkout/'worker/zoo-ui.js').read_bytes()
db=[q for q in json.loads((source/'zoo-specimens.json').read_text()) if q['id'].startswith('regional-') or q['id'] in ('skull-21-v234','zoo-b17-v233','amph-009')]
dbjs='window.ZOO_SPECIMENS='+json.dumps(db,ensure_ascii=False)+';'
profile={'profile':{'name':'Ученик','hasSave':True},'metrics':{'practiceDone':8,'practiceTotal':2091,'reviewDue':3,'lessonsDone':2,'lessonsTotal':180},'learning':{'unresolved':4},'zoology':{'total':760}}
new=False;posts=[]
def route(r):
 u=urlparse(r.request.url)
 if u.netloc!='qa.test':return r.abort()
 if r.request.method=='POST':posts.append(u.path);return r.fulfill(status=403,body='{}')
 p=unquote(u.path)
 if p=='/':return r.fulfill(content_type='text/html;charset=utf-8',body=home)
 if p=='/api/progress':return r.fulfill(content_type='application/json',body=json.dumps({'profile':None} if new else profile))
 if p=='/game':return r.fulfill(content_type='text/html;charset=utf-8',body=game)
 if p=='/zoology':return r.fulfill(content_type='text/html;charset=utf-8',body=zoo)
 if p=='/zoo-ui.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body=zoojs)
 if p=='/zoo-data.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body=dbjs)
 if p.startswith(('/zoo-assets/','/histo/')):
  f=source/p.lstrip('/');return r.fulfill(path=f) if f.is_file() else r.abort()
 return r.fulfill(status=404,body='{}')
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844)),('small-mobile',(320,700))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));ctx.route('**/*',route);pg=ctx.new_page();pg.set_default_timeout(12000);errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  def landed():
   pg.goto('http://qa.test/',wait_until='domcontentloaded');pg.locator('#existing').wait_for()
   assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  landed()
  for href in ['/game#regional-practicum','/game#official-archive','/game#studio','/game','/progress','/game#mechanisms']:
   el=pg.locator('#existing a[href="%s"]'%href);assert el.count()==1 and el.evaluate('(n)=>n.offsetWidth>=44&&n.offsetHeight>=44')
  priority=pg.locator('.home-priority a').evaluate_all('(xs)=>xs.map(n=>n.getBoundingClientRect().toJSON())')
  assert all(r['top']>=0 and r['bottom']<=h for r in priority),priority
  assert 'сохраняются только в этом браузере' in pg.locator('.home-local').inner_text() and 'не является официальной оценкой' in pg.locator('.home-local').inner_text()
  assert 'Авторская контрольная' in pg.locator('.cards a[href="/game#exam"]').inner_text()
  pg.screenshot(path=str(H/(name+'-home-after.png')))
  # One click straight to official archive.
  pg.locator('.home-priority a[href="/game#official-archive"]').click();pg.locator('.oa235').wait_for()
  assert pg.url.endswith('#official-archive') and pg.locator('.oa235-row').count()==14 and pg.locator('.oa242-status').count()==13
  assert not pg.locator('.oa235-keys[open]').count()
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  pg.locator('#oa235-stage').select_option('regional');pg.locator('#oa235-season').select_option('2021/22');pg.locator('.oa242-entry button').click()
  pg.locator('.os244-nav').wait_for();assert pg.locator('[data-os244-q]').count()==50
  pg.locator('.os244-picker>summary').click();pg.locator('[data-os244-q="49"]').click()
  nav=pg.locator('.os244-nav').evaluate('(n)=>n.getBoundingClientRect().toJSON()')
  field=pg.locator('[data-os-key="1:49"]').evaluate('(n)=>n.getBoundingClientRect().toJSON()')
  assert nav['top']<10 and field['top']>=nav['bottom']-1 and pg.evaluate('document.documentElement.scrollWidth')<=w+1,(nav,field)
  assert pg.evaluate("document.activeElement?.dataset?.osKey==='1:49'")
  # Landing route straight to three regional rooms; score boundaries visible.
  landed();pg.locator('.home-priority a[href="/game#regional-practicum"]').click();pg.locator('.pr243').wait_for()
  assert pg.locator('.pr243-card').count()==3
  assert '12 баллов' in pg.locator('.pr243-card').first.inner_text() and 'онлайн не оценивается' in pg.locator('.pr243-card').first.inner_text()
  assert '28 баллов' in pg.locator('.pr243-card').nth(1).inner_text() and 'не оценка жюри' in pg.locator('.pr243-card').nth(1).inner_text()
  assert 'нельзя складывать' in pg.locator('.pr243-card').nth(2).inner_text()
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  pg.locator('.pr243 [data-bx="to:plant-regional-2025-26"]').click();pg.locator('#pr239').wait_for();assert pg.locator('#pr239Clock').inner_text()=='45:00'
  assert pg.locator('.pr239-key a').is_hidden();pg.locator('.pr239 [data-bx="to:regional-practicum"]').click();pg.locator('.pr243').wait_for()
  pg.locator('.pr243 [data-bx="to:human-regional"]').click();pg.locator('#physRegional240').wait_for();assert pg.locator('#pc240Clock').inner_text()=='45:00'
  pg.locator('#physRegional240 [data-bx="to:regional-practicum"]').click();pg.locator('.pr243').wait_for()
  pg.locator('.pr243 a[href="/zoology#regional-cabinet"]').click();pg.locator('#regionalCabinetHome238').wait_for()
  assert pg.locator('#regionalCabinet238').is_enabled() and pg.locator('#station').is_hidden()
  assert pg.locator('#regionalCabinet238').evaluate('(n)=>n.getBoundingClientRect().height>=44')
  assert 'ещё 12' in pg.locator('#regionalCabinetHome238').inner_text()
  # Long image case sticky bar cannot obscure answer target.
  pg.goto('http://qa.test/game#case-realphoto242-phf1-rootcap',wait_until='domcontentloaded')
  nav=pg.locator('#partNav28');nav.wait_for()
  pg.locator('.zCase figure.photo28 [data-photo-hide]').first.click();nav.locator('[data-st="jump-part:2"]').click()
  nr=nav.evaluate('(n)=>n.getBoundingClientRect().toJSON()');fr=pg.locator('#zMsg2').evaluate('(n)=>n.closest(".zField").getBoundingClientRect().toJSON()')
  assert nr['top']<10 and nr['height']<=125 and fr['top']>=nr['bottom']-1 and pg.evaluate('document.documentElement.scrollWidth')<=w+1,(nr,fr)
  # New-account onboarding accurately separates synchronized game records and local practice.
  new=True;pg.goto('http://qa.test/',wait_until='domcontentloaded');pg.locator('#new').wait_for()
  assert 'Игровые результаты и журнал' in pg.locator('#new').inner_text() and 'сохраняются в браузере' in pg.locator('#new').inner_text()
  assert pg.locator('#start').is_visible() and pg.locator('#existing').is_hidden()
  assert pg.locator('#profileName').input_value()==''
  pg.locator('#start').click();assert 'Введи имя' in pg.locator('#status').inner_text()
  new=False
  assert not errors,errors[:5]
  print(name,'home directs both features on first screen:',[(r['top'],r['bottom']) for r in priority],'one-click archive and all 3 full cabinets, legacy links retained, local score boundaries, sticky nav uncovered target, no writes',flush=True)
  ctx.close()
 assert not posts,posts
 b.close()
