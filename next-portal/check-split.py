"""Local browser regression checks with synthetic data. No requests leave the fixture."""
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile
import sys,re
from playwright.sync_api import sync_playwright
from browser_fixture import setup

target,work=sys.argv[1:]
site=Path(work)/('next-'+target)
_,origin,local,errors,loads=setup(target,site)
chunks={f.name:f.read_bytes() for f in (site/'_next/static').rglob('*.js') if 200000<f.stat().st_size<2000000}
def find_chunk(*markers):
    matches=[name for name,data in chunks.items() if all(m in data for m in markers)]
    assert len(matches)==1,(markers,matches)
    return matches[0]

charts=find_chunk(b'recharts-wrapper',b'createCharts')
excel=find_chunk(b'SheetJS',b'writeFileSync',b'book_new')
pdf=find_chunk(b'createPdf',b'html2canvas',b'jsPDF')
extra=find_chunk(b'pdfjsLib',b'createViewer') if target=='test' else find_chunk(b'createMargins',b'SheetJS',b'0.18.5')
def fetched(name):return any(name in url and url.endswith('.js') for url in loads)
def fulfill(route):
    path=urlsplit(route.request.url).path
    fixtures={'/logs/stats':{'INFO':7,'WARN':2},'/audit/logs':{'logs':[{'id':1,'timestamp':'2026-01-02','username':'fixture-operator','action':'open'}],'total':1}}
    if route.request.method=='GET':
        for name,data in fixtures.items():
            if path.endswith(name):return route.fulfill(json=data,headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true'})
    return local(route)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(service_workers='block',reduced_motion='reduce')
    page.set_default_timeout(30000)
    page.route_web_socket('**/*',lambda ws:None)
    page.route('**/*',fulfill)
    page.on('pageerror',lambda exc:errors.append(str(exc)[:150]))
    page.on('dialog',lambda d:(errors.append(d.message[:90]),d.dismiss()))
    page.add_init_script("""if(window===top)Object.assign(localStorage,{
      access_token:'synthetic',refresh_token:'synthetic',role_ids:JSON.stringify(Array.from({length:80},(_,i)=>i+1)),
      user_id:'1',username:'fixture',password_check_done:'true','daily-interface-preset-20261111':'1'
    });""")
    def visit(path):
        page.goto(origin+path,wait_until='domcontentloaded',timeout=75000)
        page.locator('#root .app-header').first.wait_for(timeout=60000)
        page.wait_for_timeout(550)
        assert not errors,errors
    visit('/settings')
    for marker in [charts,excel,pdf,extra,'customer-addon-','premiums-report-excel-','terminal-statistics-portfolio-']:
        assert not fetched(marker),marker
    print(target,'settings excludes all optional engines and extensions')
    visit('/admin/logs')
    page.locator('.recharts-wrapper svg').first.wait_for()
    assert fetched(charts) and not fetched(excel)
    print('Chart mounted')
    visit('/admin/audit-logs')
    button=page.get_by_role('button',name=re.compile('Excel|Экспорт',re.I)).first
    button.wait_for()
    assert not fetched(excel)
    with page.expect_download() as download:button.click()
    assert fetched(excel)
    with ZipFile(download.value.path()) as xlsx:
        assert xlsx.testzip() is None
        assert any(b'fixture-operator' in xlsx.read(path) for path in xlsx.namelist() if path.endswith('.xml'))
    print('Excel loaded on click, downloaded workbook contains fixture row')
    if target=='production':
        for path,tag in [('/operator/reports','daily-operator-report-shell'),('/operator/premies','daily-premiums-page'),('/customers','daily-customer-page'),('/agent-sms/auto-push','daily-auto-push')]:
            visit(path)
            page.wait_for_function("tag=>!!customElements.get(tag)&&!!document.querySelector(tag)?.childElementCount",arg=tag)
            print(path,'mounted',tag)
    assert not fetched(pdf)
    # Exercise the emitted PDF engine directly in the isolated localhost fixture.
    # The renderer must generate a document rather than just resolve its import.
    path=next((site/'_next/static').rglob(pdf)).relative_to(site).as_posix()
    result=page.evaluate("""async path=>{
      let requireChunk;
      const queue=window.webpackChunk_N_E;
      queue.push([[900000],{},runtime=>{requireChunk=runtime}]);
      const before=new Set(Object.keys(requireChunk.m));
      await import('/'+path);
      const factory=Object.keys(requireChunk.m).filter(key=>!before.has(key))
        .map(key=>requireChunk(key)).find(mod=>mod.createPdf).createPdf;
      const pdf=factory({commonjsGlobal:window,__publicField:(obj,k,v)=>Object.defineProperty(obj,k,{value:v,writable:true,configurable:true,enumerable:true}),
        getDefaultExportFromCjs:m=>m?.__esModule&&m.default?m.default:m});
      const el=document.createElement('div');
      el.textContent='Daily fixture report';
      document.body.appendChild(el);
      const data=await pdf().from(el).outputPdf('arraybuffer');
      return [new TextDecoder().decode(data.slice(0,5)),data.byteLength];
    }""",path)
    assert result[0]=='%PDF-' and result[1]>1000,result
    print('PDF generated',result)
    assert not errors,errors
    browser.close()
