from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
wanted={'regional-hoopoe-239','zoo-b120','skull-21-v234','skull-kuz-44-v231','regional-amph-237','amph-009','zoo-b17-v233','regional-specimen-236'}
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
   hoopoe={'class236':'Aves','order236':'Bucerotiformes','family236':'Upupidae','genus236':'Upupa','species236':'Удод','role236':'консумент','orders236':'II III',
      'fact236-0':'Самка наносит секрет копчиковой железы на скорлупу','fact236-1':'Клюв приспособлен к поиску насекомых в грунте'}
   start('#regionalSpecimen239');assert local()['session']['minutes']==12 and local()['session']['queue']==['regional-hoopoe-239']
   assert not any(x in (p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower() for x in ['удод','upupa','epops','upupidae','bucerotiformes','птица'])
   assert p.locator('#views [data-view]').count()==5
   for k in range(5):
    p.locator('#views [data-view]').nth(k).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   fill(hoopoe);p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '9.5/9.5' in p.locator('.result-score').inner_text()
   p.locator('[data-result-index="0"]').click();assert 'скорлуп' in p.locator('#regionalManual236').inner_text();assert 'вороб' not in p.locator('#regionalManual236').inner_text().lower()
   p.locator('[data-manual236="0"]').check();p.locator('#confirmManual238').click();p.locator('#reviewBack').click();p.locator('#resultHome').click()
   p.locator('#regionalCabinet238').click();photo();first=local()['session']['queue']
   assert first[1:] == ['regional-specimen-236','regional-amph-237'] # hoopoe recently attempted; unseen sparrow is preferred
   p.locator('#finishBtn').click();p.locator('.result-score').wait_for();assert '0/28' in p.locator('.result-score').inner_text();assert '0/40' in p.locator('.cabinet-summary238').inner_text()
   p.locator('#resultHome').click();p.locator('#regionalCabinet238').click();photo();second=local()['session']['queue']
   assert second[1:] == ['regional-hoopoe-239','regional-amph-237'] and second[0]!=first[0] and local()['session']['minutes']==45
   step(1);fill(hoopoe);p.locator('#menuBtn').click();p.reload();assert p.locator('#resumePanel').is_visible();p.locator('#resumeBtn').click();photo()
   assert local()['session']['queue']==second and p.locator('#species236').input_value()=='Удод'
   step(2);p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '9.5/28' in p.locator('.result-score').inner_text()
   assert '1/2' in p.locator('.cabinet-summary238').inner_text()
   p.locator('[data-result-index="1"]').click();assert 'Удод' in p.locator('#feedback').inner_text() and 'скорлуп' in p.locator('#regionalManual236').inner_text()
   assert not p.locator('[data-manual236="0"]').is_checked() # independent new attempt, not old standalone score
   p.locator('[data-manual236="0"]').check();p.locator('[data-manual236="1"]').check();p.locator('#confirmManual238').click();p.locator('#reviewBack').click()
   assert '11.5/40' in p.locator('.cabinet-summary238').inner_text() and p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#resultHome').click();p.reload();p.locator('#regionalCabinetLast238').click();assert '11.5/40' in p.locator('.cabinet-summary238').inner_text();assert 'Удод' in p.locator('[data-result-index="1"]').inner_text()
   history=local()['history'];assert len(history)==7 and len([h for h in history if h['taskId']=='regional-hoopoe-239'])==2
   p.locator('#resultHome').click();p.locator('#regionalCabinet238').click();photo();third=local()['session']['queue'];assert third[1]==first[1] and third[0]==first[0]
   assert not err,err
   print(w,': standalone 5 photos, strict open ranks/trophic, alternating actual skull and bird IDs, fixed wet, durable resume and last cabinet, manual marks isolated, old rows intact, no UI errors/overflow.',flush=True)
   c.close()
 finally:b.close()
