#!/usr/bin/env python3
"""Baut ../index.html aus vendor.js + app.js + seite.html.

Aufruf (im Ordner quelle/):  python3 build.py
Braucht Node.js; esbuild wird bei Bedarf per npx geholt.
"""
import datetime, os, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__))
page = open(os.path.join(here, 'seite.html'), encoding='utf-8').read()
code = open(os.path.join(here, 'vendor.js'), encoding='utf-8').read() + open(os.path.join(here, 'app.js'), encoding='utf-8').read()
res = subprocess.run(
    ['npx', '--yes', 'esbuild@0.23.1', '--minify', '--target=es2019', '--legal-comments=none', '--loader=js'],
    input=code, capture_output=True, text=True,
)
if res.returncode:
    sys.exit(res.stderr)
js = res.stdout.replace('</script', '<\\/script')
stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M')
html = page.replace('/*__BUNDLE__*/', js, 1).replace('__BUILD__', stamp, 1)
open(os.path.join(here, '..', 'index.html'), 'w', encoding='utf-8').write(html)
print(f'index.html gebaut — Stand {stamp}, {len(html) // 1024} KB')
