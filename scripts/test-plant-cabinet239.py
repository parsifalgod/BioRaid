"""Actual integrated app on desktop/mobile, disposable offline HTML using the two licensed plates."""
import argparse,base64,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('checkout',type=Path,nargs='?',default=here.parent);ap.add_argument('--assets',type=Path,default=here.parent/'source/histo');args=ap.parse_args()
html=(args.checkout/'source/base.html').read_text()
img=''.join('<script type="application/octet-stream" id="br-photo-'+k+'">'+base64.b64encode((args.assets/(k+'.jpg')).read_bytes()).decode()+'</script>' for k in ('h4269','h4271'))
path=Path('/tmp/plant-cabinet239-browser-test.html');path.write_text(html.replace('</head>',img+'</head>'))
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(10000);errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  pg.goto(path.as_uri()+'#plantlab',wait_until='domcontentloaded',timeout=30000)
  pg.locator('.pr239-launch button').click()
  pg.locator('.pr239-year').first.wait_for();assert pg.locator('.pr239-year').count()==2
  pg.locator('.pr239-year button').first.click();pg.locator('#pr239').wait_for()
  assert pg.url.endswith('#plant-regional-2025-26');assert '45:00'==pg.locator('#pr239Clock').inner_text()
  assert [x.split('\n')[0] for x in pg.locator('.pr239-rubric div').all_inner_texts()]==['10','4','14','12']
  assert pg.locator('.pr239-key a').is_hidden() and pg.locator('.pr239-question-box').get_attribute('open') is None
  pg.locator('[data-pr-action="timer"]').click();pg.wait_for_timeout(1200)
  pg.locator('button[data-pr-go="drawing"]').first.click();pg.locator('#rg235Review').wait_for(state='attached')
  assert pg.locator('.pr239-strip').is_visible();assert pg.locator('#rg235Review').is_hidden()
  assert pg.locator('figure img').first.evaluate('(n)=>n.naturalWidth===1280')
  # Drawing native review explicit and persisted; no automatic game credit.
  pg.locator('#rg235Paper').click();pg.locator('#rg235Review').wait_for();pg.locator('[data-rg235="1"]').select_option('1')
  pg.locator('.pr239-strip button').click();pg.locator('#pr239').wait_for();assert pg.locator('#pr239Clock').inner_text()!='45:00' 
  pg.locator('[data-pr-action="timer"]').click();t=pg.locator('#pr239Clock').inner_text();pg.locator('[data-pr-check="drawing"]').check()
  pg.locator('.pr239-step button[data-pr-go="labels"]').click();pg.locator('#zSolve').wait_for();assert pg.locator('.pr239-strip').is_visible()
  pg.locator('.pr239-strip button').click();pg.locator('[data-pr-check="labels"]').check()
  pg.reload(wait_until='domcontentloaded');assert pg.locator('#pr239Clock').inner_text()==t;assert pg.locator('[data-pr-check="drawing"]').is_checked() and pg.locator('[data-pr-check="labels"]').is_checked()
  assert pg.locator('.pr239-resume button').is_visible()
  pg.locator('.pr239-question-box>summary').click();assert pg.locator('[data-pr-q]').count()==21 and not pg.locator('.pr239-subscore').count()
  keys=[['В'],['Г'],['А'],['Н','Н','В','В','В'],['В','В','В','Н','Н'],['Ж','В','','А','З','Г','Д, Е','Б']]
  pg.evaluate("""keys=>{for(const el of document.querySelectorAll('[data-pr-q]')){el.value=keys[+el.dataset.prQ][+el.dataset.prI];el.dispatchEvent(new Event('change',{bubbles:true}));}}""",keys)
  pg.reload(wait_until='domcontentloaded');pg.locator('.pr239-question-box>summary').click();assert pg.locator('[data-pr-q="5"][data-pr-i="6"]').input_value()=='Д, Е'
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-pr-action="check"]').click()
  assert '12 / 12' in pg.locator('.pr239-subscore').inner_text() and pg.locator('[data-pr-check="questions"]').is_checked()
  pg.locator('.pr239-question-box').screenshot(path=str(Path('/tmp')/('plant-cabinet239-'+name+'-questions.png')))
  pg.locator('[data-pr-action="retry"]').click();assert not pg.locator('.pr239-subscore').count()
  pg.locator('.pr239-key>summary').click();assert pg.locator('.pr239-key a').is_visible()
  # Reset only the local workflow, not underlying drawing draft / task progress history.
  prior=pg.evaluate("Object.values(localStorage).map(x=>{try{return JSON.parse(x)}catch{return null}}).find(x=>x?.practicum?.drafts?.['region-drawing235-spruce'])?.practicum")
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-pr-action="reset"]').click()
  after=pg.evaluate("Object.values(localStorage).map(x=>{try{return JSON.parse(x)}catch{return null}}).find(x=>x?.practicum?.drafts?.['region-drawing235-spruce'])?.practicum")
  assert prior==after and pg.locator('#pr239Clock').inner_text()=='45:00'
  assert not pg.locator('[data-pr-check="drawing"]').is_checked()
  pg.goto(path.as_uri()+'#plant-regional-2024-25',wait_until='domcontentloaded')
  pg.locator('#pr239').wait_for();assert 'тренировочный ориентир' in pg.locator('.pr239-timer').inner_text()
  assert 'Отдельной страницы проверки рисунка' in pg.locator('.pr239-step').nth(1).inner_text()
  pg.locator('.pr239-step button[data-pr-go="drawing"]').click();pg.locator('#zSolve').wait_for();assert pg.url.endswith('#case-anregion237-sorghum')
  assert pg.locator('.pr239-strip').is_visible();assert pg.locator('.zCase figure img').first.evaluate('(n)=>n.naturalWidth>1000')
  pg.locator('.pr239-strip button').click();pg.locator('.pr239-question-box>summary').click()
  keys=[['Г'],['А'],['Б'],['В','Н','Н','В','В'],['Н','В','В','В','Н'],['Б','З','Ж','А','Е','Д','Г','В']]
  pg.evaluate("""keys=>{for(const el of document.querySelectorAll('[data-pr-q]')){el.value=keys[+el.dataset.prQ][+el.dataset.prI];el.dispatchEvent(new Event('change',{bubbles:true}));}}""",keys)
  pg.once('dialog',lambda a:a.accept());pg.locator('[data-pr-action="check"]').click();assert '12 / 12' in pg.locator('.pr239-subscore').inner_text()
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1,(name,pg.evaluate('document.documentElement.scrollWidth'))
  assert not errors,errors[:5]
  print(name,'passed real menu, both years, 45-min timer, actual micrographs, native drawing and case return, exact official questions, hidden keys, local checklist/reset without history changes')
  ctx.close()
 b.close()
