"""Actual integrated mobile and desktop workflow, with disposable local data and third case optional."""
from pathlib import Path
import base64,json
from playwright.sync_api import sync_playwright
import tempfile,sys
repo=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parent.parent
d=Path(tempfile.mkdtemp(prefix='bioraid-phys240-'));(d/'fixture').mkdir()
img=''.join('<script type="application/octet-stream" id="br-photo-'+k+'">'+base64.b64encode((repo/'source/histo'/(k+'.jpg')).read_bytes()).decode()+'</script>' for k in ('h4270','h4272','h4273'))
base=(repo/'source/base.html').read_text();i=base.index('const data22=')+len('const data22=');j=base.index(';\n',i);data=json.loads(base[i:j]);data['tasks']=[q for q in data['tasks'] if q['id']!='human-region240-retinal-flow'];two=base[:i]+json.dumps(data,ensure_ascii=False,separators=(',',':'))+base[j:]
for name,source in [('complete',base),('two',two)]:
 (d/'fixture'/f'{name}.html').write_text(source.replace('</head>',img+'</head>',1))
key='bioraid-phys-regional-cabinet-v1'
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for size in [(390,844),(1366,768)]:
  c=b.new_context(viewport=dict(width=size[0],height=size[1]));pg=c.new_page();pg.set_default_timeout(12000);errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.route('http://**/*',lambda r:r.abort());pg.route('https://**/*',lambda r:r.abort())
  pg.goto((d/'fixture/complete.html').as_uri()+'#studio',wait_until='domcontentloaded')
  pg.get_by_role('button',name='Кабинет РЭ · ФЧЖ · 45 мин').click();root=pg.locator('#physRegional240');root.wait_for()
  assert root.locator('.pc240-step').count()==3 and root.locator('.pc240-step [data-phys-go]').count()==3
  assert '20' in root.locator('.pc240-rubric').inner_text() and '12' in root.locator('.pc240-rubric').inner_text()
  assert root.locator('a[href*="zadaniya-prakt.tura-10-klass-chelovek"]').count()==1
  assert root.locator('a[href*="chelovek_kriterii"]').count()==0 and root.locator('a[href*="oajTmj8jwLDZQ4c"]').count()==0
  assert pg.evaluate('document.documentElement.scrollWidth')<=size[0]+2
  # Decline reveal; then deliberate reveal/close, no navigation.
  pg.once('dialog',lambda a:a.dismiss());root.locator('[data-phys-action="key"]').click();assert root.locator('#pc240Key').is_hidden()
  pg.once('dialog',lambda a:a.accept());root.locator('[data-phys-action="key"]').click();assert root.locator('#pc240Key a').is_visible()
  root.locator('[data-phys-action="key"]').click();assert root.locator('#pc240Key').is_hidden()
  pg.once('dialog',lambda a:a.accept());root.locator('[data-phys-action="video"]').click();assert root.locator('#pc240Video a').is_visible() and 'Видео.mp4' in root.locator('#pc240Video').inner_text()
  root.locator('[data-phys-action="video"]').click();assert root.locator('#pc240Video').is_hidden()
  root.locator('[data-phys-action="timer"]').click();assert root.locator('#pc240Status').inner_text()=='Таймер идёт'
  root.locator('[data-phys-check="human-region239-agglutination"]').check()
  root.locator('[data-phys-go="human-region236-neubauer"]').last.click()
  pg.locator('#zSolve').wait_for();assert pg.locator('.pc240-strip').is_visible()
  assert pg.locator('.zCase figure img').first.evaluate('(n)=>n.complete&&n.naturalWidth>1000')
  # A genuine local practice draft, not a workflow flag or fake score.
  pg.locator('#zInp0').fill('5')
  pg.locator('.pc240-strip button').click();root.wait_for()
  assert root.locator('[data-phys-check="human-region239-agglutination"]').is_checked()
  assert root.locator('#pc240Resume [data-phys-go]').get_attribute('data-phys-go')=='human-region236-neubauer'
  pg.reload(wait_until='domcontentloaded');root.wait_for()
  assert root.locator('[data-phys-check="human-region239-agglutination"]').is_checked() and root.locator('#pc240Status').inner_text()=='Таймер идёт'
  assert root.locator('a[href*="chelovek_kriterii"]').count()==0 and root.locator('a[href*="oajTmj8jwLDZQ4c"]').count()==0
  root.locator('[data-phys-action="timer"]').click();assert root.locator('#pc240Status').inner_text()=='На паузе'
  root.locator('[data-phys-action="finish"]').click();assert root.locator('#pc240Status').inner_text()=='Занятие завершено' and root.locator('[data-phys-action="timer"]').is_disabled()
  root.locator('[data-phys-action="finish"]').click();assert not root.locator('[data-phys-action="timer"]').is_disabled()
  # reset only the workflow after capturing exact practicum + balance
  prior=pg.evaluate("()=>[JSON.stringify(studioState),balance().atp]")
  pg.once('dialog',lambda a:a.accept());root.locator('[data-phys-action="reset"]').click()
  assert prior==pg.evaluate("()=>[JSON.stringify(studioState),balance().atp]")
  assert root.locator('#pc240Clock').inner_text()=='45:00' and not root.locator('[data-phys-check="human-region239-agglutination"]').is_checked()
  # human section route and native third case, independent from wrapper-only history
  pg.goto((d/'fixture/complete.html').as_uri()+'#track-human',wait_until='domcontentloaded')
  pg.get_by_role('button',name='Открыть кабинет',exact=True).click();root.wait_for()
  root.locator('.pc240-step [data-phys-go="human-region240-retinal-flow"]').click()
  pg.locator('#zSolve').wait_for();assert pg.url.endswith('#case-human-region240-retinal-flow') and pg.locator('.pc240-strip').is_visible()
  pg.locator('.pc240-strip button').click();root.wait_for()
  root.screenshot(path=str(d/('mobile.png' if size[0]<500 else 'desktop.png')))
  assert pg.evaluate('document.documentElement.scrollWidth')<=size[0]+2
  assert not errors,errors[:5]
  print(size,'PASS actual menus, three valid cases, timer/checklist/resume after reload/return, reset preserves practicum & ATP, keys and ZIP withheld; no JS errors.',flush=True)
  c.close()
 # absent third case guard in separate disposable browser context
 c=b.new_context(viewport={'width':390,'height':844});pg=c.new_page();pg.route('http://**/*',lambda r:r.abort());pg.route('https://**/*',lambda r:r.abort())
 pg.goto((d/'fixture/two.html').as_uri()+'#human-regional',wait_until='domcontentloaded')
 root=pg.locator('#physRegional240');root.wait_for()
 assert root.locator('.pc240-step [data-phys-go]').count()==2
 assert root.locator('.pc240-step [data-phys-go="human-region240-retinal-flow"]').count()==0
 assert 'Цифровая станция пока не добавлена' in root.locator('.pc240-step').nth(2).inner_text()
 print('PASS absent third case: honest unavailable status, no broken route, two remaining authored tasks.',flush=True)
 c.close();b.close()
