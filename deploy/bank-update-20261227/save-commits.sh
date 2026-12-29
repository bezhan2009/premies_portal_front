#!/bin/bash
# Saves the Git history that came with update-activ-daily.zip on this server:
# one bare repository per project in ~/daily_activ/releases/_git/commits.
# It touches no source folder and no container.
cd "$(dirname "$0")" || exit 1
umask 077
trap '' HUP PIPE
store=$(cd .. && pwd)/_git/commits failed=0
echo "== Commits of all projects"
command -v git >/dev/null || { echo "  FAILED: git is not installed on this server"; exit 1; }
[ "$(df -Pm . | awk 'NR==2{print $4}')" -gt "${MIN_FREE_MB:-1500}" ] || { echo "  FAILED: not enough free disk space"; exit 1; }
mkdir -p "$store" || exit 1
for file in *.bundle; do
  name=${file%.bundle} repo=$store/${file%.bundle}.git
  [ -d "$repo" ] || git init -q --bare "$repo" || { failed=1; continue; }
  # A branch that was rewritten keeps its old commits under refs/before/.
  if git -C "$repo" for-each-ref --format='%(refname)' | grep -q '^refs/\(heads\|remotes\|tags\)/'; then
    stamp=$(date +%Y%m%d-%H%M%S)
    git bundle list-heads "$file" | while read -r new ref; do
      old=$(git -C "$repo" rev-parse -q --verify "$ref") || continue
      [ "$old" = "$new" ] || git -C "$repo" merge-base --is-ancestor "$old" "$new" 2>/dev/null || echo "$ref $old"
    done >moved
  else : >moved; fi
  while read -r ref old; do git -C "$repo" update-ref "refs/before/$stamp/${ref#refs/}" "$old"; done <moved
  if git -C "$repo" fetch -q --no-tags --no-auto-gc "$PWD/$file" '+refs/heads/*:refs/heads/*' '+refs/remotes/*:refs/remotes/*' '+refs/tags/*:refs/tags/*' &&
     missing=$(git bundle list-heads "$file" | while read -r id ref; do [ "$(git -C "$repo" rev-parse -q --verify "$ref")" = "$id" ] || echo "$ref"; done) && [ -z "$missing" ]; then
    # So that a plain "git clone" gives files.
    for branch in main master $(git -C "$repo" for-each-ref --format='%(refname:lstrip=2)' refs/heads); do
      git -C "$repo" show-ref -q --verify "refs/heads/$branch" && git -C "$repo" symbolic-ref HEAD "refs/heads/$branch" && break
    done
    echo "  $name: $(git -C "$repo" rev-list --all --count) commits, $(git -C "$repo" for-each-ref refs/heads | wc -l) branches"
  else echo "  $name: FAILED"; failed=1; fi
done
rm -f moved ./*.bundle
[ "$failed" = 0 ] && echo "  saved in $store"
exit "$failed"
