#!/bin/bash
# Server part of update-activ-daily.ps1.
# usage: run.sh test|production check|apply|rollback
if [ -z "${INNER:-}" ]; then
  trap '' HUP PIPE  # a lost connection must not stop the work halfway
  cd "$(dirname "$0")" || exit 1
  { echo; echo "##### $(date '+%F %T') $*"; } >>run.log
  INNER=1 bash run.sh "$@" 2>&1 | tee -ap run.log
  exit "${PIPESTATUS[0]}"
fi
set -Eeuo pipefail
umask 077
target=$1 mode=$2
name=daily_activ-frontend-1
preview=bank-update-preview
port=${PREVIEW_PORT:-13974}
live=${LIVE_URL:-http://127.0.0.1:3000}
root=${DAILY_ROOT:-/home/bkarimov/daily_activ}
login=mbarotov
case "$target" in
  test) address=10.65.10.19; before=${BEFORE:-f7424163b8d0}; pages=93; tag=daily-next-source:test-20261227-v1 ;;
  production) address=10.65.10.20; before=${BEFORE:-dd790e80ae51}; pages=117; tag=release/next-daily-production:next-source-20261227 ;;
  *) echo "unknown server $target"; exit 2 ;;
esac
pages=${PAGES:-$pages}
case "$mode" in check|apply|rollback) ;; *) echo "unknown mode $mode"; exit 2 ;; esac
[ -n "${SKIP_ADDRESS:-}" ] || hostname -I | grep -qw "$address" || { echo "STOP: this is not the $target server ($address)"; exit 1; }
exec 9>deploy.lock; flock -n 9 || { echo "STOP: another run is still working on this server"; exit 1; }
trap '' HUP PIPE

# The portal's own database: activ_daily_db on test, premies_portal_db on production.
database=$(docker inspect daily_activ-go-backend-1 -f '{{range .Config.Env}}{{println .}}{{end}}' 2>/dev/null | sed -n 's/^DB_NAME=//p' || true)
[ -n "$database" ] || { [ "$target" = test ] && database=activ_daily_db || database=premies_portal_db; }
sql(){ docker exec -i daily_activ-postgres-1 psql -X -U postgres -At -v ON_ERROR_STOP=1 -d "$database"; }
image(){ docker inspect "$1" -f '{{.Image}}' 2>/dev/null | sed 's/^sha256://'; }
listed(){ echo "select count(*) from daily_after_hours_access where lower(btrim(login))='$login'" | sql; }
others(){ docker ps --filter name=daily_activ- --format '{{.Names}} {{.ID}}' | grep -v "^$name " | sort; }
failed=0 left=

services(){
  echo; echo "== What this server is running"
  docker ps -a --filter name=daily_activ- --format '{{.Names}}|{{.Status}}|{{.Image}}' | sort | awk -F'|' '{printf "  %-42s %-28s %s\n",$1,$2,$3}'
  [ "$target" = production ] || return 0
  echo; echo "== Compared with the newest version on GitHub"
  compare go-backend 586309b5bf88
  compare abs_service 10c337e93af1
  local n; n=$(docker exec daily_activ-applications_portal-1 grep -c card_kind_counts /proc/1/exe 2>/dev/null || true)
  if [ "${n:-0}" -gt 0 ]; then echo "  applications_portal: newest"; else echo "  applications_portal: could not confirm the 23 December version, left as it is"; fi
  case "$(docker inspect daily_activ-daily_tasks-1 -f '{{.Config.Image}}' 2>/dev/null)" in
    *log-summary:prod-20261222-v1) echo "  daily_tasks: newest" ;;
    *) echo "  daily_tasks: changed since 23 December, left as it is" ;;
  esac
}
compare(){
  case "$(image "daily_activ-$1-1")" in
    $2*) echo "  $1: newest" ;;
    *) echo "  $1: changed since 23 December, left as it is" ;;
  esac
}

access(){
  echo; echo "== 24-hour access for $login"
  local table; table=$(echo "select to_regclass('public.daily_after_hours_access') is not null" | sql) || { echo "  FAILED: the database did not answer"; failed=1; return 0; }
  if [ "$table" != t ]; then
    echo "  FAILED: the access table does not exist on this server"; failed=1; return 0
  fi
  if [ "$(echo "select count(*) from users where lower(btrim(username))='$login'" | sql)" = 0 ]; then
    echo "  note: there is no user $login on this server yet"
  fi
  if [ "$(listed)" != 0 ]; then echo "  already on the list"; return 0; fi
  if [ "$mode" = check ]; then echo "  will be added"; return 0; fi
  echo "insert into daily_after_hours_access(login,note) select '$login','24-hour access, bank-update-20261227' where not exists (select 1 from daily_after_hours_access where lower(btrim(login))='$login')" | sql >/dev/null
  [ "$(listed)" = 1 ] && echo "  added" || { echo "  FAILED: the entry was not saved"; failed=1; }
}

