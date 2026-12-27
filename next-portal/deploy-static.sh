#!/bin/bash
set -euo pipefail
umask 077
cd "$(dirname "$0")"
exec 9>deploy.lock
flock -n 9
mode=$1
site=$2
case "$site" in
  test) before=sha256:4ac67e1dc524f74412f5faab2e25d1a4e6c2e81eba3406edf0820d6b919758e0
        oldhtml=60af0531053c301675dcc5b709c548f9826e3e02213182f5b6765ff53f6fbd67;;
  production) before=sha256:44eb77c80b28ffcdca59bf7478f2a8e68f3599737d9239c31dace441e6529ae6
        oldhtml=299bf336a2cc98d35ca1a1cc5754a209b814aa0b65e7ac80e70ef2ef868158cf;;
  *) exit 2;;
esac
name=daily_activ-frontend-1
base=release/next-daily-$site:before-wallpaper-v4
tag=release/next-daily-$site:wallpaper-v4
current(){ docker inspect "$name" -f '{{.Image}}'; }
if [ "$mode" = prepare ]; then
  test "$(current)" = "$before"
  test "$(docker exec "$name" sha256sum /usr/share/nginx/html/index.html | cut -d' ' -f1)" = "$oldhtml"
  docker inspect "$name" -f '{{.Id}}' >front.id
  docker inspect "$name" -f '{{index .Config.Labels "com.docker.compose.project.config_files"}}' | tr , '\n' >front.files
fi
args=(-p daily_activ --project-directory /home/bkarimov/daily_activ)
while read -r file; do args+=(-f "$file"); done <front.files
up(){ docker compose "${args[@]}" "$@" up -d --no-deps --no-build --pull never frontend; }
if [ "$mode" = rollback ]; then
  test "$(current)" = "$(cat after.id)"
  up
  test "$(current)" = "$before"
  exit
fi
test "$(current)" = "$before"
test "$(docker inspect "$name" -f '{{.Id}}')" = "$(cat front.id)"
test "$(docker compose "${args[@]}" config --hash frontend | cut -d' ' -f2)" = "$(docker inspect "$name" -f '{{index .Config.Labels "com.docker.compose.config-hash"}}')"
if [ "$mode" = prepare ]; then
  echo "$3  next-$site.tar.gz" | sha256sum -c -
  test ! -e image/site
  mkdir -p image/site
  cp -a ../next-daily-search-v3/image/site/. image/site/
  tar -xzf "next-$site.tar.gz" -C image/site
  docker tag "$before" "$base"
  docker cp "$name":/etc/nginx/conf.d/default.conf image/default.conf
  python3 - <<'PY'
from pathlib import Path
p=Path('image/default.conf')
s=p.read_text()
key='    location /_next/static/ {'
assert s.count(key)==1
if key+'\n        gzip_static on;' not in s:
 p.write_text(s.replace(key,key+'\n        gzip_static on;'))
PY
  cat >image/Dockerfile <<EOF
FROM $base
COPY --chmod=0644 default.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/
EOF
  find image/site -type d -exec chmod 755 {} +
  find image/site -type f -exec chmod 644 {} +
  docker build --network none --pull=false -t "$tag" image >image.log 2>&1
  docker image inspect "$tag" -f '{{.Id}}' >after.id
  echo "services:
  frontend:
    image: \"$(cat after.id)\"
    labels:
      daily.release: next-daily-wallpaper-v4" >forward.yml
  python3 - "${args[@]}" "$PWD/forward.yml" <<'PY'
import json,sys,subprocess
base=['docker','compose']+sys.argv[1:-1]
before,after=[json.loads(subprocess.check_output(base+extra+['config','--format','json']))['services']['frontend'] for extra in ([],['-f',sys.argv[-1]])]
assert {k for k in set(before)|set(after) if before.get(k)!=after.get(k)}=={'labels','image'}
PY
  docker run -d --name next-daily-preview --network daily_activ_daily_network --tmpfs /run/ocr:rw -p 127.0.0.1:13972:80 "$tag"
  trap 'docker rm -f next-daily-preview >/dev/null' EXIT
  sleep 3
  docker exec next-daily-preview nginx -t
  port=13972
elif [ "$mode" = deploy ]; then
  test "$(cat tested.id)" = "$(cat after.id)"
  trap 'if [ "$(current)" = "$(cat after.id)" ]; then up; fi' ERR
  up -f "$PWD/forward.yml"
  sleep 3
  test "$(current)" = "$(cat after.id)"
  docker exec "$name" nginx -t
  port=3000
else
  exit 2
fi
python3 - "$port" <<'PY'
import sys,re,http.client,gzip
from pathlib import Path
def fetch(url):
 c=http.client.HTTPConnection('127.0.0.1',int(sys.argv[1]),timeout=15)
 c.request('GET',url)
 r=c.getresponse()
 assert r.status==200,(url,r.status)
 data=r.read()
 c.close()
 return data
index=Path('image/site/index.html').read_bytes()
assert gzip.decompress(Path('image/site/index.html.gz').read_bytes())==index
for url in ['/','/settings','/agent/card','/agent/card/123','/login']:
 assert fetch(url)==index
urls=re.findall(rb'(?:href|src)="(/[^"]+)"',index)
for url in urls:
 data=fetch(url.decode())
 assert data and not data.lower().startswith(b'<!doctype'),url
 if not url.startswith(b'/assets/'):
  assert data==Path('image/site'+url.decode()).read_bytes()
chunks=list(Path('image/site/_next/static').rglob('*.js'))
assert any(f.stat().st_size>4000000 for f in chunks)
assert not re.search(rb'/assets/index-[\w-]+\.js',index)
for f in chunks:
 url='/'+f.relative_to('image/site').as_posix()
 assert fetch(url)==f.read_bytes(),url
 if Path(str(f)+'.gz').exists():
  c=http.client.HTTPConnection('127.0.0.1',int(sys.argv[1]),timeout=15)
  c.request('GET',url,headers={'Accept-Encoding':'gzip'})
  r=c.getresponse()
  assert r.status==200 and r.getheader('Content-Encoding')=='gzip' and gzip.decompress(r.read())==f.read_bytes(),url
  c.close()
print('Verified',len(chunks),'JS chunks including lazy application code')
print('5 routes preserved, all',len(urls),'asset references served')
PY
if [ "$mode" = prepare ]; then cp after.id tested.id; else echo "serving $(current)"; fi
