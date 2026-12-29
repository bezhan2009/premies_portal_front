"""build.py WORK OUTPUT: build update-activ-daily.zip for the PC inside the bank.
WORK holds next-test.tar.gz and next-production.tar.gz (27 December), pc-monitoring/ with
run.sh, test.sh, known.env, site.tar.gz, main and pc_monitoring_setup for the test server,
login-otp/ with run.sh, deploy.py, site.tar.gz and main (the SMS code on production),
and commits/ with one Git bundle per project. OUTPUT is a folder."""
from pathlib import Path
import base64,gzip,hashlib,io,subprocess,sys,tarfile,zipfile
here=Path(__file__).parent; work,output=map(Path,sys.argv[1:]); output.mkdir(exist_ok=True)
def read(file): return file.read_bytes().replace(b'\r\n',b'\n') if file.suffix in ('.sh','.py','.env') else file.read_bytes()
def pack(files,level=6):
    raw=io.BytesIO()
    with tarfile.open(fileobj=raw,mode='w') as tar:
        for name,file in files:
            data=read(file); info=tarfile.TarInfo(name); info.size=len(data); info.mode=0o700; tar.addfile(info,io.BytesIO(data))
    data=gzip.compress(raw.getvalue(),level,mtime=0); return data,hashlib.sha256(data).hexdigest().upper()
def folder(name,source,*files): return [(f'{name}/{f}',source/f) for f in files]
def bank(site): return [('bank-update-20261227/run.sh',here/'run.sh'),('bank-update-20261227/site.tar.gz',work/site)]
contents={
    'test':bank('next-test.tar.gz')+folder('pc-monitoring-20261228',work/'pc-monitoring','run.sh','test.sh','known.env','site.tar.gz','main','pc_monitoring_setup'),
    'production':bank('next-production.tar.gz'),
    'production-otp':folder('login-otp-20261229',work/'login-otp','run.sh','deploy.py','site.tar.gz','main')}
text=(here/'update-activ-daily.template.ps1').read_text(encoding='ascii'); packages=''
for name,files in contents.items():
    data,digest=pack(files); body=base64.b64encode(data).decode()
    text=text.replace(f'@@SHA_{name.upper()}@@',digest)
    packages+=f'#BEGIN-{name.upper()}#\n'+''.join(body[i:i+4000]+'\n' for i in range(0,len(body),4000))+f'#END-{name.upper()}#\n'
commits,digest=pack([('commits-20261229/save-commits.sh',here/'save-commits.sh')]+[('commits-20261229/'+f.name,f) for f in sorted((work/'commits').glob('*.bundle'))],1)
text=text.replace('@@SHA_COMMITS@@',digest); (output/'activ-daily-commits.tgz').write_bytes(commits)
keys=[]
for host in ('[10.65.10.19]:42588','[10.65.10.20]:42587'):
    found=subprocess.run(['ssh-keygen','-F',host],capture_output=True,text=True,check=True,stdin=subprocess.DEVNULL).stdout
    keys+=[l for l in found.splitlines() if l and not l.startswith('#')]
text=text.replace('@@KNOWN_HOSTS@@','\n'.join(keys)); assert text.count('@@')==2
text=text.replace('@@PACKAGES@@',packages.rstrip())
(output/'update-activ-daily.ps1').write_bytes(text.replace('\r\n','\n').replace('\n','\r\n').encode('ascii'))
for f in ('1-check.cmd','2-update.cmd','README.txt'): (output/f).write_bytes((here/'zip'/f).read_bytes().replace(b'\r\n',b'\n').replace(b'\n',b'\r\n'))
names=['README.txt','1-check.cmd','2-update.cmd','update-activ-daily.ps1','activ-daily-commits.tgz']
with zipfile.ZipFile(output/'update-activ-daily.zip','w') as z:
    for f in names: z.write(output/f,'update-activ-daily/'+f,zipfile.ZIP_STORED if f.endswith('.tgz') else zipfile.ZIP_DEFLATED)
for f in names[3:]+['update-activ-daily.zip']: print(f,(output/f).stat().st_size,hashlib.sha256((output/f).read_bytes()).hexdigest())
