(() => {
  'use strict';
  const ID = 'livarium-blackpilot-dec2026';
  const SITE = 'https://augustin880.github.io/blackpilot/';
  const BUNDLED = '__BP_LOADER_VERSION__';
  const FALLBACK = () => { /*__BP_BUNDLED_SOURCE__*/ };
  const PAGE = '__blackpilotPermanentLauncherV1';
  const LAST = 'blackpilot.loader.release.v1';
  const PREF = 'blackpilot.loader.auto.v1';
  const SEEN = 'blackpilot.loader.notice.v1';
  if (!/^(?:www\.)?livarium\.fr$/i.test(location.hostname)) {
    alert('Ouvre d’abord livarium.fr et connecte-toi à ton compte.'); return;
  }
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const write = (key,value) => { try { localStorage.setItem(key,value); } catch (_) {} };
  const versionOK = v => typeof v === 'string' && /^(?:0|[1-9]\d{0,4})\.(?:0|[1-9]\d{0,4})\.(?:0|[1-9]\d{0,4})$/.test(v);
  function compare(a,b) { const x=a.split('.').map(Number), y=b.split('.').map(Number); for(let i=0;i<3;i++) if(x[i]!==y[i]) return Math.sign(x[i]-y[i]); return 0; }
  function valid(r) { return r && versionOK(r.version) && typeof r.integrity==='string' && /^sha256-[A-Za-z0-9+/]{43}=$/.test(r.integrity); }
  function remembered() { try { const r=JSON.parse(read(LAST)||'null'); return valid(r)?r:null; } catch (_) { return null; } }
  const old = window[PAGE];
  if (old) { if (!old.busy && old.run) old.open(); return; }
  if (document.getElementById(ID)) { alert('Ferme BlackPilot puis actualise Livarium pour activer le nouveau lanceur.'); return; }
  const page = {busy:true,run:null,version:BUNDLED,warning:'',notice:null,open:null};
  window[PAGE]=page;
  function note(root,text,important=false) {
    const node=document.createElement('p'); node.textContent=text; node.setAttribute('role','status');
    node.style.cssText='margin:10px 0;color:'+(important?'#f5d490':'#dce8df')+';font:13px/1.5 system-ui';
    root.append(node); return node;
  }
  function decorate() {
    const root=document.getElementById(ID)?.shadowRoot;
    if (!root) return;
    const view=root.querySelector('#view-themes');
    if (view && !view.querySelector('[data-bp-auto-setting]')) {
      const area=document.createElement('div'); area.dataset.bpAutoSetting='1';area.style.cssText='margin:16px 0';
      const label=document.createElement('label');label.style.cssText='display:flex;align-items:center;gap:8px;cursor:pointer';
      const toggle=document.createElement('input'); toggle.type='checkbox';toggle.checked=read(PREF)!=='off';toggle.style.cssText='width:18px;height:18px;min-height:0;accent-color:#d5bb78';
      label.append(toggle,document.createTextNode('Mises à jour automatiques'));area.append(label);
      note(area,'Version active : '+page.version+'. Les changements prennent effet après actualisation de Livarium et relance du favori.');
      if(page.warning)note(area,page.warning,true);
      toggle.onchange=()=>{write(PREF,toggle.checked?'on':'off');};view.append(area);
    }
    if(page.notice || page.warning) {
      const message=page.notice;
      if(message && read(SEEN)===page.version) {page.notice=null;return;}
      if(root.querySelector('[data-bp-loader-notice]'))return;
      const overlay=document.createElement('div');overlay.dataset.bpLoaderNotice='1';overlay.style.cssText='position:absolute;inset:0;display:grid;place-items:center;background:#0009;padding:16px;z-index:2147483647;pointer-events:auto';
      const dialog=document.createElement('div');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','BlackPilot — mise à jour');dialog.style.cssText='width:min(440px,100%);background:#141719;color:#f5f0e5;border:1px solid #d5bb78;border-radius:12px;padding:22px;box-shadow:0 12px 40px #0009';
      const h=document.createElement('h2');h.textContent=message?'BlackPilot a été mis à jour':'Version de secours';h.style.cssText='color:#f5df9e;margin:0 0 12px';dialog.append(h);
      note(dialog,message||page.warning,true);
      const ok=document.createElement('button');ok.type='button';ok.textContent='Continuer';ok.style.cssText='background:#e8cc83;color:#171712;border:1px solid #e8cc83;border-radius:8px;padding:9px 16px;font:700 13px system-ui;cursor:pointer';dialog.append(ok);overlay.append(dialog);root.append(overlay);
      const close=()=>{overlay.remove();if(message)write(SEEN,page.version);page.notice=null;page.warning='';};ok.onclick=close;overlay.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){e.preventDefault();ok.focus();}});ok.focus();
    }
  }
  page.open=()=>{try{page.run();decorate();}catch(e){console.error('BlackPilot',e);alert('BlackPilot n’a pas pu démarrer. Recharge Livarium et réessaie.');}};
  async function manifest() {
    const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),4500);
    try {
      const r=await fetch(SITE+'version.json',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:abort.signal});
      if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();if(!valid(data))throw Error('Version ou intégrité invalide');return data;
    } finally {clearTimeout(timer);}
  }
  function load(release) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=SITE+'releases/'+release.version+'.js';script.integrity=release.integrity;script.crossOrigin='anonymous';script.referrerPolicy='no-referrer';script.async=true;
      let done=false;const finish=(error,value)=>{if(done)return;done=true;clearTimeout(timer);script.onload=script.onerror=null;script.remove();error?reject(error):resolve(value);};
      const timer=setTimeout(()=>finish(Error('Délai dépassé')),6500);
      script.onerror=()=>finish(Error('Chargement distant refusé ou indisponible'));
      script.onload=()=>{const entry=script.__blackpilotRelease;if(!entry||entry.version!==release.version||typeof entry.run!=='function')finish(Error('Version du script inattendue'));else finish(null,entry.run);};
      (document.head||document.documentElement).append(script);
    });
  }
  async function start() {
    const last=remembered(),prior=last&&compare(last.version,BUNDLED)>0?last.version:BUNDLED;
    let remote=null, chosen=null, error=null;
    if(read(PREF)!=='off') {
      try{remote=await manifest();}catch(e){error=e;}
    }
    // Never install a release older than the bundled version. A published release
    // with autoUpdate=false is not selected unless it was already loaded before.
    if(remote && remote.autoUpdate!==false && compare(remote.version,prior)>0 && compare(remote.version,BUNDLED)>0) chosen=remote;
    else if(last && compare(last.version,BUNDLED)>0) chosen=last;
    if(chosen) {
      try{page.run=await load(chosen);page.version=chosen.version;}
      catch(e){error=e;}
    }
    if(!page.run && chosen && last && last.version!==chosen.version && compare(last.version,BUNDLED)>0) {
      try{page.run=await load(last);page.version=last.version;page.warning='La nouvelle version est indisponible. Dernière version utilisée : '+last.version+'.';chosen=last;}catch(e){error=e;}
    }
    if(!page.run) {
      page.run=FALLBACK;page.version=BUNDLED;
      if(chosen)page.warning='La version '+chosen.version+' est indisponible. Le favori utilise temporairement sa version intégrée '+BUNDLED+'.';
      else if(error)page.warning='Chargement distant indisponible. La version intégrée '+BUNDLED+' fonctionne normalement.';
    }
    // Do not change versions while a game document is alive. The same callable
    // is reused when the bookmarklet is clicked again, including during replay.
    page.busy=false;page.open();
    if(page.version!==BUNDLED && chosen && document.getElementById(ID)) {
      write(LAST,JSON.stringify({version:chosen.version,integrity:chosen.integrity}));
      if(remote && remote.version===page.version && remote.enabled!==false && compare(page.version,prior)>0 && read(SEEN)!==page.version) {
        page.notice='v'+prior+' → v'+page.version+(typeof remote.message==='string'&&remote.message.trim()?'\n\n'+remote.message.slice(0,600):'');decorate();
      }
    }
  }
  start().catch(e=>{console.error('BlackPilot loader',e);page.run=FALLBACK;page.busy=false;page.warning='Le lanceur distant a échoué. Version intégrée utilisée.';if(!document.getElementById(ID))page.open();});
})();
