"""Actual 11/13-panel source images: viewport fit, edge jump, pan, keyboard/Esc/reopen."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,unquote
import json,argparse
import tempfile
R=Path(__file__).resolve().parents[1];S=R/'source';H=Path(tempfile.mkdtemp(prefix='bioraid-zoom-qa-'))
parser=argparse.ArgumentParser();parser.add_argument('checkout',type=Path,nargs='?',default=R);args=parser.parse_args()
base=(args.checkout/'source/base.html').read_text();script=base.replace("<script>\n'use strict';",'<script>window.BRKey="qa-zoom";window.QAEvents=[];window.brRecord=e=>{QAEvents.push(e);return true;};</script>'+"<script>\n'use strict';",1)
data=json.JSONDecoder().raw_decode(base.split('const data22=',1)[1])[0]['tasks'];by={q['id']:q for q in data}
cases=['realplant163-fes1','realphoto175-starch-cycle-quality218'];baseline={(r['device'],r['id']):r for r in json.loads((R/'scripts/zoom-ux253-before.json').read_text())};results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,w,h in [('small',320,700),('mobile',390,844),('desktop',1366,768)]:
  c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');errors=[];external=[];posts=[]
  def route(r):
   u=urlparse(r.request.url)
   if u.netloc!='localhost':external.append(u.geturl());return r.abort()
   if r.request.method=='POST':posts.append(u.path);return r.fulfill(status=403,body='{}')
   path=unquote(u.path)
   if path=='/game':return r.fulfill(body=script,content_type='text/html;charset=utf-8')
   f=S/path.lstrip('/')
   if path.startswith('/histo/') and f.is_file():return r.fulfill(path=f)
   return r.fulfill(status=404,body='{}')
  c.route('**/*',route);p=c.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e: errors.append(str(e)))
  for id in cases:
   q=by[id];photo=q['photo'];n=len(photo['panels']);p.goto('http://localhost/game#case-'+id,wait_until='domcontentloaded');p.locator('#zSolve').wait_for()
   fig=p.locator('.zCase figure.photo28').first;fig.wait_for();p.wait_for_function("document.querySelector('.zCase figure.photo28 img')?.naturalWidth>0")
   assert fig.locator('img').evaluate('(n)=>n.naturalWidth')==photo['width']
   btn=fig.locator('[data-zoom31]');btn.click();d=p.locator('#visualZoom31');d.wait_for()
   panels=d.locator('[data-zoom-panels] button');assert panels.count()==n and panels.all_text_contents()==[x['label'] for x in photo['panels']]
   s=d.locator('.zoomScroll31')
   def geom():
    return d.evaluate("""e=>{const s=e.querySelector('.zoomScroll31'),stage=s.querySelector('.zoomStage31'),r=n=>n.getBoundingClientRect().toJSON();return {dialog:r(e),dh:e.clientHeight,dscrollH:e.scrollHeight,dialogScroll:e.scrollTop,caption:r(e.querySelector('.zoomCaption31')),scroll:r(s),stage:r(stage),sh:s.clientHeight,sw:s.clientWidth,sScrollH:s.scrollHeight,sScrollW:s.scrollWidth,sTop:s.scrollTop,sLeft:s.scrollLeft,buttons:[...e.querySelectorAll('[data-zoom-panels] button')].map(n=>({label:n.textContent,rect:r(n)}))}}""")
   def noClip(g):
    assert g['dscrollH']<=g['dh']+1 and g['dialogScroll']==0
    assert g['scroll']['bottom']<=g['dialog']['bottom']-1 and g['caption']['bottom']<=g['dialog']['bottom']-1
    assert all(r['rect']['top']>=g['dialog']['top'] and r['rect']['bottom']<=g['dialog']['bottom'] and r['rect']['left']>=g['dialog']['left'] and r['rect']['right']<=g['dialog']['right'] and r['rect']['width']>=43.9 and r['rect']['height']>=43.9 for r in g['buttons']),g['buttons']
    assert p.evaluate('document.documentElement.scrollWidth')<=w+1
   def fit(g):
    noClip(g);assert g['sScrollW']<=g['sw']+1 and g['sScrollH']<=g['sh']+1,(g['sScrollW'],g['sw'],g['sScrollH'],g['sh']);assert g['sh']>=190 if w==320 else g['sh']>=300
   initial=geom();fit(initial)
   p.screenshot(path=str(H/(name+'-'+photo['id']+'-fit.png')))
   # Actual keyboard Tab reaches each panel jump and uses visible focus, no auto reveal.
   close=d.locator('[data-zoom-close]');assert close.evaluate('(e)=>document.activeElement===e')
   visited=[]
   for _ in range(n+10):
    p.keyboard.press('Tab')
    v=d.evaluate("(e)=>{let a=document.activeElement;return a.closest('[data-zoom-panels]')&&a.tagName==='BUTTON'?a.textContent:null}")
    if v is not None:
     visited.append(v)
     box=d.evaluate('(e)=>document.activeElement.getBoundingClientRect().toJSON()')
     assert box['top']>=initial['dialog']['top'] and box['bottom']<=initial['dialog']['bottom']
    if len(visited)==n:break
   assert visited==[x['label'] for x in photo['panels']],visited
   p.keyboard.press('Enter');jump=geom();noClip(jump)
   assert jump['sScrollH']>jump['sh'] and jump['sTop']>0
   p.screenshot(path=str(H/(name+'-'+photo['id']+'-last-panel.png')))
   # Real top-edge pointer click on first panel moves to first region, no
   # translating-away target and no accidental task answer.
   first=panels.first;box=first.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2-21
   assert first.evaluate('(e,xy)=>e.contains(document.elementFromPoint(...xy))',[x,y])
   p.mouse.click(x,y);g=geom();noClip(g);assert g['sTop']<jump['sTop']
   # Real wheel and keyboard pan inside the same scroller, not outer dialog.
   s.focus();p.keyboard.press('End');p.wait_for_timeout(120);end=geom();assert end['sTop']==end['sScrollH']-end['sh'] or end['sTop']>g['sTop']
   s.evaluate('(e)=>{e.scrollTop=0;e.scrollLeft=0}');box=s.bounding_box();p.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);p.mouse.wheel(250,300);p.wait_for_timeout(200)
   wheel=geom();noClip(wheel);assert wheel['sTop']>0 and (wheel['sScrollW']<=wheel['sw'] or wheel['sLeft']>0)
   s.evaluate('(e)=>{e.scrollTop=e.scrollHeight;e.scrollLeft=e.scrollWidth}');bottom=geom();noClip(bottom)
   assert abs(bottom['sTop']-(bottom['sScrollH']-bottom['sh']))<=2
   # Stable scrollbar gutter contributes extra reported scrollWidth; verify the
   # actual last image pixel is within the visible scroller, not blank gutter.
   assert bottom['stage']['right']<=bottom['scroll']['right']+0.5 and bottom['stage']['bottom']<=bottom['scroll']['bottom']+0.5,(name,id,bottom)
   # Native 1:1, fit, zoom, retained view after Escape/reopen.
   d.locator('[data-zoom-native]').click();native=geom();noClip(native);assert abs(native['stage']['width']-photo['width'])<=2
   d.locator('[data-zoom-fit]').click();reset=geom();fit(reset);assert d.locator('[data-zoom-value]').inner_text()=='100%'
   d.locator('[data-zoom-step="1"]').click();s.evaluate('(e)=>{e.scrollTop=e.scrollHeight*.55;e.scrollLeft=e.scrollWidth*.15}');beforeClose=geom();scale=d.locator('[data-zoom-value]').inner_text()
   p.keyboard.press('Escape');assert d.is_hidden() and btn.evaluate('(n)=>document.activeElement===n')
   btn.click();d.wait_for();reopen=geom();noClip(reopen);assert d.locator('[data-zoom-value]').inner_text()==scale
   # Compare the preserved normalized point in the source image, not raw scroll
   # pixels: fit recomputation can differ by a few device/CSS pixels on reopen.
   center=lambda g:((g['sLeft']+g['sw']/2)/g['stage']['width'],(g['sTop']+g['sh']/2)/g['stage']['height'])
   assert all(abs(a-b)<=.015 for a,b in zip(center(beforeClose),center(reopen))),(name,id,center(beforeClose),center(reopen))
   p.keyboard.press('Escape');assert d.is_hidden() and btn.evaluate('(n)=>document.activeElement===n')
   assert p.evaluate('QAEvents.length===0&&!work22.assist?.solution&&!work22.lastSubmission&&!studioState.done[case22.id]')
   results.append({'device':name,'id':id,'priorClip':baseline[(name,id)]['clip'],'newClip':0,'viewportHeight':jump['sh'],'panelCount':n})
   print(name,photo['id'],'clip',round(baseline[(name,id)]['clip']),'→0, all',n,'panels keyboard/edge, fit and native, wheel/pan reaches, viewport',jump['sh'],'Esc/reopen view and no grade/reveal',flush=True)
  # Non-panel legacy dialog remains untouched by selector.
  p.goto('http://localhost/game#case-anatlab01',wait_until='domcontentloaded');p.locator('#zSolve').wait_for()
  fig=p.locator('.zCase [data-zoom-source]').first;btn=fig.locator('[data-zoom31]');btn.click();d=p.locator('#visualZoom31');d.wait_for()
  assert d.locator('[data-zoom-panels] button').count()==0 and d.evaluate("(e)=>getComputedStyle(e).display!=='flex'")
  p.keyboard.press('Escape');assert d.is_hidden() and btn.evaluate('(n)=>document.activeElement===n')
  assert not errors and not posts and not external,(errors,posts,external[:8])
  c.close()
 b.close()
(H/'after.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
