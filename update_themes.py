#!/usr/bin/env python3
"""Install the BlackPilot theme module into a local v1.1.0 or v1.2.x repository."""
from pathlib import Path
import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile

VERSION = '1.3.0'
MARKER = 'BLACKPILOT_THEMES_START'

def replace_once(text, old, new, label):
    if text.count(old) != 1:
        raise ValueError(f'Ancre introuvable ou ambiguë : {label}. Aucun fichier modifié.')
    return text.replace(old, new, 1)

def update(root, module):
    paths = {name:root/name for name in ('blackpilot.js','index.html','installer.html')}
    for path in paths.values():
        if not path.is_file(): raise ValueError(f'Fichier absent : {path}')
    originals = {name:path.read_bytes() for name,path in paths.items()}
    src, index, installer = (originals[name].decode('utf-8') for name in paths)
    src,index,installer = (t.replace('\r\n','\n') for t in (src,index,installer))
    vpat = r"const VERSION = '(1\.1\.0|1\.2\.\d+|1\.3\.0)';"
    versions = list(re.finditer(vpat,src))
    if len(versions)!=1: raise ValueError('Version du script inconnue ou ambiguë. Aucun fichier modifié.')
    old_version = versions[0].group(1)
    src = re.sub(vpat,lambda _: f"const VERSION = '{VERSION}';",src,count=1)
    if MARKER in src:
        pattern = r'(?ms)^  // BLACKPILOT_THEMES_START[^\n]*\n.*?^  // BLACKPILOT_THEMES_END[^\n]*'
        if len(list(re.finditer(pattern,src)))!=1: raise ValueError('Module existant introuvable ou ambigu. Aucun fichier modifié.')
        src = re.sub(pattern,lambda _:module.rstrip(),src,count=1)
    else:
        anchor = '  document.body.appendChild(host);\n'
        src = replace_once(src,anchor,anchor+module.rstrip()+'\n','initialisation du panneau')
    # Fixed public URL also works in the offline installer.
    src = src.replace("const SITE_URL = '__BLACKPILOT_SITE_URL__';", "const SITE_URL = 'https://augustin880.github.io/blackpilot/';")
    # Never copy theme rules into the Shadow DOM's official booster art.
    skip = "      if(sheet.ownerNode?.id==='blackpilot-livarium-theme')continue;\n"
    if skip not in src:
        anchor = '    for(const sheet of document.styleSheets){\n      try{'
        src = replace_once(src,anchor,'    for(const sheet of document.styleSheets){\n'+skip+'      try{','copie du CSS des boosters')
    index = replace_once(index,f'BlackPilot V{old_version}',f'BlackPilot V{VERSION}','version du site')
    terminal = '            <div class="terminal-line term-g"><span class="terminal-label">[06]</span> thèmes <span class="terminal-comment"># personnaliser Livarium</span></div>\n'
    if '[06]</span> thèmes' not in index:
        anchor = '            <div class="terminal-line terminal-caret term-h">'
        index = replace_once(index,anchor,terminal+anchor,'terminal du site')
    row = '<div class="usage-row" data-reveal><span class="usage-no">06</span><h3>thèmes</h3><p>Personnalise les couleurs de Livarium, avec aperçu en direct et sauvegarde locale.</p></div>'
    oldrow = '<div class="usage-row" data-reveal><span class="usage-no">06</span><h3>thèmes</h3><p>Personnalise les couleurs de Livarium, ajoute ton CSS et partage tes thèmes.</p></div>'
    if oldrow in index: index = replace_once(index,oldrow,row,'description des thèmes')
    elif '<span class="usage-no">06</span><h3>thèmes</h3>' not in index:
        anchor = '<div class="usage-row" data-reveal><span class="usage-no">05</span><h3>favoris</h3><p>Retrouver les ouvertures enregistrées après fermeture du navigateur.</p></div>'
        index = replace_once(index,anchor,anchor+'\n        '+row,'liste des fonctionnalités')
    index = index.replace('Personnalise les couleurs de Livarium, avec aperçu en direct et sauvegarde locale.', 'Personnalise les couleurs et les effets d’ambiance de Livarium, avec aperçu en direct et sauvegarde locale.')
    demo_section = """    <!-- BLACKPILOT_DEMOS_START -->
    <section class="usage" id="interactive-demos" aria-labelledby="interactive-title">
      <div class="section-heading"><span class="section-index">01 /</span><h2 id="interactive-title">démo<span class="brand-star">.</span></h2></div>
      <p>Teste les thèmes et effets d’ambiance, sans installer BlackPilot.</p>
      <p><a href="./demo.html">Ouvrir la démo en plein écran ↗</a></p>
      <iframe id="bp-public-demo" src="./demo.html" title="Démonstration interactive des thèmes et effets d’ambiance" loading="lazy" style="width:100%;height:1050px;border:1px solid #363a36;border-radius:12px;display:block;margin:20px 0"></iframe>
      <script>(()=>{const f=document.getElementById('bp-public-demo');let observer;f.addEventListener('load',()=>{try{observer?.disconnect();const body=f.contentDocument.body;const resize=()=>{f.style.height=Math.ceil(body.getBoundingClientRect().height+12)+'px';};observer=new ResizeObserver(resize);observer.observe(body);resize();}catch(e){}});})();</script>
    </section>
    <!-- BLACKPILOT_DEMOS_END -->
"""
    # Remove the old block, then place the single demo immediately before utilisation.
    if '<!-- BLACKPILOT_DEMOS_START -->' in index:
        pattern_demo = r'(?s)[ \t]*<!-- BLACKPILOT_DEMOS_START -->.*?<!-- BLACKPILOT_DEMOS_END -->[ \t]*\n?'
        if len(list(re.finditer(pattern_demo,index)))!=1:
            raise ValueError('Section démo existante ambiguë. Aucun fichier modifié.')
        index = re.sub(pattern_demo,'',index,count=1)
    sections = []
    for m in re.finditer(r'<section\b[^>]*>',index,re.I):
        head = re.search(r'<h2\b[^>]*>(.*?)</h2>',index[m.end():],re.I|re.S)
        if not head: continue
        before = index[m.end():m.end()+head.start()]
        if re.search(r'</?section\b',before,re.I): continue
        if re.sub(r'<[^>]+>','',head.group(1)).strip().casefold().rstrip('.')=='utilisation':
            sections.append(m)
    if len(sections)!=1: raise ValueError('Section utilisation introuvable ou ambiguë. Aucun fichier modifié.')
    pos=sections[0].start()
    line_start=index.rfind('\n',0,pos)+1
    if not index[line_start:pos].strip(): pos=line_start
    index=index[:pos]+demo_section+index[pos:]
    # Renumber the headings in their new reading order, independent of old numbering.
    index=re.sub(r'(<span class="section-index">)\d+ /(?=</span>\s*<h2\b[^>]*>utilisation)',r'\g<1>02 /',index,count=1,flags=re.I)
    index=re.sub(r'(<span class="section-index">)\d+ /(?=</span>\s*<h2 id="manual-title">)',r'\g<1>03 /',index,count=1)
    # The offline installer embeds the entire bookmarklet as a one-line JSON string.
    pattern = r'(?m)^const downloadedSource = ("(?:[^"\\\r\n]|\\.)*");[ \t]*$'
    matches = list(re.finditer(pattern,installer))
    if len(matches) != 1: raise ValueError('Copie embarquée dans installer.html introuvable ou ambiguë. Aucun fichier modifié.')
    embedded = json.dumps(src,ensure_ascii=True).replace('<',r'\u003c')
    installer = re.sub(pattern,lambda _: 'const downloadedSource = '+embedded+';',installer,count=1)
    results = dict(zip(paths,(src,index,installer)))
    # Syntax check both the generated script and embedded copy, when Node is available.
    node = shutil.which('node')
    if node:
        with tempfile.TemporaryDirectory() as tmp:
            js=Path(tmp)/'blackpilot.js';js.write_text(src,encoding='utf-8')
            subprocess.run([node,'--check',str(js)],check=True)
    else: print('Note : Node.js absent, vérification syntaxique ignorée.')
    check = re.search(pattern,installer)
    assert check and json.loads(check.group(1))==src
    backup = root / '.blackpilot-theme-backup'
    backup.mkdir(exist_ok=True)
    for name in paths:
        dest=backup/(name+'.'+old_version+'.bak')
        if not dest.exists(): dest.write_bytes(originals[name])
    for name,path in paths.items():
        content=results[name]
        if b'\r\n' in originals[name]: content=content.replace('\n','\r\n')
        path.write_bytes(content.encode('utf-8'))
    demo = Path(__file__).with_name('demo.html')
    if demo.resolve() != (root/'demo.html').resolve(): shutil.copyfile(demo,root/'demo.html')
    for path in paths.values(): print('Modifié :',path)
    print('Démo :',root/'demo.html')
    print('BlackPilot v'+VERSION+' — module thèmes installé. Réinstalle le favori après publication.')

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('repository',nargs='?',default='.',help='Chemin du dépôt BlackPilot')
    args=p.parse_args()
    try:
        module=Path(__file__).with_name('themes.js').read_text(encoding='utf-8')
        update(Path(args.repository).resolve(),module)
    except (ValueError,OSError,subprocess.CalledProcessError) as e:
        print('Erreur :',e,file=sys.stderr);sys.exit(1)

if __name__=='__main__':main()
