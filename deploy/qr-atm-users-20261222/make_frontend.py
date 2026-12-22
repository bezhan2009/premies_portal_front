#!/usr/bin/env python3
"""Builds the frontend part of this release from the live static site.

The application code is the lazy chunk 110; it is patched with exact
single-match replacements, saved under a new content hash, and the chunk
loader plus every page that names the loader (index.html and the prerendered
_daily pages) are repointed. Output: frontend/site (changed files only).

  python3 make_frontend.py            from the live container
  python3 make_frontend.py <site dir>  from a copy of the live site (tests)
"""
import gzip, hashlib, shutil, subprocess, sys
from pathlib import Path

REL = Path(__file__).resolve().parent
LIVE = 'daily_activ-frontend-1'
ROOT = '/usr/share/nginx/html'
CHUNK = '_next/static/chunks/110.708a2ac7af147087.js'
LOADER = '_next/static/chunks/webpack-2729d58e3468d4c7.js'
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else None


def live(path):
    if SOURCE:
        return (SOURCE / path).read_bytes()
    return subprocess.check_output(['docker', 'exec', LIVE, 'cat', f'{ROOT}/{path}'])


def pages():
    if SOURCE:
        return sorted(str(p.relative_to(SOURCE)) for p in (SOURCE / '_daily').rglob('*.html'))
    out = subprocess.check_output(['docker', 'exec', LIVE, 'find', f'{ROOT}/_daily', '-type', 'f', '-name', '*.html']).decode()
    return sorted(line[len(ROOT) + 1:] for line in out.splitlines())


def name(path, data):
    stem = Path(path).name.split('.')[0].split('-')[0]
    sep = '.' if Path(path).name[len(stem)] == '.' else '-'
    return str(Path(path).with_name(f'{stem}{sep}{hashlib.sha256(data).hexdigest()[:16]}.js'))


