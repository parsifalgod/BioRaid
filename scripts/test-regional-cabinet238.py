from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
db=json.loads((s/'zoo-specimens.json').read_text());ids={'skull-21-v234','skull-kuz-44-v231','regional-amph-237','amph-009','zoo-b17-v233','regional-specimen-236','amph-003'};db=[q for q in db if q['id'] in ids]
def route(r):
 u=urlparse(r.request.url)
 if u.netloc!='qa.test':return r.abort()
 p=unquote(u.path)
 if p=='/zoology':return r.fulfill(content_type='text/html;charset=utf-8',body=(root/'worker/zoology.html').read_bytes())
 if p=='/zoo-ui.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body=(root/'worker/zoo-ui.js').read_bytes())
 if p=='/zoo-data.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body='window.ZOO_SPECIMENS='+json.dumps(db,ensure_ascii=False)+';')
 if p.startswith('/zoo-assets/'):
  f=s/p.lstrip('/');return r.fulfill(path=f) if f.is_file() else r.abort()
 return r.fulfill(status=404,body='{}')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=(sys.argv[2] if len(sys.argv)>2 else '/tmp/chromium'),args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(10000)
   def local():return p.evaluate("JSON.parse(localStorage.getItem('bioraid-zoology-v1:offline'))")
   def photo():
    p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
    assert not p.locator('#feedback').is_visible()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   def start(button='#regionalCabinet238'):
    p.goto('http://qa.test/zoology');p.locator(button).click();photo()
   def step(i):
    p.locator(f'[data-station-index="{i}"]').click();photo()
   def fill(fields):
    for k,x in fields.items():p.locator('#'+k).fill(x)
   start();v=local()['session'];q=v['queue'];assert len(q)==3 and q[0] in ('regional-skull-a-235','regional-skull-b-235') and q[1:]==['regional-specimen-236','regional-amph-237']
   assert v['minutes']==45 and abs(v['deadline']-v['startedAt']-2700000)<20 and '45 мин' in p.locator('#modeBadge').inner_text() 
   assert 'Объект 1 из 3' in p.locator('#stationNo').inner_text()
   assert p.locator('#stationNav button').count()==3
   assert not any(x in (p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower() for x in ['нутрия','енот','myocastor','procyon'])
   p.locator('#formulaScope235').select_option('whole');assert p.locator('#roundStatus').inner_text()=='Заполнено: 0 из 3'
   p.locator('#formulaScope235').select_option('half')
   if q[0].endswith('a-235'):order='Rodentia';teeth=[1,0,1,3]*2;diet='Травянистые растения'
   else:order='Carnivora';teeth=[3,1,4,2]*2;diet='Смешанное питание'
   p.locator('#animalAnswer').fill(order)
   for i,x in enumerate(teeth):p.locator('#tooth-'+str(i)).fill(str(x))
   p.locator('#diet').select_option(label=diet);assert p.locator('#submitAnswer').inner_text()=='Сохранить и дальше'
   p.locator('#submitAnswer').click();photo();assert 'Объект 2 из 3' in p.locator('#stationNo').inner_text()
   assert 'птиц' not in p.locator('#specimenPhoto').get_attribute('alt').lower()
   passkey={'class236':'Aves','order236':'Passeriformes','family236':'Passeridae','genus236':'Passer','species236':'Passer montanus','role236':'консумент','orders236':'1,2',
     'fact236-0':'Гнездится в полостях деревьев','fact236-1':'У домового воробья самец с серым теменем, здесь каштановое'}
   fill(passkey)
   p.locator('#menuBtn').click();assert p.locator('#home').is_visible()
   for k in ['#journalBtn','#collectionBtn','#regionalCabinet238','#regionalCabinetLast238','#regionalAmph237','#regionalSpecimen236','#quickMixedBtn','#mixedBtn']:
    assert p.locator(k).is_disabled(),k
   assert p.locator('#resumePanel').is_visible()
   p.reload();assert p.locator('#resumePanel').is_visible();p.locator('#resumeBtn').click();photo()
   assert p.locator('#species236').input_value()==passkey['species236'] and local()['session']['deadline']==v['deadline']
   step(0);assert p.locator('#animalAnswer').input_value()==order;step(1)
   p.locator('#submitAnswer').click();photo();assert 'Объект 3 из 3' in p.locator('#stationNo').inner_text()
   assert 'земноводн' not in p.locator('#specimenPhoto').get_attribute('alt').lower()
   amphkey={'class236':'Amphibia','order236':'Urodela','family236':'Salamandridae','genus236':'Salamandra','species236':'Salamandra salamandra','role236':'консумент','orders236':'II III',
      'fact236-0':'Кожные паротидные железы химически защищают от хищника','fact236-1':'Наружные жабры у личинки исчезают при метаморфозе'}
   fill(amphkey);assert p.locator('#submitAnswer').inner_text()=='Сдать весь кабинет'
   assert not local()['history'];p.locator('#submitAnswer').click();p.locator('.result-score').wait_for()
   assert '28/28' in p.locator('.result-score').inner_text() and '12 баллов вручную' in p.locator('.result-score').inner_text()
   assert '0/2' in p.locator('.cabinet-summary238').inner_text() and 'Итог из 40 появится' in p.locator('.cabinet-summary238').inner_text()
   events=local()['history'];assert len(events)==3 and len(set(a['roundId'] for a in events))==1 and sum(a['score'] for a in events)==28
   p.locator('[data-result-index="1"]').click();assert not p.locator('.workstation > .viewer').is_visible()
   p.locator('[data-manual236="0"]').check();p.locator('[data-manual236="1"]').check();p.locator('#confirmManual238').click();assert 'подтверждена' in p.locator('#manualConfirmStatus238').inner_text()
   p.locator('#reviewBack').click();assert '1/2' in p.locator('.cabinet-summary238').inner_text()
   p.locator('[data-result-index="2"]').click();p.locator('[data-manual236="0"]').check();p.locator('[data-manual236="1"]').check();p.locator('#confirmManual238').click()
   p.locator('#reviewBack').click();assert '32/40' in p.locator('.cabinet-summary238').inner_text()
   if not p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'):
    print('overflow',w,p.evaluate("({innerWidth,w:document.documentElement.scrollWidth,items:[...document.querySelectorAll('#results *')].map(e=>[e.className,e.getBoundingClientRect().right,e.scrollWidth,e.clientWidth]).filter(a=>a[1]>innerWidth||a[2]>a[3]+3).slice(0,30)})"),flush=True)
    p.screenshot(path='/tmp/cabinet-overflow.png')
    raise AssertionError('overflows')
   p.locator('#resultHome').click();assert not p.locator('#regionalCabinetLast238').is_disabled()
   p.reload();p.locator('#regionalCabinetLast238').click();assert '32/40' in p.locator('.cabinet-summary238').inner_text()
   # Changing a self score invalidates only that confirmation, never the automatic history.
   p.locator('[data-result-index="2"]').click();p.locator('[data-manual236="1"]').uncheck();p.locator('#reviewBack').click()
   assert '1/2' in p.locator('.cabinet-summary238').inner_text() and 'Итог из 40 появится' in p.locator('.cabinet-summary238').inner_text()
   assert len(local()['history'])==3
   # Old isolated modes keep their own timings and 9-point/9.5+6 grading.
   p.locator('#resultHome').click();p.locator('#regionalSkullA235').click();photo();assert local()['session']['minutes']==8
   p.locator('#finishBtn').click();p.locator('#resultHome').wait_for();assert '0/9' in p.locator('.result-score').inner_text();p.locator('#resultHome').click()
   p.locator('#regionalAmph237').click();photo();assert local()['session']['minutes']==12;p.locator('#finishBtn').click();p.locator('#resultHome').wait_for();p.locator('#resultHome').click()
   # Time-out while browser is closed/reloaded: all three recorded exactly once, including blank drafts.
   p.locator('#regionalCabinet238').click();photo();p.locator('#animalAnswer').fill('incorrect')
   # Direct review links must not expose keys from an earlier round during the cabinet.
   old=events[0]['id'];p.goto('http://qa.test/zoology#attempt-'+old);p.reload();assert p.locator('#home').is_visible();assert not p.locator('#feedback').is_visible()
   assert p.locator('#regionalCabinetLast238').is_disabled();p.locator('#resumeBtn').click();photo();assert p.locator('#animalAnswer').input_value()=='incorrect'
   p.evaluate("let k='bioraid-zoology-v1:offline',s=JSON.parse(localStorage.getItem(k));s.session.deadline=Date.now()-1;localStorage.setItem(k,JSON.stringify(s));")
   p.reload();p.locator('.result-score').wait_for();assert '0/28' in p.locator('.result-score').inner_text()
   assert '0/40' in p.locator('.cabinet-summary238').inner_text()
   now=local();assert len(now['history'])==8 and now['session']['finished'] and len(now['session']['attempts'])==3
   p.reload();assert len(local()['history'])==8
   p.locator('#regionalCabinetLast238').click();assert '0/28' in p.locator('.result-score').inner_text()
   assert not err,err
   print(w,': ordered unknown skull + both preserved objects, 45-min shared clock, resume/lock, automatic 28 and separate 12 with confirmation, reopen, unchanged 8/12-min modes, exactly once expiration; no errors or overflow.',flush=True)
   c.close()
 finally:b.close()
