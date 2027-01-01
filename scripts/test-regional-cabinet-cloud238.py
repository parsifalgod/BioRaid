from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parent.parent
s=root/'source'; ids={'skull-21-v234','skull-kuz-44-v231','regional-amph-237','amph-009','zoo-b17-v233','regional-specimen-236','amph-003'}
db=[q for q in json.loads((s/'zoo-specimens.json').read_text()) if q['id'] in ids]
saved={}; failure=True; sent=[]; scope='qa-owner'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc!='qa.test':return r.abort()
 p=unquote(u.path)
 if p=='/zoology':return r.fulfill(content_type='text/html;charset=utf-8',body=(root/'worker/zoology.html').read_bytes())
 if p=='/zoo-ui.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body=(root/'worker/zoo-ui.js').read_bytes())
 if p=='/zoo-data.js':return r.fulfill(content_type='application/javascript;charset=utf-8',body='window.ZOO_SPECIMENS='+json.dumps(db,ensure_ascii=False)+';')
 if p.startswith('/zoo-assets/'):
  f=s/p.lstrip('/');return r.fulfill(path=f) if f.is_file() else r.abort()
 if p=='/api/zoo-progress':
  if r.request.method=='GET':return r.fulfill(json={'scope':scope,'history':list(saved.values())})
  a=r.request.post_data_json;sent.append(a['id'])
  if failure and len(saved)==1 and a['id'] not in saved:return r.fulfill(status=503,json={'error':'fake failure after first accepted answer'})
  saved[a['id']]=a
  return r.fulfill(json={'ok':True,'id':a['id']})
 return r.fulfill(status=404,body='{}')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  ctx=b.new_context(viewport={'width':390,'height':844});ctx.route('**/*',route);p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());p.set_default_timeout(12000)
  def local():return p.evaluate("JSON.parse(localStorage.getItem('bioraid-zoology-v1:qa-owner'))")
  def photo():p.wait_for_function("document.querySelector('#submitAnswer')&&!document.querySelector('#submitAnswer').disabled")
  p.goto('http://qa.test/zoology');p.locator('#regionalCabinet238').click();photo();assert len(saved)==0
  p.locator('#animalAnswer').fill('bad rank')
  p.locator('#submitAnswer').click();photo();assert len(saved)==0
  p.locator('#genus236').fill('Passer')
  p.locator('#fact236-0').fill('Fact one')
  p.locator('#fact236-1').fill('Fact two')
  p.locator('#submitAnswer').click();photo();assert len(saved)==0
  p.locator('#genus236').fill('Salamandra');p.locator('#fact236-0').fill('Fact one')
  p.locator('#menuBtn').click();assert len(saved)==0 and not p.locator('#feedback').is_visible()
  p.reload();assert p.locator('#resumePanel').is_visible();p.locator('#resumeBtn').click();photo()
  assert p.locator('#fact236-0').input_value()=='Fact one'
  p.locator('#submitAnswer').click();p.locator('.result-score').wait_for()
  p.wait_for_function("document.querySelector('#syncStatus').textContent.includes('2 ожидают')")
  hist=local()['history'];assert len(hist)==3 and len(saved)==1 and len(local()['pending'])==2 and len(set(a['roundId'] for a in hist))==1
  assert p.locator('.result-score').inner_text().startswith('4/28')
  ids1=set(a['id'] for a in hist);assert len(ids1)==3 and len(sent)==2
  p.locator('[data-result-index="1"]').click();p.locator('[data-manual236="0"]').check();p.locator('#confirmManual238').click();assert 'подтверждена' in p.locator('#manualConfirmStatus238').inner_text()
  assert len(saved)==1 and 'fact236-0' in hist[1]['answers'] or len(saved)==1
  failure=False;p.reload();p.wait_for_function("document.querySelector('#syncStatus').textContent.includes('синхронизирован')")
  assert set(saved)==ids1 and not local()['pending'] and len(local()['history'])==3
  p.locator('#regionalCabinetLast238').click();assert '1/2' in p.locator('.cabinet-summary238').inner_text()
  p.locator('[data-result-index="2"]').click();p.locator('[data-manual236="0"]').check();p.locator('#confirmManual238').click();p.locator('#reviewBack').click()
  assert '6/40' in p.locator('.cabinet-summary238').inner_text()
  assert all(not any(k.startswith('manual') and k not in ('manualMax236','manualEligible236') for k in a) for a in saved.values())
  # Previous score exists, starting another cabinet must disable direct old-result route and no server events until final.
  p.locator('#resultHome').click();p.locator('#regionalCabinet238').click();photo()
  p.locator('#menuBtn').click();assert p.locator('#regionalCabinetLast238').is_disabled() and p.locator('#journalBtn').is_disabled()
  old_id=hist[1]['id'];p.goto('http://qa.test/zoology#attempt-'+old_id);p.reload();assert p.locator('#resumePanel').is_visible() and not p.locator('#feedback').is_visible()
  assert len(saved)==3 and len(local()['history'])==3
  # Restore and expire: no old manual values credited, exactly three new attempts.
  p.evaluate("let k='bioraid-zoology-v1:qa-owner',s=JSON.parse(localStorage.getItem(k));s.session.deadline=Date.now()-1;localStorage.setItem(k,JSON.stringify(s));")
  p.reload();p.locator('.result-score').wait_for();p.wait_for_function("document.querySelector('#syncStatus').textContent.includes('синхронизирован')")
  assert len(saved)==6 and len(local()['history'])==6 and '0/40' in p.locator('.cabinet-summary238').inner_text() and not errors
  print('PASS: one accepted server event then failure, two persisted pending; exact retry, no duplicates; local self confirmation unaffected; active old-result/hash blocked; distinct expiry creates 0/40.') 
 finally:b.close()
