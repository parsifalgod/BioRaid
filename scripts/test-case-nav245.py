"""Regression: real long image cases keep the same existing part navigator visible."""
from pathlib import Path
import base64,json,argparse
from playwright.sync_api import sync_playwright
import tempfile
ROOT=Path(__file__).resolve().parents[1]
H=Path(tempfile.mkdtemp(prefix="bioraid-browser-qa-"))
ap=argparse.ArgumentParser();ap.add_argument('checkout',type=Path,nargs='?',default=ROOT);ap.add_argument('--assets',type=Path,default=ROOT/'source/histo');args=ap.parse_args()
html=(args.checkout/'source/base.html').read_text()
img=''.join('<script type="application/octet-stream" id="br-photo-'+k+'">'+base64.b64encode((args.assets/(k+'.jpg')).read_bytes()).decode()+'</script>' for k in ('h4276','h4277','h4274'))
file=H/'test-case.html';file.write_text(html.replace('</head>',img+'</head>'))
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));p=ctx.new_page();p.set_default_timeout(10000);p.route('https://**/*',lambda r:r.abort());p.route('http://**/*',lambda r:r.abort());errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(file.as_uri()+'#case-realphoto242-phf1-rootcap',wait_until='domcontentloaded');p.locator('#zSolve').wait_for()
  photo=p.locator('.zCase figure.photo28').first;im=photo.locator('img')
  assert im.evaluate('(e)=>e.complete&&e.naturalWidth===1280&&e.naturalHeight===3942')
  photo.locator('[data-photo-hide]').click();assert im.is_hidden()
  nav=p.locator('#partNav28');assert nav.locator('[data-st^="jump-part:"]').count()==5
  def nav_visible():
   rect=nav.evaluate('(e)=>e.getBoundingClientRect().toJSON()')
   assert -1<=rect['top']<=10 and rect['height']<=125,rect
   assert p.evaluate('document.documentElement.scrollWidth')<=w+1
   assert nav.locator('button').evaluate_all('(xs)=>xs.every(n=>n.offsetWidth>=44&&n.offsetHeight>=44)')
   return rect
  def jump(i):
   btn=nav.locator('[data-st="jump-part:%s"]'%i);btn.click()
   rect=nav_visible()
   dest=p.locator('#zMsg%s'%i).locator('xpath=ancestor::*[contains(concat(" ",normalize-space(@class)," ")," zField ")][1]')
   assert dest.evaluate('(e)=>document.activeElement===e')
   top=dest.evaluate('(e)=>e.getBoundingClientRect().top')
   assert top>=rect['bottom']-1,(top,rect)
   return rect
  jump(2)
  dest=p.locator('#zInp2');assert dest.is_visible()
  # Jump backward directly without scrolling up thousands of pixels.
  jump(1);p.locator('#zInp1').fill('0');jump(2);p.locator('#zInp2').fill('0')
  # Photo remains accessible from each field, even when collapsed; modal close restores focus.
  btn=p.locator('#zMsg2').locator('xpath=ancestor::*[contains(concat(" ",normalize-space(@class)," ")," zField ")][1]').locator('[data-zoom-casephoto]')
  btn.click();dialog=p.locator('#visualZoom31');assert dialog.is_visible();p.keyboard.press('Escape');assert dialog.is_hidden();assert btn.evaluate('(n)=>document.activeElement===n')
  assert im.is_hidden()
  p.locator('#zSolve button[type=submit]').click();p.locator('#zResponse .bxNotice').first.wait_for()
  assert '0 / 4' in p.locator('#zResponse').inner_text();rect=nav_visible();assert im.is_hidden()
  assert nav.locator('.partBad28').count()==4
  p.locator('#zResponse [data-st="jump-part:1"]').click();rect=nav_visible();dest=p.locator('#zMsg1').locator('xpath=ancestor::*[contains(concat(" ",normalize-space(@class)," ")," zField ")][1]');assert dest.evaluate('(n)=>n.getBoundingClientRect().top')>=rect['bottom']-1
  p.screenshot(path=str(H/(name+'-after-error-jump.png')))
  # Reopened history retains old grading/working draft/photo collapse.
  p.goto(file.as_uri()+'#journal');item=p.locator('#rows28 [data-bx="to:case-realphoto242-phf1-rootcap"]');item.wait_for();item.click();p.locator('#zSolve').wait_for()
  assert p.locator('.zCase figure.photo28 img').first.is_hidden()
  assert p.locator('#zInp1').input_value()=='0' and p.locator('#zInp2').input_value()=='0'
  assert nav.locator('.partBad28').count()==4
  jump(3)
  # Another real long case with nine subfields; overflow is only inside navigator.
  p.goto(file.as_uri()+'#case-human-region241-conditioned-blink');p.locator('#zSolve').wait_for()
  assert nav.locator('[data-st^="jump-part:"]').count()==10
  jump(8);rect=nav_visible()
  if w<500:assert nav.locator('.bxRow').evaluate('(n)=>n.scrollWidth>n.clientWidth')
  jump(0);assert nav_visible()['height']<=125
  p.screenshot(path=str(H/(name+'-nine-field-nav.png')))
  assert not errs,errs
  print(name,'real h4276/h4274; sticky part controls after long jumps and wrong review, 44px, target visible, photo zoom/hidden, archived draft/history unchanged',flush=True)
  ctx.close()
 b.close()
