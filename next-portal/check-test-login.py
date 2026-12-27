"""Read-only Daily login and navigation. Forward the authentication requests via verified SSH."""
import getpass, sys, time
def secret(prompt):
    if sys.stdin.isatty():
        return getpass.getpass(prompt)
    return sys.stdin.readline().rstrip("\r\n")
from http.client import HTTPConnection
from pathlib import Path
from urllib.parse import urlsplit
import paramiko
from playwright.sync_api import sync_playwright

target=sys.argv[1] if len(sys.argv)>1 else 'test'
ip={'test':'10.65.10.19','production':'10.65.10.20'}[target]
site='http://'+ip+':3000'
ssh=paramiko.SSHClient()
ssh.load_system_host_keys(str(Path.home()/'.ssh/known_hosts'))
ssh.set_missing_host_key_policy(paramiko.RejectPolicy())
ssh.connect(ip,port=42588 if target=='test' else 42587,username='bkarimov',
            password=secret('SSH password ') if target=='test' else None,
            timeout=12,auth_timeout=12,banner_timeout=12)
user=input(target+' operator ')
password=secret('Daily password ')
sent=False
auth=[]
calls={}
errors=[]
def handle(route):
    global sent
    r=route.request
    url=urlsplit(r.url)
    if url.hostname!=ip or url.scheme!='http':
        return route.abort()
    if url.port==3000 and r.method=='GET' and (r.resource_type=='document' or url.path.startswith(('/assets/','/_next/','/daily-controls-','/winter-'))):
        return route.continue_()
    allowed={'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'authorization,content-type',
             'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Credentials':'true'}
    if r.method=='OPTIONS':
        return route.fulfill(status=204,headers=allowed)
    login=url.path=='/auth/sign-in' and r.method=='POST' and not sent
    read=r.method=='GET' and url.path in ('/auth/translate-token','/roles/user/my','/api/groups/unread-count','/api/feedback/unread-count',
        '/knowledge/bases','/knowledge/docs','/knowledge','/merchants','/api/groups')
    if url.port!=7575 or not (login or read):
        return route.fulfill(status=403,headers=allowed,json={'error':'Disabled during read-only check'})
    if login:sent=True
    conn=HTTPConnection(ip,7575,timeout=15)
    try:
        conn.sock=ssh.get_transport().open_channel('direct-tcpip',('127.0.0.1',7575),('127.0.0.1',0),timeout=10)
        conn.sock.settimeout(20)
        headers={k:v for k,v in r.headers.items() if k in ('authorization','content-type','origin','accept')}
        conn.request(r.method,url.path+('?' +url.query if url.query else ''),body=r.post_data_buffer,headers=headers)
        reply=conn.getresponse()
        data=reply.read()
        calls.setdefault(url.path,[]).append(reply.status)
        if url.path.startswith('/auth/') or url.path=='/roles/user/my':
            print(url.path,reply.status,flush=True)
            if login:auth.append(reply.status)
        return route.fulfill(body=data,status=reply.status,headers=allowed,content_type='application/json')
    finally:
        conn.close()

try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',headless=True)
        page=browser.new_page(service_workers='block')
        page.set_default_timeout(75000)
        page.route_web_socket('**/*',lambda ws:None)
        page.route('**/*',handle)
        page.on('pageerror',lambda exc:errors.append(type(exc).__name__))
        page.goto(site+'/settings',wait_until='domcontentloaded')
        page.locator('input[type=password]').first.wait_for()
        page.locator('form input[autocomplete=username]').fill(user)
        page.locator('form input[autocomplete=current-password]').fill(password)
        del password
        began=time.perf_counter()
        with page.expect_response(lambda res:urlsplit(res.url).path=='/auth/sign-in' and res.request.method=='POST',timeout=35000):
            page.locator('form button[type=submit]').first.click()
        if auth!=[200]:
            raise SystemExit(target+' sign-in not confirmed. No retry.')
        page.locator('#root .app-header .search-input').first.wait_for(timeout=90000)
        print(target,'authenticated header rendered after submit (ms)',round((time.perf_counter()-began)*1000),flush=True)
        assert page.url==site+'/settings', 'Lost sign-in return address'
        field=page.locator('.app-header .search-input').first
        field.fill('База знаний')
        option=page.locator('.app-header [role=option]').filter(has_text='/user/knowledge-base')
        page.wait_for_timeout(600)
        print('KB option available',bool(option.count()),flush=True)
        option.first.click(timeout=5000)
        page.wait_for_url(site+'/user/knowledge-base')
        page.wait_for_timeout(2400)
        print('KB search navigation',page.url==site+'/user/knowledge-base',calls,flush=True)
        page.go_back(wait_until='domcontentloaded')
        page.wait_for_url(site+'/settings',timeout=10000)
        page.go_forward(wait_until='domcontentloaded')
        page.wait_for_url(site+'/user/knowledge-base',timeout=10000)
        page.wait_for_timeout(1500)
        assert page.locator('#root .app-header').count()
        print('history OK',calls,flush=True)
        qr='/agent-qr/transactions/list' if target=='test' else '/agent-qr/merchants'
        for path in [qr,'/operator/knowledge-base','/groups','/submit-feedback','/settings']:
            page.goto(site+path,wait_until='domcontentloaded')
            page.wait_for_function("!document.querySelector('#app-startup,.daily-loading')",timeout=30000)
            page.wait_for_timeout(1300)
            expected=('/feedback?tab=groups','/operator/feedback') if path=='/groups' else (path,)
            print(path, 'entered' if page.url in [site+x for x in expected] else 'redirect', 'tables',page.locator('table').count(),'inputs',page.locator('input,textarea').count(),flush=True)
        print('GET results',calls,'exceptions',errors,flush=True)
        print('Token conversions',len(calls.get('/auth/translate-token',[])),flush=True)
        assert '/auth/translate-token' not in calls
        assert not errors and all(200 in calls.get(key,[]) for key in ('/roles/user/my','/knowledge/bases'))
        browser.close()
finally:
    ssh.close()
