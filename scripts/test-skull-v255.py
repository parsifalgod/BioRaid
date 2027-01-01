from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve();s=root/'source';id='skull-05-v255';old='skull-05-v211';db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in {id,old,'skull-05','skull-kuz-11-v246'}];spec=next(q for q in db if q['id']==id)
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
def score(p,value):p.locator('#feedback').wait_for();assert value in p.locator('#feedback').inner_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else '/tmp/chromium',args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(10000);p.goto('http://qa.test/zoology?fixture=new#'+id)
   p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
   notice=p.locator('#answerCard').inner_text();assert 'естественной фауны Нидерландов' in notice and 'Дирена' in notice and 'не обобщай' in notice;assert 'Meles meles' not in notice and 'барсук' not in notice.lower()
   assert p.locator('#views [data-view]').count()==4
   for i in range(4):
    p.locator('#views [data-view]').nth(i).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
    text=(p.locator('#photoContext').inner_text()+p.locator('#specimenPhoto').get_attribute('alt')).lower();assert 'meles' not in text and 'барсук' not in text;assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   p.locator('#animalAnswer').fill('Meles meles');p.reload();p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled");assert p.locator('#animalAnswer').input_value()=='Meles meles'
   # Fully accepted documented 34-tooth symmetric variant.
   for i,v in enumerate([3,1,3,1,3,1,3,2]):p.locator('#tooth-'+str(i)).fill(str(v))
   p.locator('#dietAnswer').select_option('Всеядное');p.locator('#submitAnswer').click();score(p,'10/10');t=p.locator('#feedback').inner_text();assert 'ZMA.MAM.23316.a' in t and 'Verkeerslachtoffer' in t and 'не эксклюзивностью этих зубов для вида во всём мире' in t;assert p.locator('#feedback .source-list').is_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert state(p)['history'][0]['taskId']==id
   p.locator('#menuBtn').click();p.locator('button[data-start="skull"][data-mode="exam"]').click();p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled");st=state(p);assert id in st['session']['queue'] and old not in st['session']['queue']
   p.locator('#menuBtn').click();st=state(p);ans={'animal':'Meles','formula':[3,1,4,1,3,1,4,2],'diet':'Всеядное'};st['session'].update(dict(queue=[old],index=0,drafts={old:ans},attempts={},deadline=1,finished=False))
   p.evaluate('([k,s])=>localStorage.setItem(k,JSON.stringify(s))',[key,st]);p.goto('http://qa.test/zoology');p.locator('#results').wait_for();st=state(p);assert st['session']['finished'] and st['history'][0]['taskId']==old and st['history'][0]['score']==10
   p.reload();p.wait_for_function("!document.querySelector('#home').hidden");st=state(p);assert sum(a['taskId']==old for a in st['history'])==1 and len(st['history'])==2
   p.goto('http://qa.test/zoology?fixture=history#attempt-'+st['history'][0]['id']);score(p,'10/10');assert 'Архивная станция' in p.locator('#feedback').inner_text();assert 'Твой ответ: Meles' in p.locator('#feedback').inner_text()
   assert not err,err;print(w,': explicit native scope, 4 real views zoom without overflow, persisted draft, accepted documented 34 teeth 10/10, old genus-only archived timeout 10/10 exactly once.')
   c.close()
 finally:b.close()
