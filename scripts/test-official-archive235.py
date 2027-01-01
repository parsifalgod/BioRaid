"""Desktop/mobile integration checks on a real single-file game. Does not read the user's progress."""
import argparse,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('page',nargs='?',type=Path,default=here.parent/'source/base.html')
parser.add_argument('--url')
args=parser.parse_args()
url=args.url or args.page.resolve().as_uri()
rows=json.loads((args.page.parent.parent/'OFFICIAL-ARCHIVE-235.json').read_text())
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
    for size in [(1366,768),(390,844)]:
        w,h=size;ctx=browser.new_context(viewport={'width':w,'height':h});page=ctx.new_page();page.set_default_timeout(12000)
        if url.startswith('file:'):
            page.route('http://**/*',lambda r:r.abort());page.route('https://**/*',lambda r:r.abort())
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url+'#camp',wait_until='domcontentloaded',timeout=30000)
        launch=page.locator('[data-bx="to:official-archive"]');launch.first.wait_for()
        before=page.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('bioraid-official-')))")
        launch.first.click()
        page.get_by_role('heading',name='Архив ВсОШ по биологии').wait_for()
        assert page.locator('.oa235-row').count()==len(rows)
        first=page.locator('.oa235-row').first
        assert first.get_attribute('open') is not None
        assert first.locator('.oa235-keys .oa235-doc').count() and not first.locator('.oa235-keys .oa235-doc').first.is_visible()
        first.locator('.oa235-keys>summary').click();assert first.locator('.oa235-keys .oa235-doc').first.is_visible()
        first.locator('.oa235-keys>summary').click()
        assert all(page.locator('.oa235 [target=_blank]').evaluate_all("(a)=>a.map(e=>/^https?:/.test(e.href)&&e.rel.includes('noopener'))"))
        stage=page.locator('#oa235-stage');season=page.locator('#oa235-season');tour=page.locator('#oa235-tour')
        stage.select_option('regional');season.select_option('2025/26');tour.select_option('practical')
        assert page.locator('.oa235-row').count()==1 and 'tour=practical' in page.url
        assert tour.evaluate('n=>n.value')=='practical'
        assert first.locator('.oa235-files').first.locator('a.oa235-doc').count()==1
        first.locator('.oa235-files').first.locator('.oa235-pages>summary').first.click()
        assert first.get_by_role('link',name=re.compile('Зоология позвоночных')).get_attribute('href').endswith('#page=7')
        timer=first.get_by_role('button',name='Старт',exact=True);timer.click();page.wait_for_timeout(1150);first.get_by_role('button',name='Пауза',exact=True).click()
        t=first.locator('output').inner_text();assert t!='00:00:00',t
        first.get_by_role('checkbox',name='Сверил по ключу').check()
        page.reload(wait_until='domcontentloaded');assert first.locator('output').inner_text()==t
        assert first.get_by_role('checkbox',name='Сверил по ключу').is_checked()
        page.once('dialog',lambda d:d.accept());first.get_by_role('button',name='Сбросить время').click();assert first.locator('output').inner_text()=='00:00:00'
        assert first.get_by_role('checkbox',name='Сверил по ключу').is_checked()
        page.get_by_role('button',name='Сбросить',exact=True).click();assert len(rows)==page.locator('.oa235-row').count() and page.url.endswith('#official-archive')
        if any(r['stage']=='final' for r in rows):
            stage.select_option('final');assert page.locator('.oa235-regional').count()==0 and page.locator('.oa235-final').count()>=1
            if any(r['stage']=='final' and r['season']=='2019/20' for r in rows):
                season.select_option('2019/20');assert page.locator('.oa235-final').count()==1
            season.select_option('2020/21');tour.select_option('practical');assert first.locator('.oa235-warn').is_visible()
            season.select_option('2021/22');assert not first.get_by_role('link',name=re.compile('видеоразбор'),include_hidden=True).is_visible()
            first.locator('.oa235-keys>summary').click();assert first.get_by_role('link',name=re.compile('видеоразбор')).is_visible()
            stage.select_option('regional');season.select_option('2022/23');assert first.locator('.oa235-warn').is_visible()
        assert page.evaluate('document.documentElement.scrollWidth')<=w+1,(w,page.evaluate('document.documentElement.scrollWidth'))
        page.get_by_role('button',name='Сбросить',exact=True).click()
        page.locator('.oa235').scroll_into_view_if_needed()
        page.screenshot(path=str(Path('/tmp')/('archive235-desktop.png' if w>1000 else 'archive235-mobile.png')))
        page.locator('.oa235-foot button').click();page.locator('[data-bx="to:official-archive"]').first.wait_for()
        assert page.url.endswith('#exam');page.locator('[data-bx="to:official-archive"]').first.click();page.locator('.oa235').wait_for()
        assert not errors,errors[:5]
        after=page.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('bioraid-official-')))")
        # Existing UI can initialize/migrate blank account state once, but archive must leave learning records unchanged.
        dif=[k for k in before.keys() & after.keys() if before[k]!=after[k] and any(t in k.lower() for t in ['journal','progress','studio','store'])]
        assert not dif,dif
        print(w,h,'✓ native hub + exam deep link,',len(rows),'rows, filters and anchor, concealed keys, timer/storage roundtrip, horizontal overflow, no JS error')
        ctx.close()
    browser.close()
