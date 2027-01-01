from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
wanted={'regional-skull-257','skull-kuz-115','skull-21-v234','skull-kuz-44-v231','regional-specimen-236','regional-amph-237','regional-hoopoe-239','regional-natterjack-240'}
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
   p.goto('http://qa.test/zoology');p.locator('#regionalSeason257').click();photo();assert local()['session']['minutes']==8 and local()['session']['queue']==['regional-skull-257']
   deadline=local()['session']['deadline'];text=(p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower();assert '2022/23' in text and '18' in text
   assert not any(x in text for x in ['заяц','зайцеобраз','lepus','lagomorpha','толай','255006','smithsonian']);assert p.locator('#views [data-view]').count()==5
   for k in range(5):
    p.locator('#views [data-view]').nth(k).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   assert p.locator('[data-choice=diet257]').count()==6
   if len(sys.argv)>3:p.screenshot(path=str(Path(sys.argv[3])/f'blind-{w}.png'))
   p.locator('#animalAnswer').fill('Lagomorpha')
   for i,x in enumerate([2,0,3,3,1,0,2,3]):p.locator('#tooth-'+str(i)).fill(str(x))
   p.locator('[data-choice=diet257][value="2"]').check();p.locator('#menuBtn').click();p.reload();assert p.locator('#resumePanel').is_visible() and p.locator('#journalBtn').is_disabled();p.locator('#resumeBtn').click();photo()
   assert local()['session']['deadline']==deadline and p.locator('[data-choice=diet257][value="2"]').is_checked() and p.locator('#tooth-7').input_value()=='3'
   p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '16/18' in p.locator('.result-score').inner_text();p.locator('[data-result-index="0"]').click()
   assert 'Частично · 2/4' in p.locator('#feedback .review-item').last.inner_text();assert 'USNM 255006' in p.locator('#feedback').inner_text();assert not p.locator('.workstation > .viewer').is_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   if len(sys.argv)>3:p.screenshot(path=str(Path(sys.argv[3])/f'review-{w}.png'))
   hist=local()['history'];assert len(hist)==1 and hist[0]['score']==16 and hist[0]['total']==18 and hist[0]['answers']['diet257']==[2]
   p.goto('http://qa.test/zoology#attempt-'+hist[0]['id']);p.reload();assert '16/18' in p.locator('#feedback [role=status]').inner_text();p.goto('http://qa.test/zoology');p.locator('#regionalSeason257').click();photo();p.locator('#animalAnswer').fill('Зайцеобразные');p.locator('#formulaScope235').select_option('whole')
   for i,x in enumerate([4,0,6,6,2,0,4,6]):p.locator('#tooth-'+str(i)).fill(str(x))
   p.locator('[data-choice=diet257][value="2"]').check();p.locator('[data-choice=diet257][value="4"]').check();p.locator('#submitAnswer').click();p.locator('.result-score').wait_for();assert '18/18' in p.locator('.result-score').inner_text()
   p.locator('#resultHome').click();p.locator('#regionalSeason257').click();photo();p.goto('http://qa.test/zoology#attempt-'+hist[0]['id']);p.reload();assert p.locator('#home').is_visible() and p.locator('#journalBtn').is_disabled() and not p.locator('#feedback').is_visible()
   p.evaluate("const k='bioraid-zoology-v1:offline',a=JSON.parse(localStorage.getItem(k));a.session.deadline=Date.now()-1;localStorage.setItem(k,JSON.stringify(a));")
   p.reload();p.locator('.result-score').wait_for();assert '0/18' in p.locator('.result-score').inner_text();p.locator('#resultHome').click()
   p.locator('#regionalCabinet238').click();photo();assert local()['session']['minutes']==45 and 'regional-skull-257' not in local()['session']['queue'];p.locator('#finishBtn').click();p.locator('.result-score').wait_for();assert '0/28' in p.locator('.result-score').inner_text();assert '0/40' in p.locator('.cabinet-summary238').inner_text();assert not err,err
   print(w,': five real views, zoom and no key leakage/overflow; reload partial 16/18, full 18/18, timeout0/18, earlier cabinet intact.',flush=True);c.close()
 finally:b.close()
