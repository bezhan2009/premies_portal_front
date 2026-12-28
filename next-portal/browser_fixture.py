from pathlib import Path
from urllib.parse import urlsplit,unquote
import re,base64

def setup(target,site):
    paths=set()
    parents={}
    for line in Path('routes',target+'.jsx').read_text(encoding='utf8').splitlines():
        match=re.search(r'^(\s*)<Route path=\{"([^"]+)"\}',line)
        if not match:
            if line.lstrip().startswith(('<Route ', '</Route>', '<Fragment>', '</Fragment>')):
                parents={k:v for k,v in parents.items() if k<len(line)-len(line.lstrip())}
            continue
        depth=len(match[1])
        parents={k:v for k,v in parents.items() if k<depth}
        path=match[2]
        if path=='*':continue
        if not path.startswith('/'):
            path=parents.get(max(parents,default=-1),'')+'/'+path
        if not line.endswith(" />"):parents[depth]=path
        paths.add(re.sub(r':[\w-]+\??','1',path).rstrip('/') or '/')
    origin='http://localhost'
    errors=[]
    loads=[]
    def local(route):
        req=route.request
        path=unquote(urlsplit(req.url).path)
        headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Credentials':'true',
                 'Access-Control-Allow-Headers':'authorization,content-type,x-passport-detail',
                 'Access-Control-Allow-Methods':'GET,OPTIONS,POST'}
        if req.method=='OPTIONS':return route.fulfill(status=204,headers=headers)
        if req.resource_type=='document' and req.url.startswith(origin+'/'):
            shell=site/'_daily'/(path.lstrip('/')+'.html')
            return route.fulfill(path=shell if shell.is_file() and shell.resolve().is_relative_to(site.resolve()) else site/'index.html')
        if req.url.startswith(origin+'/'):
            file=(site/path.lstrip('/')).resolve()
            if file.is_relative_to(site.resolve()) and file.is_file():
                loads.append(path)
                return route.fulfill(path=file)
        if path.startswith('/_next/'):errors.append('Missing Next chunk '+path)
        if req.resource_type=='script':return route.fulfill(body='',content_type='application/javascript')
        if req.resource_type=='stylesheet':return route.fulfill(body='',content_type='text/css')
        if req.resource_type=='image':
            return route.fulfill(body=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2lsAAAAASUVORK5CYII='),content_type='image/png',headers=headers)
        if path=='/credits/1':
            return route.fulfill(json={'ID':1,'employment_date':'2020-01-01T00:00:00Z'},headers=headers)
        if path.endswith('/api/passport-preview'):
            return route.fulfill(json={'fields':{'document_number':'12345678','passport_issued_at':'2018-04-03'}},headers=headers)
        if re.search(r'/applications/\d+$',path):
            rid=int(path.rsplit('/',1)[-1])
            return route.fulfill(json={'ID':rid,'name':'Test','document_number':'','application_status_id':rid,'front_side_of_the_passport':'jpg/example.jpg','back_side_of_the_passport':'jpg/back.jpg','birth_date':'0001-01-01','passport_issued_at':'0001-01-01','contract_date':'0001-01-01','CreatedAt':'2026-01-01','UpdatedAt':'2026-01-01'},headers=headers)
        if path=='/qr-rewards/records':
            return route.fulfill(json={'items':[],'total':0,'payer_configured':False},headers=headers)
        if path in ('/operator/mobile-main-accounts','/qr-rewards/settings'):
            return route.fulfill(json={'items':[],'jobs':[],'settings':{'interval_seconds':60,'own_bps':0,'other_bps':0,
              'payer_account':'','payer_inn':'','payer_name':''},'total':0,'pending':0,'failed':0,'missing':0},headers=headers)
        if path in ('/cashbycode/operations','/cashbycode/jobs','/proxy-pay/transfers','/proxy-pay/fx-batches'):
            return route.fulfill(json={'items':[],'collections':[],'batches':[],'transfers':[],'total':0,
              'rows':[],'sync':{},'direction_metrics':[],'daily_direction_metrics':[],
              'status_metrics':[],'summary':{'quoted':0,'amount_minor':0,'difference_minor':0},'operations':[],'page':1,'page_size':20},headers=headers)
        if path in ('/premies/cards/portfolio','/qr-rewards/limits','/sms/auto-push','/premies/cards/report','/premies/cards/expirations'):
            return route.fulfill(json={'items':[],'stats':[],'total':0,'monthly_limit_minor':0,
                                       'months':[],'month':'2026-12','page':1,'summary':{},'totals':{},
                                       'card_types':[],'templates':{},'from':'2026-01-01','to':'2026-12-31'},headers=headers)
        if path=='/pc-monitoring/me':
            return route.fulfill(json={'id':1,'roles':[61,62,63,64,65],'poll_seconds':60},headers=headers)
        if path.startswith('/pc-monitoring/'):
            return route.fulfill(status=503,json={'error':'fixture'},headers=headers)
        if req.resource_type in ['xhr','fetch']:
            return route.fulfill(json=[],headers=headers)
        return route.abort()
    return paths,origin,local,errors,loads
