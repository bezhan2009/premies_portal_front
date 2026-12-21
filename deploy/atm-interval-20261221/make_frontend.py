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
CHUNK = '_next/static/chunks/804.38754e694b9ec561.js'
LOADER = '_next/static/chunks/webpack-a41709af44ee2981.js'
ROLE = '60'  # «Массовый выпуск»

def live(path):
    return subprocess.check_output(['docker', 'exec', LIVE, 'cat', f'{ROOT}/{path}'])

def name(path, data):
    stem = Path(path).name.split('.')[0].split('-')[0]
    sep = '.' if Path(path).name[len(stem)] == '.' else '-'
    return str(Path(path).with_name(f'{stem}{sep}{hashlib.sha256(data).hexdigest()[:16]}.js'))

MENU_OLD = '(eh.includes(17)||eh.includes(44))&&U.push({name:"Массовый выпуск",key:"mass_issuance",icon:Users,children:[...eh.includes(17)?[{name:"Картотека",href:"/mass-issuance/clients",key:"mass_issuance_clients",icon:Users}]:[],...eh.includes(44)?[{name:"Карты",href:"/mass-issuance/cards",key:"mass_issuance_cards",icon:CreditCard},{name:"История выпусков",href:"/mass-issuance/history",key:"mass_issuance_history",icon:CreditCard},{name:"Уведомления",href:"/mass-issuance/notifications",key:"mass_issuance_notifications",icon:CreditCard}]:[]]})'
MENU_NEW = f'eh.includes({ROLE})&&U.push({{name:"Массовый выпуск",key:"mass_issuance",icon:Users,children:[{{name:"Картотека",href:"/mass-issuance/clients",key:"mass_issuance_clients",icon:Users}},{{name:"Карты",href:"/mass-issuance/cards",key:"mass_issuance_cards",icon:CreditCard}},{{name:"История выпусков",href:"/mass-issuance/history",key:"mass_issuance_history",icon:CreditCard}},{{name:"Уведомления",href:"/mass-issuance/notifications",key:"mass_issuance_notifications",icon:CreditCard}}]}})'

def guard(path, kind, old):
    tail = f',children:(0,W.jsx)(ti,{{kind:"{kind}"}},"{kind}")'
    return (f'path:"{path}",element:(0,W.jsx)(tE,{{allowedRoles:[{old}]{tail}', f'path:"{path}",element:(0,W.jsx)(tE,{{allowedRoles:[{ROLE}]{tail}')

REPLACEMENTS = [
    # Mass issuance: its own role instead of Frontovik (17) and 44.
    (MENU_OLD, MENU_NEW),
    ('path:"/mass-issuance",element:(0,W.jsx)(tE,{allowedRoles:[17,44],children:(0,W.jsx)(tu,{to:JSON.parse(localStorage.getItem("role_ids")||"[]").map(Number).includes(17)?"/mass-issuance/clients":"/mass-issuance/cards",replace:!0})})',
     f'path:"/mass-issuance",element:(0,W.jsx)(tE,{{allowedRoles:[{ROLE}],children:(0,W.jsx)(tu,{{to:"/mass-issuance/clients",replace:!0}})}})'),
    guard('/mass-issuance/clients', 'clients', '17'),
    guard('/mass-issuance/cards', 'cards', '44'),
    guard('/mass-issuance/history', 'history', '44'),
    guard('/mass-issuance/notifications', 'notifications', '44'),
    ('label:"Картотека",role:17,title:"Картотека"', f'label:"Картотека",role:{ROLE},title:"Картотека"'),
    ('label:"Карты",role:44,title:"Карты"', f'label:"Карты",role:{ROLE},title:"Карты"'),
    ('label:"История выпусков",role:44,title:"История выпусков"', f'label:"История выпусков",role:{ROLE},title:"История выпусков"'),
    ('label:"Уведомления",role:44,title:"Уведомления"', f'label:"Уведомления",role:{ROLE},title:"Уведомления"'),
    # ATM pages: operations now arrive every 15 minutes.
    ('message:"Платежи выполняются только по операциям за вчерашний день (Душанбе).",description:"Сегодняшние и исторические даты доступны для просмотра. Автоматический финансовый джоб выключен по умолчанию; ручная отправка требует подтверждения."',
     'message:"Операции загружаются из процессинга каждые 15 минут. Платежи выполняются по операциям за сегодня и вчера (Душанбе).",description:"Операция становится доступной к оплате после следующей загрузки, через 5–20 минут. Автоматические проводки отправляются только при включённом финансовом джобе, с 08:30 до 15:00; ручная отправка требует подтверждения. Более ранние даты доступны для просмотра."'),
    ('"Сбор операций \\xb7 ежедневно в 10:00"', '"Сбор операций \\xb7 каждые 15 минут"'),
]

def main():
    out = REL / 'frontend' / 'site'
    shutil.rmtree(REL / 'frontend', ignore_errors=True)
    code = live(CHUNK).decode('utf-8')
    for old, new in REPLACEMENTS:
        assert code.count(old) == 1, (code.count(old), old[:90])
        assert old != new
        code = code.replace(old, new)
    # Nothing in the mass issuance section may still depend on roles 17/44.
    start = code.index('var cq=[{key:"clients"')
    section = code[start:code.index(']', code.index('key:"notifications"', start))]
    assert 'role:17' not in section and 'role:44' not in section and section.count(f'role:{ROLE}') == 4, section
    assert 'allowedRoles:[17,44]' not in code and 'eh.includes(44)' not in code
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
