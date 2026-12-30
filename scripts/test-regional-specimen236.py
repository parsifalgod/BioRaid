from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
db=json.loads((s/'zoo-specimens.json').read_text());db=[q for q in db if q['id'] in {'zoo-b17-v233','regional-specimen-236'}]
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
   def start():
    p.goto('http://qa.test/zoology');p.locator('#regionalSpecimen236').click()
    p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
   start()
   assert '12 мин' in p.locator('#modeBadge').inner_text() and int(p.locator('#timer').inner_text().split(':')[0])<=12
   assert not any(x in (p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower() for x in ['полевой воробей','passer montanus','passeridae','воробьинообразные'])
   assert p.locator('#views [data-view]').count()==5
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   for k in range(5):
    p.locator('#views [data-view]').nth(k).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   fields={'class236':'Aves','order236':'Passeriformes','family236':'Passeridae','genus236':'Paser','species236':'Passer montanus','role236':'консумент','orders236':'I  II','fact236-0':'Гнездится в полостях деревьев','fact236-1':'Гнездится в полостях деревьев','fact236-2':'В отличие от самца домового воробья у него каштановая шапочка.'}
   for k,x in fields.items():p.locator('#'+k).fill(x)
   p.locator('#submitAnswer').click();p.locator('#results .result-score').wait_for()
   assert '8.5/9.5' in p.locator('#results .result-score').inner_text()
   assert 'до 6 баллов вручную' in p.locator('#results .result-score').inner_text()
   p.locator('[data-result-index="0"]').click()
   assert 'Частично' in p.locator('#feedback .review-item').nth(3).inner_text()
   assert not p.locator('.workstation > .viewer').is_visible()
   assert p.locator('[data-manual236="1"]').is_disabled()
   assert p.locator('[data-manual236="5"]').is_disabled()
   p.locator('[data-manual236="0"]').check();p.locator('[data-manual236="2"]').check()
   assert '2/6' in p.locator('#manualScore236').inner_text() and '10.5/15,5' in p.locator('#manualScore236').inner_text()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   hist=p.evaluate("JSON.parse(localStorage.getItem('bioraid-zoology-v1:offline')).history");assert len(hist)==1 and hist[0]['score']==8.5 and hist[0]['answers']['fact236-0']==fields['fact236-0']
   p.goto('http://qa.test/zoology#attempt-'+hist[0]['id']);p.reload();assert '8.5/9.5' in p.locator('#feedback [role=status]').inner_text()
   assert p.locator('[data-manual236="0"]').is_checked() and p.locator('[data-manual236="2"]').is_checked()
   start();p.locator('#genus236').fill('Pica');p.locator('#species236').fill('Pica pica');p.locator('#fact236-0').fill('Гнездится в полостях деревьев');p.locator('#submitAnswer').click();p.locator('[data-result-index="0"]').click()
   assert p.locator('[data-manual236]:disabled').count()==6
   assert '0/6' in p.locator('#manualScore236').inner_text()
   assert not err,err
   print(w,': 5 real views, timer, zoom, blind fields, 8.5/9.5 automatic + 2/6 separate persisted self-score, duplicate and wrong-taxon gates, no errors or horizontal overflow.',flush=True)
   c.close()
 finally:b.close()
