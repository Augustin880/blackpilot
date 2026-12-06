#!/usr/bin/env python3
"""Local build and mocked DOM/loader tests (no external browser access)."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json, hashlib, base64, subprocess, shutil
from build_site import build
from update_autoupdate import patch

HERE=Path(__file__).resolve().parent
SITE='http://localhost:8766/blackpilot/'
GAME='http://localhost:8765/'

def fixture(root):
    for name in ('build_site.py','autoupdate-loader.js'):
        shutil.copyfile(HERE/name,root/name)
    (root/'assets').mkdir()
    (root/'index.html').write_text('<h1>BlackPilot V__BLACKPILOT_VERSION__</h1>',encoding='utf-8')
    (root/'installer.html').write_text('<span>BlackPilot</span><div class="fallback-actions"></div><script>\nconst downloadedSource = "__BLACKPILOT_EMBEDDED_SOURCE__";\n</script>',encoding='utf-8')
    (root/'main.js').write_text("async function prepare(){const response=await fetch('./blackpilot.js', { cache: 'no-cache' }); const source=await response.text(); if (!source.includes('livarium-blackpilot-dec2026')) throw Error('bad'); status.textContent = 'Prêt à glisser';}",encoding='utf-8')
    for name in ('styles.css','demo.html'): (root/name).touch()
    (root/'blackpilot.js').write_text("""(() => {
  const ID = 'livarium-blackpilot-dec2026';
  const VERSION = '__BLACKPILOT_VERSION__';
  const old = document.getElementById(ID);
  if(old){old.remove();return;}
  const host=document.createElement('div'); host.id=ID; const root=host.attachShadow({mode:'open'}); root.innerHTML='<section id="view-themes"></section>'; document.body.append(host); host.dataset.version=VERSION; window.starts=(window.starts||0)+1;
})();""",encoding='utf-8')

def main():
    with TemporaryDirectory() as d:
        root=Path(d);fixture(root)
        def make(version,enabled=True,auto=True):
            (root/'version.json').write_text(json.dumps(dict(version=version,enabled=enabled,autoUpdate=auto,message='Nouveautés <b>texte</b>')),encoding='utf-8');build(root,root/'_site');out=root/'_site';m=json.loads((out/'version.json').read_text());js=(out/'releases'/f'{version}.js').read_bytes();assert m['integrity']=='sha256-'+base64.b64encode(hashlib.sha256(js).digest()).decode();return m,js
        first,_=make('1.4.1');patch(root);patch(root);build(root,root/'_site');loader=(root/'_site/bookmarklet.js').read_text();assert "fetch('./bookmarklet.js'" in (root/'_site/main.js').read_text();assert '__BLACKPILOT_EMBEDDED_SOURCE__' not in (root/'_site/installer.html').read_text();
        for f in ('bookmarklet.js','releases/1.4.1.js','blackpilot.js','main.js'):subprocess.run(['node','--check',str(root/'_site'/f)],check=True)
        release2,js2=make('1.4.2');release3,js3=make('1.4.3',False);release4,js4=make('1.4.4',True,False);server={'manifest':release2,'offline':False,'bad':False};scripts={'1.4.2':js2,'1.4.3':js3,'1.4.4':js4};calls=[]
        data=root/'test-data';data.mkdir()
        (data/'bookmarklet.js').write_text(loader,encoding='utf-8')
        (data/'manifests.json').write_text(json.dumps({x['version']:x for x in (release2,release3,release4)}),encoding='utf-8')
        for v,script in scripts.items(): (data/(v+'.js')).write_bytes(script)
        subprocess.run(['node',str(HERE/'test_loader.js'),str(data)],check=True)
    print('PASS: local build, idempotent installer migration, generated SHA-256 integrity and syntax.')
if __name__=='__main__':main()
