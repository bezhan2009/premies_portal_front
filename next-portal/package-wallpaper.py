"""Replace the winter assets in the verified v3 exports without rebuilding unrelated screens."""
import gzip, hashlib, io, re, shutil, sys, tarfile
from pathlib import Path
import json

def sha(data):
    return hashlib.sha256(data).hexdigest()

work=Path(sys.argv[1])
for target,baseline in [('test','60af0531053c301675dcc5b709c548f9826e3e02213182f5b6765ff53f6fbd67'),
                        ('production','299bf336a2cc98d35ca1a1cc5754a209b814aa0b65e7ac80e70ef2ef868158cf')]:
    old=work/'v3'/('next-'+target)
    site=work/'v4'/old.name
    html=(old/'index.html').read_bytes()
    assert sha(html)==baseline
    shutil.copytree(old,site,dirs_exist_ok=True)
    defaults=b'window.ACTIV_WINTER_DEFAULTS={enabled:false};\n' if target=='test' else b''
    changes={}
    for name,ext,data in [('winter','js',defaults+Path('assets/winter.js').read_bytes()),
                          ('daily-controls','css',Path('assets/winter.css').read_bytes()+b'\n'+Path('../src/styles/daily-controls.css').read_bytes())]:
        pattern=('/'+name+r'-[a-f0-9]{16}\.'+ext).encode()
        path=name+'-'+sha(data)[:16]+'.'+ext
        html,n=re.subn(pattern,('/'+path).encode(),html)
        assert n==1
        changes[path]=data
    changes.update({'index.html':html,'index.html.gz':gzip.compress(html,mtime=0)})
    archive=site.with_suffix('.tar.gz')
    with tarfile.open(archive,'w:gz') as tar:
        for filename,data in changes.items():
            file=site/filename
            file.write_bytes(data)
            tar.add(file,arcname=filename)
    print(target,sha(archive.read_bytes()),sha(html))
