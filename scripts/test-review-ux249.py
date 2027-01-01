"""Actual mixed-score visual/matching case; review index/focus, retry and saved history."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,argparse
import tempfile
ROOT=Path(__file__).resolve().parents[1]
H=Path(tempfile.mkdtemp(prefix="bioraid-review-qa-"))
parser=argparse.ArgumentParser();parser.add_argument('checkout',type=Path,nargs='?',default=ROOT);parser.add_argument('--assets',type=Path,default=ROOT/'source');args=parser.parse_args()
P=args.assets.resolve()
s=(args.checkout/'source/base.html').read_text().replace("<script>\n'use strict';",'<script>window.BRKey="qa-review";window.QAEvents=[];window.brRecord=e=>{QAEvents.push(e);return true;};</script>'+"<script>\n'use strict';",1)
q=next(t for t in json.JSONDecoder().raw_decode(s.split('const data22=',1)[1])[0]['tasks'] if t['id']=='anregion246-wood-key')
id=q['id']
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,w,h in [('small',320,700),('mobile',390,844),('desktop',1366,768)]:
  c=b.new_context(viewport={'width':w,'height':h});errors=[];external=[];posts=[]
  def route(r):
   u=urlparse(r.request.url)
   if u.netloc!='localhost':external.append(u.geturl());return r.abort()
   if r.request.method=='POST':posts.append(u.path);return r.fulfill(status=403,body='{}')
   if u.path=='/game':return r.fulfill(body=s,content_type='text/html;charset=utf-8')
   f=P/u.path.lstrip('/')
   return r.fulfill(path=f) if f.is_file() else r.fulfill(status=404,body='')
  c.route('**/*',route);p=c.new_page();p.on('pageerror',lambda e: errors.append(str(e)));p.set_default_timeout(12000);p.goto('http://localhost/game#case-'+id,wait_until='domcontentloaded');form=p.locator('#zSolve');form.wait_for();fields=form.locator('.zField');assert fields.count()==8
  p.wait_for_function("document.querySelector('.zCase figure img')?.naturalWidth===1250")
  def pairs(i,answers):
   rows=fields.nth(i).locator('.matchRow79')
   for j,k in enumerate(answers):
    r=rows.nth(j)
    if r.locator('select').count():r.locator('select').select_option(str(k))
    else:r.locator('input[value="'+str(k)+'"]').check()
  def tf(answers):
   for j,k in enumerate(answers):form.locator('input[name="tf7-'+str(j)+'"][value="'+str(k)+'"]').check()
  def point(i,coord):
   for j in [0,1]:fields.nth(i).locator('[data-point-axis="'+str(j)+'"]').fill(format(coord[j],"g"))
  pairs(0,[1,1,1]);pairs(4,q['fields'][4]['answer']);p.locator('#zInp3').fill('230');p.locator('#zInp5').fill('9')
  fields.nth(6).locator('input[type="radio"][value="1"]').check();tf([1,1,1,0,0]);point(1,[0,0]);point(2,[0,0])
  p.locator('#zSolve button[type=submit]').click();response=p.locator('#zResponse');response.locator('.partial22').wait_for()
  image=p.locator('.zCase figure.photo28 img').first;assert image.is_hidden()
  assert response.locator('.partial22').inner_text().startswith('Части решения: 2 / 8')
  assert p.evaluate("QAEvents.length===1&&QAEvents[0].partsCorrect===2&&QAEvents[0].partsTotal===8&&QAEvents[0].correct===false")
  bad=[0,1,2,5,6,7];assert response.locator('.partReview249 button').count()==len(bad)
  assert response.locator('.partFix28 [data-st^="jump-part:"]').count()==len(bad)
  assert response.locator('.allProblems249:not([open])').count()==1
  assert p.locator('[data-field-review73]:not([open])').count()==len(bad)
  assert p.locator('.rowOk19').count()==7 and p.locator('.rowBad19').count()==4
  assert p.evaluate('!work22.assist?.solution&&!studioState.done[case22.id]')
  index=response.locator('.reviewIndex249');rect=index.evaluate('(n)=>n.getBoundingClientRect().toJSON()');first=response.locator('.partReview249 [data-st="jump-review:0"]').evaluate('(n)=>n.getBoundingClientRect().toJSON()')
  assert first['top']>=0 and first['bottom']<=h and first['height']>=44 and rect['height']<560,(rect,first)
  assert p.evaluate('document.documentElement.scrollWidth')<=w+1
  p.screenshot(path=str(H/(name+'-after-submit-after.png')))
  def jump_review(i):
   btn=response.locator('.partReview249 [data-st="jump-review:'+str(i)+'"]');btn.click()
   summary=fields.nth(i).locator('[data-field-review73] > summary');summary.wait_for();r=summary.evaluate('(n)=>n.getBoundingClientRect().toJSON()');nav=p.locator('#partNav28').evaluate('(n)=>n.getBoundingClientRect().toJSON()')
   assert r['top']>=nav['bottom']-1 and r['bottom']<=h and r['height']>=44,(i,r,nav)
   assert summary.evaluate('(n)=>document.activeElement===n')
   return summary
  # Restore every individual explanation without revealing the whole key.
  for i in bad:
   summary=jump_review(i);detail=fields.nth(i).locator('[data-field-review73]')
   assert not detail.evaluate('(el)=>el.open')
   if i==0:assert p.evaluate('!work22.assist?.solution')
   p.keyboard.press('Enter');assert detail.evaluate('(el)=>el.open')
   assert 'Ответ:' in detail.inner_text() and q['fields'][i]['explanation'][:45] in detail.inner_text()
   assert p.evaluate('work22.assist.solution===true&&studioState.attempts[case22.id]===1&&!studioState.done[case22.id]')
   assert p.locator('[data-field-review73][open]').count()==1 and image.is_hidden()
   if i==0:
    p.screenshot(path=str(H/(name+'-field-review-after.png')))
    # Photo zoom remains available from same non-point field.
    btn=fields.nth(i).locator('[data-zoom-casephoto]');btn.click();zoom=p.locator('#visualZoom31');zoom.wait_for();p.keyboard.press('Escape');assert zoom.is_hidden() and btn.evaluate('(n)=>document.activeElement===n')
   if i==1:
    area=detail.locator('details');assert area.count()==1;area.locator('summary').click();assert area.evaluate('(n)=>n.open')
   summary.click();assert not detail.evaluate('(el)=>el.open')
  # Optional full diagnostic has exact six original messages, nothing silently removed.
  allmsg=response.locator('.allProblems249');allmsg.locator('summary').click();assert allmsg.locator('li').count()==len(bad)
  allmsg.locator('summary').click()
  # Existing journal click is unchanged. Current draft, mixed score, previous row
  # feedback and collapsed photo restored; no duplicate event/attempt.
  p.locator('.zCase [data-bx="to:journal"]').click();item=p.locator('#rows28 [data-bx="to:case-'+id+'"]');item.wait_for()
  assert 'Попыток 1' in item.inner_text() and 'Ошибок 1' in item.inner_text();item.click();form.wait_for()
  assert image.is_hidden() and response.locator('.partial22').inner_text().startswith('Последняя проверка: 2 / 8')
  assert p.locator('[data-field-review73]:not([open])').count()==len(bad)
  assert p.evaluate('QAEvents.length===1&&studioState.attempts[case22.id]===1&&!journal28[case22.id].fixed')
  jump_review(0)
  # Edit an incorrect matching field: stale review cannot expose key for changed draft.
  pairs(0,q['fields'][0]['answer'])
  assert fields.nth(0).locator('[data-field-review73]').count()==0
  response.locator('.partReview249 [data-st="jump-review:0"]').click()
  assert fields.nth(0).evaluate('(n)=>document.activeElement===n') and 'проверь' in p.locator('#toast').inner_text().lower()
  assert p.evaluate('studioState.attempts[case22.id]===1&&!studioState.done[case22.id]')
  p.locator('#zSolve button[type=submit]').click();assert response.locator('.partial22').inner_text().startswith('Части решения: 3 / 8')
  assert response.locator('.partReview249 [data-st="jump-review:0"]').count()==0 and response.locator('.partReview249 button').count()==5
  assert p.evaluate('QAEvents.length===2&&QAEvents[1].partsCorrect===3&&studioState.attempts[case22.id]===2&&!journal28[case22.id].fixed')
  # Correct remaining fields using verified source keys; full score only after
  # actual retry, not key reveal, focus, journal view, or draft edit.
  for i in (1,2):
   poly=q['fields'][i]['regions'][0];point(i,[round(sum(x[j] for x in poly)/len(poly),1) for j in (0,1)])
  p.locator('#zInp5').fill('5');fields.nth(6).locator('input[type="radio"][value="0"]').check();tf(q['fields'][7]['answer'])
  p.locator('#zSolve button[type=submit]').click()
  assert 'Зачтено' in response.inner_text()
  assert p.evaluate('QAEvents.length===3&&QAEvents[2].partsCorrect===8&&QAEvents[2].correct===true&&studioState.attempts[case22.id]===3&&studioState.done[case22.id]===true&&journal28[case22.id].fixed&&journal28[case22.id].errors===2')
  p.locator('.zCase [data-bx="to:journal"]').click();item=p.locator('#rows28 [data-bx="to:case-'+id+'"]');item.wait_for();assert 'fixed28' in item.get_attribute('class') and 'Попыток 3' in item.inner_text()
  # Reload genuine local save, still fixed in history.
  p.reload(wait_until='domcontentloaded');item.wait_for();assert 'fixed28' in item.get_attribute('class') and 'Попыток 3' in item.inner_text()
  assert p.evaluate('studioState.attempts["'+id+'"]===3&&studioState.done["'+id+'"]===true&&journal28["'+id+'"].fixed')
  assert not errors and not posts and not external,(errors,posts,external[:5])
  print(name,'feedback compact height',round(rect['height']),'first review',round(first['top']),round(first['bottom']),'all six exact explanations accessible, key only explicit; 2/8→3/8→8/8, history fixed after retry and reload, photo/zoom focus intact',flush=True)
  c.close()
 b.close()
