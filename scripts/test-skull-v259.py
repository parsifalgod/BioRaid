from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve();s=root/'source';id='skull-01';db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in {id,'skull-kuz-28'}];spec=next(q for q in db if q['id']==id)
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
def ready(p):p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else '/tmp/chromium',args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(10000);p.goto('http://qa.test/zoology#'+id);ready(p)
   note=p.locator('#answerCard').inner_text();assert 'отдельный музейный экземпляр' in note and 'а не только число видимых зубов' in note;assert not any(x in note.lower() for x in ['горностай','mustela','8778'])
   assert p.locator('#views [data-view]').count()==3
   for i in range(3):
    p.locator('#views [data-view]').nth(i).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
   p.wait_for_function("document.querySelector('#specimenPhoto').naturalWidth===1030&&document.querySelector('#specimenPhoto').naturalHeight===303");assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   p.locator('#animalAnswer').fill('куньи');p.reload();ready(p);assert p.locator('#animalAnswer').input_value()=='куньи'
   for i,v in enumerate([3,1,3,1,3,1,3,2]):p.locator('#tooth-'+str(i)).fill(str(v))
   p.locator('#dietAnswer').select_option('Хищное');p.locator('#submitAnswer').click();p.locator('#feedback').wait_for();assert '10/10' in p.locator('#feedback').inner_text();assert 'ZMA.MAM.8778.a' in p.locator('#feedback').inner_text() and 'не выдаём изображение за подтверждённый индивидуальный подсчёт' in p.locator('#feedback').inner_text();s0=state(p);assert s0['history'][0]['taskId']==id and s0['history'][0]['score']==10 and s0['history'][0]['answers']['animal']=='куньи'
   p.goto('http://qa.test/zoology#attempt-'+s0['history'][0]['id']);p.reload();p.locator('#feedback').wait_for();assert '10/10' in p.locator('#feedback [role=status]').inner_text();assert state(p)['history'][0]['id']==s0['history'][0]['id']
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1') and not err,err
   if len(sys.argv)>3:p.screenshot(path=str(Path(sys.argv[3])/f'zoom-review-{w}.png'))
   print(w,': three real views, new native dental crop zoom, blind no key, draft reload, family accepted10/10, exact same-ID history restored; no overflow/errors.',flush=True);c.close()
 finally:b.close()
