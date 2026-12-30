"""Reproduce the station review via its real browser entry point, isolated offline."""
import argparse,json
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument('checkout',type=Path);ap.add_argument('--browser',default='/usr/bin/chromium')
a=ap.parse_args();root=a.checkout.resolve();s=root/'source'
db=json.loads((s/'zoo-specimens.json').read_text())
ui=(root/'worker/zoo-ui.js').read_text()
def route(r):
 u=urlparse(r.request.url)
 if u.netloc!='qa.test': return r.abort()
 p=unquote(u.path)
 if p=='/zoology':return r.fulfill(content_type='text/html;charset=utf-8',body=(root/'worker/zoology.html').read_bytes())
 if p=='/zoo-ui.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body=ui)
 if p=='/zoo-data.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body='window.ZOO_SPECIMENS='+json.dumps([q for q in db if q['id'] in {'zoo-b17-v233','amph-003'}])+';')
 if p.startswith('/zoo-assets/'):
  f=s/p.lstrip('/');return r.fulfill(path=f) if f.is_file() else r.abort()
 return r.fulfill(status=404,body='{}')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.browser,args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);page=c.new_page();page.set_default_timeout(10000)
   def station(id):
    page.goto('http://qa.test/zoology#'+id)
    page.locator('#submitAnswer').wait_for()
    page.wait_for_function('document.getElementById("submitAnswer")?.disabled===false')
   station('amph-003')
   page.locator('#animalAnswer').fill('крокодил');page.locator('#submitAnswer').click()
   badge=page.locator('#feedback [role=status]')
   print(w, badge.inner_text(),flush=True)
   assert badge.inner_text()=='0/1 · неверно'
   assert 'Ошибка' in page.locator('.review-item').inner_text() and 'крокодил' in page.locator('.review-item').inner_text()
   assert not page.locator('.workstation > .viewer').is_visible()
   page.locator('#reviewPhoto').click();page.locator('#specimenPhoto').wait_for(state='visible')
   print('review image',page.locator('#specimenPhoto').bounding_box(),flush=True)
   page.keyboard.press('Escape');page.wait_for_function('!document.querySelector("#photoDialog").open')
   page.locator('#retryStation').click()
   page.locator('#animalAnswer').fill('Bufo bufo');page.locator('#submitAnswer').click()
   assert badge.inner_text()=='1/1 · верно'
   history=page.evaluate("JSON.parse(localStorage.getItem('bioraid-zoology-v1:offline')).history")
   print('saved attempts',[(e['score'],e['total']) for e in history],flush=True);assert sorted((e['score'],e['total']) for e in history)==[(0,1),(1,1)]
   # Reopen the wrong attempt via the normal journal's link.
   wrong=next(e for e in history if not e['score'])
   page.goto('http://qa.test/zoology#attempt-'+wrong['id']);page.reload()
   assert badge.inner_text()=='0/1 · неверно'
   assert not page.locator('#retryStation').count()
   # Genuine partial success: exactly the order is submitted, no other parts.
   page.on('dialog',lambda dialog:dialog.accept())
   page.goto('http://qa.test/zoology#zoo-b17-v233');page.reload()
   page.locator('#rank-order').select_option(label='Воробьинообразные — Passeriformes')
   page.locator('#submitAnswer').click()
   assert badge.inner_text()=='1/6 · частично'
   assert page.locator('#feedback .review-item.right').count()==1
   assert page.locator('#feedback .review-item.wrong').count()==5
   c.close()
 finally:b.close()
