from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
target=sys.argv[1]
assert target in ('test','production')
origin='http://10.65.10.'+('19' if target=='test' else '20')+':3000'
folder=Path(__file__).parent/"verification"
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True)
 page=b.new_page(viewport={"width":1152,"height":760})
 page.set_default_timeout(115000)
 errors=[]
 page.on("pageerror", lambda e:errors.append(str(e)[:130]))
 page.route("https://fonts.**",lambda r:r.abort())
 page.goto(origin+'/settings',wait_until="domcontentloaded",timeout=135000)
 page.locator('.activ-winter-button').first.wait_for(state="visible")
 page.wait_for_function("!!window.next && document.getElementById('root').children.length>0 && !document.getElementById('app-startup')")
 assert page.locator('#__next #root').count()==1
 assert not page.locator('script[src^="/assets/index-"]').count()
 assert page.url==origin+'/login' and page.locator('input[type=password]').first.is_visible()
 print("loaded",page.evaluate("({path:location.pathname, next:window.next.version,login:!!document.querySelector('input[type=password]'),app:document.getElementById('root').children.length})"),flush=True)
 page.locator(".activ-winter-button").first.click()
 menu=page.locator('.activ-winter-menu')
 menu.get_by_role('switch').first.wait_for()
 print("initial",menu.get_by_role('switch').first.is_checked(),"count",menu.get_by_role('switch').count(),flush=True)
 if not menu.get_by_role('switch').first.is_checked():menu.get_by_role('switch').first.click()
 menu.get_by_role("radio",name="Слабый").click()
 page.keyboard.press("ArrowRight")
 assert menu.get_by_role("radio",name="Обычный").is_checked()
 menu.get_by_role('switch').nth(1).click()
 page.wait_for_timeout(350)
 menu.screenshot(path=folder/(target+'-current.png'))
 page.keyboard.press('Escape')
 assert not menu.is_visible()
 print("browser errors",errors,flush=True)
 assert not errors
 b.close()
