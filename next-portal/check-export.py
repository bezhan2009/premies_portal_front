"""Offline Chrome smoke tests. No network requests or live sessions."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import sys,re,base64

target,work=sys.argv[1:]
assert target in ('test','production')
site=Path(work)/('next-'+target)
from browser_fixture import setup
paths,origin,local,errors,loads=setup(target,site)

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="chrome",headless=True)
    page=browser.new_page(service_workers='block')
    page.set_default_timeout(35000)
    page.route_web_socket('**/*',lambda ws:None)
    page.route('**/*',local)
    page.on('pageerror',lambda e:errors.append(str(e)[:160]))
    page.on('console',lambda m:print(m.text[:170],flush=True) if m.type=='error' and 'resource' not in m.text else None)
    try:
        page.goto(origin+'/settings',wait_until='domcontentloaded')
        page.locator('input[type=password]').first.wait_for()
        assert page.url==origin+'/login'
        assert page.locator('#__next #root').count()==1
        assert not page.locator('script[src^="/assets/index-"]').count()
        page.locator('.activ-winter-button').first.click()
        page.locator('.activ-winter-menu').get_by_role('switch').first.wait_for()
        page.keyboard.press('Escape')
        print('login + switches OK',target,len(loads),flush=True)
        for path in sorted(paths-{'/login'}):
            page.evaluate("""path=>{
              history.pushState({},'',path);
              window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}));
            }""",path)
            page.wait_for_function("location.pathname==='/login'",timeout=2500)
        print('verified signed-out paths',len(paths),flush=True)
        page.evaluate('''()=>{Object.assign(localStorage,{access_token:"synthetic",refresh_token:"synthetic",
                     role_ids:"[10,39]",user_id:"1",password_check_done:"true"})}''')
        from wallpaper_checks import verify_wallpaper
        verify_wallpaper(page,origin,target)
        page.goto(origin+'/agent/card',wait_until='domcontentloaded')
        page.wait_for_function("!document.getElementById('app-startup')")
        page.wait_for_timeout(900)
        print('card',page.url,page.locator('#root').inner_text()[-190:],flush=True)
        assert page.url.endswith('/agent/card')
        page.get_by_text('Найти клиента в АБС',exact=True).first.wait_for()
        from search_checks import search_checks
        search_checks(page,target)
        if target=='production':
            for status in range(1,9):
                page.goto(origin+'/agent/card/'+str(status),wait_until='domcontentloaded')
                if status!=1:
                    page.get_by_text('Сверить с паспортом',exact=True).click()
                page.get_by_text('12345678',exact=True).wait_for()
                assert bool(page.get_by_role('button',name=re.compile('Заполнить пустые поля')).count())==(status==1)
                print('OCR mock',status,'OK',flush=True)
        page.goto(origin+'/auth/register',wait_until='domcontentloaded')
        page.wait_for_function("location.pathname==='/404'")
        print('wrong-role registration blocked')
        assert not errors,errors
    finally:
        print(page.url,errors,page.locator('body').inner_text()[:90],flush=True)
        browser.close()
