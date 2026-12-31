from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
wanted={'skull-43-v221','skull-kuz-115','skull-33-v210','skull-kuz-44-v231','skull-kuz-105','skull-kuz-25-v217','skull-21-v234','regional-specimen-236','regional-amph-237','regional-hoopoe-239','regional-natterjack-240'}
db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in wanted]
keys={f'regional-key-0{i+1}-241':{'letter241':letter,'class241':'Mammalia','order241':order,'diet241':diet} for i,(letter,order,diet) in enumerate([('А','Artiodactyla','Растительноядный'),('Б','Lagomorpha','Растительноядный'),('В','Rodentia','Растительноядный'),('Г','Chiroptera','Плотоядный'),('Д','Carnivora','Плотоядный')])}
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
   def start():
    p.goto('http://qa.test/zoology');p.locator('#regionalKeyStart241').click();photo()
   def step(i):p.locator(f'[data-station-index="{i}"]').click();photo()
   def fill(a):
    for k,v in a.items():
     e=p.locator('#'+k)
     if k in ('letter241','diet241'):e.select_option(v)
     else:e.fill(v)
   start();initial=local()['session'];assert initial['minutes']==25 and set(initial['queue'])==set(keys) and initial['mode']=='exam';photo()
   for i,key in enumerate(initial['queue']):
    step(i);assert p.locator('#regionalKeyGuide241').is_visible()
    text=(p.locator('#station').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower();assert not any(x in text for x in ['nutria','нутрия','гепард','подковонос','северный олень','rangifer','lagomorpha','rodentia','chiroptera','carnivora','чешуйчатые']);assert p.locator('#answerCard [data-tooth]').count()==0
    for n in range(p.locator('#views [data-view]').count()):
     p.locator('#views [data-view]').nth(n).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
    fill(keys[key]);assert not p.locator('#feedback').is_visible()
    if i==1:
     p.locator('#menuBtn').click();assert p.locator('#regionalKeyStart241').is_disabled();assert p.locator('#journalBtn').is_disabled();assert p.locator('#collectionBtn').is_disabled();assert p.locator('#regionalCabinet238').is_disabled()
     p.reload();assert p.locator('#resumeBtn').is_visible();p.locator('#resumeBtn').click();photo();assert local()['session']['deadline']==initial['deadline'];assert p.locator('#order241').input_value()==keys[key]['order241']
   p.locator('#finishBtn').click();p.locator('.result-score').wait_for();assert '20/20' in p.locator('.result-score').inner_text(),(p.locator('.result-score').inner_text(),[ (a['taskId'],a['score'],a['answers']) for a in local()['history']]);assert len(local()['history'])==5;assert len(set(a['roundId'] for a in local()['history']))==1
   p.locator('[data-result-index="0"]').click();assert p.locator('#feedback').is_visible();assert p.locator('#feedback .review-item').count()==4;assert 'Ключ:' in p.locator('#feedback').inner_text();assert p.locator('#feedback .source-list').is_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#menuBtn').click();p.locator('#regionalKeyStart241').click();photo();old=local()['history'][0]['id'];p.goto('http://qa.test/zoology#attempt-'+old);p.reload();assert not p.locator('#feedback').is_visible();assert p.locator('#regionalKeyStart241').is_disabled();p.locator('#resumeBtn').click();photo();p.evaluate("""()=>{const k='bioraid-zoology-v1:offline',s=JSON.parse(localStorage.getItem(k));s.session.deadline=Date.now()-1;localStorage.setItem(k,JSON.stringify(s))}""");p.goto('http://qa.test/zoology');p.locator('.result-score').wait_for();assert '0/20' in p.locator('.result-score').inner_text();assert len(local()['history'])==10
   p.locator('#resultHome').click();assert p.locator('#regionalCabinet238').is_enabled();p.locator('#regionalCabinet238').click();photo();assert local()['session']['minutes']==45 and len(local()['session']['queue'])==3
   assert not err,err
   print(w,': all five real multi-view objects, author key visible, 20/20, resume/drafts, direct old-key lock, timeout 0/20, original 45-minute cabinet remains available, no overflow.')
   c.close()
 finally:b.close()
