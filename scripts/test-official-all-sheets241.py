"""Actual integrated app: fully fill four oldest real sheets, smoke all earlier nine."""
import argparse,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('page',type=Path,nargs='?',default=here.parent/'source/base.html');args=ap.parse_args()
html=args.page.read_text();data=json.loads(html.split('const officialSheets236=')[1].split(';\n// Exact comparisons')[0])
expected={'regional:2019/20':(70,145),'regional:2020/21':(164,165),'final:2020/21':(230,242.5),'final:2021/22':(199.5,209.5)}
def fmt(n):return f'{n:g}'.replace('.',',')
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(10000);errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  for p in data:
   code=p['stage']+':'+p['season']
   pg.goto(args.page.resolve().as_uri()+'#official-archive?stage='+p['stage']+'&season='+p['season'].replace('/','%2F')+'&tour=theory',wait_until='domcontentloaded',timeout=30000)
   pg.locator('.os236-entry button').wait_for()
   if code=='regional:2021/22':assert '173,5' in pg.locator('.oa235-body').inner_text() and '174,5' in pg.locator('.oa235-body').inner_text()
   if code=='regional:2020/21':assert '164' in pg.locator('.oa235-body').inner_text() and '165' in pg.locator('.oa235-body').inner_text() and 'не установлен' in pg.locator('.oa235-body').inner_text()
   pg.locator('.os236-entry button').click();pg.locator('.os236').wait_for()
   assert pg.url.endswith('#official-sheet-'+('final-' if p['stage']=='final' else '')+p['season'].replace('/','-'))
   assert not pg.locator('.os236-feedback').count()
   if code not in expected:
    assert pg.locator('.os236-tabs button').count()==len(p['sections'])
    assert pg.locator('.os236-row').count()==len(p['sections'][0]['perQuestion'])
    continue
   if code=='regional:2020/21':
    assert 'ключ не установлен' in pg.locator('.os236-row').nth(20).inner_text()
    assert pg.locator('[data-os-key="1:21"]').count()==0
   if code=='final:2021/22':assert pg.locator('.os236-tabs button').count()==4 and pg.locator('.os236-tabs [data-os-part="5"]').count()==0
   for sec in p['sections']:
    pg.locator('.os236-tabs [data-os-part="%s"]'%sec['part']).click()
    pairs={}
    for q in sec['perQuestion']:
     if q.get('excluded'):continue
     values=[q['answer']] if sec['type']=='single' else list(q['answer']) if sec['type']!='matching' or not q.get('pairGroups') else list(''.join(q['answer']))
     if q.get('multiple'):values=['∅' if v=='' else v for v in values]
     if q.get('acceptedRange'):values=['250']
     if '?' in values:values=['В' if v=='?' else v for v in values]
     pairs[str(sec['part'])+':'+str(q['n'])]=values
    if code=='regional:2019/20' and sec['part']==3:
     fields=pg.locator('[data-os-key="3:3"]');assert fields.count()==8
     assert fields.nth(0).locator('option[value="Д"]').count()==0 and fields.nth(1).locator('option[value="А"]').count()==0
    if code=='regional:2020/21' and sec['part']==3:
     field=pg.locator('[data-os-key="3:11"][data-os-i="0"]')
     assert field.locator('option[value="∅"]').inner_text()=='Нет подходящих'
     assert field.locator('option[value="АБ"]').inner_text()=='А + Б'
     assert field.locator('option[value=""]').inner_text()=='—'
     pg.locator('.os236-row').nth(10).screenshot(path=str(Path('/tmp')/(name+'-subset.png')))
    if code=='final:2020/21' and sec['part']==5:assert '150–350' not in pg.locator('.os236-part').inner_text()
    pg.evaluate("""pairs=>{for(const el of document.querySelectorAll('[data-os-key]')){el.value=pairs[el.dataset.osKey][Number(el.dataset.osI)];el.dispatchEvent(new Event('change',{bubbles:true}));}}""",pairs)
    assert pg.evaluate('document.documentElement.scrollWidth')<=w+1,(code,sec['part'],w,pg.evaluate('document.documentElement.scrollWidth'))
   pg.once('dialog',lambda a:a.accept());pg.locator('[data-os-act="check"]').first.click()
   summary=pg.locator('.os236-score').inner_text();auto,maxi=expected[code]
   assert fmt(auto)+' / '+fmt(auto)+' баллов' in summary,summary
   if code=='regional:2020/21':assert 'Напечатанный максимум 165' in summary and 'процент не рассчитаны' in summary and '100%' not in summary
   else:assert 'Полный максимум '+fmt(maxi)+'; итог не рассчитан' in summary and '100%' not in summary,summary
   if code=='final:2020/21':assert 'В диапазоне' in pg.locator('.os236-row').nth(2).inner_text()
   if code=='final:2021/22':
    pg.locator('.os236-tabs [data-os-part="3"]').click();assert pg.locator('.os236-field.neutral240').count()==2
    assert pg.locator('.os236-field.bad236').count()==0
   pg.locator('.os236-session').screenshot(path=str(Path('/tmp')/(name+'-'+code.replace(':','-').replace('/','-')+'.png')))
   pg.reload(wait_until='domcontentloaded');assert pg.locator('.os236-score').is_visible()
  assert not errors,errors[:5]
  print(name,'passed all 4 new exact full inputs, explicit subsets, independently restricted columns, no false percentage, range/quarter points, four parts, 9 older route smokes, persistence and responsive',flush=True)
  ctx.close()
 b.close()
