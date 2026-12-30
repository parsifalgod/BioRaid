"""Archived point review must be read-only even when opened in the image dialog."""
from argparse import ArgumentParser
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
import os,json,re,runpy,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ap=ArgumentParser();ap.add_argument('checkout',type=Path);ap.add_argument('--browser',default=os.getenv('CHROMIUM'))
ap.add_argument('--baseline',action='store_true');ap.add_argument('--preview-patch',action='store_true');a=ap.parse_args()
root=a.checkout.resolve();s=(root/'source/base.html').read_text()
if a.preview_patch:s=runpy.run_path(str(Path(__file__).resolve().parents[1]/'patch/apply.py'))['patched'](s)
body=s.replace("const KEY='bioraid-game-2.2',","const KEY=window.BRKey||'bioraid-game-2.2',",1).encode()
class Local(BaseHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_GET(self):
  if self.path=='/game':mime,data='text/html; charset=utf-8',body
  elif re.fullmatch(r'/histo/h[0-9]+\.jpg',self.path) and (root/'source'/self.path[1:]).is_file():
   mime,data='image/jpeg',(root/'source'/self.path[1:]).read_bytes()
  else:self.send_error(404);return
  self.send_response(200);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(len(data)));self.end_headers()
  try:self.wfile.write(data)
  except (BrokenPipeError,ConnectionResetError):pass
def run(page,origin,width):
 page.set_default_timeout(12000);page.add_init_script('window.BRKey="bioraid-archive-point-test";')
 page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
 url=origin+'/game'; key='bioraid-archive-point-test'
 page.goto(url+'#case-botphoto01',wait_until='domcontentloaded',timeout=65000)
 # Use the saved data structure of a real, local practice attempt as a fixture;
 # model a genuinely historical attempt on a subsequently retired point task.
 point=page.locator('[data-point-figure="0"]')
 point.locator('img').click(position={'x':4,'y':4})
 page.locator('#zSolve button[type=submit]').click()
 page.evaluate("""({key})=>{const state=JSON.parse(localStorage.getItem(key)),draft=state.practicum.drafts.botphoto01; if(!draft.lastSubmission)throw Error('Missing local attempt');draft.fields={0:[5,5]};draft.lastSubmission=JSON.stringify([draft.fields,draft.units,null]);state.practicum.drafts['histop02']=draft;localStorage.setItem(key,JSON.stringify(state))}""",{'key':key})
 page.goto(url+'#case-histop02',wait_until='domcontentloaded',timeout=65000);page.reload(wait_until='domcontentloaded',timeout=65000)
 point=page.locator('[data-point-figure="0"]');marker=point.locator('.pointMark31')
 expected=point.locator('..').locator('[data-point-label="0"]')
 review=point.locator('..').locator('[data-field-review73="0"]')
 assert expected.inner_text()=='Точка: 5%, 5%' and review.count()==1
 snap=page.evaluate(f'localStorage.getItem({json.dumps(key)})')
 point.locator('img').click(position={'x':18,'y':18})
 if a.baseline:
  assert expected.inner_text()!='Точка: 5%, 5%' and review.count()==0
  print(f'{width}px baseline: archived click changed marker ({expected.inner_text()}) and removed previous diagnosis.',flush=True)
  page.reload(wait_until='domcontentloaded',timeout=65000);assert review.count()==1
 else:
  assert expected.inner_text()=='Точка: 5%, 5%' and review.count()==1
 point.locator('[data-zoom31]').click();d=page.locator('#visualZoom31')
 assert d.is_visible() and d.locator('.pointMark31').is_visible()
 tools=d.locator('#zoomPointControls22')
 if a.baseline:
  assert tools.is_visible();tools.locator('[data-point-clear]').click()
  assert not d.locator('.pointMark31').is_visible() and review.count()==0
  print(f'{width}px baseline: zoom clear button also erased the displayed previous answer.',flush=True)
 else:
  assert not tools.is_visible()
  native=d.locator('[data-zoom-native]');native.click()
  d.locator('.zoomStage31 img').click(position={'x':15,'y':15});assert d.locator('.pointMark31').is_visible()
  assert d.locator('.pointMark31').evaluate('m=>[m.style.left,m.style.top]')==['5%','5%']
 page.keyboard.press('Escape');assert not d.is_visible()
 assert page.evaluate(f'localStorage.getItem({json.dumps(key)})')==snap
 if not a.baseline:
  assert expected.inner_text()=='Точка: 5%, 5%' and review.count()==1 and marker.is_visible()
  review.locator(':scope > summary').click();region=review.locator('details').filter(has_text='Показать область принятого ответа')
  region.locator('summary').click();page.wait_for_function("()=>{const i=document.querySelector('[data-field-review73=\"0\"] .pointSolution31 img');return i?.complete&&i.naturalWidth>0}")
  region.locator('[data-zoom31]').click();assert d.locator('.zoomStage31 svg polygon').count()>0
  page.keyboard.press('Escape')
  print(f'{width}px: old point and diagnosis unchanged by clicks, archived image/accepted contour zoom still works, storage preserved.',flush=True)
  # A genuinely previously started control still uses its historical key and must stay editable.
  page.evaluate('''({key})=>{const state=JSON.parse(localStorage.getItem(key));state.practicum.exam28={tfBank95:true,tfBank98:true,chemAlias18:true,sessionId:'old-exam-fixture',ids:['histop02'],drafts:{},saved:{},flagged:{},track:'histo',level:'all',goalMin:0,startedAt:Date.now()};localStorage.setItem(key,JSON.stringify(state))}''',{'key':key})
  page.goto(url+'#examcase-histop02',wait_until='domcontentloaded',timeout=65000);page.reload(wait_until='domcontentloaded',timeout=65000)
  point.locator('[data-zoom31]').click();assert tools.is_visible() and d.locator('[data-point-i]').count()==2
  d.locator('.zoomStage31 img').click(position={'x':23,'y':27});assert d.locator('.pointMark31').is_visible()
  page.keyboard.press('Escape')
  old=json.loads(snap)['practicum']['drafts']['histop02']
  now=json.loads(page.evaluate(f'localStorage.getItem({json.dumps(key)})'))['practicum']
  assert now['drafts']['histop02']==old and now['exam28']['drafts']['histop02']['fields']['0'] is not None
  print(f'{width}px: a previously started control on the old version can still edit its own draft only.',flush=True)
with ThreadingHTTPServer(('127.0.0.1',0),Local) as srv,sync_playwright() as pw:
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 b=pw.chromium.launch(executable_path=a.browser,args=['--disable-gpu','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   ctx=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
   try:run(ctx.new_page(),f'http://127.0.0.1:{srv.server_port}',w)
   finally:ctx.close()
 finally:b.close();srv.shutdown()
