"""build.py WORK OUTPUT: put the packages of both servers into one PS1.
WORK holds next-test.tar.gz and next-production.tar.gz (27 December) and pc-monitoring/ with
run.sh, test.sh, known.env, site.tar.gz, main and pc_monitoring_setup for the test server."""
from pathlib import Path
import base64,gzip,hashlib,io,subprocess,sys,tarfile,textwrap
here=Path(__file__).parent; work,output=map(Path,sys.argv[1:])
text=(here/'update-activ-daily.template.ps1').read_text(encoding='ascii')
packages=''
run=('run.sh',(here/'run.sh').read_bytes().replace(b'\r\n',b'\n'))
contents={'test':[],'production':[run,('site.tar.gz',(work/'next-production.tar.gz').read_bytes())]}
for file,data in (run,('site.tar.gz',(work/'next-test.tar.gz').read_bytes())): contents['test'].append(('bank-update-20261227/'+file,data))
for file in ('run.sh','test.sh','known.env','site.tar.gz','main','pc_monitoring_setup'):
    data=(work/'pc-monitoring'/file).read_bytes()
    if file.endswith(('.sh','.env')): data=data.replace(b'\r\n',b'\n')
    contents['test'].append(('pc-monitoring-20261228/'+file,data))
for name in ('test','production'):
    raw=io.BytesIO()
    with tarfile.open(fileobj=raw,mode='w') as tar:
        for file,data in contents[name]:
            info=tarfile.TarInfo(file); info.size=len(data); info.mode=0o700; tar.addfile(info,io.BytesIO(data))
    data=gzip.compress(raw.getvalue(),mtime=0)
    text=text.replace(f'@@SHA_{name.upper()}@@',hashlib.sha256(data).hexdigest().upper())
    packages+=f'#BEGIN-{name.upper()}#\n'+'\n'.join(textwrap.wrap(base64.b64encode(data).decode(),4000))+f'\n#END-{name.upper()}#\n'
keys=[]
for host in ('[10.65.10.19]:42588','[10.65.10.20]:42587'):
    found=subprocess.run(['ssh-keygen','-F',host],capture_output=True,text=True,check=True).stdout
    keys+=[l for l in found.splitlines() if l and not l.startswith('#')]
text=text.replace('@@KNOWN_HOSTS@@','\n'.join(keys)).replace('@@PACKAGES@@',packages.rstrip())
assert '@@' not in text.split('# Packages')[0].split('<# Packages')[0]
output.write_bytes(text.replace('\r\n','\n').replace('\n','\r\n').encode('ascii'))
print(output,output.stat().st_size,hashlib.sha256(output.read_bytes()).hexdigest())
