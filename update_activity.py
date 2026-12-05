#!/usr/bin/env python3
"""Limit BlackPilot opening activity to Boosters and Optimisation."""
from pathlib import Path
import argparse, json, re, shutil, subprocess, tempfile

OLD = '<section class="section" style="margin-top:8px"><div class="row between"><h3 style="margin:0">Activité des ouvertures</h3>'
NEW = '<section id="opening-activity" class="section hidden" style="margin-top:8px"><div class="row between"><h3 style="margin:0">Activité des ouvertures</h3>'
ANCHOR = "    root.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='view-'+key);"
LINE = "    $('opening-activity').classList.toggle('hidden',key!=='boost'&&key!=='opt');"
EMBED = re.compile(r'(?m)^const downloadedSource = ("(?:[^"\\\r\n]|\\.)*");[ \t]*$')

def patch(root):
    js, html = root/'blackpilot.js', root/'installer.html'
    old_js, old_html = js.read_bytes(), html.read_bytes()
    src, installer = (b.decode('utf-8').replace('\r\n','\n') for b in (old_js,old_html))
    if src.count(NEW)==1 and src.count(LINE)==1:
        print('Correction déjà intégrée ; synchronisation de installer.html.')
    else:
        if src.count(OLD)!=1 or src.count(ANCHOR)!=1 or NEW in src or LINE in src:
            raise ValueError('Structure inattendue : aucun fichier modifié.')
        src=src.replace(OLD,NEW,1).replace(ANCHOR,ANCHOR+'\n'+LINE,1)
    if not re.search(r'\.hidden\s*\{[^}]*display\s*:\s*none\s*!important',src):
        raise ValueError('Règle CSS .hidden introuvable : aucun fichier modifié.')
    if len(list(EMBED.finditer(installer)))!=1:
        raise ValueError('Copie embarquée introuvable ou ambiguë : aucun fichier modifié.')
    embedded=json.dumps(src,ensure_ascii=True).replace('<',r'\u003c')
    installer=EMBED.sub(lambda m:'const downloadedSource = '+embedded+';',installer,count=1)
    assert json.loads(EMBED.search(installer).group(1))==src
    if shutil.which('node'):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'blackpilot.js';p.write_text(src,encoding='utf-8')
            subprocess.run(['node','--check',str(p)],check=True)
    backup=root/'.blackpilot-activity-backup';backup.mkdir(exist_ok=True)
    for path,original,new in ((js,old_js,src),(html,old_html,installer)):
        b=backup/path.name
        if not b.exists(): b.write_bytes(original)
        if b'\r\n' in original: new=new.replace('\n','\r\n')
        path.write_bytes(new.encode('utf-8'))
    print('Corrigé : blackpilot.js et installer.html. Réinstalle le bookmarklet après publication.')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('repository',nargs='?',default='.')
    try: patch(Path(parser.parse_args().repository).resolve())
    except (OSError,ValueError,subprocess.CalledProcessError) as e: parser.exit(1,f'Erreur : {e}\n')
