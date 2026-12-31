"""Backfill page with synthetic answers: count, confirm, pay, errors, narrow screen.
python check-repair.py WORK_DIRECTORY SCREENSHOT_DIRECTORY"""
from pathlib import Path
from urllib.parse import urlsplit
import json,sys
from playwright.sync_api import sync_playwright
from browser_fixture import setup
work,shots=map(Path,sys.argv[1:]);shots.mkdir(exist_ok=True)
_,origin,local,errors,_=setup('production',work/'next-production')
calls=[];state={'step':'none','retry':True,'missing':False,'fail':False}
run=lambda status,message,**x:{'id':'r1','from':'2026-12-29','to':'2026-12-29','status':status,'message':message,'total_minor':0,'created_login':'operator','confirmed_login':'','created_at':'2026-12-30T10:00:00Z','confirmed_at':None}|x
part=lambda n,m:{'count':n,'minor':m}
plan={'proxy':part(37,371850),'deposits':part(2,20100),'retry':part(1,10050),'qr':part(3,900),'atm':part(4,1000)}
cashback={'running':False,'status':'failed','last_error':'сводка','job_progress':{'return_cashback_card':{'id':'return_cashback_card','message':'Подходящих операций: 9','last_error':'АБС отклонила: 1'}}}
def answer():
    base={'run':None,'notes':[],'history':[],'can_retry':state['retry'],'max_days':7}
    if state['step']=='loading':return base|{'run':run('loading','Загружаю Proxy Pay за 29.12.2026')}
    if state['step']=='ready':return base|{'run':run('ready','Посчитано. Платежей ещё не было.'),'plan':plan,'notes':['Proxy Pay: 1 — нет ответа АБС, нужна сверка'],'history':[run('done','Proxy Pay: проведено 12, ждёт подтверждения АБС 0, не оплачено 0',id='r0',total_minor=120600)]}
    if state['step']=='done':return base|{'run':run('done','Proxy Pay: проведено 37, ждёт подтверждения АБС 0, не оплачено 0. QR-кешбэк: проведено 3, ждёт подтверждения АБС 0, не оплачено 0',total_minor=372750,confirmed_login='operator',confirmed_at='2026-12-30T10:05:00Z')}
    return base
def fulfill(route):
    req=route.request;path=urlsplit(req.url).path;h={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true'}
    if req.method!='OPTIONS' and path.startswith('/daily-tasks/repair'):
        if state['missing']:return route.fulfill(status=404,json={},headers=h)
        if req.method!='GET':
            calls.append((req.method,path,req.post_data_json if req.post_data else None))
            if state['fail']:return route.fulfill(status=409,json={'error':'Расчёт старше 30 минут. Посчитайте период заново.'},headers=h)
            state['step']='done' if path.endswith('/pay') else 'loading'
            return route.fulfill(status=202,json={},headers=h)
        result=answer()
        if state['step']=='loading':state['step']='ready'
        return route.fulfill(json=result,headers=h)
    if path=='/daily-tasks/jobs/activity':return route.fulfill(json={'jobs':{},'checked_at':'2026-12-30T10:00:00Z'},headers=h)
    if path=='/daily-tasks/jobs/backfill/status':return route.fulfill(json=cashback,headers=h)
    return local(route)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(viewport={'width':1360,'height':900},service_workers='block',reduced_motion='reduce')
    page.set_default_timeout(15000)
    page.route_web_socket('**/*',lambda ws:None);page.route('**/*',fulfill);page.on('pageerror',lambda e:errors.append(str(e)[:200]))
    page.add_init_script("""if(window===top)Object.assign(localStorage,{access_token:'synthetic',refresh_token:'synthetic',role_ids:JSON.stringify(Array.from({length:80},(_,i)=>i+1)),user_id:'1',username:'fixture',password_check_done:'true','daily-interface-preset-20261111':'1'});""")
    # The shared /assets add-ons live on the server only; a pass-through stands in for them here.
    page.add_init_script("if(window===top)window.__dailyAssistFactories=new Proxy({},{get:()=>()=>props=>props.children??null})")
    route=next(p for p in json.loads(Path('generated/paths.json').read_text()) if 'daily-tasks' in p or 'daily_tasks' in p)
    open_page=lambda:page.goto(origin+route,wait_until='domcontentloaded',timeout=60000)
    open_page();card=page.locator('.ant-card',has_text='загрузить и оплатить период').first;card.wait_for()
    count=card.get_by_role('button',name='Загрузить и посчитать');count.click()
    pay=card.get_by_role('button',name='Оплатить 37 на 3 718,50 TJS'.replace(' 718','\u00a0718'));pay.wait_for()
    assert calls==[('POST','/daily-tasks/repair',calls[0][2])] and set(calls[0][2])=={'from','to'},calls
    assert not card.get_by_role('checkbox',name='отказ АБС').is_checked() and not card.get_by_role('checkbox',name='QR').is_checked()
    assert not card.get_by_role('checkbox',name='Комиссии банкоматов').is_checked()
    card.get_by_role('checkbox',name='QR').check();card.get_by_role('checkbox',name='Комиссии банкоматов').check()
    page.get_by_text('Подходящих операций: 9').wait_for();page.get_by_text('АБС отклонила: 1').wait_for();assert page.get_by_text('сводка').count()==0
    page.screenshot(path=shots/'ready.png')
    card.get_by_role('button',name='Оплатить 44').click()
    dialog=page.get_by_role('dialog');dialog.wait_for();page.wait_for_timeout(300);page.screenshot(path=shots/'confirm.png')
    dialog.get_by_role('button',name='Отмена').click();dialog.wait_for(state='hidden');assert len(calls)==1
    state['fail']=True;card.get_by_role('button',name='Оплатить 44').click();dialog.get_by_role('button',name='Оплатить').click()
    card.get_by_text('Расчёт старше 30 минут').wait_for();dialog.wait_for(state='hidden');state['fail']=False
    card.get_by_role('button',name='Оплатить 44').click();dialog.get_by_role('button',name='Оплатить').dblclick()
    card.get_by_text('проведено 37').wait_for()
    pays=[c for c in calls if c[1].endswith('/pay')];assert pays[1:]==[('POST','/daily-tasks/repair/r1/pay',{'parts':['proxy','qr','atm'],'total_minor':373750,'confirmed':True})],pays
    dialog.wait_for(state='hidden');page.screenshot(path=shots/'done.png')
    state.update(step='ready',retry=False);open_page();card.get_by_role('button',name='Оплатить 37').wait_for()
    assert card.get_by_role('checkbox',name='отказ АБС').count()==0
    page.evaluate("document.documentElement.classList.add('dark');document.body.classList.add('dark');document.documentElement.dataset.theme='dark'");page.wait_for_timeout(300);page.screenshot(path=shots/'dark.png')
    page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(400);card.scroll_into_view_if_needed();page.screenshot(path=shots/'phone.png')
    box=card.bounding_box();assert box['width']<=390,box
    state['missing']=True;open_page();page.locator('.ant-card',has_text='задним числом').first.wait_for();page.wait_for_timeout(500);assert card.count()==0
    assert not errors,errors
    print('repair card: count, cancel, refusal, one payment per confirmation, role, dark, phone, old server: OK')
