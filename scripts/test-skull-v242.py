from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1];s=root/'source';id='skull-kuz-91-v242';db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in {id,'skull-kuz-91','skull-kuz-90'}]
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
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(10000);p.goto('http://qa.test/zoology#'+id)
   p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
   text=p.locator('#station').inner_text();assert 'естественной местной фауны Пакистана' in text and 'Читрал' in text;assert 'Nesokia' not in text and 'пластинчатозубая' not in text.lower()
   assert p.locator('#views [data-view]').count()==7
   for i in range(7):
    p.locator('#views [data-view]').nth(i).click();p.wait_for_function("(()=>{const im=document.querySelector('#specimenPhoto');return im.complete&&im.naturalWidth>0&&im.style.visibility==='visible'})()")
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   p.locator('#fullScreen').click();p.wait_for_function("document.querySelector('#photoDialog').open");p.locator('#zoomIn').click();p.keyboard.press('Escape');p.wait_for_function("!document.querySelector('#photoDialog').open")
   p.locator('#animalAnswer').fill('Nesokia indica')
   for e,v in zip(p.locator('[data-tooth]').all(),[1,0,0,3,1,0,0,3]):e.fill(str(v))
   p.locator('[data-field="diet"]').select_option('Растительноядное');p.locator('#submitAnswer').click();p.locator('#feedback').wait_for();assert '10/10' in p.locator('#feedback').inner_text();assert 'Nesokia bunnii' in p.locator('#feedback').inner_text();assert 'не гарантирован' in p.locator('#feedback').inner_text();assert p.locator('#feedback .source-list').is_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not err,err
   print(w,': native scope visible, species blind, all 7 true views, magnification, exact 10/10 and geographical limits after answer, no overflow.')
   c.close()
 finally:b.close()
