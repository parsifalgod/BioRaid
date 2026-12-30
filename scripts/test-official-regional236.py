"""Integration with actual BioRaid on desktop and phone, using disposable browser profiles."""
import json,re,argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
parser=argparse.ArgumentParser();parser.add_argument('page',nargs='?',type=Path,default=here.parent/'source/base.html');parser.add_argument('--url')
args=parser.parse_args();url=args.url or args.page.resolve().as_uri()
data=json.loads((args.page.parent.parent/'OFFICIAL-ANSWER-SHEETS-236.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,(w,h) in [('desktop',(1366,768)),('mobile',(390,844))]:
  ctx=b.new_context(viewport=dict(width=w,height=h));pg=ctx.new_page();pg.set_default_timeout(10000);errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  if url.startswith('file'):
   pg.route('https://**/*',lambda r:r.abort());pg.route('http://**/*',lambda r:r.abort())
  pg.goto(url+'#official-archive?stage=regional&season=2024%2F25&tour=theory',wait_until='domcontentloaded',timeout=30000)
  pg.locator('.os236-entry button').wait_for()
  old_game=pg.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('bioraid-official-')))")
  pg.locator('.os236-entry button').click();pg.locator('.os236').wait_for()
  assert pg.url.endswith('#official-sheet-2024-25')
  assert not pg.locator('.os236-feedback').count()
  assert pg.get_by_role('link',name='Открыть задания (PDF)').get_attribute('target')=='_blank'
  assert pg.locator('.os236-row').count()==40
  assert pg.locator('[data-os-key="1:1"]').count()==1
  assert 'page=1' in pg.locator('.os236-row a').first.get_attribute('href')
  if w>1180:
   pane=pg.locator('#os236-pdf');assert pane.is_hidden() and not pane.locator('iframe').count()
   pg.locator('[data-os-act="pdf"]').click();assert pane.is_visible() and pane.locator('iframe').get_attribute('src').endswith('.pdf')
   assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
   pg.locator('[data-os-act="pdf"]').click();assert pane.is_hidden() and not pane.locator('iframe').count()
  else: assert pg.locator('[data-os-act="pdf"]').is_hidden()
  pg.locator('[data-os-key="1:1"]').select_option('г')
  pg.get_by_role('button',name='Старт',exact=True).click();pg.wait_for_timeout(1100);pg.get_by_role('button',name='Пауза',exact=True).click();t=pg.locator('#os236-clock').inner_text();assert t!='00:00:00'
  pg.locator('[data-os-part="2"]').first.click();assert pg.locator('[data-os-key="2:1"]').count()==5
  pg.locator('[data-os-key="2:1"][data-os-i="0"]').select_option('В');pg.locator('[data-os-key="2:1"][data-os-i="1"]').select_option('Н')
  pg.reload(wait_until='domcontentloaded');assert pg.locator('[data-os-key="2:1"][data-os-i="0"]').input_value()=='В';assert pg.locator('#os236-clock').inner_text()==t
  pg.locator('[data-os-part="3"]').first.click();assert pg.locator('[data-os-key="3:4"]').count()==14 and pg.locator('[data-os-key="3:13"]').count()==5
  q4=pg.locator('[data-os-key="3:4"]');assert q4.nth(1).locator('option[value="О"]').count()==1 and q4.nth(0).locator('option[value="О"]').count()==0
  q4.nth(0).select_option('Ж');q4.nth(1).select_option('К');pg.locator('[data-os-key="3:13"][data-os-i="0"]').select_option('3')
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1,(name,pg.evaluate('document.documentElement.scrollWidth'))
  pg.locator('.os236-row').nth(3).screenshot(path=str(here/(name+'-pair.png')))
  pg.once('dialog',lambda d:d.accept());pg.locator('[data-os-act="check"]').first.click()
  assert pg.locator('.os236-score>strong').inner_text().startswith('3,5 / 201 баллов')
  assert q4.nth(0).is_disabled() and pg.locator('.os236-feedback').count()
  pg.locator('.os236-tabs [data-os-part="2"]').click();assert 'ключ В' in pg.locator('.os236-feedback').nth(1).inner_text()
  assert pg.get_by_role('link',name='Официальный ключ (PDF)').is_visible()
  pg.locator('[data-os-act="retry"]').first.click();assert not pg.locator('.os236-feedback').count();assert pg.locator('[data-os-key="2:1"][data-os-i="0"]').input_value()=='В'
  pg.once('dialog',lambda d:d.accept());pg.locator('[data-os-act="reset"]').click();assert pg.locator('[data-os-key="1:1"]').input_value()=='' and pg.locator('#os236-clock').inner_text()=='00:00:00'
  # Fill all actual controls with independently verified answers, then submit and ensure exact max.
  for p in data:
   pg.goto(url+'#official-sheet-'+p['season'].replace('/','-'),wait_until='domcontentloaded')
   pg.locator('.os236').wait_for()
   for sec in p['sections']:
    pg.locator('.os236-tabs [data-os-part="%s"]'%sec['part']).click()
    pairs={}
    for q in sec['perQuestion']:
     values=[q['answer']] if sec['type']=='single' else list(q['answer']) if sec['type']=='tf5' or not q.get('pairGroups') else list(''.join(q['answer']))
     pairs[str(sec['part'])+':'+str(q['n'])]=values
    pg.evaluate("""pairs=>{for(const el of document.querySelectorAll('[data-os-key]')){el.value=pairs[el.dataset.osKey][Number(el.dataset.osI)];el.dispatchEvent(new Event('change',{bubbles:true}));}}""",pairs)
    assert 'из' in pg.locator('#os236-status').inner_text()
   pg.once('dialog',lambda d:d.accept());pg.locator('[data-os-act="check"]').first.click()
   summary=pg.locator('.os236-score').inner_text()
   if p['sections'][1]['scoring']['mode']=='per-choice':
    maximum=sum(q['max'] for s in p['sections'] for q in s['perQuestion']);assert f'{maximum:g} / {maximum:g} баллов · 100%' in summary,summary
   else:
    assert 'Итоговая шкала не подтверждена' in summary and '150 / 150 верных отметок' in summary,summary
   pg.locator('.os236-session').screenshot(path=str(here/(name+'-score-'+p['season'].replace('/','-')+'.png')))
   pg.locator('[data-os-act="mistakes"]').check();assert 'ошибок и пропусков нет' in pg.locator('.os236-part').inner_text()
   pg.reload(wait_until='domcontentloaded');assert pg.locator('.os236-score').is_visible()
  assert pg.evaluate('document.documentElement.scrollWidth')<=w+1
  assert not errors,errors[:5]
  updated=pg.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('bioraid-official-')))")
  assert not [k for k in old_game.keys()&updated.keys() if old_game[k]!=updated[k] and any(t in k.lower() for t in ['journal','progress','studio','store'])]
  print(name,'passed exact/partial, blank, pair and transpose, save/reload, retry, reset, no premature keys, both seasonal routes, responsive')
  ctx.close()
 b.close()
