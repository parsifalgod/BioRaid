from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
old1='skull-kuz-21';old2='skull-kuz-16';id1=old1+'-v250';id2=old2+'-v250';ids={old1,old2,id1,id2,'skull-kuz-11-v246'}
db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in ids]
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
key='bioraid-zoology-v1:offline'
def state(p):return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key)
def station(p,id):p.goto('http://qa.test/zoology?fixture='+id+'#'+id);p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
def body(p):return p.locator('#answerCard').inner_text()
def score(p,value):p.locator('#feedback').wait_for();assert value in p.locator('#feedback').inner_text()
def fill(p,values,diet):
 for e,v in zip(p.locator('[data-tooth]').all(),values):e.fill(str(v))
 p.locator('#dietAnswer').select_option(diet)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=(sys.argv[2] if len(sys.argv)>2 else '/tmp/chromium'),args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(10000);station(p,id1)
   assert p.locator('#tooth-0').count()==0 and 'Pusa hispida' not in body(p) and 'Каталожный эталон' not in body(p)
   assert p.locator('#views [data-view]').count()==3
   p.locator('#views [data-view]').nth(2).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth===2000&&im.style.visibility==='visible'})()");p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   p.locator('#animalAnswer').fill('Phocidae');p.locator('#submitAnswer').click()
   p.locator('#tooth-0').wait_for();assert 'Pusa hispida' in body(p) and 'нормативная формула' in body(p) and p.locator('#animalAnswer').is_disabled();assert not state(p)['history']
   p.locator('#tooth-0').fill('3');p.reload();p.locator('#tooth-0').wait_for();assert p.locator('#animalAnswer').is_disabled() and p.locator('#tooth-0').input_value()=='3';assert state(p)['session']['drafts'][id1]['identityCommitted']
   fill(p,[3,1,4,1,2,1,4,1],'Хищное');p.locator('#submitAnswer').click();score(p,'10/10');assert state(p)['history'][0]['taskId']==id1 and state(p)['history'][0]['score']==10;assert 'четыре зуба' in p.locator('#feedback').inner_text()
   station(p,id2);assert p.locator('#tooth-0').count()==0 and 'Ursus thibetanus' not in body(p)
   p.locator('#animalAnswer').fill('лисица');p.locator('#submitAnswer').click();p.locator('#tooth-0').wait_for();assert p.locator('#animalAnswer').is_disabled() and 'Ursus thibetanus' in body(p) and 'агенезии' in body(p)
   fill(p,[3,1,4,2,3,1,4,3],'Всеядное');p.locator('#submitAnswer').click();score(p,'9/10');assert state(p)['history'][0]['answers']['animal']=='лисица' and state(p)['history'][0]['score']==9
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#menuBtn').click();p.locator('button[data-start="skull"][data-mode="exam"]').click();p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
   st=state(p);assert st['session']['queue']==['skull-kuz-11-v246'];assert id1 not in st['session']['queue'] and id2 not in st['session']['queue']
   # Simulate previously saved (pre-update) control with retired, legacyRoundSafe ID and expired timer.
   p.locator('#menuBtn').click();st=state(p);st['session'].update(dict(queue=[old1],index=0,drafts={old1:{'animal':'Phocidae'}},attempts={},deadline=1,finished=False))
   p.evaluate('([k,s])=>localStorage.setItem(k,JSON.stringify(s))',[key,st]);p.goto('http://qa.test/zoology');p.locator('#results').wait_for();st=state(p);assert st['session']['finished'] and st['history'][0]['taskId']==old1 and st['history'][0]['score']==1 and st['history'][0]['total']==10
   p.reload();p.wait_for_function("!document.querySelector('#home').hidden");st=state(p);assert sum(a['taskId']==old1 for a in st['history'])==1 and len(st['history'])==3
   p.goto('http://qa.test/zoology?fixture=history#attempt-'+st['history'][0]['id']);score(p,'1/10');assert 'Архивная станция' in p.locator('#feedback').inner_text()
   assert not err,err;print(w,': real jaw and zoom, identity sealed before reference (correct/incorrect), resume persists draft, no old credit, blind queue excludes study-only, legacy timeout/history exact, no overflow')
   c.close()
 finally:b.close()
