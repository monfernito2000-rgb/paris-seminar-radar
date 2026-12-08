"""Build index.html by inlining data/seminars.json into app/template.html.
Usage: python3 -I build.py <repo_or_folder_root>
"""
import json, sys, pathlib
root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
data = json.loads((root / 'data' / 'seminars.json').read_text(encoding='utf-8'))
blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
tpl = (root / 'app' / 'template.html').read_text(encoding='utf-8')
assert '/*DATA*/null' in tpl
out = tpl.replace('/*DATA*/null', blob)
(root / 'app' / 'index.html').write_text(out, encoding='utf-8')
print('wrote', root / 'app' / 'index.html', len(out), 'bytes,', len(data['events']), 'events')