# ---------------------------------------------------------------- 1. QR ---
# A long period is requested in parts of two calendar months, one after
# another with a 10 second pause. Parts start at 00:00 and end at 23:59, so
# they never overlap. `limit` is the period (in months) from which the split
# starts: 2 for THEM ON US and US ON US, 6 for US ON THEM.
QR_PARTS = (
    'function %(parts)s(S,E,step,limit){let rx=/^(\\d{4})-(\\d{2})-(\\d{2})T\\d{2}:\\d{2}$/;'
    'if(!rx.test(String(S))||!rx.test(String(E)))return[[S,E]];'
    'let day=T=>{let[,a,b,c]=T.match(rx).map(Number);return new Date(a,b-1,c)},'
    'add=(T,n)=>{let r=new Date(T.getFullYear(),T.getMonth()+n,1);return r.setDate(Math.min(T.getDate(),new Date(r.getFullYear(),r.getMonth()+1,0).getDate())),r},'
    'text=T=>[T.getFullYear(),String(T.getMonth()+1).padStart(2,"0"),String(T.getDate()).padStart(2,"0")].join("-"),'
    'first=day(S),last=day(E),out=[],from=S;if(add(first,limit)>last)return[[S,E]];'
    'for(let n=1;n<400;n++){let next=add(first,step*n);if(next>last)break;'
    'out.push([from,text(new Date(next.getFullYear(),next.getMonth(),next.getDate()-1))+"T23:59"]),from=text(next)+"T00:00"}'
    'return out.push([from,E]),out}'
    'function %(pause)s(signal){return new Promise((ok,no)=>{if(signal?.aborted)return no(signal.reason);'
    'let timer=setTimeout(ok,1e4);signal?.addEventListener("abort",()=>{clearTimeout(timer),no(signal.reason)},{once:!0})})}'
)
QR_LOADER_HELPERS = QR_PARTS % {'parts': 'qrParts', 'pause': 'qrPause'} + (
    'async function qrSeries(parts,load,signal){let out=[],seen=new Set;'
    'for(let n=0;n<parts.length;n++){n&&await qrPause(signal);let rows=await load(parts[n][0],parts[n][1]),fresh=[];'
    'for(let row of rows){let key=JSON.stringify(row);seen.has(key)||(fresh.push(key),out.push(row))}'
    'for(let key of fresh)seen.add(key)}return out}'
)
QR_FETCH_HELPERS = QR_PARTS % {'parts': 'dailyQrParts', 'pause': 'dailyQrPause'} + (
    'async function dailyPremiumQRSeries(S,E,load,signal){let parts=dailyQrParts(S,E,2,2);if(parts.length<2)return load(S,E);'
    'let out=[],seen=new Set;for(let n=0;n<parts.length;n++){n&&await dailyQrPause(signal);'
    'let response=await load(parts[n][0],parts[n][1]);if(!response.ok)return response;let rows=await response.json(),fresh=[];'
    'if(!Array.isArray(rows))return new Response(JSON.stringify(rows),{status:502,headers:{"Content-Type":"application/json"}});'
    'for(let row of rows){let key=JSON.stringify(row);seen.has(key)||(fresh.push(key),out.push(row))}for(let key of fresh)seen.add(key)}'
    'return new Response(JSON.stringify(out),{status:200,headers:{"Content-Type":"application/json"}})}'
)
QR_AUTH = 'O?{Authorization:`Bearer ${O}`}:void 0'
QR = [
    # helpers inside the «Все QR» loader
    ('&&B<=23&&P<=59}async function G({backendQR:T,premiumBackend:N,start:I,end:M,token:O="",signal:B,request:P=fetch,banks:D=[],onSource:U}){',
     '&&B<=23&&P<=59}' + QR_LOADER_HELPERS + 'async function G({backendQR:T,premiumBackend:N,start:I,end:M,token:O="",signal:B,request:P=fetch,banks:D=[],onSource:U}){'),
    # each part may take as long as one request did before, plus the pauses
    ('"Превышено время загрузки QR. Уменьшите период и повторите запрос","TimeoutError")),12e4);',
     '"Превышено время загрузки QR. Уменьшите период и повторите запрос","TimeoutError")),12e4+13e4*(qrParts(I,M,2,2).length-1));'),
    ('async function Z(N,O){let B=[],P=new Set,D=(O,B)=>`${String(T).replace(/\\/+$/,"")}/${N}?${new URLSearchParams({start_date:I,end_date:M,page:String(O),limit:String(B)})}`;',
     'async function Z(N,O,S=I,E=M){let B=[],P=new Set,D=(O,B)=>`${String(T).replace(/\\/+$/,"")}/${N}?${new URLSearchParams({start_date:S,end_date:E,page:String(O),limit:String(B)})}`;'),
    ('P=await Promise.allSettled([Z("transactions","US ON THEM"),J(N?R(N,"US ON US",I,M):(T=new URLSearchParams({acc:"17507972690808713012",dt1:F(I),dt2:F(M),trn_acc_code:"20216972",descr:"Оплата"}),`/api/atm/services/stmnt_ac.php?${T.toString()}`),"US ON US",' + QR_AUTH + '),N?J(R(N,"THEM ON US",I,M),"THEM ON US",' + QR_AUTH + '):Z("incoming_tx","THEM ON US")].map(',
     'P=await Promise.allSettled([qrSeries(qrParts(I,M,2,6),(S,E)=>Z("transactions","US ON THEM",S,E),q.signal),'
     'qrSeries(qrParts(I,M,2,2),(S,E)=>J(N?R(N,"US ON US",S,E):(T=new URLSearchParams({acc:"17507972690808713012",dt1:F(S),dt2:F(E),trn_acc_code:"20216972",descr:"Оплата"}),`/api/atm/services/stmnt_ac.php?${T.toString()}`),"US ON US",' + QR_AUTH + '),q.signal),'
     'qrSeries(qrParts(I,M,2,2),(S,E)=>N?J(R(N,"THEM ON US",S,E),"THEM ON US",' + QR_AUTH + '):Z("incoming_tx","THEM ON US",S,E),q.signal)].map('),
    # the separate US ON US / THEM ON US tabs
    ('I)?fetch("http://10.65.10.20:7575/qr-premiums/source?"+new URLSearchParams({type:I,start_date:M,end_date:O,...B?{prefix:B}:{}}),{...N,headers:{...N.headers,Authorization:"Bearer "+localStorage.getItem("access_token")}}):fetch(T,N)}',
     'I)?dailyPremiumQRSeries(M,O,(S,E)=>fetch("http://10.65.10.20:7575/qr-premiums/source?"+new URLSearchParams({type:I,start_date:S,end_date:E,...B?{prefix:B}:{}}),{...N,headers:{...N.headers,Authorization:"Bearer "+localStorage.getItem("access_token")}}),N.signal):fetch(T,N)}'
     + QR_FETCH_HELPERS),
]

# ------------------------------------------------- 2. ATM table paging ---
# `pageSize` without a handler pinned the tables to 20 rows: the size
# selector did nothing. `defaultPageSize` leaves the choice to the table.
PAGING_OLD = 'pagination:{pageSize:20,showSizeChanger:!0}'
PAGING_NEW = 'pagination:{defaultPageSize:20,showSizeChanger:!0,pageSizeOptions:[10,20,50,100],showTotal:T=>`Всего: ${T}`,locale:{items_per_page:"/ стр."}}'

