#!/bin/bash
# Run from next-portal with the two reviewed frontend server aliases as arguments.
set -euo pipefail
umask 077
test "$#" = 2 || { echo "Usage: bash restore-inputs.sh test-ssh-host production-ssh-host" >&2; exit 2; }
mkdir -p private
restore(){
  local host=$1 image=$2 filename=$3 hash=$4 output=$5
  local tmp
  tmp=$(mktemp private/recovery.XXXXXXXX)
  if ssh -o StrictHostKeyChecking=yes "$host" docker run --rm --network none --read-only --entrypoint cat "$image" "/usr/share/nginx/html/assets/$filename" >"$tmp" &&
     echo "$hash  $tmp" | sha256sum -c -; then
    mv "$tmp" "private/$output.js"
  else
    rm -f "$tmp"
    exit 1
  fi
}
restore "$1" sha256:31ebcef48e47b8a9bf9875740876514d8e465ef841a0dc77da81ccd05e0a8808 index-card-recheck-0e81125d63bbd6.js 0e81125d63bbd6637eec41a2b1e42755fef0f2c65d2c2215360a10ae2de9f2f9 test
restore "$2" sha256:ad23ed403af84013b5ef007002c7a878971c02bdc8312ed05dde9c40e1342b36 index-passport-ce0bc71d0d16884f.js ce0bc71d0d16884fb9ed821d786694bb4fa789b45cb66f4ba4928006ffa13102 production
