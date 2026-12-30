"""Actual integrated app: both final exams, desktop/mobile, all answer fields."""
import json,re,argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
parser=argparse.ArgumentParser();parser.add_argument('page',nargs='?',type=Path,default=here.parent/'source/base.html');parser.add_argument('--url')
args=parser.parse_args();url=args.url or args.page.resolve().as_uri()
data=json.loads((args.page.parent.parent/'OFFICIAL-FINAL-SHEETS-237.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(10000);errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  if url.startswith('file'):
   pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  pg.goto(url+'#official-archive?stage=final&season=2024%2F25&tour=theory',wait_until='domcontentloaded',timeout=30000)
  pg.locator('.os236-entry button').wait_for()
  old_game=pg.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('bioraid-official-')))")
  pg.locator('.os236-entry button').click();pg.locator('.os237-final').wait_for()
  assert pg.url.endswith('#official-sheet-final-2024-25')
  assert 'Заключительный этап' in pg.locator('.bxHead').inner_text() and '240 мин.' in pg.locator('.os236-time').inner_text()
  assert not pg.locator('.os236-feedback').count()
  assert pg.get_by_role('link',name='Открыть задания (PDF)').get_attribute('target')=='_blank'
  assert pg.locator('.os236-row').count()==20 and pg.locator('.os236-tabs button').count()==5
  assert pg.get_by_role('link',name=re.compile('Начало части')).get_attribute('href').endswith('#page=1')
  pg.locator('[data-os-key="1:1"]').select_option('А')
  pg.get_by_role('button',name='Старт',exact=True).click();pg.wait_for_timeout(1100);pg.get_by_role('button',name='Пауза',exact=True).click();t=pg.locator('#os236-clock').inner_text();assert t!='00:00:00'
  pg.locator('.os236-tabs [data-os-part="3"]').click();k=pg.locator('[data-os-key="3:1"]')
  # III.1 has answer Н Н В Н В, mark precisely three correct (2 points).
  for i,v in enumerate(['Н','Н','В']):k.nth(i).select_option(v)
  pg.locator('.os236-tabs [data-os-part="4"]').click();pair=pg.locator('[data-os-key="4:15"]')
  assert pair.count()==10 and pair.nth(0).locator('option[value="K"]').count()==0 and pair.nth(1).locator('option[value="К"]').count()==0
  pair.nth(0).select_option('Ж');pair.nth(1).select_option('D') # .5, second incorrect
  pg.locator('.os236-row').nth(14).screenshot(path=str(here/(name+'-pair.png')))
  pg.locator('.os236-tabs [data-os-part="5"]').click()
  assert pg.locator('input[data-os-key]').count()==3
  pg.locator('[data-os-key="5:1"]').fill('12,0')
  pg.reload(wait_until='domcontentloaded');assert pg.locator('[data-os-key="5:1"]').input_value()=='12,0';assert pg.locator('#os236-clock').inner_text()==t
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1,(name,pg.evaluate('document.documentElement.scrollWidth'))
  pg.once('dialog',lambda d:d.accept());pg.locator('[data-os-act="check"]').first.click()
  summary=pg.locator('.os236-score').inner_text()
  assert '3,5 / 133 баллов' in summary and 'Полный максимум 217; итог не рассчитан' in summary,summary
  assert '✓ совпадает' in pg.locator('.os236-feedback').first.inner_text()
  pg.locator('[data-os-act="retry"]').first.click();assert not pg.locator('.os236-feedback').count();assert pg.locator('[data-os-key="5:1"]').input_value()=='12,0'
  pg.once('dialog',lambda d:d.accept());pg.locator('[data-os-act="reset"]').click()
  # Fill and submit every control in every final paper.
  for p in data:
   pg.goto(url+'#official-sheet-final-'+p['season'].replace('/','-'),wait_until='domcontentloaded')
   pg.locator('.os237-final').wait_for()
   for sec in p['parts']:
    pg.locator('.os236-tabs [data-os-part="%s"]'%sec['part']).click()
    pairs={}
    for q in sec['questions']:
     values=[q['answer']] if q['type']=='single' else [v for a in q['answer'] for v in a] if q['type']=='pair' else list(q['answer'])
     pairs[str(sec['part'])+':'+str(q['number'])]=values
    if sec['part']==5 and p['season']=='2025/26':
     # Accepted alternate numerical answers, not primary key string.
     pairs['5:2']=['999 500'];pairs['5:3']=['60%']
     assert 'допускаются дробь 0,6' not in pg.locator('.os236-part').inner_text()
    pg.evaluate("""pairs=>{for(const el of document.querySelectorAll('[data-os-key]')){el.value=pairs[el.dataset.osKey][Number(el.dataset.osI)];el.dispatchEvent(new Event('change',{bubbles:true}));}}""",pairs)
    assert 'из' in pg.locator('#os236-status').inner_text()
   pg.once('dialog',lambda d:d.accept());pg.locator('[data-os-act="check"]').first.click()
   summary=pg.locator('.os236-score').inner_text()
   verified=p['maxVerifiedAuto'];manual=p['maxSelfCheckOnly']
   assert f'{verified:g} / {verified:g} баллов' in summary and f'Ещё {manual:g} первичных баллов' in summary and 'итог не рассчитан' in summary,summary
   assert '100%' not in summary
   assert all('✓ совпадает' in x for x in pg.locator('.os236-feedback').all_inner_texts())
   pg.locator('.os236-session').screenshot(path=str(here/(name+'-score-'+p['season'].replace('/','-')+'.png')))
   pg.locator('[data-os-act="mistakes"]').check();assert 'ошибок и пропусков нет' in pg.locator('.os236-part').inner_text()
   pg.reload(wait_until='domcontentloaded');assert pg.locator('.os236-score').is_visible()
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  assert not errors,errors[:5]
  updated=pg.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('bioraid-official-')))")
  assert not [k for k in old_game.keys()&updated.keys() if old_game[k]!=updated[k] and any(t in k.lower() for t in ['journal','progress','studio','store'])]
  print(name,'passed all 163 task rows, both final papers, progressive III, two independent IV.15 cells, alternate numeric values, local persistence, no invented total or premature keys, responsive')
  ctx.close()
 b.close()