# --------------------------------------------- 3. index and OKATO by hand ---
ADDRESS = [
    # a value typed by hand is kept until the address itself is changed
    ('let B=mvdAddressOptions(N,T,I).pair;for(let N of["zip","okato"]){let I=B?.[N]||"";String(T[N]??"")!==I&&(M[N]=I)}return M}',
     'let B=mvdAddressOptions(N,T,I).pair;for(let N of["zip","okato"]){if(mvdManualCodes.get(arguments[3])?.[N])continue;let I=B?.[N]||"";String(T[N]??"")!==I&&(M[N]=I)}return M}let mvdManualCodes=new WeakMap;'),
    ('let N=mvdAddressPatch(T.getFieldValue("address")||M,K,O);Object.keys(N).length&&T.setFieldsValue({address:N})},[M,K,O,T]);',
     'let N=mvdAddressPatch(T.getFieldValue("address")||M,K,O,T);Object.keys(N).length&&T.setFieldsValue({address:N})},[M,K,O,T]);'),
    ('D=changeMVDAddress({...B,[N]:{...B[N],[P]:M[N]?.[P]}},N,I);Object.assign(D,mvdAddressPatch({...B,...D},K,O)),T.setFieldsValue({address:D})}',
     'D=changeMVDAddress({...B,[N]:{...B[N],[P]:M[N]?.[P]}},N,I);"zip"in D&&mvdManualCodes.delete(T),Object.assign(D,mvdAddressPatch({...B,...D},K,O,T)),T.setFieldsValue({address:D})}'),
    ('label:"Индекс",rules:[{required:!0,message:"Выберите адрес из справочника"},{pattern:/^[0-9]{6}$/,message:"Индекс должен содержать 6 цифр"}],extra:"Автоматически из адресного справочника",children:jsxRuntimeExports.jsx(Input$1,{readOnly:!0,inputMode:"numeric",placeholder:"Заполнится по адресу"})',
     'label:"Индекс",rules:[{required:!0,message:"Укажите индекс"},{pattern:/^[0-9]{6}$/,message:"Индекс должен содержать 6 цифр"}],extra:"Из адресного справочника, можно ввести вручную",children:jsxRuntimeExports.jsx(Input$1,{inputMode:"numeric",maxLength:6,placeholder:"Заполнится по адресу или введите вручную",onChange:()=>{mvdManualCodes.set(T,{...mvdManualCodes.get(T),zip:!0})}})'),
    ('label:"ОКАТО",rules:[{required:!0,message:"Выберите адрес из справочника"}],extra:"Автоматически из адресного справочника",children:jsxRuntimeExports.jsx(Input$1,{readOnly:!0,placeholder:"Заполнится по адресу"})',
     'label:"ОКАТО",rules:[{required:!0,message:"Укажите ОКАТО"},{pattern:/^[0-9]{4,10}$/,message:"ОКАТО должен содержать от 4 до 10 цифр"}],extra:"Из адресного справочника, можно ввести вручную",children:jsxRuntimeExports.jsx(Input$1,{inputMode:"numeric",maxLength:10,placeholder:"Заполнится по адресу или введите вручную",onChange:()=>{mvdManualCodes.set(T,{...mvdManualCodes.get(T),okato:!0})}})'),
    ('message:"В этом населённом пункте разные индексы. Выберите улицу из подсказок — индекс и ОКАТО заполнятся автоматически."',
     'message:"В этом населённом пункте разные индексы. Выберите улицу из подсказок — индекс и ОКАТО заполнятся автоматически, либо введите их вручную."'),
    ('"Индекс и ОКАТО всегда заполняются из справочника адресов и МВД при выборе адреса."',
     '"Индекс и ОКАТО заполняются из справочника адресов и МВД при выборе адреса. Их можно исправить или ввести вручную; после смены адреса они подставляются заново."'),
]

