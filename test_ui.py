from pathlib import Path
import tempfile, subprocess, json, sys, re
from playwright.sync_api import sync_playwright
root=Path(__file__).parent
source=Path(sys.argv[1]).read_text()
cat=source.split('  , ANIMALS = ',1)[1].split('  , BIO = ANIMALS.filter',1)[0]
engine=(root/'analysis-engine.js').read_text().replace("if(typeof module!=='undefined'&&module.exports)module.exports=BPAnalysisMath;",'')
ui=(root/'analysis-ui.js').read_text()
# The provided game uses classic scripts; lexical variables remain available to an injected script.
html='''<!doctype html><meta charset="utf-8"><style>body{background:#191323;color:#f0e5ff;font:15px Arial} .panel{background:#352845;border:1px solid #695779;border-radius:12px} .btn{background:#594474;color:white;padding:8px} [hidden]{display:none!important}.tabs{display:flex;gap:12px}.tab-count{margin-left:8px}.wrap{max-width:1100px;margin:auto}</style><div class="wrap"><aside><nav class="tabs"><button id="tab-open" role="tab" data-view="open">Ouvrir</button><button id="tab-album" role="tab" data-view="album">Album</button></nav></aside><div id="sheet" hidden><button data-go="album">Album</button></div><section id="view-open">Accueil</section><section id="view-album" hidden>Album</section></div><script>const CREDITS={};const ANIMALS='''+cat+''';let state={col:{0:7,1:1},shiny:{},black:{},reint:{0:9},stats:{mu:{d:{600:3}}},opened:10,nShiny:0,nBlack:0,profile:{name:'Test'}};const views={open:document.getElementById('view-open'),album:document.getElementById('view-album')};function showView(e){for(const k in views)views[k].hidden=k!==e;document.querySelectorAll('nav.tabs [role=tab]').forEach(x=>x.setAttribute('aria-selected',x.dataset.view===e));document.getElementById('sheet').hidden=true;} document.getElementById('tab-open').onclick=()=>showView('open');document.getElementById('tab-album').onclick=()=>showView('album');</script><script>'''+engine+'\n'+ui+'</script>'
with tempfile.TemporaryDirectory() as t:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
        page=browser.new_page(viewport={'width':1200,'height':900});errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
        page.set_content('<script>window.__storage={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>window.__storage[k]??null,setItem:(k,v)=>window.__storage[k]=String(v)}});</script>'+html)
        page.locator('#tab-bp-analysis').click();assert page.locator('#view-bp-analysis').is_visible();assert not page.locator('#view-album').is_visible();assert not page.locator('#tab-bp-analysis .tab-count').count()
        assert page.locator('[data-bp-pack]').count()==7 and page.locator('[data-bp-variant]').count()==3 and page.locator('[data-bp-filter]').count()==4
        assert page.locator('#view-bp-analysis .panel').count()==0
        assert not page.locator('#view-bp-analysis').inner_text().count('Records personnels')
        assert page.evaluate('typeof document.__blackpilotAnalysisRecord')=='undefined'
        assert page.evaluate("Object.keys(window.__storage).every(k=>!k.includes('.records.'))")
        page.wait_for_function("document.querySelector('#bp-a-est').textContent.includes('Médiane')",timeout=30000)
        page.click('[data-bp-variant="black"]');page.click('[data-bp-pack="gold-mix"]');page.fill('#bp-a-n','1000');page.click('#bp-a-run');page.wait_for_function("document.querySelector('#bp-a-sim').textContent.includes('boosters simulés')",timeout=30000)
        assert page.locator('[data-bp-pack="gold-mix"]').get_attribute('aria-pressed')=='true'
        page.click('[data-bp-filter="bio"]');assert '350' in page.locator('#bp-a-page-label').inner_text()
        page.fill('#bp-a-search','Renard roux');assert 'Renard roux' in page.locator('#bp-a-duplicates-body').inner_text();assert page.locator('#bp-a-duplicates-body tr').count()==1
        page.fill('#bp-a-search','');page.click('#bp-a-least');assert page.locator('#bp-a-duplicates-body tr').first.locator('td').last.inner_text()=='0';page.click('#bp-a-most');assert int(page.locator('#bp-a-duplicates-body tr').first.locator('td').last.inner_text().replace(' ',''))>=16
        page.click('#bp-a-next');assert '16–30' in page.locator('#bp-a-page-label').inner_text()
        assert page.locator('#view-bp-analysis .bp-a-split').evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")==2
        page.set_viewport_size({'width':390,'height':844});assert page.locator('#view-bp-analysis .bp-a-split').evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")==1
        assert page.locator('.bp-a-packs').evaluate('el=>el.scrollWidth>el.clientWidth')
        page.click('#tab-album');assert not page.locator('#view-bp-analysis').is_visible();assert page.locator('#view-album').is_visible();assert not errors,errors;browser.close()
    repo=Path(t)/'repo';repo.mkdir();(repo/'blackpilot.js').write_text("(()=>{const VERSION = '__BLACKPILOT_VERSION__';\n  document.body.appendChild(host);\n  // BLACKPILOT_THEMES_END\n  function recordOpening(rec,after){const sequence=after.opened;\n    try{document.__blackpilotAnalysisRecord?.(rec,after);}catch(_){} // BLACKPILOT_ANALYSIS_RECORD\n    logOpening(rec,sequence);\n  }\n})();");(repo/'installer.html').write_text('const downloadedSource = "__BLACKPILOT_EMBEDDED_SOURCE__";\n')
    for _ in range(2):subprocess.run([sys.executable,str(root/'update_analysis.py'),str(repo)],check=True)
    src=(repo/'blackpilot.js').read_text();assert src.count('BLACKPILOT_ANALYSIS_START')==1
    assert 'BLACKPILOT_ANALYSIS_RECORD' not in src and 'logOpening(rec,sequence)' in src
    assert '__BLACKPILOT_VERSION__' in src and '__BLACKPILOT_EMBEDDED_SOURCE__' in (repo/'installer.html').read_text()
print('PASS: navigation, 7/3/4 visual choices, automatic completion, simulation, search/sort/pagination, responsive layout, no tracking, repeated installation, version template.')
