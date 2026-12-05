  // BLACKPILOT_THEMES_START — independent, local-only appearance module.
  (() => {
// Shared decorative renderer: no game API, no clicks, no per-frame DOM changes.
function createAmbient(canvas, getSettings, shouldPause=()=>false){
  const ctx=canvas.getContext('2d'); if(!ctx)return {destroy(){},wake(){}};
  let raf=0,last=0,particles=[],signature='',dead=false;
  const kinds=['snow','bubbles','fireflies','embers','leaves','pollen','stars','rain','aurora','lightning','sakura','frost','storm'];
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const random=(a,b)=>a+Math.random()*(b-a);
  function spawn(kind){return {kind,x:Math.random(),y:Math.random(),r:random(1,4),v:random(.035,.13),phase:random(0,Math.PI*2),angle:random(0,6.28)};}
  function frame(t){
    raf=0;if(dead)return;
    const s=getSettings(),w=canvas.clientWidth,h=canvas.clientHeight,enabled=s.effects.filter(k=>kinds.includes(k));
    if(!canvas.isConnected||!w||!h||document.hidden||shouldPause()||!enabled.length||motion.matches){ctx.clearRect(0,0,canvas.width,canvas.height);last=0;return;}
    const dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const dt=last?Math.min((t-last)/1000,.05):0;last=t;
    const active=enabled.filter(k=>!['aurora','lightning','frost','storm'].includes(k)),key=active.join(',')+':'+s.density;
    if(signature!==key){particles=[];signature=key;for(let i=0;active.length&&i<s.density;i++)particles.push(spawn(active[i%active.length]));}
    const a=s.opacity/100,scale=s.size,spd=s.speed;
    if(enabled.includes('aurora')){ctx.save();ctx.globalAlpha=a*.22;for(let i=0;i<3;i++){const y=h*(.12+i*.10)+Math.sin(t*.00025*spd+i)*h*.07;const grad=ctx.createLinearGradient(0,y-h*.16,0,y+h*.16);grad.addColorStop(0,'transparent');grad.addColorStop(.5,['#50e5ba','#827bff','#6bd7f7'][i]);grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(0,y-h*.16);ctx.bezierCurveTo(w*.3,y+h*.2,w*.65,y-h*.3,w,y+h*.06);ctx.lineTo(w,y+h*.24);ctx.bezierCurveTo(w*.65,y-h*.12,w*.3,y+h*.38,0,y);ctx.closePath();ctx.fill();}ctx.restore();}
    if(enabled.includes('lightning')){const cycle=(t*.001*spd)%13;if(cycle<.18){ctx.save();ctx.globalAlpha=a*.13*(1-cycle/.18);ctx.fillStyle='#d5e5ff';ctx.fillRect(0,0,w,h);ctx.restore();}}
    if(enabled.includes('frost')){
      ctx.save();ctx.globalAlpha=a*.78;
      const edge=Math.min(w,h)*Math.min(.22,.085*scale+.04);
      for(const [x0,y0,x1,y1,rx,ry,rw,rh] of [[0,0,edge,0,0,0,edge,h],[w,0,w-edge,0,w-edge,0,edge,h],[0,0,0,edge,0,0,w,edge],[0,h,0,h-edge,0,h-edge,w,edge]]){
        const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(188,229,255,.62)');g.addColorStop(.38,'rgba(140,200,245,.22)');g.addColorStop(1,'rgba(140,200,245,0)');ctx.fillStyle=g;ctx.fillRect(rx,ry,rw,rh);
      }
      // Deterministic crystalline branches at the edges: no random flashing.
      let seed=217;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
      const n=Math.min(48,Math.round(s.density*.36));ctx.strokeStyle='#d8f4ff';ctx.lineWidth=.85;
      for(let i=0;i<n;i++){const side=i%4,u=rnd(),len=(8+rnd()*23)*scale;ctx.save();ctx.translate(side===0?0:side===1?w:u*w,side===2?0:side===3?h:u*h);ctx.rotate([0,Math.PI,Math.PI/2,-Math.PI/2][side]+(rnd()-.5)*.8);ctx.globalAlpha=a*(.25+.3*rnd());ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(len,0);for(const q of [.32,.58,.82]){ctx.moveTo(len*q,0);ctx.lineTo(len*q-len*.21,-len*.24);ctx.moveTo(len*q,0);ctx.lineTo(len*q-len*.21,len*.24);}ctx.stroke();ctx.restore();}
      ctx.restore();
    }
    if(enabled.includes('storm')){
      // A slowly fading, local lightning bolt; no full-screen flash or strobe.
      const period=8/Math.min(spd,1.5),seconds=t/1000,cycle=seconds%period;
      if(cycle<1.15){let seed=(Math.floor(seconds/period)+1)*9719;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};const start=w*(.12+rnd()*.76),length=h*(.26+rnd()*.30);let x=start,y=-5;const pts=[[x,y]];for(let i=1;i<=9;i++){x+=(rnd()-.5)*Math.min(w*.1,64)*scale;y=length*i/9;pts.push([x,y]);}ctx.save();ctx.globalAlpha=a*.72*Math.min(1,cycle/.12)*Math.max(0,1-cycle/1.15);ctx.strokeStyle='#c9d9ff';ctx.lineWidth=1.6*scale;ctx.shadowColor='#9faaff';ctx.shadowBlur=15*scale;ctx.beginPath();pts.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.stroke();for(const i of [3,6]){const [px,py]=pts[i];ctx.lineWidth=.8*scale;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+(i===3?-1:1)*28*scale,py+length*.09);ctx.lineTo(px+(i===3?-1:1)*19*scale,py+length*.19);ctx.stroke();}ctx.restore();}
    }
    for(const p of particles){const k=p.kind,up=['bubbles','embers'].includes(k),float=['fireflies','pollen','stars'].includes(k);p.y+=dt*spd*p.v*(float?.13:up?-1:k==='rain'?5:k==='sakura'?.62:1);p.x+=dt*spd*Math.sin(t*.001+p.phase)*(k==='rain'?.015:k==='sakura'?.046:.012);if(p.y>1.08)p.y=-.08;if(p.y<-.08)p.y=1.08;if(p.x>1.05)p.x=-.05;if(p.x<-.05)p.x=1.05;
      const x=p.x*w,y=p.y*h,r=p.r*scale;ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;
      if(k==='bubbles'){ctx.strokeStyle='#b9eaff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,r*2.2,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#b9eaff20';ctx.fill();ctx.fillStyle='#ffffffaa';ctx.beginPath();ctx.arc(-r*.7,-r*.8,r*.45,0,7);ctx.fill();}
      else if(k==='leaves'){ctx.rotate(p.angle+t*.0008*spd);ctx.fillStyle=['#a6cb69','#d99946','#a75b2b'][Math.floor(p.phase)%3];ctx.beginPath();ctx.ellipse(0,0,r*2.4,r,0,0,7);ctx.fill();ctx.strokeStyle='#f6d79d99';ctx.beginPath();ctx.moveTo(-r*1.6,0);ctx.lineTo(r*1.6,0);ctx.stroke();}
      else if(k==='sakura'){ctx.rotate(p.angle+Math.sin(t*.001*spd+p.phase)*.8);ctx.scale(.6+.4*Math.abs(Math.sin(t*.0009*spd+p.phase)),1);ctx.fillStyle=['#ffd3e4','#f4a8c9','#ffedf5'][Math.floor(p.phase)%3];ctx.beginPath();ctx.moveTo(0,r*2);ctx.bezierCurveTo(-r*2,-r*.1,-r*1.6,-r*2,0,-r*1.15);ctx.bezierCurveTo(r*1.6,-r*2,r*2,-r*.1,0,r*2);ctx.fill();ctx.strokeStyle='#bd658d66';ctx.lineWidth=.6;ctx.stroke();}
      else if(k==='rain'){ctx.strokeStyle='#9fc5e4';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-2,8+r*3);ctx.stroke();}
      else if(k==='snow'){ctx.fillStyle='#effaff';ctx.beginPath();ctx.arc(0,0,r*.75,0,7);ctx.fill();}
      else{ctx.globalAlpha=a*(.25+.75*Math.abs(Math.sin(t*.0015*spd+p.phase)));ctx.shadowColor=k==='embers'?'#ff7b32':k==='stars'?'#e4f2ff':'#eaff91';ctx.shadowBlur=10*scale;ctx.fillStyle=k==='embers'?'#ff9b40':k==='stars'?'#e4f2ff':k==='pollen'?'#f8d66b':'#eaff91';ctx.beginPath();ctx.arc(0,0,r*.6,0,7);ctx.fill();}ctx.restore();}
    raf=requestAnimationFrame(frame);
  }
  function wake(){if(!dead&&!raf)raf=requestAnimationFrame(frame);}
  const resize=new ResizeObserver(wake);resize.observe(canvas);
  document.addEventListener('visibilitychange',wake);motion.addEventListener?.('change',wake);
  // Wake when an inactive preview becomes visible or a booster dialog closes.
  const poll=setInterval(wake,500);wake();
  return {wake,destroy(){dead=true;cancelAnimationFrame(raf);clearInterval(poll);resize.disconnect();document.removeEventListener('visibilitychange',wake);motion.removeEventListener?.('change',wake);ctx.clearRect(0,0,canvas.width,canvas.height);}};
}
const ambientNames={snow:'Neige',bubbles:'Bulles',fireflies:'Lucioles',embers:'Braises',leaves:'Feuilles',pollen:'Pollen',stars:'Étoiles',rain:'Pluie',aurora:'Aurore',lightning:'Éclairs doux',sakura:'Pétales de cerisier',frost:'Givre',storm:'Éclairs'};
function ambientSettings(value){const v=value&&typeof value==='object'?value:{};const num=(n,d,min,max)=>typeof n==='number'&&Number.isFinite(n)?Math.min(max,Math.max(min,n)):d;return {effects:Array.isArray(v.effects)?[...new Set(v.effects.filter(k=>Object.hasOwn(ambientNames,k)))]:[],density:Math.round(num(v.density,45,5,120)),speed:num(v.speed,1,.2,3),size:num(v.size,1,.5,2.5),opacity:num(v.opacity,65,10,100),layer:v.layer==='back'?'back':'front',pause:v.pause!==false};}
function ambientControls(container,get,set){
  const buttons=document.createElement('div');buttons.className='bp-ambient-grid';container.append(buttons);
  for(const [k,name] of Object.entries(ambientNames)){const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.fx=k;b.onclick=()=>{const s=get();set({...s,effects:s.effects.includes(k)?s.effects.filter(x=>x!==k):[...s.effects,k]});};buttons.append(b);}
  const none=document.createElement('button');none.type='button';none.textContent='Aucun';none.dataset.fx='none';none.onclick=()=>set({...get(),effects:[]});buttons.append(none);
  const ranges=document.createElement('div');ranges.className='bp-ambient-ranges';container.append(ranges);
  for(const [key,name,min,max,step,suffix] of [['density','Densité',5,120,5,''],['speed','Vitesse',.2,3,.1,'×'],['size','Taille',.5,2.5,.1,'×'],['opacity','Opacité',10,100,5,'%']]){const l=document.createElement('label'),span=document.createElement('span'),out=document.createElement('output'),input=document.createElement('input');span.textContent=name+' ';input.type='range';input.min=min;input.max=max;input.step=step;input.dataset.fxRange=key;out.dataset.fxOut=key;out.dataset.suffix=suffix;input.oninput=()=>set({...get(),[key]:Number(input.value)});l.append(span,out,input);ranges.append(l);}
  const opts=document.createElement('div');opts.className='bp-ambient-options';opts.innerHTML='<label>Position <select data-fx-layer><option value="front">Au premier plan</option><option value="back">En arrière-plan (selon la page)</option></select></label><label><input type="checkbox" data-fx-pause> Suspendre pendant les ouvertures détectées</label>';container.append(opts);
  opts.querySelector('select').onchange=e=>set({...get(),layer:e.target.value});opts.querySelector('input').onchange=e=>set({...get(),pause:e.target.checked});
  return function sync(){const s=get();for(const b of buttons.children)b.setAttribute('aria-pressed',String(b.dataset.fx==='none'?!s.effects.length:s.effects.includes(b.dataset.fx)));for(const i of ranges.querySelectorAll('input')){i.value=s[i.dataset.fxRange];const o=ranges.querySelector('[data-fx-out='+i.dataset.fxRange+']');o.value=String(s[i.dataset.fxRange])+o.dataset.suffix;}opts.querySelector('select').value=s.layer;opts.querySelector('input').checked=s.pause;};
}

    const KEY = 'blackpilot.theme.v1';
    const STYLE_ID = 'blackpilot-livarium-theme';
    const presets = {
      ocean:    { name:'Océan',       bg:'#0b1425', surface:'#192e49', accent:'#73b9fc', text:'#e0edff' },
      forest:   { name:'Forêt',       bg:'#101d17', surface:'#263c2d', accent:'#a1c88d', text:'#e4ebdf' },
      amethyst: { name:'Améthyste',   bg:'#191323', surface:'#352845', accent:'#c3a0fa', text:'#f0e5ff' },
      abyss:    { name:'Abyss',       bg:'#101012', surface:'#26262d', accent:'#a6a6b8', text:'#efeff5' },
      sand:     { name:'Sable nocturne', bg:'#201810', surface:'#473622', accent:'#e1b779', text:'#f5e5ca' }
    };
    const fields = { bg:'Fond', surface:'Surfaces', accent:'Accent', text:'Texte' };
    const validColor = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
    function normalize(value) {
      const p = value && typeof value === 'object' ? value : {};
      const preset = ['original','custom',...Object.keys(presets)].includes(p.preset) ? p.preset : 'original';
      const base = presets[preset] || (preset==='original'?{bg:'#211911',surface:'#172e23',accent:'#d7b462',text:'#f1e1bd'}:presets.ocean);
      const colors = {};
      for (const k of Object.keys(fields)) colors[k] = preset!=='original' && validColor(p.colors?.[k]) ? p.colors[k] : base[k];
      return {preset, colors, css:typeof p.css === 'string' ? p.css.slice(0,20000) : '', ambient:ambientSettings(p.ambient), ambientPerTheme:!!p.ambientPerTheme, ambientByTheme:Object.fromEntries(['original','custom',...Object.keys(presets)].filter(k=>p.ambientByTheme?.[k]).map(k=>[k,ambientSettings(p.ambientByTheme[k])]))};
    }
    let state = normalize(null);
    try { state = normalize(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (_) {}
    const tab = document.createElement('button');
    tab.className = 'tab'; tab.type = 'button'; tab.dataset.tab = 'themes';
    tab.setAttribute('aria-selected','false'); tab.textContent = 'thèmes';
    root.querySelector('.tabs').appendChild(tab);
    const view = document.createElement('section');
    view.className = 'view'; view.id = 'view-themes'; view.hidden = true;
    view.innerHTML = `
      <div class="row between"><div><h2>thèmes</h2><p class="subtitle">Personnalise Livarium sur ce navigateur.</p></div><button type="button" class="button secondary" id="bp-theme-preview">Aperçu du jeu ↗</button></div>
      <div class="section"><h3>Palettes</h3><div class="bp-theme-grid" id="bp-theme-presets"></div></div>
      <div class="section"><div class="row between"><h3>Aperçu en direct</h3><span class="subtitle" id="bp-theme-preview-name"></span></div>
      <div id="bp-theme-live" class="bp-live" aria-label="Aperçu de Livarium">
        <aside class="bp-live-nav"><strong>Livarium</strong><small class="bp-live-tagline">CARTES DE LA VIE À COLLECTIONNER</small><small>Jouer</small><span class="bp-live-selected">◈ Ouvrir un booster</span><span>◎ Doublons</span><span>▣ Quiz du jour <i class="bp-live-dot">3</i></span><small>Collection</small><span>▤ Mon album</span><span>♜ Succès</span><small>Boutique</small><span>♧ Boutique</span><small>Découvrir</small><span>◇ Science</span><span>▣ À venir</span><span>♡ Soutenir</span><span>◉ Rejoins le Discord</span><hr><small>Mon compte</small><span class="bp-live-selected bp-live-profile"><i class="bp-live-avatar">N</i> Profil <i class="bp-live-dot">3</i></span><span>♧ Mon animal</span><span>▣ Sauvegarde</span></aside>
        <div class="bp-live-main"><div class="bp-live-header"><div class="bp-live-stats"><div><b>848 / 850</b><small>Espèces</small><i class="bp-live-progress"></i></div><div><b>3 / 10</b><small>Boosters</small><i class="bp-live-progress short"></i></div><div><b>3473</b><small>Boosters ouverts</small></div><div><b>32</b><small>Graines</small></div><div><b>11</b><small>ADN récolté</small></div></div></div>
        <div class="bp-live-body"><section class="bp-live-panel"><h4>Choisis ton booster</h4><p>Chaque booster contient 5 cartes. La rareté de chaque carte suit le statut de l’espèce sur la Liste rouge de l’UICN.</p><div class="bp-live-packs"><div><img class="bp-live-pack" src="data:image/webp;base64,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" alt="Biome"><b>Biome</b><small>350 animaux</small></div><div><img class="bp-live-pack" src="data:image/webp;base64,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" alt="Hexapoda"><b>Hexapoda</b><small>250 insectes</small></div><div><img class="bp-live-pack" src="data:image/webp;base64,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" alt="Extincta"><b>Extincta</b><small>250 espèces disparues</small></div></div><div class="bp-live-bottom"><i class="bp-live-legend-art">♧</i><div><b>Booster Légende</b><small>1 Épique ou mieux garantie.</small></div><span class="bp-live-button">Il te manque 8 graines</span></div></section>
        <section class="bp-live-badges"><h4>Mes badges</h4><div class="bp-live-badge-grid"><div class="bp-live-badge-tile"><img src="data:image/webp;base64,UklGRiwEAABXRUJQVlA4ICAEAACwEACdASo8ADwAPlUmj0YjoiEhJhVbsHAKiUAWI+XxJOoHJQ5sfEljDec326YbOAb13ADSxTQ/IT9O+jJ1lvRjD8cGgaLchVOD0R1/HuRkV0dVmPzGwt1trBYxuEu5ViVQDL+KM9+D+R+TdJYb3CNgyLWMjQQOBYQ5IiWK022K2aq1TptW2yOA8pU5k8AAAP792sr00tQUMJ4p2Oep1nTL80FHTIS3XhjSJkwaOJ4ECLWOJ8SED1FAKSoKIjvC62PDDeIWltXCEvU78By9JQBIcJsXtv5qrvyXSGH6IksKPVPIIgYJ5AJuz46UDxietnJFnkHysW7DwmCEspSDsNlzWPAXXEKnhEO4EVSyKUvqPa5uZIXa15Wrh54iib24zWZHuU8TOja/xVHq+RCz9GC0QI539Q2rvpnfv8uCDBDjN04yUErWQDee6ePbPv4it8WSqu+te8lwDXZNyU4fBPRNFQJAxmr0lMhzFpYWFiRLkpnacKkr3MhuRUBczFaFzt83XW6QvqpS3b02IheMbG4waOfzgy82pjqW4cLAkalPoc9ByYIuTp5BG3zyqf9sOR+ozk/oxXkwqVTCuklBUkn26QL/A4Fxelz4YKhlr1UiilT6qLOh3l7akHSLASx8kgnu4f9sjx7gRt+6/fH1pfbFXcLSJT4Zkox0frM1s5DbYwt0CL5u0Cr+MoDaio7qc/qmXtGFCIABvVRcLuv4hnH+TJVOU//ramI0iOVSUci3h90c+DFb/7NaplJN6S3ndaxxr8UejTB9PfcbqTclwgp6rVOM709CL9HdbblGe1zfS8K90dWWhdBGP3wDubAQ/4/7OVZBAc/of1t2yH7Jqt5PgSXlltXevKMa0yzPWsiAZgAqaEoXT9j+Oml8k48DOo8W+7/vh9glKmzd+r2ceJGn0LYv+XKaRGTHn/769/8PP8Z6Q74N1P8HN7NR9TvEu3vC16HIyQ702/+me/9tOdL4DT7qY+luS/zD/wlFNY06uOlA8U1ru3bCD/zZFzy5fs6c++/rC76L0Iqlr4hWXngDXZpIR3HcBK6054XijKk7BZ8l6kVe/GndSsxbx4Z2yyrIgQWeq4KX7ABo09DJSHwkT84+chJ/A1lH2t9Zhi+glh1r3yU0Yio8mc4ii+YT9LTnl6mkVQolYp+AVDOJR6kA3HJrYoPs4Fau49LKKbVAtWY1yg026kJqJ45T12eZoZgnf8VR8ZwxA9HZvf68Ik0PO4pkkF+xkkJQkno4XvCqQ3TLkuat8KPRSIq1PrW3BbWDD48zIFoKr1GoLTBDky3GF9bukpn8gEoR70vvoxvWQ7h31Vgmi+4QndB6EBQUZfvw/FDTQ8HxEsI6vKg+oGZmEhXg5QxAOeLgT0ZQJ0na9aRBvaahJro4lgKWuLsAAAA=" alt=""><b>Forêt</b></div><div class="bp-live-badge-tile"><img src="data:image/webp;base64,UklGRtQEAABXRUJQVlA4IMgEAADQFACdASo8ADwAPlUijUQjoiEYCgb8OAVEtgBOmXs+4kJ1f+1+QDqVkLQnNujzwHSAf5LqOd5s8gCsjtQyptfffb4F6SaZ75G/q32DP1q/2vrSet30Iv2xVC17ISmj8k8h3RRlJhLKNJe0n/dHxkOloQdCsXr3MftcAIbv3dLb8SJjYcsb0SYGJ4uh+RIYM7b6Df0W5md0Gi+0uWq0Wy98z86958akjj6Hy2P0vfZAAP7+zMeEfsLKPPHuCZCxzGhBhty5WUGSHdSdE7pHkTgQUO5W7pVJ5rd1Gn3gb2Wd+e7Dfcc/R9N1q7Et/FOcWub+bMgk8XidwMmP11vgecfntHd35jBYWEWHOLP2hD7iF5qDHVymJiXjWt9a5SHSnr9rFK3KEoFw+5/0odKWfPyPnI+bskZlS3riTA0xEgvJiG5Z/9Fws3ta77H1P/HAa3U6hm3jB1dfzd6U1fpgKAl+ntQtIv3d4w5XnaWCNzDRIZRszI0eipwKf4W89F16pXph5+sYVaAxa2SlI/CRt29weIRPkN1CzFVnOzxKzxrB26MhM0BvEwZ/n66h813IVyqcfsbp+XIwM8l1itkx5hkOeMqu8wEXfrPUnKGI8eLVWd0NAcUl+egy3bLgVHNKoeBpSBHc0DU6zgVhbdIaymkeJe7S+/HZcf9iD3/pEsV+uft9Z2+wW74/zmglLUWNVlb7gkF2PdO3Qa7lr83WFFGZBuxev7AnDIEWrA/Yxy0Ryp0dAHOK/chj/xK1PtKJzesrI3iVF5ef21n/9af5cLUbD3Me/+w6dP/tPsfXpCTyrxq57iOjN3C/i6RVm3uH/wwTZ3+HMHpWZvL15JijP/mbr0H//eBryMLvKFEWKfx4M+Z0q/8UscntGRRoZWW5nmKvldbJc5K5ZzpeT34/KJP/ZrpzUjtELu2jQgB76WHjUdStOfpdHfjnYVyOjOmuvFaTgCEdEU4wmSW5Z+8Q9ocCJd79Cq6rf18b6dP4DM2cJzc+c5QSvFXB8YFn1upJ2EHUW3f0yLsH2hoUiw9nUULViPkVokFi381ltiyB6wzvVWzsLfv06P6f8ESJ000IBU8SxwZZPbK5AK7CXdJBedv5yzpetOiaYW2d1kTW83Jdam/i4KYyxjR0lhD9QU2zdNDS9VcqAA7QuSi8glE0asCrC9y0w37DFW5ilLQUF82oRAEXQ5WD8Un/RAx26Lcw0zQV6+ZUMgQkS+WdYDbInq1s18C25/YJHN5bDyb5nGN6L/yvzqLrtTQ5ZW7ZVyisKnn6I5GV31TMwI3dBUSo2MGlZj2ktTrh8tSy8xnZ0J6uPW0C5TkvJ/SvJX5bOr4g8mUETYEVVy1KvYa2EfZQVEbiwxGe8Edd7vuZTZmDinaw2iBC7Nmz36Iu9UqgZjjy2vgM33EwLWUJiIyHtnDNVGAiwRIr08YHpfUiu7mD3DiUK5Px/b1F3Um+iaZl2shSzTheZRdeeRoH/vSrHZkX7YRF0c7j0AQI2Qq4ulFbYUEqfI0hDT7iyQ91dSyqPjw+LC70dUFsyXHKi68Qln8ZzvLVMV5fv/tA0+HsPccozOumDcM3jDEK8abnb5hdjE/lk/p0A0UQ6i7wUWCCUpgf4qd7JW9OpBxIoAA=" alt=""><b>Océan</b></div><div class="bp-live-badge-tile"><img src="data:image/webp;base64,UklGRkwEAABXRUJQVlA4IEAEAACQEwCdASo8ADwAPlUkjkUjoiEUDAaoOAVEtgBOmYJdW+U80+qP17fDEAwu9uh5iv2Q9XXocuqc3n7yVayU1bqQHXfqfCLSWYtvRg0V/2foQNWa99EImuz95qcxPKVgjIswZEMc6b9xKk98t/ePQ7fhQgyUeHb2rq/ecVNcuI2ET1Sgqzgf+mew+Ib4gnhNrF7uV4hS4e2f8q/5X5sFqeoXgAQx4AAA/v9jmBQVXJCZrqvES4YwczbB5SjQ7BZy8+cJERaCfaHwbhMuTNZY16RG4FZnevmTPQRg4TNV1TU/zWuiWsv/gtNXqAniyf48/kJ1w92hLHRhHSDQBF7hxU9OmeNNHlHAUjx0M8EQNSTyiEkJG+3z5y/sXV5qa3wvNxOJ2pTQQG+Q9F1C/Zgtky1mIbv6nodwKyxa7tJnuLRJZZ+L+k25HhJHncVsT7292WKlCeckiYYdaqb/fv6khmgO6xvD8gP9r2Zy4G/M9lUDZQ/mciyYKJY+GuF7F6RGdS8XgjcQIkTL6AqOGsj9tdmchOqcqWi95vy+oDGyw+emBzN0s4ybESMSbUM1JRPFAaBFxq56L9BAt9S9Q7FWKs81SZvDXRvzHVmQZIB9y7bA8VKjT8Bn5tIR6Jb7+5nIZgaL+X6dquEsSv4EXQqXNs3TMfDjVNVN9WiAymQv4cdL1P/5uHZ237KS/kKp8Wc+qDpFNrMq1RmT+wW8MuPX+Y4dCJaAIMITH+o+GlU0PmVDGu8J/8+St93sweQUq3XxJeX8A854cVcVocSeY/nle4Ci7crVVV9Lzx7wbwl93x21oxIZfVxel+Q9D6/J61A3BWTIINujcFdSBTX/j3gbGwkwhUXHn6911bRxXKmR92K1jfY/stCt/qYuwgQxVHxVW4J9EGs/yGD8qrpp3A8q/35ACqPW7/qs+SPve3z2rIOKHcHfeA1M4nPoC+Jf9FVJozJQpBQtEft+PzyFnXTNYQYHi1f/mM8E/Q8lHmI48ek+3zInASQdO9//B5FFZkCxTAL1XoXq1E2ttu1KSqHwwOHn6tjWH0cVMFgJpFP+2RY04GgPBNaPU60XMwK+8fspeaWufTNmnFCxOOntK/eK8Vs85s49jZq29RPkCBM/DP3sxC0gtCRTjcJP6xSynVDIJYujC4B/oBu0PFCCNvI5AOxfxtGn+0HhY0I9GK6Cn8rjNEhqglyh96Xl4yMYFzget29Qb7d/7Y9cwnGPGdsLdArcfqLPGnwQfz9YJe6+s703DWj2r8gUdXAdm+bxqoiyh0ltNdOaUTtPoxWvsyFu5tQepQOYIjDDYylNu+cTboS0y+lipBNs8DEccUAy7xLZ6X9j6MNAZ3vA2JTfEHq4V7439mrok2fUbPJU0/gG2JdoxtONW7S1kIfswuNA8xHNv9fdDxzo01hllVUQo/T6XgAQecocbJrZ+q/TWzYbGAAAAA==" alt=""><b>Désert</b></div></div></section></div></div>
      </div><p class="subtitle">Aperçu représentatif des couleurs, avec les illustrations du jeu. Le rendu exact et le CSS avancé sont visibles via « Aperçu du jeu ».</p></div>
      <div class="section"><h3>Couleurs personnalisées</h3><div class="bp-theme-colors" id="bp-theme-colors"></div><p class="subtitle">Les couleurs s’appliquent en direct à l’interface. Les illustrations, médaillons des badges, points de réintroduction et effets de carte identifiés restent protégés. Les fonds des tuiles suivent le thème.</p></div>
      <div class="section"><h3>Effets d’ambiance</h3><p class="subtitle">Combine plusieurs effets décoratifs. Ils ne modifient ni les cartes ni les achats du jeu. L’aperçu ci-dessus les montre en direct.</p><div id="bp-theme-effects"></div><label class="bp-fx-per-theme"><input type="checkbox" id="bp-theme-per-theme"> Associer les effets à chaque thème</label><p class="subtitle">Les animations respectent le réglage de réduction des mouvements du navigateur.</p></div>
      <details class="section"><summary>CSS personnalisé · avancé</summary><p class="subtitle">Le CSS ci-dessous s’ajoute à la palette et peut modifier n’importe quel élément du jeu. Pour remplacer une couleur du thème, utilise !important (avec un sélecteur suffisamment spécifique). Utilise uniquement du CSS de confiance.</p><textarea id="bp-theme-css" spellcheck="false" maxlength="20000" placeholder="/* Ton CSS ici */"></textarea><div class="row"><button type="button" class="button secondary" id="bp-theme-apply">Appliquer le CSS</button><button type="button" class="button ghost" id="bp-theme-clear-css">Effacer le CSS</button></div></details>
      <div class="row"><button type="button" class="button secondary" id="bp-theme-export">Exporter (.json)</button><button type="button" class="button ghost" id="bp-theme-import">Importer (.json)</button><input id="bp-theme-file" type="file" accept=".json,application/json" hidden><button type="button" class="button ghost" id="bp-theme-reset">Restaurer le thème original</button></div>
      <p class="status" id="bp-theme-status" role="status" aria-live="polite"></p>
      <p class="subtitle">Le thème reste actif après fermeture de BlackPilot. Après un rechargement, relance le favori pour le réappliquer.</p>`;
    root.querySelector('.content').appendChild(view);
    const skin = document.createElement('style');
    skin.textContent = `
      #view-themes .bp-theme-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:9px}
      #view-themes .bp-theme-tile{background:var(--bp-panel,#14281d);color:inherit;border:1px solid var(--bp-line,#385543);border-radius:8px;padding:12px;text-align:left;display:flex;flex-direction:column;gap:8px;min-width:0}
      #view-themes .bp-theme-tile[aria-pressed=true]{border-color:#e4bf70;box-shadow:0 0 0 1px #e4bf70 inset;color:#f3e1b5}
      #view-themes .bp-theme-swatches{display:flex;height:25px;border-radius:4px;overflow:hidden;border:1px solid #ffffff24}
      #view-themes .bp-theme-swatches i{flex:1}
      #view-themes .bp-theme-colors{display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:12px;margin:12px 0}
      #view-themes .bp-theme-colors label{display:flex;flex-direction:column;gap:5px}
      #view-themes input[type=color]{width:100%;height:44px;padding:4px;cursor:pointer}
      #view-themes textarea{display:block;width:100%;min-height:145px;resize:vertical;margin:12px 0;color:inherit;background:#101416;border:1px solid var(--bp-line,#385543);border-radius:8px;padding:12px;font:12px/1.6 monospace;box-sizing:border-box}
      #view-themes summary{cursor:pointer;font-weight:700;margin-bottom:8px}
      #bp-theme-return{position:fixed;bottom:20px;right:20px;pointer-events:auto;background:#202421;color:#f3e1b5;border:1px solid #e4bf70;border-radius:10px;padding:12px 18px;font-weight:800;box-shadow:0 4px 20px #0007;z-index:2}
      #bp-theme-return[hidden]{display:none!important}
    `;
    skin.textContent += `
      #view-themes .bp-live{display:grid;grid-template-columns:minmax(100px,15%) minmax(0,1fr);background:var(--demo-page);color:var(--demo-page-text);border:1px solid var(--demo-line);border-radius:11px;overflow:hidden;font:12px/1.45 system-ui,sans-serif;isolation:isolate;text-align:left}
      #view-themes .bp-live *{box-sizing:border-box}
      #view-themes .bp-live-nav{display:flex;flex-direction:column;gap:3px;padding:10px 6px;background:var(--demo-nav);border-right:1px solid var(--demo-line);min-width:0;color:var(--demo-nav-text)}
      #view-themes .bp-live-nav strong{font:700 clamp(14px,2vw,24px)/1.1 Georgia,serif;color:var(--demo-nav-text);margin:0 3px}
      #view-themes .bp-live small{display:block;color:inherit;font-size:9px;line-height:1.35}
      #view-themes .bp-live-nav small{margin:10px 3px 1px;color:var(--demo-nav-muted);font-size:9px}
      #view-themes .bp-live-nav .bp-live-tagline{margin:0 3px 6px;font-size:7px;letter-spacing:.04em}
      #view-themes .bp-live-nav span{display:flex;align-items:center;gap:3px;padding:6px 5px;color:var(--demo-nav-text);overflow-wrap:anywhere;font-weight:600;font-size:10px}
      #view-themes .bp-live-nav .bp-live-selected{background:var(--demo-selected);border-radius:6px;color:var(--demo-selected-text)}
      #view-themes .bp-live-nav hr{width:100%;margin:7px 0 0;border:0;border-top:1px solid var(--demo-line)}
      #view-themes .bp-live-dot{margin-left:auto;background:#d94b55;color:white;border-radius:50%;font:700 8px/15px system-ui;width:15px;text-align:center;flex:none}
      #view-themes .bp-live-avatar{background:#dce7eb;color:#32454b;border:1px solid #d7b462;width:22px;height:22px;border-radius:50%;font:700 10px/20px system-ui;text-align:center;flex:none}
      #view-themes .bp-live-main{display:flex;flex-direction:column;min-width:0;background:var(--demo-page);color:var(--demo-page-text)}
      #view-themes .bp-live-header{background:var(--demo-header);padding:9px 5%;border-bottom:1px solid var(--demo-line)}
      #view-themes .bp-live-stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
      #view-themes .bp-live-stats>div{background:var(--demo-stat);border:1px solid var(--demo-line);border-radius:7px;padding:9px 5px;min-width:0;color:var(--demo-stat-text)}
      #view-themes .bp-live-stats b{font:700 clamp(10px,1.3vw,16px)/1.2 Georgia,serif;white-space:nowrap}
      #view-themes .bp-live-progress{display:block;height:3px;border-radius:4px;background:linear-gradient(90deg,var(--demo-accent) 97%,var(--demo-line) 97%);margin-top:5px}
      #view-themes .bp-live-progress.short{background:linear-gradient(90deg,var(--demo-accent) 30%,var(--demo-line) 30%)}
      #view-themes .bp-live-body{padding:10px 5%;display:grid;gap:12px}
      #view-themes .bp-live-panel{background:linear-gradient(155deg,var(--demo-panel-top),var(--demo-panel));border:1px solid var(--demo-line);border-radius:10px;padding:14px 10px;text-align:center;min-width:0;color:var(--demo-panel-text)}
      #view-themes .bp-live h4{font:700 clamp(15px,2vw,22px)/1.2 Georgia,serif;margin:0 0 5px;color:inherit}
      #view-themes .bp-live-panel p{max-width:330px;margin:0 auto;color:var(--demo-panel-muted);font-size:10px;line-height:1.5}
      #view-themes .bp-live-packs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px auto 16px;max-width:60%;text-align:center}
      #view-themes .bp-live-packs>div{min-width:0}
      #view-themes .bp-live-pack{display:block;width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:7px;border:1px solid #ffffff50;box-shadow:0 6px 12px #0005;margin-bottom:5px}
      #view-themes .bp-live-packs b{font:700 clamp(9px,1.3vw,14px)/1.2 Georgia,serif}
      #view-themes .bp-live-packs small{color:var(--demo-panel-muted);font-size:8px;overflow-wrap:anywhere}
      #view-themes .bp-live-bottom{display:flex;align-items:center;gap:7px;border:1px solid var(--demo-line);border-radius:8px;padding:8px;text-align:left;background:var(--demo-tile);color:var(--demo-tile-text);max-width:85%;margin:auto}
      #view-themes .bp-live-legend-art{flex:none;display:grid;place-items:center;background:linear-gradient(135deg,#d7cc8f,#746941);color:#fff3d4;border-radius:4px;width:28px;height:42px;font-size:17px;font-style:normal}
      #view-themes .bp-live-bottom>div{flex:1;min-width:0}
      #view-themes .bp-live-button{padding:5px 8px;border-radius:99px;background:var(--demo-button);border:1px solid var(--demo-line);color:var(--demo-button-text);font-size:9px;font-weight:700;text-align:center}
      #view-themes .bp-live-badges{color:var(--demo-page-text)}
      #view-themes .bp-live-badge-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      #view-themes .bp-live-badge-tile{background:var(--demo-tile);border:1px solid var(--demo-line);color:var(--demo-tile-text);border-radius:8px;padding:8px 4px;display:grid;justify-items:center;gap:5px;font-size:10px}
      #view-themes .bp-live-badge-tile img{width:36px;height:36px;border-radius:50%;object-fit:cover}
      @media(max-width:600px){#view-themes .bp-live{grid-template-columns:95px minmax(0,1fr)}#view-themes .bp-live-header,#view-themes .bp-live-body{padding:6px}#view-themes .bp-live-stats{grid-template-columns:repeat(3,minmax(0,1fr))}#view-themes .bp-live-packs{max-width:90%;gap:5px}#view-themes .bp-live-bottom{max-width:100%;flex-wrap:wrap}}
    `;
    skin.textContent += `
.bp-ambient-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:7px;margin:12px 0}.bp-ambient-grid button{background:#171c1a;color:inherit;border:1px solid #444a43;border-radius:8px;padding:10px;font:inherit;cursor:pointer}.bp-ambient-grid button[aria-pressed=true]{border-color:#e4bf70;color:#e4bf70;background:#302a1d}.bp-ambient-ranges{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}.bp-ambient-ranges label{display:grid;grid-template-columns:1fr auto;gap:4px}.bp-ambient-ranges input{grid-column:1/-1;width:100%;accent-color:#e4bf70}.bp-ambient-options{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:14px 0}.bp-ambient-options select{background:#1b201d;color:inherit;border:1px solid #444a43;border-radius:5px;padding:6px;max-width:100%}.bp-fx-per-theme{display:block;margin:10px 0}.bp-live{position:relative}.bp-effects-behind>.bp-live-nav,.bp-effects-behind>.bp-live-main{position:relative;z-index:1}.bp-preview-effects{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}
`;
    root.appendChild(skin);
    const $t = id => root.getElementById('bp-theme-'+id);
    const tell = message => { $t('status').textContent = message; };
    const original = { name:'Original', bg:'#211911',surface:'#172e23',accent:'#d7b462',text:'#f1e1bd' };
    for (const [id,p] of Object.entries({original,...presets})) {
      const b = document.createElement('button'); b.type='button'; b.className='bp-theme-tile'; b.dataset.theme=id;
      const sw = document.createElement('span'); sw.className='bp-theme-swatches';
      for(const k of Object.keys(fields)){const i=document.createElement('i');i.style.background=p[k];sw.appendChild(i);}
      const label=document.createElement('strong');label.textContent=p.name;b.append(sw,label);$t('presets').appendChild(b);
      b.addEventListener('click',()=>{
        if(id==='original'){state.preset='original';state.colors=Object.fromEntries(Object.keys(fields).map(k=>[k,original[k]]));state.css='';sync();apply();return;}
        state.preset=id;state.colors=Object.fromEntries(Object.keys(fields).map(k=>[k,p[k]]));sync(false);apply();
      });
    }
    for (const [key,label] of Object.entries(fields)) {
      const l=document.createElement('label');l.textContent=label;
      const input=document.createElement('input');input.type='color';input.dataset.themeColor=key;l.appendChild(input);$t('colors').appendChild(l);
      input.addEventListener('input',()=>{if(state.preset!=='custom'&&state.ambientPerTheme)state.ambientByTheme.custom=getEffects();state.preset='custom';state.colors[key]=input.value;mark();syncEffects();scheduleApply();});
    }
    function mark(){for(const b of $t('presets').children)b.setAttribute('aria-pressed',String(b.dataset.theme===state.preset));}
    function sync(withCSS=true){mark();for(const i of $t('colors').querySelectorAll('input'))i.value=state.colors[i.dataset.themeColor];if(withCSS)$t('css').value=state.css;syncEffects();}
    // CSSOM mirror: preserve the browser's own :hover/:active/class cascade.
    // No computed-style sampling loop, and no disabling of the active stylesheet.
    const ATTR='data-blackpilot-theme-node';
    const PROTECTED='data-blackpilot-theme-protected';
    const LIVE='__blackpilotThemeController';
    const previous=document[LIVE];
    const originalText=previous?.originalText || (previous ? null : getComputedStyle(document.body).color);
    previous?.dispose(true);
    const baseText=originalText || getComputedStyle(document.body).color;
    const EFFECT_ID='blackpilot-ambient-layer';
    document.getElementById(EFFECT_ID)?.remove();
    const gameCanvas=document.createElement('canvas');gameCanvas.id=EFFECT_ID;gameCanvas.setAttribute('aria-hidden','true');
    gameCanvas.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;display:none;';document.body.appendChild(gameCanvas);
    const demoCanvas=document.createElement('canvas');demoCanvas.className='bp-preview-effects';demoCanvas.setAttribute('aria-hidden','true');$t('live').appendChild(demoCanvas);
    const getEffects=()=>state.ambientPerTheme?(state.ambientByTheme[state.preset]||ambientSettings(null)):state.ambient;
    function setEffects(v){if(state.ambientPerTheme)state.ambientByTheme[state.preset]=ambientSettings(v);else state.ambient=ambientSettings(v);syncEffects();persist();}
    const syncFXControls=ambientControls($t('effects'),getEffects,setEffects);
    let openAt=0,openValue=false;
    function opening(){if(!getEffects().pause)return false;const now=performance.now();if(now-openAt<250)return openValue;openAt=now;return openValue=[...document.querySelectorAll('.pack-opening,.booster-opening,.opening-overlay,[data-opening="true"],.opening-animation')].some(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');}
    const gameFX=createAmbient(gameCanvas,getEffects,opening);
    const demoFX=createAmbient(demoCanvas,getEffects,()=>!host.isConnected);
    function syncEffects(){const a=getEffects();gameCanvas.style.display=a.effects.length?'block':'none';gameCanvas.style.zIndex=a.layer==='back'?'0':'2147483000';$t('per-theme').checked=state.ambientPerTheme;$t('live').classList.toggle('bp-effects-behind',a.layer==='back');demoCanvas.style.zIndex=a.layer==='back'?'0':'5';syncFXControls();gameFX.wake();demoFX.wake();}
    $t('per-theme').onchange=e=>{const current=getEffects();state.ambientPerTheme=e.target.checked;if(state.ambientPerTheme)state.ambientByTheme[state.preset]=current;else state.ambient=current;syncEffects();persist();};

    const artSelector=[
      '.pack','.fp','.fp-in','.fp-tear','.crimp','.card-face','.card-front','.card-back',
      '.card-art','.card-illustration','.tcg-card','.species-card','.animal-card',
      '.foil','.shiny-card','.black-card','.card-effect','.card-effects','.card-holo',
      '.card-shiny','.card-black','.rarity-badge','.rarity-label','.rarity-tag',
      '[data-rarity]','[data-card-id]','[data-species-id]','[data-effect-id]',
      '.leaflet-container','.mapboxgl-map','.maplibregl-map','.reintro-map','.reintroduction-map','.release-map',
      'img','picture','canvas','video','iframe','object','embed'
    ].join(',');
    const badgeToken=/(?:^|[-_])badges?(?:$|[-_])/i;
    const badgeLayout=/(?:^|[-_])(?:grid|list|section|container|wrap|wrapper|panel|header|title|heading|layout|gallery|toolbar|filter|tab|page|row|group|collection)(?:$|[-_])/i;
    const pointToken=/(?:^|[-_])(?:points?|pts|scores?|pointvalue|pointbadge|reintropoints|reintroscore|dots?|markers?|pins?|locations?|mapdot|mapmarker|map point|coordinates?)(?:$|[-_])/i;
    const reintroToken=/(?:reintroduc|reintro|réintro|doublon|duplicate|release|relach|relâch|rewild|reintroduit|reintroduced)/i;
    const noticeToken=/(?:^|[-_])(?:notification|notif|unread|count-badge|nav-count|nav-counter|nav-dot|status-dot)(?:$|[-_])/i;
    function classTokens(el){return [...el.classList,el.id].filter(Boolean).map(s=>s.replace(/([a-z])([A-Z])/g,'$1-$2'));}
    // Statistics can use component-local CSS variables, which are not visible
    // in the global palette. Locate their UI separately from collectible art.
    const STAT_ATTR='data-blackpilot-stat-node';
    const statToken=/(?:^|[-_])(?:stats?|statistic(?:s)?|statistique(?:s)?)(?:$|[-_])/i;
    // Exact UI labels from the statistics screen, independent of CSS class names.
    const statLabel=/^(?:temps de jeu|boosters ouverts|réintroductions|reintroductions|dons au musée|dons au musee|brillantes obtenues|black cards obtenues|biome|hexapoda|extincta|légende|legende)$/i;
    const statHeading=/^(?:mes statistiques|boosters ouverts par collection)$/i;
    const statTiles=new Set();
    const normalizeText=s=>s.replace(/\s+/g,' ').trim();
    function findStatTiles(){
      statTiles.clear();
      const headings=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading],div,p,span,strong')].filter(el=>el.children.length===0&&statHeading.test(normalizeText(el.textContent)));
      if(!headings.length)return;
      const labels=[...document.querySelectorAll('div,span,p,strong,b,small,label,dt,h3,h4,h5,h6')].filter(el=>el.children.length===0&&statLabel.test(normalizeText(el.textContent)));
      for(const label of labels){
        for(let el=label.parentElement;el&&el!==document.body&&!el.contains(host);el=el.parentElement){
          const txt=normalizeText(el.textContent),r=el.getBoundingClientRect();
          if(txt.length>220||el.querySelector('img,picture,canvas,svg')||el.querySelector('button,a,input'))break;
          if(!/\d/.test(txt))continue;
          const siblings=el.parentElement?[...el.parentElement.children]:[];
          const peers=siblings.filter(n=>n!==el&&/\d/.test(n.textContent)&&[...n.querySelectorAll('div,span,p,strong,b,small,label,dt,h3,h4,h5,h6')].some(l=>l.children.length===0&&statLabel.test(normalizeText(l.textContent))));
          if(peers.length<1)continue;
          const group=el.parentElement;
          // A stats heading must precede the grid in the same page section.
          const near=headings.some(h=>{
            if(!(h.compareDocumentPosition(group)&Node.DOCUMENT_POSITION_FOLLOWING))return false;
            for(let a=h.parentElement;a&&a!==document.body&&!a.contains(host);a=a.parentElement){if(a.contains(group))return true;}
            // Some pages mount headings and grids in separate sibling wrappers.
            return headings.some(x=>x.textContent.trim().toLowerCase()==='mes statistiques')&&peers.length>=2;
          });
          if(!near)continue;
          const st=getComputedStyle(el);
          const bg=rgb(st.backgroundColor);
          if((bg&&bg[3]>0.05)||st.backgroundImage!=='none'||classTokens(el).some(t=>statToken.test(t))){statTiles.add(el);break;}
        }
      }
    }
    function statisticsRoots(){
      const roots=new Set();
      for(const el of document.querySelectorAll('[class],[id],[data-section]')){
        if(el===host||el.contains(host)||el===document.body||el===document.documentElement)continue;
        if(classTokens(el).some(t=>statToken.test(t))||/^(?:stats|statistics|statistiques)$/i.test(el.getAttribute('data-section')||''))roots.add(el);
      }
      for(const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')){
        if(!/^(?:mes |vos |tes |my )?(?:statistiques|statistics|stats)(?:\s*[:–-].*)?$/i.test(h.textContent.trim()))continue;
        let parent=h.parentElement;
        if(!parent||parent===document.body||parent.contains(host))continue;
        // Header wrappers often sit beside the actual grid of statistic tiles.
        if(parent.matches('header')||parent.children.length===1){
          const outer=parent.parentElement;
          if(outer&&outer!==document.body&&!outer.contains(host)&&!outer.matches('main'))parent=outer;
          else if(parent.nextElementSibling&&!parent.nextElementSibling.contains(host))roots.add(parent.nextElementSibling);
        }
        roots.add(parent);
      }
      return roots;
    }
    const statFallback=new Map();let nextStatId=0;
    document.querySelectorAll(`[${STAT_ATTR}]`).forEach(el=>el.removeAttribute(STAT_ATTR));
    const statProps=['background-color','background-image','color','border-top-color','border-right-color','border-bottom-color','border-left-color','outline-color','box-shadow','text-shadow','fill','stroke'];
    function residualGreen(token,p){
      const c=rgb(token);if(!c||!c[3])return false;
      const [r,g,b]=c;if(!(g>=r-3&&g>b+3&&Math.max(r,g,b)-Math.min(r,g,b)>8))return false;
      // Do not transform green that is already an intentional palette color.
      return !Object.values(p).some(v=>v.slice(0,3).every((n,i)=>Math.abs(n-c[i])<=3));
    }
    function statRules(p,discover=true){
      const roots=statisticsRoots(),nodes=new Set();
      for(const el of statTiles)roots.add(el);
      for(const r of roots){nodes.add(r);for(const n of r.querySelectorAll('*'))nodes.add(n);}
      for(const [el] of statFallback)if(!nodes.has(el)||el.closest(`[${PROTECTED}]`)){statFallback.delete(el);el.removeAttribute(STAT_ATTR);}
      if(discover)for(const el of nodes){
        if(el===host||el.shadowRoot||el.closest(`[${PROTECTED}]`)||el.matches('script,style,link,meta,button,a,input,select,textarea,option')||el.closest('button,a,input,select,textarea'))continue;
        // Keep real semantic markers, not the background of an entire stats tile.
        if(classTokens(el).some(t=>noticeToken.test(t)||/(?:^|[-_])(?:error|danger|warning|rarity)(?:$|[-_])/i.test(t)))continue;
        let saved=statFallback.get(el);
        const st=getComputedStyle(el);
        for(const prop of statProps){
          if(saved?.has(prop))continue;
          const value=st.getPropertyValue(prop);
          if(!value)continue;
          let hit=false;
          const inspect=t=>{if(!/^url\(/i.test(t)&&residualGreen(t,p))hit=true;};
          if(CSS.supports('color',value))inspect(value);else for(const m of value.matchAll(colorToken))inspect(m[0]);
          if(!hit)continue;
          if(!saved){saved=new Map();statFallback.set(el,saved);}
          saved.set(prop,value);
        }
        if(saved?.size&&!el.hasAttribute(STAT_ATTR))el.setAttribute(STAT_ATTR,String(++nextStatId));
      }
      const out=[];
      for(const [el,props] of statFallback){
        let id=el.getAttribute(STAT_ATTR);if(!id){id=String(++nextStatId);el.setAttribute(STAT_ATTR,id);}
        const css=[...props].map(([prop,value])=>{
          const color=t=>/^url\(/i.test(t)?t:mapped(t,prop,p,false);
          const v=CSS.supports('color',value)?color(value):value.replace(colorToken,color);
          return `${prop}:${v} !important`;
        }).join(';');
        out.push(`[${STAT_ATTR}="${id}"]${GUARD}{${css}}`);
      }
      // Exact tiles use the same surface token as the preview, not a hue guess.
      for(const el of statTiles){
        if(!el.isConnected||el.closest(`[${PROTECTED}]`))continue;
        let id=el.getAttribute(STAT_ATTR);if(!id){id=String(++nextStatId);el.setAttribute(STAT_ATTR,id);}
        out.push(`[${STAT_ATTR}="${id}"]${GUARD}{background-color:${cssColor(p.surface)} !important;background-image:none !important;border-color:${cssColor(p.line)} !important;color:${cssColor(readable(p.text,p.surface))} !important}`);
      }
      return out.join('\n');
    }
    const badgeData='[data-badge],[data-badge-id],[data-achievement-id]';
    const badgeVisualToken=/(?:^|[-_])(?:icon|svg|image|medal|medallion|circle|core|inner|ring|symbol|emblem|art|visual|disc|coin|glyph)(?:$|[-_])/i;
    const badgeBoxToken=/(?:^|[-_])(?:card|tile|item|entry|cell|box|label|name|text|caption|description|desc|info|content)(?:$|[-_])/i;
    function badgeContext(el){
      for(let a=el;a&&a!==document.body;a=a.parentElement){
        if(a.matches(badgeData)||classTokens(a).some(t=>badgeToken.test(t)||/(?:^|[-_])achievements?(?:$|[-_])/i.test(t)))return true;
      }
      return false;
    }
    function isBadgeVisual(el,tokens){
      if(el.matches('svg,img,picture,canvas'))return true;
      if(tokens.some(t=>badgeBoxToken.test(t)||badgeLayout.test(t)))return false;
      if(tokens.some(t=>badgeVisualToken.test(t)))return true;
      // A circular medallion, not a rounded rectangular tile. Use CSS geometry
      // rather than a fixed size, and never protect a box containing a label.
      if(!el.matches('div,span,i,b,em,button'))return false;
      const st=getComputedStyle(el),r=el.getBoundingClientRect();
      const rad=st.borderTopLeftRadius;
      const round=rad.endsWith('%')?parseFloat(rad)>=45:parseFloat(rad)>=Math.min(r.width,r.height)*.45;
      return r.width>=12&&r.height>=12&&r.width<=180&&r.height<=180&&Math.abs(r.width-r.height)<=Math.max(r.width,r.height)*.12&&round&&!el.textContent.trim();
    }
    let reintroRoots=new Set(),mapGraphics=new Set();
    function findMapGraphics(){
      const roots=new Set();
      const mapName=/(?:^|[-_\s])(?:map|carte|worldmap|world-map|geo-map|map-svg)(?:$|[-_\s])/i;
      for(const svg of document.querySelectorAll('svg')){
        if(svg.ownerSVGElement)continue;
        const r=svg.getBoundingClientRect(),vb=svg.viewBox?.baseVal;
        const large=r.width>=240&&r.height>=100||vb?.width>=350&&vb?.height>=130;
        const count=svg.querySelectorAll('circle,ellipse').length;
        const paths=svg.querySelectorAll('path,polygon,polyline').length;
        const named=classTokens(svg).some(t=>mapName.test(t)||reintroToken.test(t))||[svg.parentElement,svg.parentElement?.parentElement].some(a=>a&&classTokens(a).some(t=>mapName.test(t)));
        const mapHint=[svg.parentElement,svg.parentElement?.parentElement].some(a=>a&&/molette.{0,100}zoom|pincement.{0,100}zoom|glisser pour se déplacer/i.test(a.textContent));
        if((large&&(count>=8||(paths>=4&&count>=2)||named||mapHint))||(named&&count>=2)){
          roots.add(svg);
          // The map's HTML marker overlays can be siblings of the SVG.
          for(const a of [svg.parentElement,svg.parentElement?.parentElement]){
            if(!a||a===document.body||a.contains(host))continue;
            const ar=a.getBoundingClientRect();
            if(ar.width>r.width*1.35||ar.height>r.height*1.6)continue;
            for(const el of a.querySelectorAll('[class],[style],[data-lat],[data-lng]')){
              if(el.namespaceURI==='http://www.w3.org/2000/svg'||el.contains(svg)||el.closest('button,a,input'))continue;
              const t=classTokens(el),er=el.getBoundingClientRect(),st=getComputedStyle(el);
              const rad=parseFloat(st.borderTopLeftRadius),round=st.borderTopLeftRadius.endsWith('%')?rad>=45:rad>=Math.min(er.width,er.height)*.45;
              if(t.some(x=>pointToken.test(x))||el.matches('[data-lat],[data-lng]')||(er.width>=3&&er.width<=100&&er.height>=3&&er.height<=100&&Math.abs(er.width-er.height)<=Math.max(er.width,er.height)*.15&&round&&!el.textContent.trim()))roots.add(el);
            }
          }
        }
      }
      return roots;
    }
    function findReintroRoots(){
      const roots=new Set();
      for(const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')){
        if(!reintroToken.test(h.textContent.trim()))continue;
        let parent=h.parentElement;
        if(!parent||parent===document.body||parent.contains(host))continue;
        if(parent.matches('header')||parent.children.length===1){const outer=parent.parentElement;if(outer&&outer!==document.body&&!outer.contains(host)&&!outer.matches('main'))parent=outer;else if(parent.nextElementSibling)roots.add(parent.nextElementSibling);}
        roots.add(parent);
      }
      return roots;
    }
    function reintroContext(el){
      for(let a=el;a&&a!==document.body;a=a.parentElement){
        if(reintroRoots.has(a)||classTokens(a).some(t=>reintroToken.test(t))||reintroToken.test(a.getAttribute('data-section')||''))return true;
      }
      return false;
    }
    function isReintroPoint(el,tokens){
      if(el.matches('.leaflet-marker-icon,.leaflet-marker-shadow,.mapboxgl-marker,.maplibregl-marker,[data-reintroduction-id],[data-release-id],[data-point-id],[data-marker-id]'))return true;
      const point=tokens.some(t=>pointToken.test(t)&&!badgeLayout.test(t)&&!badgeBoxToken.test(t));
      const value=/^(?:[+−-]?\s*\d[\d\s.,]*\s*(?:pts?\.?|points?)|[+−-]\s*\d+)$/i.test(el.textContent.trim());
      if(point&&(tokens.some(t=>reintroToken.test(t))||value||reintroContext(el)))return true;
      if(!reintroContext(el))return false;
      if(el.matches('circle,ellipse')||el.matches('svg [data-lat],svg [data-lng],svg [data-lon]'))return true;
      if(el.matches('svg')&&el.querySelector('circle,ellipse')&&el.querySelectorAll('circle,ellipse').length>1)return true;
      if(el.children.length===0&&value)return true;
      if(el.matches('[data-lat][data-lng],[data-lat][data-lon],[data-latitude][data-longitude]'))return true;
      return false;
    }
    function isProtected(el){
      if(el.id==='livarium-blackpilot-native-return')return true;
      if(statTiles.has(el))return false;
      if(mapGraphics.has(el)||el.matches(artSelector))return true;
      const tokens=classTokens(el);
      if(tokens.some(t=>noticeToken.test(t)))return true;
      // Badge artwork is protected independently of the card/tile that holds it.
      // Attribute-based badge containers are no longer blanket exclusions.
      const inBadge=badgeContext(el);
      if(inBadge&&isBadgeVisual(el,tokens))return true;
      // Protect geographic markers and point values, not the surrounding UI.
      if(isReintroPoint(el,tokens))return true;
      if(inBadge)return false;
      if(el.matches('.card,.collectible,.animal-tile,.album-card,.card-mini,.mini-card,.card-preview')){
        const visual=el.querySelector('.card-art,.card-front,.card-face,canvas,[data-rarity]');
        const image=Array.from(el.querySelectorAll('img,picture')).some(img=>!img.closest('[class*=avatar i],[id*=avatar i],[class*=portrait i]'));
        return !!visual||image||tokens.some(t=>/^(common|rare|epic|legendary|mythic|shiny|black|ultimate)$/i.test(t));
      }
      return false;
    }
    const colorToken=/url\(\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^)]*)\s*\)|#[\da-f]{8}\b|#[\da-f]{6}\b|#[\da-f]{4}\b|#[\da-f]{3}\b|(?:rgba?|hsla?|oklch|oklab|lch|lab|color)\([^()]+\)/gi;
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const rgbCache=new Map();
    function rgb(value){
      if(rgbCache.has(value))return rgbCache.get(value);
      const result=parseRgb(value);if(rgbCache.size>4096)rgbCache.clear();rgbCache.set(value,result);return result;
    }
    function parseRgb(value){
      if(!ctx)return null;
      ctx.fillStyle='#010203';ctx.fillStyle=value;const out=ctx.fillStyle;
      if(out==='#010203' && value.toLowerCase()!=='#010203' && !/^rgb\(1,\s*2,\s*3\)$/.test(value))return null;
      if(/^#[\da-f]{6}$/i.test(out))return [...out.slice(1).matchAll(/../g)].map(m=>parseInt(m[0],16)).concat(1);
      if(!/^rgba?\(/i.test(out)){ctx.clearRect(0,0,1,1);ctx.fillRect(0,0,1,1);const [r,g,b,a]=ctx.getImageData(0,0,1,1).data;return [r,g,b,a/255];}
      const parts=out.match(/[\d.]+/g);return parts&&parts.length>=3?[+parts[0],+parts[1],+parts[2],parts.length>3?+parts[3]:1]:null;
    }
    const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
    const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*clamp(t)));
    const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
    const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
    function readable(c,b,min=4.5){
      if(contrast(c,b)>=min)return c;
      const white=[255,255,255],black=[0,0,0],target=contrast(white,b)>contrast(black,b)?white:black;
      for(let t=.05;t<=1.01;t+=.05){const test=mix(c,target,t);if(contrast(test,b)>=min)return test;}return target;
    }
    const cssColor=(c,a=1)=>a<1?`rgba(${c.join(',')},${a})`:`rgb(${c.join(',')})`;
    function palette(colors){
      const p=Object.fromEntries(Object.keys(fields).map(k=>[k,rgb(colors[k]).slice(0,3)]));
      p.dark=mix(p.bg,[0,0,0],.22);p.raised=mix(p.surface,p.accent,.09);p.line=mix(p.surface,p.accent,.35);
      p.active=mix(p.surface,p.accent,.22);p.muted=mix(p.text,p.surface,.28);
      return p;
    }
    function mapped(token,prop,p,semantic=false,background=p.surface){
      if(/^url\(/i.test(token))return token;
      const c=rgb(token);if(!c||!c[3])return token;
      const [r,g,b,a]=c,max=Math.max(r,g,b),min=Math.min(r,g,b),chroma=max-min;
      const light=(max+min)/510;
      const gold=r>g+5&&g>b+7&&chroma>15;
      const green=g>=r-3&&g>b+3&&chroma>8;
      const red=r>g*1.35&&r>b*1.25&&chroma>45;
      const brightSemantic=chroma>65&&max>100&&!gold;
      // Keep warning/error/success colors and strongly red notification dots.
      if(red||(semantic&&brightSemantic))return token;
      // Neutral shadows and pure black/white artwork-like highlights stay neutral.
      if(/shadow/.test(prop)&&chroma<12)return token;
      let out;
      if(/^(color|caret-color|fill|stroke|text-decoration-color)$/.test(prop)){
        if(gold)out=light>.78?p.text:p.accent;
        else if(green)out=p.muted;
        else if(chroma<24||light>.65)out=p.text;
        else out=mix(p.muted,p.accent,.45);
        out=readable(out,background,prop==='fill'||prop==='stroke'?3:4.5);
      }else if(/border|outline|accent-color|column-rule/.test(prop)){
        if(chroma<8&&light<.06)return token;
        out=gold?mix(p.line,p.accent,.65):mix(p.line,p.accent,clamp((light-.24)*.95));
      }else if(/shadow/.test(prop)){
        out=gold?p.accent:mix(p.dark,p.accent,clamp(light*1.1));
      }else{
        if(chroma<7&&light<.025)return token;
        if(light<.07)out=mix(p.dark,p.bg,light/.07);
        else if(light<.15)out=mix(p.bg,p.surface,(light-.07)/.08);
        else if(light<.28)out=mix(p.surface,p.raised,(light-.15)/.13);
        else if(light<.48)out=mix(p.raised,p.active,(light-.28)/.20);
        else if(gold||green)out=mix(p.active,p.accent,clamp((light-.40)/.42));
        else out=mix(p.raised,p.text,clamp((light-.40)/.75));
        // Dark gold active tabs and sidebar selections need a visible accent tint.
        if(gold&&light<.28)out=mix(out,p.accent,.12);
      }
      const alpha=/^background(?:-color|-image)?$/.test(prop)&&!semantic&&a>=.45&&a<1&&light<.32?Math.min(1,a+.18):a;
      return cssColor(out,alpha);
    }

    const ROLE_ATTR='data-blackpilot-theme-role';
    function roleColors(p){
      const bg=v=>mapped(v,'background-color',p), ink=v=>mapped(v,'color',p), line=mapped('#385543','border-color',p);
      return {page:bg('#211911'),nav:bg('#14150e'),stat:bg('#292015'),header:bg('#241d15'),panel:bg('#14251c'),'panel-top':bg('#1e3426'),tile:bg('#142e23'),selected:bg('#302b17'),button:bg('#1c3a2a'),line,accent:ink('#d7b462'),'page-text':ink('#f1e1bd'),'nav-text':ink('#e4c78d'),'nav-muted':ink('#b4c5ae'),'stat-text':ink('#f1e1bd'),'panel-text':ink('#f1e1bd'),'panel-muted':ink('#b4c5ae'),'tile-text':ink('#f1e1bd'),'selected-text':ink('#e4c78d'),'button-text':ink('#f1e1bd')};
    }
    function uiRoleRules(p){
      const roles=new Map(),add=(el,k)=>{if(el&&el!==document.documentElement&&el!==host&&!el.contains(host)&&!el.closest(`[${PROTECTED}]`))roles.set(el,k);};
      const leafs=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,div,span,p,strong,b,small,label,dt,a,button')].filter(e=>!e.closest(`[${PROTECTED}]`)&&(e.children.length===0||[...e.children].every(c=>c.matches('svg,img,i,icon'))));
      const text=e=>normalizeText(e.textContent).toLowerCase();
      const labels=['espèces','boosters','boosters ouverts','graines','adn récolté'];
      for(const e of leafs){const t=text(e);if(t==='choisis ton booster'){
        for(let a=e.parentElement;a&&a!==document.body&&!a.contains(host);a=a.parentElement){const v=text(a);if(v.includes('biome')&&v.includes('hexapoda')&&v.includes('extincta')&&a.getBoundingClientRect().width>240){add(a,'panel');break;}}
      }else if(t==='ouvrir un booster'){
        for(let a=e.parentElement;a&&a!==document.body&&!a.contains(host);a=a.parentElement){const v=text(a),r=a.getBoundingClientRect();if(v.includes('mon album')&&v.includes('doublons')&&v.includes('profil')&&r.width>70&&r.width<Math.max(420,innerWidth*.32)){add(a,'nav');break;}}
      }else if(labels.includes(t)){
        for(let a=e.parentElement;a&&a!==document.body&&!a.contains(host);a=a.parentElement){const v=text(a),r=a.getBoundingClientRect();if(v.length>130||r.width>innerWidth*.5)break;if(!/\d/.test(v)||r.width<60||r.height<30)continue;const peers=[...a.parentElement.children].filter(x=>x!==a&&labels.some(l=>[...x.querySelectorAll('span,div,small,b,strong,p')].some(z=>z.children.length===0&&text(z)===l)));if(peers.length>=2){add(a,'stat');const group=a.parentElement,header=group.parentElement; if(header&&header.getBoundingClientRect().height<240&&labels.filter(l=>text(header).includes(l)).length>=4)add(header,'header');break;}}
      }else if(t==='booster légende'){
        for(let a=e.parentElement;a&&a!==document.body&&!a.contains(host);a=a.parentElement){if(text(a).includes('garantie')&&a.querySelector('button')&&a.getBoundingClientRect().width>200){add(a,'tile');break;}}
      }}
      for(const el of document.querySelectorAll(`[${ROLE_ATTR}]`))if(!roles.has(el))el.removeAttribute(ROLE_ATTR);
      for(const [el,k] of roles)if(el.getAttribute(ROLE_ATTR)!==k)el.setAttribute(ROLE_ATTR,k);
      const c=roleColors(p),rules=[`body{background-color:${c.page} !important;background-image:none !important;color:${c['page-text']} !important}`];
      for(const k of ['nav','header','stat','panel','tile']){const bg=k==='panel'?`linear-gradient(155deg,${c['panel-top']},${c.panel})`: 'none';const color=c[k+'-text']||c['page-text'];rules.push(`[${ROLE_ATTR}="${k}"]${GUARD}{background-color:${c[k]} !important;background-image:${bg} !important;border-color:${c.line} !important;color:${color} !important}`);}
      // Do not change opacity: disabled booster cards must retain their native state.
      return rules.join('\n');
    }

    const CONTRAST_ATTR='data-blackpilot-contrast';
    const popupSelector='dialog,[role="dialog"],[role="alertdialog"],[role="alert"],[aria-modal="true"],.modal,.modal-content,.modal-box,.modal-card,.popup,.popup-content,.popup-card,.dialog,.dialog-content,.toast,.toast-content,.popover,.popover-content,[id$="-modal"],[id$="-popup"],[class*="modal-content"],[class*="popup-content"]';
    const controlSelector='button,[role="button"],input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="color"]),select,textarea';
    function effectiveBackground(el,p){
      const layers=[];for(let a=el;a&&a.nodeType===1;a=a.parentElement){const st=getComputedStyle(a),c=rgb(st.backgroundColor);if(c&&c[3]>0)layers.push(c);if(c&&c[3]>=.999)break;}
      let b=p.bg;for(const c of layers.reverse())b=mix(b,c.slice(0,3),c[3]);return b;
    }
    function contrastRules(p){
      const roots=[...document.querySelectorAll(popupSelector)].filter(el=>!el.contains(host)&&!el.closest(`[${PROTECTED}]`)&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
      const candidates=new Set(document.querySelectorAll(controlSelector));
      for(const r of roots){candidates.add(r);for(const e of r.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,div,label,strong,b,small,a,li,button,input,select,textarea'))candidates.add(e);}
      const rules=[],seen=new Set();let id=0;
      for(const el of candidates){
        if(el.contains(host)||el.closest(`[${PROTECTED}]`)||!el.getClientRects().length||getComputedStyle(el).visibility==='hidden')continue;
        const inside=roots.some(r=>r===el||r.contains(el));
        const control=el.matches(controlSelector),leaf=el.children.length===0||[...el.children].every(c=>c.matches('svg,img,i,icon'));
        if(!control&&(!inside||!leaf))continue;
        if(!control&&!el.textContent.trim())continue;
        const st=getComputedStyle(el),b=effectiveBackground(el,p),ink=rgb(st.color);if(!ink)continue;
        const marked=el.hasAttribute(CONTRAST_ATTR);
        if(!marked&&contrast(mix(b,ink.slice(0,3),ink[3]),b)>=4.5)continue;
        // For a low-contrast filled control use a stable, readable pair across states.
        const fill=rgb(st.backgroundColor),filled=control&&fill&&fill[3]>.3;
        const base=b,fg=readable(p.text,base,4.5);
        el.setAttribute(CONTRAST_ATTR,String(++id));seen.add(el);
        const sel=`[${CONTRAST_ATTR}="${id}"]${GUARD}`;
        rules.push(`${sel}{color:${cssColor(fg)} !important;text-shadow:none !important;${filled?`background-color:${cssColor(base)} !important;background-image:none !important;`:''}}`);
        if(filled)rules.push(`${sel}:is(:hover,:focus-visible,:active){color:${cssColor(fg)} !important;background-color:${cssColor(base)} !important;}`);
      }
      for(const el of document.querySelectorAll(`[${CONTRAST_ATTR}]`))if(!seen.has(el))el.removeAttribute(CONTRAST_ATTR);
      return rules.join('\n');
    }
    function renderPreview(){
      const p=palette(state.preset==='original'?original:state.colors),live=$t('live');
      const demo=(key,value,prop='background-color')=>{
        const mappedValue=state.preset==='original'?value:mapped(value,prop,p);
        live.style.setProperty('--demo-'+key,mappedValue);
        return rgb(mappedValue)?.slice(0,3)||p.surface;
      };
      const page=demo('page','#211911'),nav=demo('nav','#14150e'),stat=demo('stat','#292015');
      demo('header','#241d15');const panel=demo('panel','#14251c');demo('panel-top','#1e3426');
      const tile=demo('tile','#142e23'),selected=demo('selected','#302b17'),button=demo('button','#1c3a2a');
      demo('line','#385543','border-color');demo('accent','#d7b462','color');
      const txt=(key,src,bg)=>{
        // Use the same mapping as the game's CSS engine, not a separate demo palette.
        const v=state.preset==='original'?src:mapped(src,'color',p);
        live.style.setProperty('--demo-'+key,v);
      };
      txt('page-text','#f1e1bd',page);txt('nav-text','#e4c78d',nav);txt('nav-muted','#b4c5ae',nav);
      txt('stat-text','#f1e1bd',stat);txt('panel-text','#f1e1bd',panel);txt('panel-muted','#b4c5ae',panel);
      txt('tile-text','#f1e1bd',tile);txt('selected-text','#e4c78d',selected);txt('button-text','#f1e1bd',button);
      if(state.preset!=='original')for(const [key,value] of Object.entries(roleColors(p)))live.style.setProperty('--demo-'+key,value);
      $t('preview-name').textContent=state.preset==='custom'?'Personnalisé':(state.preset==='original'?'Original':presets[state.preset].name);
    }
    const GUARD=`:not(:where([${PROTECTED}],[${PROTECTED}] *))`;
    const SEMANTIC=/(?:^|[-_\s.#])(?:error|danger|warning|success|positive|negative|notification|rarity|status)(?:$|[-_\s.#:])/i;
    const relevant=prop=>/^(?:background(?:-color|-image)?|color|border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?(?:-color)?|outline(?:-color)?|box-shadow|text-shadow|caret-color|accent-color|text-decoration(?:-color)?|column-rule(?:-color)?|fill|stroke|stop-color|flood-color)$/i.test(prop);
    // Keep original selectors, source order, specificity and importance. The guard
    // has zero specificity, and excludes protected elements and their descendants.
    function guarded(selector){
      const parts=[];let start=0,depth=0,quote='';
      for(let i=0;i<selector.length;i++){
        const c=selector[i];if(c==='\\'){i++;continue;}
        if(quote){if(c===quote)quote='';continue;}
        if(c==='"'||c==="'"){quote=c;continue;}
        if(c==='('||c==='[')depth++;else if(c===')'||c===']')depth--;
        else if(c===','&&!depth){parts.push(selector.slice(start,i));start=i+1;}
      }
      parts.push(selector.slice(start));
      return parts.map(part=>{
        part=part.trim();let depth=0,quote='';
        for(let i=0;i<part.length;i++){
          const c=part[i];if(c==='\\'){i++;continue;}
          if(quote){if(c===quote)quote='';continue;}
          if(c==='"'||c==="'"){quote=c;continue;}
          if(c==='('||c==='[')depth++;else if(c===')'||c===']')depth--;
          else if(!depth&&c===':'&&(part[i+1]===':'||/^:(?:before|after|first-line|first-letter)\b/i.test(part.slice(i))))return part.slice(0,i)+GUARD+part.slice(i);
        }
        return part+GUARD;
      }).join(',');
    }
    function resolveColorVars(value,vars){
      // Resolve only color-valued global variables. Preserve sizing, URLs, etc.
      return value.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g,(m,key,fallback)=>{
        const v=vars.getPropertyValue(key).trim()||fallback?.trim();
        return v&&CSS.supports('color',v)&&v!=='currentColor'?v:m;
      });
    }
    function recolor(value,prop,p,semantic,vars){
      const resolved=resolveColorVars(value,vars);
      if(CSS.supports('color',resolved)&&!/^currentcolor$|^inherit$|^initial$|^unset$|^revert/i.test(resolved)&&!/^var\(/i.test(resolved))return mapped(resolved,prop,p,semantic);
      return resolved.replace(colorToken,c=>mapped(c,prop,p,semantic));
    }
    function declarations(decl,p,semantic,vars,inline=false){
      const out=[];
      // CSSOM represents shorthand declarations containing var() as empty
      // longhands. Parse the serialized property names instead, respecting
      // semicolons inside strings and functions.
      const names=[];let start=0,depth=0,quote='';const text=decl.cssText+';';
      for(let i=0;i<text.length;i++){
        const c=text[i];if(c==='\\'){i++;continue;}
        if(quote){if(c===quote)quote='';continue;}
        if(c==='"'||c==="'"){quote=c;continue;}
        if(c==='('||c==='[')depth++;else if(c===')'||c===']')depth--;
        else if(c===';'&&!depth){const name=text.slice(start,i).split(':',1)[0].trim();if(name)names.push(name);start=i+1;}
      }
      for(const prop of names){
        if(!relevant(prop))continue;
        const original=decl.getPropertyValue(prop);if(!original)continue;
        const changed=recolor(original,prop,p,semantic,vars);
        if(inline&&changed===original)continue;
        const priority=inline?'important':decl.getPropertyPriority(prop);
        out.push(`${prop}:${changed}${priority?' !important':''}`);
      }
      return out.join(';');
    }
    // A protected marker may inherit its color from an unprotected ancestor.
    // Mirror native color inheritance using independent CSS variables, which
    // follow the original cascade (including :hover) without disabling styles.
    const nativeProps=['color','fill','stroke'];
    function nativeDeclarations(decl,inline=false,el=null){
      const out=[];
      for(const prop of nativeProps){
        let v=decl.getPropertyValue(prop);
        if(!v&&el?.namespaceURI==='http://www.w3.org/2000/svg'&&el.hasAttribute(prop))v=el.getAttribute(prop);
        if(!v)continue;
        if(prop==='color'&&/^currentcolor$/i.test(v))v='inherit';
        if(prop==='color'&&/^initial$/i.test(v))v='CanvasText';
        if(prop==='fill'&&/^initial$/i.test(v))v='black';
        if(prop==='stroke'&&/^initial$/i.test(v))v='none';
        out.push(`--bp-native-${prop}:${v}${inline||decl.getPropertyPriority(prop)?' !important':''}`);
      }
      return out.join(';');
    }
    function mirrorRules(p,vars){
      const active=new Set();
      function walk(rules){
        const output=[];
        for(const rule of rules){
          if(rule.selectorText&&rule.style){
            // Mirror all color declarations, including unchanged ones, so later
            // rules still override earlier ones exactly as in the source.
            const css=declarations(rule.style,p,SEMANTIC.test(rule.selectorText),vars);
            if(css)output.push(guarded(rule.selectorText)+'{'+css+'}');
            const native=nativeDeclarations(rule.style);if(native)output.push(rule.selectorText+'{'+native+'}');
          }else if(rule.styleSheet){
            const nested=sheetRules(rule.styleSheet);
            if(nested)output.push(rule.media?.mediaText?'@media '+rule.media.mediaText+'{'+nested+'}':nested);
          }else if(rule.cssRules&&/^@(media|supports|container|layer|scope|starting-style)\b/i.test(rule.cssText)){
            const head=rule.cssText.slice(0,rule.cssText.indexOf('{'));
            const nested=walk(rule.cssRules);if(nested)output.push(head+'{'+nested+'}');
          }
        }
        return output.join('\n');
      }
      function sheetRules(sheet){
        if(active.has(sheet)||sheet.disabled||sheet.ownerNode?.id===STYLE_ID||sheet.ownerNode===skin)return '';
        active.add(sheet);let result='';
        try{result=walk(sheet.cssRules);}catch(_){}finally{active.delete(sheet);}
        return result;
      }
      return Array.from(document.styleSheets).map(sheet=>{
        const css=sheetRules(sheet),media=sheet.media?.mediaText;
        return css&&media&&media!=='all'?'@media '+media+'{'+css+'}':css;
      }).join('\n');
    }
    let nextId=0;
    const tagged=new Set(),protectedNodes=new Set(),inlineRules=new Map();
    function clearTags(){
      document.querySelectorAll(`[${ATTR}],[${PROTECTED}]`).forEach(el=>{el.removeAttribute(ATTR);el.removeAttribute(PROTECTED);});
      document.querySelectorAll(`[${STAT_ATTR}]`).forEach(el=>el.removeAttribute(STAT_ATTR));
      document.querySelectorAll(`[${ROLE_ATTR}]`).forEach(el=>el.removeAttribute(ROLE_ATTR));
      document.querySelectorAll(`[${CONTRAST_ATTR}]`).forEach(el=>el.removeAttribute(CONTRAST_ATTR));
      statFallback.clear();nextStatId=0;
      tagged.clear();protectedNodes.clear();inlineRules.clear();nextId=0;
    }
    function scan(){
      const p=palette(state.colors),vars=getComputedStyle(document.documentElement);
      reintroRoots=findReintroRoots();
      findStatTiles();mapGraphics=findMapGraphics();
      const oldTagged=new Set(tagged);tagged.clear();protectedNodes.clear();inlineRules.clear();
      // Reuse identifiers on reopening, avoiding collisions with a prior controller.
      for(const el of document.querySelectorAll(`[${ATTR}]`))nextId=Math.max(nextId,Number(el.getAttribute(ATTR))||0);
      function visit(el){
        if(el.id===host.id||el.id===EFFECT_ID||el.shadowRoot||el.matches('script,style,link,meta,head,title,template,noscript'))return;
        const protect=isProtected(el);
        if(protect){if(!el.hasAttribute(PROTECTED))el.setAttribute(PROTECTED,'');protectedNodes.add(el);}
        else if(el.hasAttribute(PROTECTED))el.removeAttribute(PROTECTED);
        if(el.style?.length||el.namespaceURI==='http://www.w3.org/2000/svg'){
          const css=!protect?declarations(el.style,p,SEMANTIC.test(classTokens(el).join(' ')),vars,true):'';
          const native=nativeDeclarations(el.style,true,el);
          if(css||native){let id=el.getAttribute(ATTR);if(!id){id=String(++nextId);el.setAttribute(ATTR,id);}tagged.add(el);oldTagged.delete(el);const sel=`[${ATTR}="${id}"]`;inlineRules.set(el,(css?`${sel}${GUARD}{${css}}`:'')+(native?`${sel}{${native}}`:''));}
        }
        if(!protect)for(const child of el.children)visit(child);
      }
      visit(document.documentElement);
      for(const el of oldTagged)el.removeAttribute(ATTR);
      // Tags on descendants of a newly protected parent are harmless (the guard
      // excludes them), but should not remain after that parent is removed.
      for(const el of document.querySelectorAll(`[${ATTR}]`))if(!tagged.has(el))el.removeAttribute(ATTR);
      for(const el of document.querySelectorAll(`[${PROTECTED}]`))if(!protectedNodes.has(el))el.removeAttribute(PROTECTED);
      return vars;
    }
    let frame=0,timer=0,observer=null,style=document.getElementById(STYLE_ID),disposed=false,dirty=true,mirrored='';
    function persist(){
      try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(_){return false;}
    }
    function scheduleApply(){renderPreview();persist();if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{frame=0;apply();});}
    function scheduleRefresh(){if(disposed||state.preset==='original')return;if(!timer)timer=setTimeout(refresh,70);}
    function refresh(){
      if(disposed)return;
      clearTimeout(timer);timer=0;
      if(state.preset==='original'&&!state.css){style?.remove();style=null;clearTags();mirrored='';dirty=true;return;}
      if(!style||!style.isConnected){style=document.createElement('style');style.id=STYLE_ID;document.head.appendChild(style);}
      if(state.preset==='original'){clearTags();mirrored='';dirty=true;}
      else{
        const vars=scan();
        if(dirty){mirrored=mirrorRules(palette(state.colors),vars);dirty=false;}
      }
      const fallback=state.preset==='original'?'':`:where([${PROTECTED}]){color:var(--bp-native-color,${baseText});fill:var(--bp-native-fill,black);stroke:var(--bp-native-stroke,none)}\n`;
      const base=fallback+mirrored+'\n'+[...inlineRules.values()].join('\n');
      const p=state.preset==='original'?null:palette(state.colors);
      // First apply the normal CSS and any previously identified statistics fixes.
      // Never remove the theme during scanning; the same rules remain on hover.
      const role=p?uiRoleRules(p):'';
      const compose=(extra,contrastFix='')=>base+'\n'+extra+'\n'+role+'\n'+contrastFix+'\n'+state.css;
      const generated=compose(p?statRules(p,false):'');
      if(style.textContent!==generated)style.textContent=generated;
      if(p){const stats=statRules(p);const corrected=compose(stats);if(style.textContent!==corrected)style.textContent=corrected;const final=compose(stats,contrastRules(p));if(style.textContent!==final)style.textContent=final;}
      if(!style.sheet)tell('Le navigateur semble bloquer le CSS injecté.');
    }
    function apply(){
      if(frame){cancelAnimationFrame(frame);frame=0;}
      renderPreview();syncEffects();
      const saved=persist();dirty=true;
      tell(saved?(state.preset==='original'&&!state.css?'Thème original restauré.':'Thème appliqué et enregistré.'): 'Thème appliqué, mais stockage local indisponible.');
      refresh();
    }
    // Hover, focus and selected styles are handled by native CSS, not events.
    // DOM changes only update exclusions and inline colors, never disable the theme.
    const irrelevant=el=>!el||el.id===host.id||el.id===EFFECT_ID||el.closest?.('#'+STYLE_ID)||el.matches?.('script');
    function handleMutations(records){
      let changed=false;
      for(const r of records){
        const el=r.target.nodeType===1?r.target:r.target.parentElement;
        if(irrelevant(el))continue;
        if(el.matches?.('style,link[rel=stylesheet]')){dirty=true;changed=true;continue;}
        if(r.type==='childList'){
          const nodes=[...r.addedNodes,...r.removedNodes].filter(n=>n.nodeType===1&&!irrelevant(n));
          if(nodes.some(n=>n.matches?.('style,link[rel=stylesheet]')||n.querySelector?.('style,link[rel=stylesheet]')))dirty=true;
          if(nodes.length)changed=true;
        }else if(r.type==='attributes'){if(!el.closest?.(`[${PROTECTED}]`)||el.hasAttribute?.(PROTECTED)||r.attributeName==='class'||r.attributeName==='id')changed=true;}
      }
      if(changed)scheduleRefresh();
    }
    observer=new MutationObserver(handleMutations);
    observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','id','style','data-rarity','data-card-id','data-species-id','data-effect-id','data-badge','data-badge-id','data-achievement-id','viewBox','cx','cy','data-section','data-point-id','data-marker-id','data-reintroduction-id','data-release-id','data-lat','data-lng','data-lon','fill','stroke']});
    function onSheetLoad(e){if(e.target.matches?.('link[rel=stylesheet]')){dirty=true;scheduleRefresh();}}
    document.addEventListener('load',onSheetLoad,true);
    document[LIVE]={originalText:baseText,dispose(keepStyle=false){disposed=true;gameFX.destroy();demoFX.destroy();gameCanvas.remove();observer.disconnect();clearTimeout(timer);cancelAnimationFrame(frame);document.removeEventListener('load',onSheetLoad,true);if(!keepStyle){style?.remove();clearTags();}}};
    $t('apply').onclick=()=>{state.css=$t('css').value.slice(0,20000);apply();};
    $t('clear-css').onclick=()=>{state.css='';$t('css').value='';apply();};
    $t('reset').onclick=()=>{state=normalize(null);sync();apply();};
    $t('export').onclick=()=>{
      const blob=new Blob([JSON.stringify({format:'blackpilot-theme-v1',...state},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='blackpilot-'+state.preset+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    $t('import').onclick=()=>$t('file').click();
    $t('file').onchange=async()=>{
      const file=$t('file').files[0];$t('file').value='';if(!file)return;
      try{if(file.size>50000)throw Error('Fichier trop volumineux.');const data=JSON.parse(await file.text());
        if(data.format!=='blackpilot-theme-v1'||!['original','custom',...Object.keys(presets)].includes(data.preset)||!Object.keys(fields).every(k=>validColor(data.colors?.[k]))||typeof data.css!=='string'||data.css.length>20000)throw Error('Format de thème invalide.');
        if(data.css && !confirm('Ce thème contient du CSS personnalisé. Ne l’applique que si tu fais confiance à son auteur. Continuer ?'))return;
        state=normalize(data);sync();apply();
      }catch(e){tell('Import impossible : '+e.message);}
    };
    const back=document.createElement('button');back.type='button';back.id='bp-theme-return';back.hidden=true;back.textContent='← Retour à BlackPilot';root.appendChild(back);
    let previousHost='',previousDisplay='';const shell=root.querySelector('.shell');
    $t('preview').onclick=()=>{
      previousHost=host.style.cssText;previousDisplay=shell.style.display;shell.style.display='none';
      host.style.background='transparent';host.style.backdropFilter='none';host.style.pointerEvents='none';back.hidden=false;back.focus();
    };
    back.onclick=()=>{host.style.cssText=previousHost;shell.style.display=previousDisplay;back.hidden=true;$t('preview').focus();};
    // Public, read-only release manifest. No remote scripts or game data.
    (()=>{
      const manifest='https://augustin880.github.io/blackpilot/version.json';
      const site='https://augustin880.github.io/blackpilot/';
      const dismissKey='blackpilot.update.dismissed.v1';
      const versionParts=v=>typeof v==='string'&&/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v)?v.split('.').map(Number):null;
      const newer=(a,b)=>{a=versionParts(a);b=versionParts(b);if(!a||!b)return false;for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i];}return false;};
      const updateUI=document.createElement('div');updateUI.className='bp-release-check';
      const checkButton=document.createElement('button');checkButton.type='button';checkButton.className='button secondary';checkButton.textContent='Vérifier les mises à jour';
      const status=document.createElement('span');status.setAttribute('role','status');status.className='subtitle';updateUI.append(checkButton,status);view.append(updateUI);
      const sheet=document.createElement('style');sheet.textContent=`.bp-release-check{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:15px 0}.bp-release-notice{position:absolute;inset:0;display:grid;place-items:center;z-index:2147483647;background:#0009;padding:16px;pointer-events:auto}.bp-release-notice[hidden]{display:none!important}.bp-release-box{width:min(430px,100%);background:#141719;color:#f5f0e5;border:1px solid #d5bb78;border-radius:14px;padding:22px;box-shadow:0 12px 50px #000b}.bp-release-box h2{color:#f5df9e;margin:0 0 10px}.bp-release-box p{color:#e8e5de;white-space:pre-wrap;overflow-wrap:anywhere}.bp-release-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.bp-release-actions a,.bp-release-actions button{background:#e8cc83;color:#171712;border:1px solid #e8cc83;border-radius:8px;padding:9px 12px;font:700 13px system-ui;text-decoration:none;cursor:pointer}.bp-release-actions button{background:#242827;color:#fff;border-color:#69716c}.bp-release-actions a:focus-visible,.bp-release-actions button:focus-visible{outline:2px solid white;outline-offset:3px}`;root.append(sheet);
      const popup=document.createElement('div');popup.className='bp-release-notice';popup.hidden=true;
      const box=document.createElement('div');box.className='bp-release-box';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Mise à jour BlackPilot');
      const title=document.createElement('h2');title.textContent='Nouvelle version disponible';const detail=document.createElement('p');const actions=document.createElement('div');actions.className='bp-release-actions';
      const link=document.createElement('a');link.href=site;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Voir la mise à jour ↗';
      const later=document.createElement('button');later.type='button';later.textContent='Plus tard';actions.append(link,later);box.append(title,detail,actions);popup.append(box);root.append(popup);
      let release='',busy=false,remembered='';try{remembered=localStorage.getItem(dismissKey)||'';}catch(e){}
      const dismiss=()=>{popup.hidden=true;remembered=release;try{localStorage.setItem(dismissKey,release);}catch(e){}checkButton.focus();};later.onclick=dismiss;link.addEventListener('click',dismiss);popup.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dismiss();}else if(e.key==='Tab'){e.preventDefault();(root.activeElement===link?later:link).focus();}});
      async function check(manual=false){
        if(busy||!host.isConnected)return;busy=true;checkButton.disabled=true;if(manual)status.textContent='Vérification…';
        const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
        try{const response=await fetch(manifest,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json();if(!versionParts(data.version))throw Error('Version invalide');if(!host.isConnected)return;
          if(data.enabled!==false&&newer(data.version,VERSION)){release=data.version;status.textContent='Version '+release+' disponible.';if(manual||remembered!==release){detail.textContent='Version '+release+' disponible (installée : '+VERSION+').'+(typeof data.message==='string'&&data.message.trim()?'\n\n'+data.message.slice(0,600):'');popup.hidden=false;link.focus();}}
          else {popup.hidden=true;status.textContent=data.enabled===false?'Notifications de mise à jour désactivées.':'BlackPilot est à jour.';}
        }catch(e){if(host.isConnected)status.textContent='Vérification indisponible. Consulte le site / màj.';}
        finally{clearTimeout(timeout);busy=false;checkButton.disabled=false;}
      }
      checkButton.onclick=()=>check(true);queueMicrotask(()=>check());const poll=setInterval(()=>{if(!host.isConnected){clearInterval(poll);return;}if(!document.hidden)check();},15*60*1000);
      const detach=new MutationObserver(()=>{if(!host.isConnected){clearInterval(poll);detach.disconnect();}});detach.observe(document.body,{childList:true});
    })();
    sync();renderPreview();queueMicrotask(()=>{if(host.isConnected)apply();});
  })();
  // BLACKPILOT_THEMES_END
