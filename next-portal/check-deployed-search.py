"""Load the site's published static resources only, with simulated data in a fresh tab."""
from playwright.sync_api import sync_playwright
from search_checks import search_checks
from urllib.parse import urlsplit
import sys
target=sys.argv[1]
origin={'test':'http://10.65.10.19:3000','production':'http://10.65.10.20:3000'}[target]
errors=[]
merchant_requests=[]
unexpected=[]

def handle(route):
    req=route.request
    url=urlsplit(req.url)
    path=url.path
    if target=='test' and url.hostname=='10.65.10.20':
        unexpected.append(path)
        return route.abort()
    if path=='/merchants' and req.method=='GET':
        merchant_requests.append(url.netloc)
    if req.method=='GET' and req.url.startswith(origin+'/') and (
        (req.resource_type=='document' and path in ('/agent/card','/user/knowledge-base')) or
        (req.resource_type in ('stylesheet','script','font','image')
         and path.startswith(('/assets/','/_next/static/','/daily-controls-','/winter-')))):
        return route.continue_()
    headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true',
             'Access-Control-Allow-Headers':'authorization,content-type,x-passport-detail',
             'Access-Control-Allow-Methods':'GET,OPTIONS,POST'}
    if req.resource_type in ('fetch','xhr'):
        return route.fulfill(json=[],headers=headers)
    return route.fulfill(status=204,headers=headers)

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(service_workers='block')
    page.set_default_timeout(95000)
    page.route_web_socket('**/*',lambda ws:None)
    page.route('**/*',handle)
    page.on('pageerror',lambda e:errors.append(str(e)[:120]))
    page.add_init_script("""if(window===top)Object.assign(localStorage,{
       access_token:'synthetic',refresh_token:'synthetic',role_ids:'[10,13,39]',
       user_id:'1',password_check_done:'true',
       'daily-interface-preset-20261111':'1',
       'portal-theme-settings':JSON.stringify({state:{theme:'dark'},version:0})
    });""")
    from wallpaper_checks import verify_wallpaper
    verify_wallpaper(page,origin,target)
    page.locator('#__next .app-header .search-input').first.wait_for()
    search_checks(page,target)
    if target=='test':
        page.evaluate("history.pushState({},'', '/agent-qr/transactions/list'); dispatchEvent(new PopStateEvent('popstate'))")
        page.locator('.transactions-qr-container').first.wait_for(timeout=20000)
        page.wait_for_timeout(1300)
        assert merchant_requests and set(merchant_requests)=={'10.65.10.19:7575'},merchant_requests
        assert not unexpected,unexpected
        print('TEST QR merchant endpoint verified')
    assert not errors,errors
    browser.close()
