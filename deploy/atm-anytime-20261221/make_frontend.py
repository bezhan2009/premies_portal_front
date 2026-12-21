#!/usr/bin/env python3
"""Builds the frontend part of this release from the live static site.

The application code is one lazy chunk; it is patched with exact single-match
replacements, saved under a new content hash, and the chunk loader and
index.html are repointed to it. Output: frontend/site (changed files only).
"""
import gzip, hashlib, shutil, subprocess, sys
from pathlib import Path

REL = Path(__file__).resolve().parent
LIVE = 'daily_activ-frontend-1'
ROOT = '/usr/share/nginx/html'
CHUNK = '_next/static/chunks/804.12593ca2e77612ea.js'
LOADER = '_next/static/chunks/webpack-e4e59c848bfcf70b.js'

def live(path):
    return subprocess.check_output(['docker', 'exec', LIVE, 'cat', f'{ROOT}/{path}'])

def name(path, data):
    stem = Path(path).name.split('.')[0].split('-')[0]
    sep = '.' if Path(path).name[len(stem)] == '.' else '-'
    return str(Path(path).with_name(f'{stem}{sep}{hashlib.sha256(data).hexdigest()[:16]}.js'))

REPLACEMENTS = [
    # The payments job has no time window any more.
    ('Автоматические проводки отправляются только при включённом финансовом джобе, с 08:30 до 15:00; ручная отправка',
     'Автоматические проводки отправляются только при включённом финансовом джобе, круглосуточно, по одной каждые 10 секунд; ручная отправка'),
]

def main():
    out = REL / 'frontend' / 'site'
    shutil.rmtree(REL / 'frontend', ignore_errors=True)
    code = live(CHUNK).decode('utf-8')
    for old, new in REPLACEMENTS:
        assert code.count(old) == 1, (code.count(old), old[:90])
        assert old != new
        code = code.replace(old, new)
    assert '08:30' not in code[code.index('Операции загружаются из процессинга'):][:900]
    chunk = code.encode('utf-8')
    chunk_name = name(CHUNK, chunk)
    loader = live(LOADER).decode('utf-8')
    old_hash, new_hash = CHUNK.split('.')[-2], chunk_name.split('.')[-2]
    assert loader.count(f'804:"{old_hash}"') == 1
    loader = loader.replace(f'804:"{old_hash}"', f'804:"{new_hash}"').encode('utf-8')
    loader_name = name(LOADER, loader)
    index = live('index.html').decode('utf-8')
    assert index.count('/' + LOADER) == 1 and old_hash not in index
    index = index.replace('/' + LOADER, '/' + loader_name).encode('utf-8')
    files = {chunk_name: chunk, loader_name: loader, 'index.html': index}
    for path in (chunk_name, 'index.html'):
        files[path + '.gz'] = gzip.compress(files[path], 9, mtime=0)
    for path, data in files.items():
        target = out / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    manifest = [f'{hashlib.sha256(data).hexdigest()}  {path}' for path, data in sorted(files.items())]
    (REL / 'frontend-manifest.txt').write_text('\n'.join(manifest) + '\n')
    (REL / 'frontend' / 'live-index.sha256').write_text(hashlib.sha256(live('index.html')).hexdigest() + '\n')
    print('\n'.join(manifest))

if __name__ == '__main__':
    sys.exit(main())
