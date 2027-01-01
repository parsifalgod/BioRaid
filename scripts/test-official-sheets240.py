"""Actual integrated nine theory sheets, with all five newly added variants typed in Chromium."""
import argparse,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('page',type=Path,nargs='?',default=here.parent/'source/base.html');args=ap.parse_args()
html=args.page.read_text();data=json.loads(html.split('const officialSheets236=')[1].split(';\n// Exact comparisons')[0])
expected={'regional:2021/22':(173.5,173.5),'regional:2022/23':(180,180),'regional:2023/24':(61.5,121.5),'final:2022/23':(167.5,237),'final:2023/24':(208.5,226.5)}
def fmt(n):return f'{n:g}'.replace('.',',')
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(10000);errors=[];pg.on('pageerror',lambda e: errors.append(str(e)))
  pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  for p in data:
   code=p['stage']+':'+p['season']
   if code not in expected:continue
   pg.goto(args.page.resolve().as_uri()+'#official-archive?stage='+p['stage']+'&season='+p['season'].replace('/','%2F')+'&tour=theory',wait_until='domcontentloaded',timeout=30000)
   pg.locator('.os236-entry button').wait_for();pg.locator('.os236-entry button').click();pg.locator('.os236').wait_for()
   assert pg.url.endswith('#official-sheet-'+('final-' if p['stage']=='final' else '')+p['season'].replace('/','-'))
   assert not pg.locator('.os236-feedback').count()
   if code=='regional:2021/22':
    assert 'снято' in pg.locator('.os236-row').first.inner_text() and pg.locator('[data-os-key="1:1"]').count()==0
    assert '174,5' in pg.locator('.os236-guide').inner_text();assert '173,5' in pg.locator('.os236-guide').inner_text()
   if code=='regional:2023/24':
    assert 'засчитывать Г' not in pg.locator('.os236-part').inner_text()
   for sec in p['sections']:
    pg.locator('.os236-tabs [data-os-part="%s"]'%sec['part']).click()
    pairs={}
    for q in sec['perQuestion']:
     if q.get('excluded'):continue
     values=[q['answer']] if sec['type']=='single' else list(q['answer']) if sec['type']!='matching' or not q.get('pairGroups') else list(''.join(q['answer']))
     if '?' in values:values=['В' if v=='?' else v for v in values]
     pairs[str(sec['part'])+':'+str(q['n'])]=values
    if code.startswith('final:202') and sec['part']==2:
     assert not any(x in pg.locator('.os236-part').inner_text() for x in ('поле Д отмечено жёлтым','Обе клетки (В и Н) для поля Д','Все пять клеток строки Н'))
    if code=='final:2022/23' and sec['part']==5:
     el=pg.locator('[data-os-key="5:2"]');assert el.count()==6 and el.nth(2).evaluate('(n)=>n.tagName')=='SELECT' and el.nth(0).evaluate('(n)=>n.tagName')=='INPUT'
     pairs['5:2']=['60','93,1','НЕТ','ДА','НЕТ','ДА']
    pg.evaluate("""pairs=>{for(const el of document.querySelectorAll('[data-os-key]')){el.value=pairs[el.dataset.osKey][Number(el.dataset.osI)];el.dispatchEvent(new Event('change',{bubbles:true}));}}""",pairs)
    assert pg.evaluate('document.documentElement.scrollWidth')<=w+1,(code,sec['part'],w,pg.evaluate('document.documentElement.scrollWidth'))
   pg.once('dialog',lambda a:a.accept());pg.locator('[data-os-act="check"]').first.click()
   summary=pg.locator('.os236-score').inner_text();auto,maxi=expected[code]
   assert fmt(auto)+' / '+fmt(auto)+' баллов' in summary,summary
   if auto!=maxi:
    assert 'Полный максимум '+fmt(maxi)+'; итог не рассчитан' in summary and '100%' not in summary,summary
   else:assert '100%' in summary
   if code=='regional:2023/24':
    pg.locator('.os236-tabs [data-os-part="1"]').click();assert 'засчитывать Г' in pg.locator('.os236-part').inner_text()
   if code.startswith('final:'):
    pg.locator('.os236-tabs [data-os-part="2"]').click();count=pg.locator('.os236-field.neutral240').count();assert count==(1 if code=='final:2022/23' else 6),count
    assert all('Неясная отметка' in t for t in pg.locator('.os236-field.neutral240 .os236-feedback').all_inner_texts())
    assert pg.locator('.os236-field.bad236').count()==0
   pg.locator('.os236-session').screenshot(path=str(Path('/tmp')/(name+'-'+code.replace(':','-').replace('/','-')+'.png')))
   pg.reload(wait_until='domcontentloaded');assert pg.locator('.os236-score').is_visible()
  assert not errors,errors[:5]
  print(name,'passed all new 5 real variants, complete controls, excluded I.1, corrected I.27, progressive/partial/manual, uncertain and yes/no, desktop/mobile no overflow, persistent results',flush=True)
  ctx.close()
 b.close()