# ------------------------------------------------ 4. user administration ---
USERS_ORDER = (
    'dailyUsersOrder=T=>{let N=T=>String(T.department_code||""),'
    'I=T=>String(T.full_name||`${T.last_name||""} ${T.first_name||""}`.trim()||T.username||"").trim().replace(/\\s+/g," ").toLocaleLowerCase("ru-RU").replace(/ё/g,"е");'
    'return[...T].sort((T,M)=>(""===N(T))-(""===N(M))||N(T).localeCompare(N(M))||I(T).localeCompare(I(M),"ru")||Number(T.id)-Number(M.id))},'
)
USERS = [
    # fixed order: department code, then name
    ('tA=z.trim().toLowerCase(),tv=R.filter(T=>!tA||[T.full_name,T.first_name,T.last_name,T.username,',
     'tA=z.trim().toLowerCase(),' + USERS_ORDER + 'tv=dailyUsersOrder(R).filter(T=>!tA||[T.department_code,T.full_name,T.first_name,T.last_name,T.username,'),
    # a heading before the first user of every department
    ('children:tb.map(T=>(0,lg.jsxs)("div",{className:"request-list-card","data-user-locked":!!T.access_locked,',
     'children:tb.map((T,dI)=>(0,lg.jsxs)(eg.Fragment,{children:[(0===dI||String(tb[dI-1].department_code||"")!==String(T.department_code||""))&&'
     '(0,lg.jsxs)("div",{className:"users-department-heading",role:"heading","aria-level":2,'
     'style:{gridColumn:"1 / -1",display:"flex",alignItems:"baseline",gap:10,padding:"10px 4px 2px",fontWeight:700,fontSize:15,borderBottom:"1px solid var(--border-color, #d7dde6)"},'
     'children:[(0,lg.jsx)("span",{children:T.department_code?`${T.department_code} \xb7 ${X.find(N=>N.department_code===T.department_code)?.department_name||"Подразделение"}`:"Без подразделения"}),'
     '(0,lg.jsxs)("span",{style:{fontWeight:400,opacity:.7,fontSize:13},children:["сотрудников: ",tv.filter(N=>String(N.department_code||"")===String(T.department_code||"")).length]})]}),'
     '(0,lg.jsxs)("div",{className:"request-list-card","data-user-locked":!!T.access_locked,'),
    (']},T.id))}),ty>1&&(0,lg.jsxs)("div",{className:"admin-pagination",',
     ']},T.id)]},T.id))}),ty>1&&(0,lg.jsxs)("div",{className:"admin-pagination",'),
]

# ------------------------------------------------------- 5. main phone ---
FLAG = '/^(true|1)$/i.test(String(T?.%s??"").trim())'
MAIN = FLAG % 'IsDefault' + '&&!' + FLAG % 'IsArchival'
PHONE_TYPE = 'T=>{var N,I;let M=String((null==(N=T.Type)?void 0:N.Name)||(null==(I=T.type)?void 0:I.name)||"").toLowerCase();return M.includes("мобильн")||M.includes("телефон")||M.includes("phone")}'
PHONE = [
    # client card of Frontovik: the contact marked IsDefault, not simply the first
    ('phone:(null==(P=null==(B=T.ContactData)?void 0:B[0])?void 0:P.Value)||"",arc_flag:"",',
     'phone:(Array.isArray(T.ContactData)?T.ContactData:[]).find(T=>' + MAIN + '&&"EML"!==T?.Type?.Code&&!String(T?.Value||"").includes("@"))?.Value||(null==(P=null==(B=T.ContactData)?void 0:B[0])?void 0:P.Value)||"",arc_flag:"",'),
    # documents printed for the client
    ('let N=T.ContactData.find(' + PHONE_TYPE + '),I=T.ContactData.find(',
     'let dP=' + PHONE_TYPE + ',N=T.ContactData.find(T=>dP(T)&&' + MAIN + ')||T.ContactData.find(dP),I=T.ContactData.find('),
]

