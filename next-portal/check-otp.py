"""Login steps: phone, SMS code, limits and a session ended by the server. No requests leave Chrome."""
from pathlib import Path
from urllib.parse import urlsplit
import re,sys
from playwright.sync_api import sync_playwright
from browser_fixture import setup

target,work=sys.argv[1:3]
shots=Path(sys.argv[3]) if len(sys.argv)>3 else None
root=Path(work)/('next-'+target)
_,origin,local,errors,loads=setup(target,root)
calls=[]
ended=[None]
def challenge(**more):
    return {'otp_required':True,'challenge':{'challenge_id':'c1','phone_required':False,'phone_editable':True,'phone_masked':'+992 90 *** ** 07','retry_after':3,**more}}
def intercept(route):
    req=route.request
    path=urlsplit(req.url).path
    headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true','Access-Control-Expose-Headers':'X-Daily-Login'}
    if req.method=='POST' and path.startswith('/auth/'):
        body=req.post_data_json
        calls.append((path,body))
        if path=='/auth/sign-in':
            return route.fulfill(status=202,headers=headers,json=challenge(phone_required=True,phone_masked='',retry_after=0))
        if path=='/auth/otp/phone':
            if body['phone']=='992900000001':
                return route.fulfill(status=409,headers=headers,json={'error':'Этот номер уже указан у другого сотрудника','code':'phone_taken'})
            return route.fulfill(status=202,headers=headers,json=challenge())
        if path=='/auth/otp/resend':
            return route.fulfill(status=202,headers=headers,json=challenge(retry_after=60))
        if body['code']=='000000':
            return route.fulfill(status=429,headers=headers,json={'error':'Слишком много неверных попыток. Войдите заново.','code':'otp_restart'})
        if body['code']!='123456':
            return route.fulfill(status=400,headers=headers,json={'error':'Неверный код. Осталось попыток: 4','code':'otp_invalid'})
        return route.fulfill(headers=headers,json={'access_token':'fixture','refresh_token':'fixture','role_ids':[3]})
    if ended[0] and req.method=='GET' and req.resource_type in ('xhr','fetch') and ':7575' in req.url:
        return route.fulfill(status=403,headers={**headers,'X-Daily-Login':ended[0]},json={'error':'x','code':ended[0]})
    return local(route)

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(service_workers='block',viewport={'width':1366,'height':768})
    page.route('**/*',intercept)
    page.route_web_socket('**/*',lambda ws:None)
    page.on('pageerror',lambda e:errors.append(str(e)[:110]))
    page.set_default_timeout(15000)
    def shot(name):
        if shots:
            page.wait_for_timeout(450)
            page.screenshot(path=shots/(name+'.png'))
    def sign_in():
        page.locator('#daily-login-username').fill('fixture')
        page.locator('#daily-login-password').fill('test-only')
        page.locator('.login-submit').click()
        page.locator('#daily-login-phone').wait_for()
    # The shared /assets add-ons live on the server only; a pass-through stands in for them here.
    page.add_init_script("if(window===top)window.__dailyAssistFactories=new Proxy({},{get:()=>()=>props=>props.children??null})")
    page.goto(origin+'/settings?view=theme',wait_until='domcontentloaded')
    page.locator('#daily-login-username').wait_for(timeout=45000)
    page.wait_for_timeout(400)
    def height():return round(page.locator('.login-card').bounding_box()['height'])
    heights=[height()]
    page.evaluate('''()=>{window.sizes=[];const card=document.querySelector('.login-card');
        const track=()=>{window.sizes.push(Math.round(card.getBoundingClientRect().height));requestAnimationFrame(track)};track()}''')
    sign_in()
    page.wait_for_timeout(500)
    heights.append(height())
    sizes=set(page.evaluate('window.sizes'))
    # The card grows while the password is checked, then glides to the height of the next step.
    assert heights[0]!=heights[1] and any(heights[1]<x<max(sizes) for x in sizes),('The card did not animate its height',heights,sizes)
    assert not page.evaluate("localStorage.getItem('access_token')")
    phone=page.locator('#daily-login-phone')
    assert page.locator('.login-submit').is_disabled()
    phone.fill('+992 90 000 00 01')
    assert phone.input_value()=='90 000 00 01',phone.input_value()
    shot('phone')
    page.locator('.login-submit').click()
    page.get_by_text('уже указан у другого').wait_for()
    phone.fill('900000007')
    page.locator('.login-submit').click()
    code=page.locator('.login-code input')
    code.wait_for()
    page.get_by_text('+992 90 *** ** 07').wait_for()
    assert page.get_by_role('button',name=re.compile('Новый код через')).is_disabled()
    code.press_sequentially('12a3')
    assert code.input_value()=='123'
    shot('code')
    page.evaluate("document.documentElement.classList.add('dark')")
    shot('code-dark')
    page.evaluate("document.documentElement.classList.remove('dark')")
    code.press_sequentially('999')
    page.get_by_text('Осталось попыток: 4').wait_for()
    page.wait_for_function("document.querySelector('.login-code input').value===''")
    shot('wrong')
    page.get_by_role('button',name='Отправить код ещё раз').click()
    page.get_by_role('button',name=re.compile('Новый код через (60|59|58)')).wait_for()
    page.locator('.login-code input').fill('000000')
    page.get_by_text('Войдите заново').wait_for()
    page.locator('#daily-login-username').wait_for()
    sign_in()
    page.locator('#daily-login-phone').fill('900000007')
    page.locator('.login-submit').click()
    page.locator('.login-code input').wait_for()
    page.wait_for_timeout(400)
    page.set_viewport_size({'width':375,'height':812})
    box=page.locator('.login-card').bounding_box()
    assert box['x']>=0 and box['x']+box['width']<=375,box
    shot('mobile')
    page.set_viewport_size({'width':1366,'height':768})
    page.locator('.login-code input').fill('123456')
    page.locator('.app-header .search-input').first.wait_for(timeout=30000)
    assert page.url==origin+'/settings?view=theme' and page.evaluate("localStorage.getItem('username')")=='fixture',page.url
    assert page.evaluate("localStorage.getItem('access_token')")=='fixture'
    print('Phone, code, wrong code, resend, restart and sign-in OK',flush=True)
    for reason,text in (('outside_working_hours','Рабочее время закончилось'),('otp_required','начался новый день')):
        page.wait_for_load_state('load'); page.wait_for_timeout(2500)  # a session is ended while someone works, not while the page still opens
        ended[0]=reason
        page.evaluate("localStorage.setItem('access_token','fixture');localStorage.setItem('refresh_token','fixture')")
        page.evaluate("fetch('http://10.65.10."+('19' if target=='test' else '20')+":7575/users/me').catch(()=>{})")
        page.get_by_text(text).wait_for()
        assert not page.evaluate("localStorage.getItem('access_token')") and page.url==origin+'/login'
        ended[0]=None
        page.evaluate("localStorage.setItem('access_token','fixture');localStorage.setItem('refresh_token','fixture');localStorage.setItem('role_ids','[3]');localStorage.setItem('login_time',String(Date.now()));location.assign('/settings')")
        page.locator('.app-header .search-input').first.wait_for(timeout=30000)
    print('A session ended by the server returns to login with the reason',flush=True)
    assert not errors,errors
    browser.close()
