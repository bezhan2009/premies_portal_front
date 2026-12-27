"""Pack only resources linked by this environment's export, never .env or source."""
from pathlib import Path
import gzip,hashlib,json,re,sys,tarfile,shutil
target,work=sys.argv[1:]
assert target in ("test","production")
folder=Path(work)/("next-"+target)
folder.mkdir(exist_ok=True)
source=Path("out")
index=(source/"index.html").read_bytes()
allowed=json.loads(Path("assets",target+".json").read_bytes())
assert not re.search(rb'/assets/index-[\w-]+\.js',index)
allowed["scripts"]=[x for x in allowed["scripts"] if not x.startswith("/assets/index-")]
assert all(x.encode() in index for x in allowed["scripts"]+allowed["styles"])
assert set(re.findall(rb"/assets/[-\w.]+\.js",index))==set(x.encode() for x in allowed["scripts"])
files=[x for x in (source/"_next/static").rglob("*") if x.is_file() and not x.name.endswith(".map")]
files.extend(source/r.decode() for r in re.findall(rb"/((?:winter|daily-controls)-[0-9a-f]+\.(?:js|css))",index))
assert len(files)>70
other_host=b'10.65.10.20:' if target=='test' else b'10.65.10.19:'
for resource in files:
    if resource.suffix in ('.js','.css') and other_host in resource.read_bytes():
        raise RuntimeError('Wrong environment reference in '+str(resource))
assert all(b'/auth/translate-token' not in f.read_bytes() and b'__reactRouterVersion' not in f.read_bytes() for f in files)
files.append(source/'index.html')
paths=json.loads(Path('generated/paths.json').read_bytes())
for url in paths:
    if url=='/':continue
    assert re.fullmatch(r'/[a-zA-Z0-9/_-]+',url)
    files.append(source/(url[1:]+'.html'))
data=list((source/'_next/data').rglob('*.json'))
assert len(data)==len(paths)
assert all(json.loads(item.read_bytes())['pageProps']=={} for item in data)
files.extend(data)
def export_name(file):
    name=file.relative_to(source).as_posix()
    return '_daily'+('/'+name) if name.endswith('.html') and name!='index.html' else name
chunks_js=[f for f in files if f.suffix=='.js']
assert len(chunks_js)>70
markers=[(b'createCharts',b'recharts-wrapper'),(b'createPdf',b'jsPDF'),(b'writeFileSync',b'SheetJS',b'book_new')]
optional={f:f.read_bytes() for f in chunks_js if 200000<f.stat().st_size<2000000}
separated=[{f for f,data in optional.items() if all(m in data for m in group)} for group in markers]
assert all(len(group)==1 for group in separated) and len(set.union(*separated))==3, 'Missing lazy modules'
assert not any(b'ReactDOM$2.createRoot' in x.read_bytes() for x in files)
for file in files:
    path=folder/export_name(file)
    path.parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(file,path)
(folder/'index.html.gz').write_bytes(gzip.compress(index,mtime=0))
archive=folder.with_suffix(".tar.gz")
with tarfile.open(archive,"w:gz") as tar:
    for f in files+[source/'index.html.gz']:
        name=export_name(f)
        tar.add(folder/name,arcname=name)
        if name.endswith('.js') and (folder/name).stat().st_size>100000:
            compressed=folder/(name+'.gz')
            compressed.write_bytes(gzip.compress((folder/name).read_bytes(),compresslevel=6,mtime=0))
            tar.add(compressed,arcname=name+'.gz')
print(target,len(files)+1,hashlib.sha256(archive.read_bytes()).hexdigest())
