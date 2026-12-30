"""Cold-load budget and login regression tests. No requests leave Chrome."""
from pathlib import Path
from urllib.parse import urlsplit
import sys
from playwright.sync_api import sync_playwright
from browser_fixture import setup

target,work=sys.argv[1:]
root=Path(work)/('next-'+target)
_,origin,local,errors,loads=setup(target,root)
logins=[]
translated=[]
def intercept(route):
    req=route.request
    path=urlsplit(req.url).path
    if path=='/auth/translate-token':translated.append(req.method)
    if req.method=='POST' and path=='/auth/sign-in':
        logins.append(req.post_data_json=={'username':'fixture','password':'test-only'})
        headers={'Access-Control-Allow-Origin':origin}
        if len(logins)==1:
            return route.fulfill(status=401,headers=headers,json={'error':'Test rejection'})
        return route.fulfill(headers=headers,json={'access_token':'fixture','refresh_token':'fixture','role_ids':[3]})
    return local(route)

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(service_workers='block')
    page.route('**/*',intercept)
    page.route_web_socket('**/*',lambda ws:None)
    page.on('pageerror',lambda e:errors.append(str(e)[:110]))
    page.set_default_timeout(20000)
    page.add_init_script('''let replacements=0;
        const replace=history.replaceState.bind(history);
        history.replaceState=(...args)=>{
            if(++replacements>10)throw Error('Repeated redirect');
            return replace(...args);
        };''')
    # The shared /assets add-ons live on the server only; a pass-through stands in for them here.
    page.add_init_script("if(window===top)window.__dailyAssistFactories=new Proxy({},{get:()=>()=>props=>props.children??null})")
    page.goto(origin+'/settings?view=theme#palette',wait_until='domcontentloaded')
    password=page.locator('input[autocomplete=current-password]')
    try:
        password.wait_for(timeout=60000)
    except Exception:
        print('Login fixture state',page.url,errors,loads[-10:],page.locator('body').inner_text()[:110],flush=True)
        raise
    page.wait_for_timeout(450)
    js=sum((root/path[1:]).stat().st_size for path in loads if path.endswith('.js'))
    print('initial JS bytes',js,'errors',errors,flush=True)
    assert js<750000 and not errors
    assert not any(p.startswith('/assets/') and p.endswith('.js') for p in loads)
    assert page.url==origin+'/login'
    card=page.locator('.login-card').bounding_box()
    width=page.evaluate('document.documentElement.clientWidth')
    assert abs(2*card['x']+card['width']-width)<=4,('Login card is off centre',card,width)
    page.locator('input[autocomplete=username]').fill('fixture')
    password.fill('test-only')
    page.locator('.password-toggle').click()
    assert password.get_attribute('type')=='text'
    page.locator('.password-toggle').click()
    page.locator('.login-submit').click()
    page.get_by_text('Test rejection').wait_for()
    assert not page.evaluate("localStorage.getItem('access_token')")
    page.locator('.login-submit').click()
    page.locator('.app-header .search-input').first.wait_for()
    assert page.url==origin+'/settings?view=theme#palette',page.url
    assert logins==[True,True] and not translated and not errors,(logins,translated,errors)
    print('Login, failed attempt, V2-only success, password visibility, deep link OK',flush=True)
    browser.close()
