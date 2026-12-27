"""Serve the production frontend artifact privately on TEST with no live APIs."""
from urllib.parse import unquote,quote
import hashlib
import http.server
import http.client
from pathlib import Path
from functools import partial
import threading
import re

root=Path('candidate').resolve(strict=True)
class StaticOnly(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
    def do_GET(self):
        if self.path in ('/','/login','/agent/card/123','/settings','/mass-issuance/cards','/customers'):
            page='/_daily'+self.path+'.html'
            self.path=page if (root/page[1:]).is_file() else '/index.html'
        return super().do_GET()

with http.server.ThreadingHTTPServer(('127.0.0.1',0),partial(StaticOnly,directory=str(root))) as server:
    thread=threading.Thread(target=server.serve_forever,daemon=True)
    thread.start()
    def check(url,file):
        c=http.client.HTTPConnection('127.0.0.1',server.server_port,timeout=5)
        c.request('GET',url)
        res=c.getresponse()
        assert res.status==200 and res.read()==file.read_bytes(),url
        c.close()
    index=root/'index.html'
    for route in ['/','/login','/agent/card/123','/settings','/mass-issuance/cards','/customers']:
        shell=root/'_daily'/(route[1:]+'.html')
        check(route,shell if shell.is_file() else index)
    linked=set(re.findall(r'(?:href|src)="(/[^"]+)"',index.read_text()))
    assert not any(url.startswith('/assets/index-') and url.endswith('.js') for url in linked)
    files={p for p in root.rglob('*') if p.is_file()}
    assert all(root/unquote(url[1:]) in files for url in linked)
    for file in files:
        check('/'+quote(file.relative_to(root).as_posix()),file)
    print('TEST loopback passed',len(files),'files, 6 paths, HTML',hashlib.sha256(index.read_bytes()).hexdigest())
    server.shutdown()
