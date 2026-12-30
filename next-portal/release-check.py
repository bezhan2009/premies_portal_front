"""Production-specific role boundaries and bad QR data. All requests intercepted."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
from browser_fixture import setup

paths,origin,local,errors,loads=setup('production',Path(sys.argv[1])/'next-production')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(service_workers='block',reduced_motion='reduce')
    page.route('**/*',local)
    page.route_web_socket('**/*',lambda ws:None)
    page.on('pageerror',lambda error:errors.append(type(error).__name__))
    # The shared /assets add-ons live on the server only; a pass-through stands in for them here.
    page.add_init_script("if(window===top)window.__dailyAssistFactories=new Proxy({},{get:()=>()=>props=>props.children??null})")
    page.goto(origin+'/login')
    page.locator('input[type=password]').first.wait_for()
    page.evaluate("""()=>Object.assign(localStorage,{access_token:'fixture',refresh_token:'fixture',
        user_id:'1',username:'fixture',password_check_done:'true','daily-interface-preset-20261111':'1'})""")
    links=sorted(path for path in paths if path.startswith('/mass-issuance'))
    assert len(links)==5
    for roles in ([17],[44],[17,44],[60]):
        page.evaluate("ids=>localStorage.setItem('role_ids',JSON.stringify(ids))",roles)
        for path in links:
            page.goto(origin+path,wait_until='domcontentloaded')
            if 60 in roles:
                page.wait_for_url(origin+(path if path!='/mass-issuance' else path+'/clients'))
                page.locator('#root table').first.wait_for()
            else:
                page.wait_for_url(origin+'/404')
                assert not page.locator('#root table').count()
        print('Mass issuance',roles,len(links),'passed',flush=True)
    page.evaluate("localStorage.setItem('role_ids',JSON.stringify(Array.from({length:80},(_,i)=>i+1)))")
    def invalid(route):
        if route.request.method=='OPTIONS':return local(route)
        return route.fulfill(json=[],headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true'})
    page.route('**/qr-rewards/records*',invalid)
    with page.expect_response(lambda r:'/qr-rewards/records' in r.url and r.request.method=='GET'):
        page.goto(origin+'/cashback/qr-list')
    page.wait_for_timeout(800)
    assert page.locator('#root .app-header').count()
    assert page.locator('#root table').count()
    assert not errors,errors
    print('Invalid QR response handled without unmounting')
    browser.close()
