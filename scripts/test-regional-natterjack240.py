from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
wanted={'regional-natterjack-240','amph-014','regional-hoopoe-239','zoo-b120','skull-21-v234','skull-kuz-44-v231','regional-amph-237','amph-009','zoo-b17-v233','regional-specimen-236'}
db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in wanted]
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
   def start(button):
    p.goto('http://qa.test/zoology');p.locator(button).click();photo()
   def step(i):p.locator(f'[data-station-index="{i}"]').click();photo()
   def fill(fields):
    for k,x in fields.items():p.locator('#'+k).fill(x)
   wet={'class236':'Amphibia','order236':'Anura','family236':'Bufonidae','genus236':'Epidalea','species236':'Bufo calamita','role236':'консумент','orders236':'II III',
      'fact236-0':'Размножается в мелких прогреваемых временных водоёмах','fact236-1':'Короткие задние конечности и бегающая походка отличают от многих прыгающих амфибий'}
   start('#regionalAmph240');assert local()['session']['minutes']==12 and local()['session']['queue']==['regional-natterjack-240']
   text=(p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower()
   assert 'зевенара' in text
   assert not any(x in text for x in ['камышовая жаба','epidalea','calamita','bufonidae','буфо','земноводн','амфиби','бесхвостые'])
   assert p.locator('#views [data-view]').count()==3
   for k in range(3):
    p.locator('#views [data-view]').nth(k).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   fill(wet);p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '9.5/9.5' in p.locator('.result-score').inner_text()
   p.locator('[data-result-index="0"]').click();assert 'пузыр' not in p.locator('#regionalManual236').inner_text().lower();assert 'шнур' in p.locator('#regionalManual236').inner_text();assert 'саламандр' not in p.locator('#regionalManual236').inner_text().lower()
   p.locator('[data-manual236="0"]').check();p.locator('#confirmManual238').click();p.locator('#reviewBack').click();p.locator('#resultHome').click()
   p.locator('#regionalCabinet238').click();photo();first=local()['session']['queue']
   assert first[2]=='regional-amph-237' # natterjack recently attempted; unseen salamander is preferred
   p.locator('#finishBtn').click();p.locator('.result-score').wait_for();assert '0/28' in p.locator('.result-score').inner_text();assert '0/40' in p.locator('.cabinet-summary238').inner_text()
   p.locator('#resultHome').click();p.locator('#regionalCabinet238').click();photo();second=local()['session']['queue']
   assert second[2]=='regional-natterjack-240' and second[0]!=first[0] and second[1]!=first[1] and local()['session']['minutes']==45
   before=local()['session']['deadline'];step(2);fill(wet);p.locator('#menuBtn').click();p.reload();assert p.locator('#resumePanel').is_visible();p.locator('#resumeBtn').click();photo()
   assert local()['session']['queue']==second and local()['session']['deadline']==before and p.locator('#species236').input_value()=='Bufo calamita'
   assert p.locator('#submitAnswer').inner_text()=='Сдать весь кабинет'
   p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '9.5/28' in p.locator('.result-score').inner_text()
   assert '1/2' in p.locator('.cabinet-summary238').inner_text()
   p.locator('[data-result-index="2"]').click();assert 'Камышовая жаба' in p.locator('#feedback').inner_text() and 'шнур' in p.locator('#regionalManual236').inner_text()
   assert not p.locator('[data-manual236="0"]').is_checked() # independent new attempt, not old standalone score
   p.locator('[data-manual236="0"]').check();p.locator('[data-manual236="1"]').check();p.locator('#confirmManual238').click();p.locator('#reviewBack').click()
   assert '11.5/40' in p.locator('.cabinet-summary238').inner_text() and p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#resultHome').click();p.reload();p.locator('#regionalCabinetLast238').click();assert '11.5/40' in p.locator('.cabinet-summary238').inner_text();assert 'Камышовая жаба' in p.locator('[data-result-index="2"]').inner_text()
   history=local()['history'];assert len(history)==7 and len([h for h in history if h['taskId']=='regional-natterjack-240'])==2
   p.locator('#resultHome').click();p.locator('#regionalCabinet238').click();photo();third=local()['session']['queue'];assert third==first
   old=history[0]['id'];p.goto('http://qa.test/zoology#attempt-'+old);p.reload();assert p.locator('#home').is_visible();assert not p.locator('#feedback').is_visible();assert p.locator('#regionalCabinetLast238').is_disabled()
   assert not err,err
   print(w,': standalone wet 3 photos, strict open ranks/trophic, alternating all three actual object types, durable resume and last cabinet, manual marks isolated, old rows intact, key lock, no UI errors/overflow.',flush=True)
   c.close()
 finally:b.close()
