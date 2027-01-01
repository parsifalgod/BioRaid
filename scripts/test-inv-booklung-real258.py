from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import sys
root=Path(sys.argv[1]).resolve();s=root/'source';base=(s/'base.html').read_text();html=base.replace("<script>\n'use strict';",'<script>window.BRKey="qa";window.brRecord=()=>{};</script><script>\n\'use strict\';',1)
photo=s/'histo/h4298.jpg'
def route(r):
 p=urlparse(r.request.url).path
 if p=='/game':return r.fulfill(content_type='text/html;charset=utf-8',body=html)
 if p=='/histo/h4298.jpg':return r.fulfill(content_type='image/jpeg',path=photo)
 return r.fulfill(status=404,body='')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else '/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 try:
  for w,h in [(390,844),(1366,768)]:
   c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.route('**/*',route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto('https://bioraid.invalid/game#case-invnewb19-real158-quality258');fig=p.locator('figure.photo28');fig.wait_for();p.wait_for_function("document.querySelector('figure.photo28 img')?.naturalWidth===1584")
   assert p.get_by_text('Книжное лёгкое паука: что удерживает воздух, а что — гемолимфу?',exact=True).is_visible()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1') and p.evaluate("document.querySelector('figure.photo28 img').naturalHeight===2250")
   panel=fig.locator('details.photoPanels204');panel.locator('summary').click();assert panel.locator('button').count()==10
   for label in ('I C','II A','III B','IV B'):
    panel.get_by_role('button',name=label,exact=True).click();p.locator('#visualZoom31[open]').wait_for();p.keyboard.press('Escape');assert p.locator('#visualZoom31[open]').count()==0
   assert not err,err;fig.scroll_into_view_if_needed();p.screenshot(path=str(Path(__file__).parent/f'browser-{w}.png'));print(w,'PASS genuine 1584×2250, ten panel controls; actual zoom/close four panels, no overflow/error',flush=True);c.close()
 finally:b.close()
