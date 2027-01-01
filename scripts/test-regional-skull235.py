from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve();s=root/'source'
db=json.loads((s/'zoo-specimens.json').read_text())
db=[q for q in db if q['id'] in {'skull-kuz-44-v231','skull-21-v234','amph-003'}]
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
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(6000)
   p.goto('http://qa.test/zoology');p.locator('#regionalSkullB235').click()
   p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
   assert '8 мин' in p.locator('#modeBadge').inner_text() and int(p.locator('#timer').inner_text().split(':')[0])<=8
   assert not any(x in (p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower() for x in ['енот','procyon','нутри','coypus'])
   assert p.locator('#views [data-view]').count()==6
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   for k in range(6):
    p.locator('#views [data-view]').nth(k).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.locator('#animalAnswer').fill('Carnivora');p.locator('#tooth-0').fill('3');p.locator('#diet').select_option(label='Хищник (преимущественно животная добыча)')
   p.locator('#submitAnswer').click();p.locator('#results .result-score').wait_for()
   assert '3.5/9' in p.locator('#results .result-score').inner_text()
   p.locator('[data-result-index="0"]').click()
   assert p.locator('#feedback .review-item').count()==10
   assert 'Частично' in p.locator('#feedback .review-item').last.inner_text()
   assert not p.locator('.workstation > .viewer').is_visible()
   hist=p.evaluate("JSON.parse(localStorage.getItem('bioraid-zoology-v1:offline')).history");assert len(hist)==1 and hist[0]['score']==3.5
   p.goto('http://qa.test/zoology#attempt-'+hist[0]['id']);p.reload();assert '3.5/9' in p.locator('#feedback [role=status]').inner_text()
   p.goto('http://qa.test/zoology#regional-skull-a-235');p.reload()
   p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
   assert p.locator('#views [data-view]').count()==5
   for k in range(5):
    p.locator('#views [data-view]').nth(k).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   p.locator('#animalAnswer').fill('Грызуны');p.locator('#formulaScope235').select_option('whole')
   for i,x in enumerate([2,0,2,6]*2):p.locator('#tooth-'+str(i)).fill(str(x))
   p.locator('#diet').select_option(label='Травянистые растения');p.locator('#submitAnswer').click()
   assert '9/9' in p.locator('#results .result-score').inner_text()
   assert not err,err
   print(w,': 6+5 views, blind names, timer, partial 3.5/9 + archive, full 9/9, no errors or horizontal overflow.',flush=True)
   c.close()
 finally:b.close()
