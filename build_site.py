#!/usr/bin/env python3
"""BlackPilot: version.json is the single source of release version information."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
import shutil
import sys
import tempfile

TOKEN = '__BLACKPILOT_VERSION__'
EMBED_TOKEN = '__BLACKPILOT_EMBEDDED_SOURCE__'
SEMVER = r'(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)'
VERSION_DECL = re.compile(r"(?m)^(\s*const VERSION\s*=\s*)(['\"])(?:" + SEMVER + '|' + TOKEN + r")\2\s*;")
SITE_LABEL = re.compile(r'(BlackPilot\s+[vV])(?:' + SEMVER + '|' + TOKEN + r')\b')
HISTORICAL = re.compile(r'Depuis la v' + SEMVER + r', l’addon consulte')
EMBED = re.compile(r'(?m)^const downloadedSource\s*=\s*("(?:[^"\\\r\n]|\\.)*");[ \t]*$')
PUBLIC = ('index.html', 'blackpilot.js', 'installer.html', 'main.js', 'styles.css', 'demo.html', 'version.json')

def exactly_one(pattern, content, replacement, name):
    result, count = pattern.subn(replacement, content)
    if count != 1:
        raise ValueError(f'{name}: attendu une occurrence, trouvé {count}.')
    return result

def read_manifest(root):
    data = json.loads((root / 'version.json').read_text(encoding='utf-8-sig'))
    if not isinstance(data, dict) or not isinstance(data.get('version'), str) or not re.fullmatch(SEMVER, data['version']):
        raise ValueError('version.json : version attendue au format X.Y.Z.')
    if 'enabled' in data and not isinstance(data['enabled'], bool):
        raise ValueError('version.json : enabled doit être true ou false.')
    if 'message' in data and not isinstance(data['message'], str):
        raise ValueError('version.json : message doit être une chaîne.')
    if 'autoUpdate' in data and not isinstance(data['autoUpdate'], bool):
        raise ValueError('version.json : autoUpdate doit être true ou false.')
    if any(len(part)>5 for part in data['version'].split('.')):
        raise ValueError('version.json : composant de version trop grand.')
    return data['version']

def templates(root):
    source = (root / 'blackpilot.js').read_text(encoding='utf-8-sig')
    index = (root / 'index.html').read_text(encoding='utf-8-sig')
    installer = (root / 'installer.html').read_text(encoding='utf-8-sig')
    source = exactly_one(VERSION_DECL, source, lambda m: m[1]+"'"+TOKEN+"';", 'const VERSION')
    index, count = SITE_LABEL.subn(lambda m:m[1]+TOKEN, index)
    if not count:
        raise ValueError('index.html : libellé BlackPilot V... introuvable.')
    index = HISTORICAL.sub('L’addon consulte', index)
    installer = exactly_one(EMBED, installer, lambda m: 'const downloadedSource = '+json.dumps(EMBED_TOKEN)+';', 'script embarqué de l’installeur')
    # The offline installer also displays the release that it actually embeds.
    installer = SITE_LABEL.sub(lambda m:m[1]+TOKEN, installer)
    installer = re.sub(r'(<span(?: class="bookmark-name")?>)BlackPilot(</span>)', lambda m:m[1]+'BlackPilot V'+TOKEN+m[2], installer)
    return {'blackpilot.js':source, 'index.html':index, 'installer.html':installer}

def build(root, out, initialize=False):
    version = read_manifest(root)
    temp = templates(root)
    for name in PUBLIC:
        if not (root / name).is_file():
            raise ValueError(f'Fichier absent : {name}')
    if not (root / 'assets').is_dir():
        raise ValueError('Dossier assets absent.')
    source = temp['blackpilot.js'].replace(TOKEN, version)
    # The permanent launcher embeds a known-working release, while the remote
    # release only registers a callable on its own script tag. No eval or remote URL from JSON.
    loader = (root / 'autoupdate-loader.js').read_text(encoding='utf-8-sig')
    if loader.count('__BP_LOADER_VERSION__') != 1 or loader.count('/*__BP_BUNDLED_SOURCE__*/') != 1:
        raise ValueError('Jetons du lanceur introuvables ou ambigus.')
    loader = loader.replace('__BP_LOADER_VERSION__', version).replace('/*__BP_BUNDLED_SOURCE__*/', '\n'+source+'\n')
    release = "(() => { const tag = document.currentScript; if (!tag) return; tag.__blackpilotRelease = {version: " + json.dumps(version) + ", run: () => {\n" + source + "\n}}; })();\n"
    release_bytes = release.encode('utf-8')
    manifest = json.loads((root / 'version.json').read_text(encoding='utf-8-sig'))
    manifest.setdefault('autoUpdate', True)
    manifest['integrity'] = 'sha256-' + base64.b64encode(hashlib.sha256(release_bytes).digest()).decode('ascii')
    embedded = json.dumps(source, ensure_ascii=True).replace('<', r'\u003c')
    index = temp['index.html'].replace(TOKEN, version)
    installer = temp['installer.html'].replace(TOKEN, version)
    installer = exactly_one(EMBED, installer, lambda m:'const downloadedSource = '+embedded+';', 'installeur compilé')
    if TOKEN in source or TOKEN in index or TOKEN in installer or EMBED_TOKEN in installer:
        raise ValueError('Un jeton de version reste dans le site compilé.')
    if out == root or root in out.parents and out.relative_to(root).parts[0] in ('assets','.git','.github') or out in root.parents:
        raise ValueError('Choisis un dossier de sortie distinct, par exemple _site.')
    if out.exists() and (not out.is_dir() or not (out / '.blackpilot-build').is_file()):
        raise ValueError(f'{out} existe déjà et n’est pas une sortie de ce script. Choisis un autre dossier.')
    out.parent.mkdir(parents=True, exist_ok=True)
    # Build in a temporary directory, so invalid input never destroys a working release.
    with tempfile.TemporaryDirectory(prefix='blackpilot-', dir=out.parent) as tmp:
        stage=Path(tmp)/'site'; stage.mkdir()
        for name in PUBLIC:
            if name not in temp:
                shutil.copyfile(root/name, stage/name)
        for name, value in {'blackpilot.js':source,'index.html':index,'installer.html':installer}.items():
            (stage/name).write_text(value,encoding='utf-8')
        (stage/'bookmarklet.js').write_text(loader,encoding='utf-8')
        (stage/'releases').mkdir()
        (stage/'releases'/f'{version}.js').write_bytes(release_bytes)
        (stage/'version.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        shutil.copytree(root/'assets',stage/'assets')
        (stage/'.nojekyll').touch()
        (stage/'.blackpilot-build').touch()
        if out.exists(): shutil.rmtree(out)
        shutil.move(str(stage),str(out))
    if initialize:
        for name,value in temp.items():
            (root/name).write_text(value,encoding='utf-8')
    print(f'BlackPilot v{version} : site généré dans {out}')

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,default=Path(__file__).resolve().parent)
    p.add_argument('--out',type=Path,default=Path('_site'))
    p.add_argument('--init',action='store_true',help='Convertit les trois fichiers source en modèles sans numéro codé en dur.')
    a=p.parse_args();root=a.root.resolve();out=(root/a.out).resolve()
    try: build(root,out,a.init)
    except (OSError,ValueError) as e: print(f'Erreur : {e}',file=sys.stderr);sys.exit(1)

if __name__=='__main__': main()
