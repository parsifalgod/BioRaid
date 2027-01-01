from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
wanted={'regional-photo-247','zoo-b118-v2','regional-natterjack-240','amph-014','regional-hoopoe-239','zoo-b120','skull-21-v234','skull-kuz-44-v231','regional-amph-237','amph-009','zoo-b17-v233','regional-specimen-236'}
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
    assert not p.locator('#feedback').is_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.goto('http://qa.test/zoology');p.locator('#regionalCuckoo247').click();photo();assert local()['session']['minutes']==12 and local()['session']['queue']==['regional-photo-247']
   before=local()['session']['deadline'];text=(p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower();assert '2021/22' in text and 'морфологическая развилка' in text
   assert not any(x in text for x in ['кукуш','cuculus','cuculidae','cuculiformes','испания','испанский','mcnb'])
   assert p.locator('#views [data-view]').count()==1
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   for k,x in {'class236':'Aves','order236':'Cuculiformes','family236':'Cuculidae','genus236':'Cuculus','role236':'консумент','orders236':'II III','fact236-0':'Облигатный гнездовой паразит','fact236-1':'Птенец выталкивает яйца хозяина'}.items():p.locator('#'+k).fill(x)
   p.locator('#diagnostic247').select_option('Тонкий клюв с небольшим изгибом');p.locator('#species236').select_option('Род');p.locator('#menuBtn').click();p.reload();assert p.locator('#resumePanel').is_visible();assert p.locator('#journalBtn').is_disabled();p.locator('#resumeBtn').click();photo()
   assert local()['session']['deadline']==before and p.locator('#species236').input_value()=='Род' and p.locator('#diagnostic247').input_value()=='Тонкий клюв с небольшим изгибом' and p.locator('#genus236').input_value()=='Cuculus'
   p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '10/10' in p.locator('.result-score').inner_text();p.locator('[data-result-index="0"]').click()
   assert 'обыкновенная кукушка' in p.locator('#feedback').inner_text().lower() and 'MCNB MZB 87-0255' in p.locator('#feedback').inner_text();assert '16' in p.locator('#manualScore236').inner_text()
   p.locator('[data-manual236="0"]').check();p.locator('[data-manual236="1"]').check();p.locator('#confirmManual238').click();assert '12/16' in p.locator('#manualScore236').inner_text();p.locator('#reviewBack').click()
   history=local()['history'];assert len(history)==1 and history[0]['score']==10 and history[0]['total']==10 and 'manualScore' not in history[0]
   p.locator('#resultHome').click();p.reload();p.goto('http://qa.test/zoology#attempt-'+history[0]['id']);p.reload();assert '10/10' in p.locator('#feedback [role=status]').inner_text() and '12/16' in p.locator('#manualScore236').inner_text();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.goto('http://qa.test/zoology');p.locator('#regionalCuckoo247').click();photo();p.goto('http://qa.test/zoology#attempt-'+history[0]['id']);p.reload();assert p.locator('#home').is_visible() and p.locator('#journalBtn').is_disabled();assert not p.locator('#feedback').is_visible()
   # Reload with expired saved deadline; untouched draft must become 0/10, not previous manual marks.
   p.evaluate("const k='bioraid-zoology-v1:offline',a=JSON.parse(localStorage.getItem(k));a.session.deadline=Date.now()-1;localStorage.setItem(k,JSON.stringify(a));")
   p.reload();p.locator('.result-score').wait_for();assert '0/10' in p.locator('.result-score').inner_text();p.locator('[data-result-index="0"]').click();assert '0/16' in p.locator('#manualScore236').inner_text();assert p.locator('[data-manual236="0"]').is_disabled();p.locator('#reviewBack').click();p.locator('#resultHome').click()
   p.locator('#regionalCabinet238').click();photo();assert local()['session']['minutes']==45 and 'regional-photo-247' not in local()['session']['queue'];p.locator('#finishBtn').click();p.locator('.result-score').wait_for();assert '0/28' in p.locator('.result-score').inner_text();assert '0/40' in p.locator('.cabinet-summary238').inner_text();assert not err,err
   print(w,': real photo loaded and zoomable, no visible key, 10/10 auto + 2/6 manual, resume and review after reload, timeout 0/10 and old 45-min cabinet intact; no errors/overflow.',flush=True);c.close()
 finally:b.close()
