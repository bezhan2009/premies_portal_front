"""Fresh Chrome contexts, static resources only. Never submits a login."""
import sys,json,statistics
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

target=sys.argv[1]
origin={'test':'http://10.65.10.19:3000','production':'http://10.65.10.20:3000'}[target]
def allow_static(route):
    r=route.request
    if r.method=='GET' and r.url.startswith(origin+'/') and urlsplit(r.url).path.startswith(('/assets/','/_next/','/winter-','/daily-controls-','/login')):
        return route.continue_()
    return route.abort()

rows=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    for i in range(3):
        page=browser.new_page(service_workers='block')
        page.route('**/*',allow_static)
        page.route_web_socket('**/*',lambda ws:None)
        page.set_default_timeout(125000)
        page.goto(origin+'/login',wait_until='domcontentloaded')
        page.wait_for_function("""()=>{
          if(!document.querySelector('#root input[type=password]')?.offsetWidth)return false;
          window.readyMs=Math.round(performance.now());return true;
        }""")
        row=page.evaluate("""()=>{const files=performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin+'/') && e.name.includes('.js'));
          return {build:window.__NEXT_DATA__.buildId,ms:window.readyMs,
            scripts:files.length,encoded:files.reduce((n,e)=>n+e.encodedBodySize,0),decoded:files.reduce((n,e)=>n+e.decodedBodySize,0)}
        }""")
        assert row['encoded']>100000
        print(json.dumps(row),flush=True)
        rows.append(row)
        page.close()
    browser.close()
assert len(set(r['build'] for r in rows))==1
print('median ms',statistics.median(r['ms'] for r in rows))
