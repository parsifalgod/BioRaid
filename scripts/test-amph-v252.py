from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source'
old='amph-051';id=old+'-v252';ids={old,id,'amph-071','amph-077'}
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
def score(p,value):p.locator('#feedback').wait_for();assert value in p.locator('#feedback').inner_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=(sys.argv[2] if len(sys.argv)>2 else '/tmp/chromium'),args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(10000);station(p,id)
   body=p.locator('#answerCard').inner_text();assert 'достаточно рода' in body and 'не три ракурса одной тушки' in body and 'Хэйлунцзяне' in body and 'Rana dybowskii' not in body
   assert p.locator('#views [data-view]').count()==3
   p.locator('#views [data-view]').nth(2).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth===2120&&im.style.visibility==='visible'})()");p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#animalAnswer').fill('Rana');p.reload();p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled");assert p.locator('#animalAnswer').input_value()=='Rana'
   p.locator('#submitAnswer').click();score(p,'1/1');fb=p.locator('#feedback').inner_text();assert 'голеностопа при вытягивании' in fb and 'фенотипическая самка' in fb and 'не доказательство идентичности приморских особей' in fb;assert p.locator('#feedback .source-list').is_visible();assert state(p)['history'][0]['taskId']==id
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#menuBtn').click();p.locator('button[data-start="amphibian"][data-mode="exam"]').click();p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled");st=state(p);assert id not in st['session']['queue'] and old not in st['session']['queue']
   p.locator('#menuBtn').click();st=state(p);st['session'].update(dict(queue=[old],index=0,drafts={old:{'animal':'Rana'}},attempts={},deadline=1,finished=False))
   p.evaluate('([k,s])=>localStorage.setItem(k,JSON.stringify(s))',[key,st]);p.goto('http://qa.test/zoology');p.locator('#results').wait_for();st=state(p);assert st['session']['finished'] and st['history'][0]['taskId']==old and st['history'][0]['score']==1
   p.reload();p.wait_for_function("!document.querySelector('#home').hidden");st=state(p);assert sum(a['taskId']==old for a in st['history'])==1 and len(st['history'])==2
   p.goto('http://qa.test/zoology?fixture=history#attempt-'+st['history'][0]['id']);score(p,'1/1');assert 'Архивная станция' in p.locator('#feedback').inner_text()
   assert not err,err;print(w,': real high-resolution ventral image + zoom, separate individuals scope without answer leak, resume draft, genus grading and specific source explanation, new study-only excluded from exams, exact old timed history, no overflow')
   c.close()
 finally:b.close()