compose(){
  local args=(-p daily_activ --project-directory "$root") f
  while read -r f; do args+=(-f "$f"); done <front.files
  docker compose "${args[@]}" "$@"
}
start(){ compose "$@" up -d --no-deps --no-build --pull never frontend; }
verify(){ # address: every page and every startup file is the new one
  local n
  rm -rf got; mkdir got got/pages got/files
  { printf 'url = "%s/"\noutput = "got/index.html"\n' "$1"
    (cd image/site/_daily && find . -name '*.html') | sed 's#^\./##; s#\.html$##' | while read -r u; do printf 'url = "%s/%s"\noutput = "got/pages/%s.html"\n' "$1" "$u" "$u"; done
    grep -oE '(href|src)="/[^"]+"' image/site/index.html | sed -E 's/^[a-z]+="//; s/"$//' | sort -u | awk -v base="$1" '{printf "url = \"%s%s\"\noutput = \"got/files/%d\"\n",base,$0,NR}'
  } >got.list
  curl -gfsS -m 100 --create-dirs -K got.list || { echo "  some pages or files did not load"; return 1; }
  cmp -s got/index.html image/site/index.html || { echo "  the main page differs"; return 1; }
  diff -rq got/pages image/site/_daily >got.diff || { head -3 got.diff; echo "  some pages differ"; return 1; }
  n=$(find got/files -type f ! -empty | wc -l)
  [ "$n" -gt 5 ] && [ "$n" = "$(grep -c 'got/files/' got.list)" ] && ! grep -li '^<!doctype' got/files/* >/dev/null || { echo "  some startup files are missing"; return 1; }
  [ "$(find got/pages -type f | wc -l)" = "$pages" ] || { echo "  the number of pages is not $pages"; return 1; }
  rm -rf got; echo "  checked $((pages+1)) pages and $n startup files"
}
wait_page(){ local i; for i in $(seq 30); do curl -fs -o /dev/null -m 3 "$1/login" && return 0; sleep 1; done; echo "  no answer from $1"; return 1; }

prepare(){
  docker inspect "$name" -f '{{index .Config.Labels "com.docker.compose.project.config_files"}}' | tr , '\n' >front.files
  local want have
  want=$(compose config --hash frontend | cut -d' ' -f2)
  have=$(docker inspect "$name" -f '{{index .Config.Labels "com.docker.compose.config-hash"}}')
  [ "$want" = "$have" ] || { echo "  the container settings on the server were changed by someone else"; return 1; }
  image "$name" >before.id
  local base=daily-next-source:before
  docker tag "sha256:$(cat before.id)" "$base" || return 1
  rm -rf image && mkdir -p image/site && tar -xzf site.tar.gz -C image/site || return 1
  find image/site -type d -exec chmod 755 {} +; find image/site -type f -exec chmod 644 {} +
  printf 'FROM %s\nCOPY site/ /usr/share/nginx/html/\n' "$base" >image/Dockerfile
  docker build --network none --pull=false -t "$tag" image >image.log 2>&1 || { tail -5 image.log; return 1; }
  docker image inspect "$tag" -f '{{.Id}}' | sed 's/^sha256://' >after.id
  printf 'services:\n  frontend:\n    image: "sha256:%s"\n    labels:\n      daily.release: next-source-20261227\n' "$(cat after.id)" >forward.yml
  compose -f "$PWD/forward.yml" config -q || return 1
  local net ok=0; net=$(docker inspect "$name" -f '{{range $k,$v := .NetworkSettings.Networks}}{{println $k}}{{end}}' | head -1)
  docker rm -f "$preview" >/dev/null 2>&1 || true
  docker run -d --name "$preview" --network "$net" --tmpfs /run/ocr:rw -p "127.0.0.1:$port:80" "$tag" >/dev/null || return 1
  wait_page "http://127.0.0.1:$port" && docker exec "$preview" nginx -t 2>/dev/null && verify "http://127.0.0.1:$port" && ok=1
  docker rm -f "$preview" >/dev/null
  [ "$ok" = 1 ]
}

frontend(){
  echo; echo "== Portal pages"
  local now; now=$(image "$name" || true)
  if [ -s after.id ] && [ "$now" = "$(cat after.id)" ]; then echo "  already updated"; return 0; fi
  # A later release of ours holds these pages too: its own check answers for it.
  if [ "$target" = production ] && grep -qs "$now" ../login-otp-20261229/done.json; then echo "  already updated, with the SMS code at login"; return 0; fi
  case "$now" in
    $before*) ;;
    '') echo "  FAILED: the frontend container was not found"; failed=1; return 0 ;;
    *) echo "  LEFT AS IT IS: someone installed another version after 23 December (${now:0:12})."
       echo "  Replacing it could remove their changes."; left=', but the portal pages were left as they are'; return 0 ;;
  esac
  if [ "$mode" = check ]; then echo "  will be updated"; return 0; fi
  if ! prepare; then echo "  FAILED while preparing. The working version was not touched."; failed=1; return 0; fi
  if [ "$(image "$name")" != "$(cat before.id)" ]; then echo "  FAILED: the version changed during preparation. Nothing was replaced."; failed=1; return 0; fi
  local neighbours; neighbours=$(others)
  if start -f "$PWD/forward.yml" >up.log 2>&1 && [ "$(image "$name")" = "$(cat after.id)" ] && wait_page "$live" && verify "$live"; then
    echo "  updated"
  else
    tail -3 up.log; echo "  FAILED. Returning the previous version."; failed=1; back
  fi
  [ "$neighbours" = "$(others)" ] || echo "  note: another container was restarted by someone during the update"
}
back(){
  if start >up.log 2>&1 && [ "$(image "$name")" = "$(cat before.id)" ] && wait_page "$live"; then echo "  the previous version is back"
  else tail -5 up.log; echo "  THE PREVIOUS VERSION DID NOT START. Call for help."; failed=1; fi
}

echo "Activ Daily, $target server, $(date '+%d.%m.%Y %H:%M')"
if [ "$mode" = rollback ]; then
  if [ -s after.id ] && [ "$(image "$name")" = "$(cat after.id)" ]; then back; else echo "  this update is not live here, nothing to undo"; fi
  exit "$failed"
fi
access || { echo "  FAILED: the database did not answer"; failed=1; }
frontend
services
echo
if [ "$failed" = 0 ]; then echo "RESULT: $target OK$left"; else echo "RESULT: $target HAS PROBLEMS, see FAILED above"; fi
exit "$failed"
