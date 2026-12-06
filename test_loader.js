/* Node simulation: loader orchestration, not a browser CSP/SRI test. */
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const crypto = require('node:crypto');
const root = process.argv[2];
const loader = fs.readFileSync(root+'/bookmarklet.js','utf8');
const manifests = JSON.parse(fs.readFileSync(root+'/manifests.json','utf8'));
const scripts = Object.fromEntries(Object.keys(manifests).map(v=>[v,fs.readFileSync(root+'/'+v+'.js','utf8')]));
const storage = new Map(), calls=[];
let remote=manifests['1.4.2'], offline=false, tampered=false;
const ID='livarium-blackpilot-dec2026';
class El {
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={};this.attrs={};this.textContent='';}
  append(...els){for(const x of els){x.parent=this;this.children.push(x);}}
  setAttribute(k,v){this.attrs[k]=v;}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null;}
  addEventListener(){} focus(){}
  querySelector(q){return find(this,x=>q==='#view-themes'?x.id==='view-themes':q==='[data-bp-auto-setting]'?x.dataset.bpAutoSetting:q==='[data-bp-loader-notice]'?x.dataset.bpLoaderNotice:false);}
  attachShadow(){const el=new El('shadow');this.shadowRoot=el;return el;}
  set innerHTML(v){if(v.includes('view-themes')){const el=new El('section');el.id='view-themes';this.append(el);}}
}
function find(e,test){for(const c of e.children){if(test(c))return c;const f=find(c,test);if(f)return f;}return null;}
function fresh(){
  const body=new El('body'),head=new El('head');
  const doc={body,head,documentElement:body,createElement:t=>new El(t),createTextNode:t=>Object.assign(new El('text'),{textContent:t}),getElementById:id=>find(body,x=>x.id===id),currentScript:null};
  const context=vm.createContext({document:doc,location:{hostname:'livarium.fr'},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,String(v))},console,setTimeout,clearTimeout,AbortController,alert:s=>{throw Error(s)},fetch:async(url)=>{calls.push(url);if(offline)throw Error('offline');return{ok:true,json:async()=>remote};}});
  context.window=context;
  head.append=script=>{script.parent=head;head.children.push(script);calls.push(script.src);queueMicrotask(()=>{const v=script.src.split('/').pop().replace('.js','');const source=tampered?'window.BAD_EXECUTED=true;':scripts[v];const integrity=source?'sha256-'+crypto.createHash('sha256').update(source).digest('base64'):'';
      if(offline||!source||integrity!==script.integrity){script.onerror?.();return;}
      doc.currentScript=script;vm.runInContext(source,context);doc.currentScript=null;script.onload?.();});};
  return context;
}
const tick=()=>new Promise(r=>setTimeout(r,10));
async function launch(c,v){vm.runInContext(loader,c);for(let i=0;i<100&&!c.document.getElementById(ID);i++)await tick();assert.equal(c.document.getElementById(ID)?.dataset.version,v);return c.document.getElementById(ID).shadowRoot;}
(async()=>{
 let c=fresh(),r=await launch(c,'1.4.2');assert(r.querySelector('[data-bp-loader-notice]'));const dialog=r.querySelector('[data-bp-loader-notice]').children[0];assert(dialog.children[1].textContent.includes('<b>texte</b>'));dialog.children[2].onclick();assert.equal(storage.get('blackpilot.loader.notice.v1'),'1.4.2');
 const n=calls.length;remote=manifests['1.4.3'];vm.runInContext(loader,c);assert.equal(c.document.getElementById(ID),null);await launch(c,'1.4.2');assert.equal(calls.length,n);
 c=fresh();r=await launch(c,'1.4.3');assert.equal(r.querySelector('[data-bp-loader-notice]'),null);
 remote=manifests['1.4.4'];c=fresh();r=await launch(c,'1.4.3');assert(!calls.some(x=>x.endsWith('/1.4.4.js')));
 const toggle=r.querySelector('[data-bp-auto-setting]').children[0].children[0];toggle.checked=false;toggle.onchange();const before=calls.filter(x=>x.endsWith('version.json')).length;c=fresh();await launch(c,'1.4.3');assert.equal(calls.filter(x=>x.endsWith('version.json')).length,before);storage.set('blackpilot.loader.auto.v1','on');
 offline=true;c=fresh();r=await launch(c,'1.4.1');assert(r.querySelector('[data-bp-loader-notice]'));
 offline=false;tampered=true;remote={...manifests['1.4.4'],autoUpdate:true};c=fresh();await launch(c,'1.4.1');assert.equal(c.BAD_EXECUTED,undefined);assert.equal(JSON.parse(storage.get('blackpilot.loader.release.v1')).version,'1.4.3');
 console.log('PASS: simulated launcher update, silent release, same-page pinning, global and local opt-out, offline fallback, simulated integrity rejection.');
})().catch(e=>{console.error(e);process.exitCode=1;});
