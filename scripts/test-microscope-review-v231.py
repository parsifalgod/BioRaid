"""Browser regression: open a real practice task, submit, inspect the accepted region.
Usage: python tests/test_review.py CHECKOUT --browser /path/to/chromium [--baseline|--preview-patch].
All traffic is local and each viewport uses disposable storage. No account is involved.
"""
from argparse import ArgumentParser
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
import re,runpy,threading,os
from pathlib import Path
from playwright.sync_api import sync_playwright
args=ArgumentParser()
args.add_argument('checkout',type=Path);args.add_argument('--browser',default=os.getenv('CHROMIUM'))
args.add_argument('--baseline',action='store_true');args.add_argument('--preview-patch',action='store_true')
a=args.parse_args(); root=a.checkout.resolve(); html=(root/'source/base.html').read_text()
if a.preview_patch: html=runpy.run_path(str(Path(__file__).resolve().parents[1]/'patch/apply.py'))['patched'](html)
body=html.encode()
class Site(BaseHTTPRequestHandler):
 def log_message(self,*a): pass
 def do_GET(self):
  if self.path=='/game': data=body;mime='text/html; charset=utf-8'
  elif re.fullmatch(r'/histo/h[0-9]+\.jpg',self.path) and (root/'source'/self.path[1:]).is_file():
   data=(root/'source'/self.path[1:]).read_bytes();mime='image/jpeg'
  else:self.send_error(404);return
  self.send_response(200);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
def run(page,origin,width):
 page.set_default_timeout(12000)
 page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
 page.add_init_script('window.BRKey="bioraid-isolated-qa";')
 page.goto(origin+'/game#case-botphoto01',wait_until='domcontentloaded',timeout=65000)
 point=page.locator('[data-point-figure="0"]')
 point.locator('[data-zoom31]').click()
 d=page.locator('#visualZoom31')
 native=d.locator('[data-zoom-native]')
 assert d.is_visible() and native.is_visible()!=a.baseline, 'Original microscopic point field has no native 1:1 control in v229'
 if not a.baseline:
  native.click()
  # Editable station uses the same native-resolution image but retains its point tools.
  assert d.locator('[data-point-i]').count()==2
 d.locator('.zoomStage31 img').click(position={'x':4,'y':4})
 assert 'Точка: ' in point.locator('..').locator('[data-point-label="0"]').inner_text()
 d.locator('[data-zoom-close]').click()
 assert not page.locator('#zSolve [data-point-solution-view]').count()
 page.locator('#zSolve button[type=submit]').click()
 rev=page.locator('[data-field-review73="0"]')
 rev.locator(':scope > summary').click()
 roi=rev.locator('details').filter(has_text='Показать область принятого ответа')
 roi.locator('summary').click()
 img=roi.locator('.pointSolution31 img')
 img.wait_for(state='visible')
 img.evaluate('(i)=>i.decode()')
 svg=roi.locator('.pointSolution31 svg')
 before=svg.locator('polygon').first.get_attribute('points'); assert before.startswith('61.5,41.5 ')
 def roi_size(svg):return svg.locator('polygon').first.evaluate('p=>[p.getBBox().width*p.getScreenCTM().a,p.getBBox().height*p.getScreenCTM().d]')
 area=roi_size(svg);box=img.bounding_box()
 print(f'{width}px: inline image width {box["width"]:.1f}px; accepted region {area[0]:.1f}×{area[1]:.1f}px.',flush=True)
 def snapshot(): return page.evaluate('JSON.stringify(Object.entries(localStorage))')
 snap=snapshot();assert snap!='[]'
 btn=roi.locator('[data-zoom31]')
 if a.baseline: assert not btn.count();return
 btn.click();assert d.is_visible()
 native.click();stage=d.locator('.zoomStage31')
 pic=stage.locator('img');poly=stage.locator('svg polygon').first
 assert poly.get_attribute('points')==before
 big=roi_size(stage.locator('svg')); screen=pic.bounding_box(); overlay=stage.locator('svg').bounding_box()
 assert abs(screen['width']-1280)<1 and abs(screen['height']-722)<1
 assert all(abs(screen[k]-overlay[k])<1 for k in ('x','y','width','height'))
 assert abs(big[0]-1280*(63-60.8)/100)<1
 stage.locator('img').click(position={'x':15,'y':15});assert not d.locator('[data-point-i]').count()
 page.keyboard.press('Escape');assert not d.is_visible()
 assert btn.evaluate('(b)=>document.activeElement===b') and snapshot()==snap
 d.locator('.zoomStage31 svg').wait_for(state='detached')
 roi.locator(':scope > summary').click();assert not btn.is_visible()
 roi.locator(':scope > summary').click();assert btn.is_visible()
 # Both the per-field diagnosis and the full solution must render the same read-only action.
 full=page.locator('#zResponse details.explain26')
 full.locator(':scope > summary').click()
 general=full.locator('details').filter(has_text='Показать область принятого ответа').last
 general.locator(':scope > summary').click()
 general.locator('[data-zoom31]').click()
 assert stage.locator('svg polygon').count()>0
 d.locator('[data-zoom-close]').click()
 print(f'{width}px: 1:1 overlay at {big[0]:.1f}×{big[1]:.1f}px, no answer change, focus restored; full review also zooms.',flush=True)
with ThreadingHTTPServer(('127.0.0.1',0),Site) as srv,sync_playwright() as pw:
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 b=pw.chromium.launch(executable_path=a.browser,args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   ctx=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
   try:run(ctx.new_page(),f'http://127.0.0.1:{srv.server_port}',w)
   finally:ctx.close()
 finally:b.close();srv.shutdown()