# ------------------------------------------------- 6. ATM report: Excel ---
EXCEL_COLUMNS = (
    'atmReportExcelColumns=[{key:"operation_date",label:"Дата",format:T=>String(T||"").split("-").reverse().join(".")},'
    '{key:"operation_time",label:"Время",format:T=>T||""},'
    '{key:"utrnno",label:"№ операции",format:T=>T||"Сводная запись"},'
    '{key:"atm_id",label:"ID банкомата"},{key:"atm_name",label:"Банкомат",format:T=>T||""},'
    '{key:"card_number",label:"Карта",format:T=>T||""},'
    '{key:"operation_amount_minor",label:"Сумма операции, TJS",format:(T,N)=>N.utrnno&&/^-?\\d+$/.test(String(T))?Number(T)/100:""},'
    '{key:"fee_minor",label:"Комиссия, TJS",format:T=>/^-?\\d+$/.test(String(T))?Number(T)/100:""},'
    '{key:"state",label:"Статус",format:T=>stateLabels[T]||T||""},'
    '{key:"payment.document_number",label:"№ платежного документа",format:T=>T||""},'
    '{key:"payment.reference",label:"Референс АБС",format:T=>T||""},'
    '{key:"payment.message",label:"Сообщение",format:T=>T||""},'
    '{key:"block_reason",label:"Причина блокировки",format:T=>T||""}];'
)
EXCEL = [
    ('function ATMReports({defaultDate:T}){var N,I,M;let[O,B]=reactExports.useState(()=>[dayjs(T),dayjs(T)]),[P,D]=reactExports.useState(null),',
     'let ' + EXCEL_COLUMNS + 'function ATMReports({defaultDate:T}){var N,I,M;let{exportToExcel:atmExcel}=useExcelExport(),[atmRange,setAtmRange]=reactExports.useState(null),[O,B]=reactExports.useState(()=>[dayjs(T),dayjs(T)]),[P,D]=reactExports.useState(null),'),
    # remember which period the shown report belongs to
    ('let N=await atmCommissionAPI.reports(O[0].format("YYYY-MM-DD"),O[1].format("YYYY-MM-DD"));T===H.current&&D(N)}',
     'let dR=[O[0].format("YYYY-MM-DD"),O[1].format("YYYY-MM-DD")],N=await atmCommissionAPI.reports(dR[0],dR[1]);T===H.current&&(D(N),setAtmRange(dR))}'),
    ('children:"Сформировать отчет"})]}),z&&jsxRuntimeExports.jsx(Alert,{type:"error",showIcon:!0,message:z}),',
     'children:"Сформировать отчет"}),jsxRuntimeExports.jsx(Button$2,{htmlType:"button",disabled:R||!P?.items?.length,'
     'title:P?.items?.length?"Все операции сформированного отчета":"Сначала сформируйте отчет",'
     'onClick:()=>atmExcel(P.items,atmReportExcelColumns,`Комиссии_ATM_${atmRange?atmRange[0]===atmRange[1]?atmRange[0]:atmRange.join("_"):""}`),'
     'children:"Скачать в Excel"})]}),z&&jsxRuntimeExports.jsx(Alert,{type:"error",showIcon:!0,message:z}),'),
    # the job runs at night now
    ('Автоматические проводки отправляются только при включённом финансовом джобе, круглосуточно, по одной каждые 10 секунд; ручная отправка',
     'Автоматические проводки отправляются только при включённом финансовом джобе, с 03:00 до 08:00 (Душанбе), по одной каждые 10 секунд; ручная отправка'),
]

REPLACEMENTS = QR + ADDRESS + USERS + PHONE + EXCEL


def patch(code):
    for old, new in REPLACEMENTS:
        assert code.count(old) == 1, (code.count(old), old[:110])
        assert old != new
        code = code.replace(old, new)
    # the three ATM tables only
    start = code.index('let root="/atm-commissions"')
    end = code.index('function ATMPaymentModal(', start)
    part = code[start:end]
    assert part.count(PAGING_OLD) == 3, part.count(PAGING_OLD)
    return code[:start] + part.replace(PAGING_OLD, PAGING_NEW) + code[end:]


def main():
    out = REL / 'frontend' / 'site'
    shutil.rmtree(REL / 'frontend', ignore_errors=True)
    chunk = patch(live(CHUNK).decode('utf-8')).encode('utf-8')
    chunk_name = name(CHUNK, chunk)
    loader = live(LOADER).decode('utf-8')
    old_hash, new_hash = CHUNK.split('.')[-2], chunk_name.split('.')[-2]
    assert loader.count(f'110:"{old_hash}"') == 1
    loader = loader.replace(f'110:"{old_hash}"', f'110:"{new_hash}"').encode('utf-8')
    loader_name = name(LOADER, loader)
    files = {chunk_name: chunk, loader_name: loader}
    html = ['index.html'] + pages()
    assert len(html) > 100, len(html)
    for path in html:
        page = live(path).decode('utf-8')
        assert page.count('/' + LOADER) == 1 and old_hash not in page, path
        files[path] = page.replace('/' + LOADER, '/' + loader_name).encode('utf-8')
    for path in (chunk_name, 'index.html'):
        files[path + '.gz'] = gzip.compress(files[path], 9, mtime=0)
    for path, data in files.items():
        target = out / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    manifest = [f'{hashlib.sha256(data).hexdigest()}  {path}' for path, data in sorted(files.items())]
    (REL / 'frontend-manifest.txt').write_text('\n'.join(manifest) + '\n')
    (REL / 'frontend' / 'live-index.sha256').write_text(hashlib.sha256(live('index.html')).hexdigest() + '\n')
    (REL / 'frontend' / 'names.txt').write_text(f'{chunk_name}\n{loader_name}\n')
    print(chunk_name, loader_name, len(files), 'files')


if __name__ == '__main__':
    sys.exit(main())
