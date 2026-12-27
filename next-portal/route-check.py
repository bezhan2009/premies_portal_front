"""Compare application navigation in isolated tabs. No bank service is contacted."""
import json,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_fixture import setup

target,work,report=sys.argv[1:]
assert target in ('test','production')
site=Path(work)/('next-'+target)
paths,origin,local,errors,loads=setup(target,site)
results={}
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="chrome",headless=True)
    page=browser.new_page(service_workers='block',reduced_motion='reduce')
    page.set_default_timeout(15000)
    page.route_web_socket('**/*',lambda ws:None)
    page.route('**/*',local)
    page.on('console',lambda m:errors.append(m.text[:165]) if m.type=='error' and m.text.startswith(('TypeError:', 'ReferenceError:', 'A client-side exception','SyntaxError:')) else None)
    page.on('pageerror',lambda error:errors.append(str(error)[:130]))
    page.add_init_script("""if(window===top)Object.assign(localStorage,{
      access_token:'synthetic',refresh_token:'synthetic',role_ids:JSON.stringify(Array.from({length:80},(_,i)=>i+1)),
      user_id:'1',username:'fixture',password_check_done:'true','daily-interface-preset-20261111':'1'
    });""")
    page.on('dialog',lambda dialog:dialog.dismiss())
    def start():
        page.goto(origin+'/settings',wait_until='domcontentloaded',timeout=60000)
        page.locator('#root .app-header').first.wait_for(timeout=50000)
        page.evaluate('window.__activWinter.set({enabled:false})')
    start()
    for route in sorted(paths-{'/login'}):
        path=route.removesuffix('/*')
        if not page.locator('#root .app-header').count():start()
        errors.clear()
        before=len(loads)
        if target=='production' and path in ('/operator/reports','/operator/premies','/atm/cashbycode','/cashback/qr-list/settings','/operator/mobile-main-accounts','/operator/proxy-pay','/cashback/qr-list/limits','/agent-sms/auto-push'):start()
        try:
            page.evaluate("""path=>{
              window.history.pushState({},'',path);
              window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}));
            }""",path)
            if path=='/groups':
                # The group tab first enters feedback, which redirects operators
                # after the lazy feedback module and role checks finish.
                # Two shallow navigations can finish before Playwright observes
                # the second frame event. Check the final URL and Next entry.
                page.wait_for_function("""()=>location.pathname==='/operator/feedback'
                    && !location.search && history.state?.as==='/operator/feedback'""",timeout=15000)
                page.locator('.app-header').first.wait_for()
            page.wait_for_timeout(180)
            page.wait_for_function("!document.querySelector('#app-startup,.daily-loading')",timeout=8000)
            page.wait_for_timeout(300)
            state=page.evaluate("""()=>{const root=document.getElementById('root');return {
              url:location.pathname,
              present:!!root?.innerText.trim(),
              heading:root?.querySelector('h1,h2,h3')?.textContent.trim().slice(0,55)||'',
              fields:root?.querySelectorAll('input,textarea,select').length||0,
              tables:root?.querySelectorAll('table').length||0,
              actions:root?.querySelectorAll('button').length||0,
            }}""")
        except Exception as exc:
            state={'present':False,'url':page.url}
            errors.append(str(exc)[:100])
        results[path]={**state,'errors':list(errors),'chunks':sum('/_next/' in url for url in loads[before:])}
        if not state.get('present') and not errors:
            page.wait_for_timeout(800)
            state['present']=page.evaluate("!!document.getElementById('root')?.innerText.trim()")
            results[path]['present']=state['present']
            results[path]['errors']=list(errors)
        if errors or not state['present'] or state.get('url')=='/404':
            print('CHECK',path,errors[:1],state.get('url'),flush=True)
        if len(results)%15==0:print('Checked',len(results),flush=True)
        Path(report).write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
    failures=[path for path,row in results.items() if row['errors'] or not row['present'] or row.get('url') in ('/404','/login')]
    print('total',len(results),'failed',len(failures),flush=True)
    browser.close()
    assert not failures,failures
