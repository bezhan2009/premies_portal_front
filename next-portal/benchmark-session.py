"""Measure signed-in shell loading independently of authentication. No live API calls."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import sys,json
target=sys.argv[1]
origin={'test':'http://10.65.10.19:3000','production':'http://10.65.10.20:3000'}[target]
def handle(route):
    req=route.request
    url=urlsplit(req.url)
    if req.method=='GET' and req.url.startswith(origin+'/') and (
        req.resource_type=='document' and url.path=='/settings' or
        req.resource_type in ('script','stylesheet','image','font') and url.path.startswith(('/_next/','/assets/','/winter-','/daily-controls-'))):
        return route.continue_()
    headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true',
             'Access-Control-Allow-Headers':'authorization,content-type','Access-Control-Allow-Methods':'GET,OPTIONS,POST'}
    if req.resource_type in ('xhr','fetch'):return route.fulfill(json=[],headers=headers)
    return route.fulfill(status=204,headers=headers)

with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True)
    for _ in range(int(sys.argv[2]) if len(sys.argv)>2 else 3):
        page=b.new_page(service_workers='block')
        page.route_web_socket('**/*',lambda ws:None)
        page.route('**/*',handle)
        page.add_init_script("""if(window===top)Object.assign(localStorage,{
            access_token:'fixture',refresh_token:'fixture',role_ids:'[3]',user_id:'1',
            username:'fixture',password_check_done:'true','daily-interface-preset-20261111':'1'
        })""")
        page.goto(origin+'/settings',wait_until='domcontentloaded',timeout=120000)
        page.wait_for_function("!!document.querySelector('#root .app-header .search-input')?.offsetWidth",timeout=120000)
        result=page.evaluate("""()=>{
          const list=performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin+'/')&&e.encodedBodySize>0);
          return {ms:Math.round(performance.now()),encoded:list.reduce((s,e)=>s+e.encodedBodySize,0),large:list.filter(e=>e.encodedBodySize>50000).map(e=>[new URL(e.name).pathname.split('/').pop(),Math.round(e.startTime),Math.round(e.responseEnd),e.encodedBodySize])}
        }""")
        print(json.dumps(result),flush=True)
        page.close()
    b.close()
