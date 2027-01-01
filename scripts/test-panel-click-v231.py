"""Verify actual panel VI-F in a real local physiology task, using a fresh browser session."""
from argparse import ArgumentParser
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
import os,runpy,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ap=ArgumentParser();ap.add_argument('checkout',type=Path);ap.add_argument('--browser',default=os.getenv('CHROMIUM'))
ap.add_argument('--baseline',action='store_true');ap.add_argument('--preview-patch',action='store_true');a=ap.parse_args()
root=a.checkout.resolve();s=(root/'source/base.html').read_text()
if a.preview_patch:s=runpy.run_path(str(Path(__file__).resolve().parents[1]/'patch/apply.py'))['patched'](s)
body=s.encode(); jpg=(root/'source/histo/h4242.jpg').read_bytes()
class Local(BaseHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_GET(self):
  if self.path=='/game':mime,data='text/html; charset=utf-8',body
  elif self.path=='/histo/h4242.jpg':mime,data='image/jpeg',jpg
  else:self.send_error(404);return
  self.send_response(200);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
def run(page,origin,width):
 page.set_default_timeout(12000);page.add_init_script('window.BRKey="bioraid-panel-click-qa";')
 page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
 page.goto(origin+'/game#case-realphoto175-starch-cycle-quality218',wait_until='domcontentloaded',timeout=65000)
 fig=page.locator('figure.photo28').first;fig.locator('img').first.evaluate('(i)=>i.decode()')
 links=fig.locator('details.photoPanels204');links.locator('summary').click();actions=links.get_by_role('button')
 assert actions.count()==13 and actions.last.inner_text()=='VI-F'
 meta=fig.evaluate('f=>JSON.parse(f.dataset.photoPanels)')[12]
 btn=actions.last;snap=page.evaluate('JSON.stringify(Object.entries(localStorage))');btn.click()
 dlg=page.locator('#visualZoom31');assert dlg.is_visible();dlg.locator('.zoomStage31 img').evaluate('i=>i.decode()')
 controls=dlg.locator('[data-zoom-panels] button')
 last=dlg.get_by_role('button',name='Перейти к панели VI-F',exact=True)
 def position():
  return dlg.evaluate("""(d,p)=>{const s=d.querySelector('.zoomScroll31'),t=d.querySelector('.zoomStage31');return [s.scrollLeft,s.scrollTop,Math.min(Math.round(p.x*t.offsetWidth),s.scrollWidth-s.clientWidth),Math.min(Math.round(p.y*t.offsetHeight),s.scrollHeight-s.clientHeight)]}""",meta)
 if a.baseline:
  assert controls.count()==12 and last.count()==0 and position()[:2]==[0,0]
  print(f'{width}px baseline: VI-F shown inline, missing in dialog, ends at overview (0,0).',flush=True)
 else:
  assert controls.count()==13 and last.count()==1
  def check():
   x,y,tx,ty=position()
   # The final scrollbars can move the pixel anchor slightly during layout; verify that the
   # requested published panel actually fills the viewport, not merely a scroll number.
   visible=dlg.evaluate('''(d,p)=>{const s=d.querySelector('.zoomScroll31'),r=s.getBoundingClientRect(),t=d.querySelector('.zoomStage31').getBoundingClientRect(),left=r.left+s.clientLeft,top=r.top+s.clientTop,px=t.left+p.x*t.width,py=t.top+p.y*t.height,w=p.w*t.width,h=p.h*t.height;return [(Math.min(left+s.clientWidth,px+w)-Math.max(left,px))/Math.min(s.clientWidth,w),(Math.min(top+s.clientHeight,py+h)-Math.max(top,py))/Math.min(s.clientHeight,h)]}''',meta)
   assert tx>0 and ty>0 and min(visible)>.9,(x,y,tx,ty,visible)
   return x,y
  x,y=check()
  controls.first.click();assert position()[:2]!=[x,y];last.click();check()
  print(f'{width}px: inline and dialog VI-F clicks reach panel at scroll ({x},{y}); all 13 selectable.',flush=True)
 page.keyboard.press('Escape');assert not dlg.is_visible();assert btn.evaluate('b=>document.activeElement===b') and page.evaluate('JSON.stringify(Object.entries(localStorage))')==snap
with ThreadingHTTPServer(('127.0.0.1',0),Local) as srv,sync_playwright() as pw:
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 b=pw.chromium.launch(executable_path=a.browser,args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   ctx=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
   try:run(ctx.new_page(),f'http://127.0.0.1:{srv.server_port}',w)
   finally:ctx.close()
 finally:b.close();srv.shutdown()
