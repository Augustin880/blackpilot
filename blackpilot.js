(() => {
  'use strict';
  const ID = 'livarium-blackpilot-dec2026';
  const VERSION = '__BLACKPILOT_VERSION__';
  // Remplacé par l'adresse du site lors de l'installation depuis GitHub Pages.
  const SITE_URL = 'https://augustin880.github.io/blackpilot/';
  if (!/^(?:www\.)?livarium\.fr$/i.test(location.hostname)) {
    alert('Ouvre d’abord livarium.fr et connecte-toi à ton compte.');
    return;
  }
  const old = document.getElementById(ID);
  if (old) { old.remove(); return; }
  const host = document.createElement('div');
  host.id = ID;
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:clamp(7px,2.2vw,26px);background:#050608e8;backdrop-filter:blur(9px)';
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
    <style>
      :host{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#eaf1e9;font-size:14px;line-height:1.55}
      *,*::before,*::after{box-sizing:border-box}
      button,input,select{font:inherit}
      button{cursor:pointer}
      button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #d5bb78;outline-offset:3px}
      button:disabled{opacity:.42;cursor:not-allowed}
      .shell{width:min(1040px,100%);height:min(940px,96vh);background:#0d1d16;border:1px solid #516551;border-radius:20px;box-shadow:0 24px 95px #000d;overflow:hidden;display:flex;flex-direction:column}
      .head{padding:21px 26px 15px;display:flex;justify-content:space-between;align-items:center;gap:12px;background:linear-gradient(115deg,#203f2b,#162b23 65%,#102117)}
      .mark{display:flex;gap:13px;align-items:center}.symbol{border:1px solid #ac925e;color:#f0d99e;display:grid;place-items:center;width:44px;height:44px;border-radius:13px;font-size:26px}
      .eyebrow{color:#c1ab72;text-transform:uppercase;letter-spacing:.15em;font-weight:800;font-size:10px}
      h1{font:700 29px/1.1 Georgia,serif;color:#f6e5bb;margin:2px 0 3px}
      .desc{color:#a7bba9;font-size:12px}
      .head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}
      .pill{background:#1b3d2c;color:#d9ebd9;padding:5px 11px;border:1px solid #54725a;border-radius:999px;font-size:11px}
      .close{background:transparent;color:#d6e5d7;border:1px solid #56715c;border-radius:10px;width:35px;height:35px;font-size:21px;line-height:1}
      .tabs{display:flex;gap:6px;padding:10px 24px 0;background:#14291d;border-bottom:1px solid #405645;overflow-x:auto;scrollbar-width:thin}
      .tab{background:transparent;border:0;border-bottom:3px solid transparent;color:#a8b8ac;padding:12px 17px;font-weight:750;white-space:nowrap;flex-shrink:0}
      .tab[aria-selected="true"]{border-bottom-color:#e4bf70;color:#f3e1b5}
      .content{overflow:auto;flex:1;padding:22px 26px 24px}
      .view[hidden],.hidden{display:none!important}
      h2{font:700 25px Georgia,serif;color:#f1ddac;margin:0 0 5px}
      h3{margin:0 0 11px;color:#e7ecd9;font-size:15px}
      p{margin:0 0 14px;color:#b5c6b6}
      .subtitle{font-size:12px;color:#8da793}
      .row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.between{justify-content:space-between}
      .section{background:#14281d;border:1px solid #385543;border-radius:15px;padding:17px;margin:17px 0}
      .button{border:1px solid #dbbb78;background:#e4c985;color:#162a1b;padding:10px 15px;border-radius:10px;font-weight:800}
      .button.secondary{color:#e5efdf;background:#254431;border-color:#58745c}
      .button.ghost{color:#d8e6d9;background:#15291e;border-color:#54705a}
      .button.danger{background:#663f39;border-color:#b47770;color:#ffe9e2}
      label{font-size:12px;color:#c2d0c0;font-weight:750}
      input,select{background:#0e1e16;border:1px solid #55725c;color:#eef6e9;border-radius:9px;padding:9px 10px;min-height:40px}
      select{min-width:170px}
      input[type=number]{width:135px}
      .field{display:flex;flex-direction:column;gap:6px}
      .field small{color:#8faca0;font-size:11px}
      .stat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:17px 0}
      .stat{background:#183125;border:1px solid #3c6348;padding:13px;border-radius:13px}
      .stat b{display:block;color:#f4dfaa;font-size:22px;font-variant-numeric:tabular-nums}
      .stat span{font-size:11px;color:#a8bca9}
      .chips{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
      .chip{border:1px solid #566e5c;background:#1a3326;border-radius:50px;color:#d6e4d7;padding:8px 13px;font-size:12px;font-weight:750}
      .chip[aria-pressed=true]{background:#e2c57f;border-color:#efdcad;color:#1a2e21}
      .line{display:grid;grid-template-columns:48px minmax(0,1fr) 120px;gap:12px;align-items:center;border-bottom:1px solid #304a38;padding:10px 8px}
      .line:last-child{border-bottom:0}.pos{color:#e5c47b;font-weight:850;font-variant-numeric:tabular-nums;text-align:center}
      .nickname{font-weight:750;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.value{text-align:right;font-weight:750;font-variant-numeric:tabular-nums;color:#d8e5d7}
      .line.self{background:#255039;border-radius:9px}.ranking{min-height:90px}
      .controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:14px;margin:15px 0}
      .pack-area{margin:12px 0 0}.pack-area+.pack-area{margin-top:19px}
      .pack-group-title{color:#8eaa96;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:8px}
      .pack-pick-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
      .pack-pick-grid.free{grid-template-columns:repeat(3,minmax(0,1fr))}
      .pack-pick{background:#102319;color:#e8f1e4;border:1px solid #3c5745;border-radius:12px;padding:12px 6px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:0;position:relative;transition:background .15s,transform .15s,border-color .15s}
      .pack-pick:hover{background:#1b3526;transform:translateY(-2px);border-color:#bca16c}
      .pack-pick[aria-pressed=true]{background:#263b2b;border-color:#e4c47d;box-shadow:0 0 0 2px #e4c47d55 inset,0 6px 20px #0005}
      .pack-pick[aria-pressed=true]::after{content:'✓';position:absolute;right:9px;top:8px;color:#192419;background:#f2d89d;border-radius:50%;width:21px;height:21px;display:grid;place-items:center;font-size:13px;font-weight:900}
      .pack-pick .pack{display:block;width:min(99px,100%);height:auto;max-width:100%;flex:0 0 auto;pointer-events:none;color:#f3e4c4}
      .pack-pick .pack.fp{height:147px;aspect-ratio:5/7.4;overflow:visible}
      .pack-pick .pack.fp .fp-in{transform:scale(.49);transform-origin:top left}
      .pack-pick .pack .inner{inset:10px 6px;gap:4px}
      .pack-pick .pack .inner strong{font-size:clamp(11px,1.3vw,16px);line-height:1.05}
      .pack-pick .pack .inner em{font-size:9px;letter-spacing:.04em}
      .pack-pick .pack .inner svg{display:block;width:clamp(29px,3.8vw,48px);height:auto;flex-shrink:0}
      .pack-pick .pack .inner .leg-duo{display:flex;align-items:center;gap:0;justify-content:center}
      .pack-pick .pack .inner .leg-duo svg{width:clamp(20px,2.7vw,34px)}
      .pack-pick b{font-weight:780;font-size:13px;letter-spacing:-.015em}
      .pack-pick .pack-cost{font-size:11px;color:#94ac97}
      .pack-pick[aria-pressed=true] .pack-cost{color:#f5dc9b}
      .manual-bar{display:flex;align-items:end;gap:15px;flex-wrap:wrap;margin-top:17px}
      .manual-estimate{padding:10px 0;min-width:180px;flex:1;font-size:13px;color:#aec4b1}
      .manual-estimate b{display:block;color:#f4dfae;font-size:22px;line-height:1.15}
      .manual-actions{display:flex;gap:10px;flex-wrap:wrap;margin:15px 0 0}
      .manual-actions .button{flex:1;min-width:130px}
      #view-boost .stat-grid{margin:8px 0}
      #view-boost .stat{padding:9px 12px}
      #view-boost .section{padding:12px 16px;margin:9px 0}
      #view-boost .pack-pick .pack{width:min(99px,100%)}
      #view-boost .pack-pick{padding:7px 4px 8px;gap:3px}
      #view-boost .pack-area+.pack-area{margin-top:11px}
      #view-boost .manual-bar{margin-top:9px}
      #view-boost .manual-actions{margin-top:8px}
      @media(max-width:610px){.pack-pick-grid,.pack-pick-grid.free{grid-template-columns:repeat(2,minmax(0,1fr))}.pack-pick{padding:8px 3px}.pack-pick .pack{width:102px}.manual-estimate{width:100%;padding:0}}
      .notice{background:#203629;border-left:3px solid #d2b778;border-radius:5px 10px 10px 5px;padding:12px 14px;color:#cbd8c9;font-size:12px}
      .bar{height:9px;border-radius:8px;background:#0a170f;border:1px solid #415d49;overflow:hidden;margin:13px 0 7px}.fill{height:100%;width:0%;background:linear-gradient(90deg,#4d936c,#ead287);transition:width .2s}
      .status{font-size:12px;color:#b7c9b9;min-height:25px;white-space:pre-wrap}
      .log{max-height:360px;overflow:auto;background:#0b1a13;border:1px solid #314d39;border-radius:10px;padding:12px 14px;font:12px/1.75 ui-monospace,Consolas,monospace;color:#c6d6c6;white-space:normal}
      .log-item{padding:9px 0;white-space:normal;border-bottom:1px solid #38493a}
      .log-item:last-child{border-bottom:0}
      .log-meta{font-weight:750;color:#e3ddbd}
      .log-bilan{color:#c5d6c7;margin:4px 0}
      .log-card{padding:1px 0 1px 8px;line-height:1.55}
      .log-card-name{color:#e5eee7}
      .log-card-rarity{color:#9cb19f}
      .log-new-species{color:#ffd47e;font-weight:800}
      .log-new-black{color:#e8c3ff;font-weight:850;text-shadow:0 0 6px #b398d3a6}
      .log-new-shiny{color:#8ce4e1;font-weight:850;text-shadow:0 0 6px #67d0c3a0}
      .log-new-ultimate{color:#ffb6a1;font-weight:900}
      .log-normal{color:#819a86}
      .log-separator{white-space:nowrap;overflow:hidden;color:#526451;letter-spacing:-.7px}
      .log-summary{padding:13px;border:1px solid #d5b87985;border-radius:10px;background:#d3b86d11;margin-bottom:8px}
      .log-summary .log-meta{color:#f1d798;font-size:13px}
      .log-info{color:#9eaf9f;font-size:11px}

      /* Une ouverture neutre n'a aucun contour de rareté, même si elle contient des
         anciennes cartes rares, brillantes ou black. Seules les nouveautés comptent. */
      .journal{display:flex;flex-direction:column;gap:13px}
      .journal-entry{
        --bp-entry-border:linear-gradient(125deg,#496454,#294739,#496454);
        --bp-entry-fill:linear-gradient(125deg,#15291e,#0f2018 72%,#14281d);
        --bp-glow:rgba(70,102,79,.16);
        position:relative;isolation:isolate;border:3px solid transparent;
        border-radius:14px;padding:13px;
        background:var(--bp-entry-fill) padding-box,var(--bp-entry-border) border-box;
        box-shadow:0 5px 16px rgba(0,0,0,.13);transition:box-shadow .25s ease;
        overflow:hidden;
      }
      /* Six contours, classés selon la rareté la plus haute des cartes nouvelles. */
      .journal-entry.tier-c{--bp-entry-border:linear-gradient(125deg,#d0d5d4,#7e9290 32%,#4c6461 64%,#d0d5d4);--bp-glow:rgba(153,177,170,.20)}
      .journal-entry.tier-u{--bp-entry-border:linear-gradient(125deg,#bcf1a0,#59b97c 32%,#27764d 65%,#aeeaaa);--bp-glow:rgba(72,174,103,.23)}
      .journal-entry.tier-r{--bp-entry-border:linear-gradient(125deg,#bcf0ff,#439ae5 30%,#245cb6 62%,#9ad8ff);--bp-glow:rgba(56,141,223,.29)}
      .journal-entry.tier-e{--bp-entry-border:linear-gradient(125deg,#f6d4ff,#b368ed 26%,#6636ac 60%,#dfb1ff);--bp-glow:rgba(166,90,218,.31)}
      .journal-entry.tier-l{--bp-entry-border:linear-gradient(125deg,#fff1ad,#e9b53d 26%,#ba8428 62%,#ffdd7d 84%,#e9b53d);--bp-glow:rgba(233,181,61,.28)}
      .journal-entry.tier-m{--bp-entry-border:linear-gradient(125deg,#ffe4b9,#ff766b 24%,#c82f58 56%,#ffd166 83%,#ffa6a1);--bp-glow:rgba(247,92,109,.34)}
      .journal-entry.is-highlighted{box-shadow:0 0 21px var(--bp-glow),0 6px 19px rgba(0,0,0,.17)}
      /* Secret sans autre nouveauté : garde un repère distinct, sans inventer une rareté. */
      .journal-entry.has-secret:not(.is-highlighted){--bp-entry-border:linear-gradient(120deg,#ffe9a0,#c49740,#ffe9a0);box-shadow:0 0 19px rgba(230,180,69,.22)}
      /* Fond et contour proviennent uniquement de la meilleure nouvelle carte. */
      .journal-entry.fx-black{
        --bp-entry-fill:radial-gradient(ellipse at 87% 14%,rgba(152,143,131,.20),transparent 42%),
          repeating-linear-gradient(128deg,rgba(255,230,161,.018) 0 2px,transparent 2px 13px),
          linear-gradient(125deg,#0b0c0e,#25262c 49%,#08090c);
      }
      .journal-entry.fx-shiny:not(.fx-black){
        --bp-entry-fill:linear-gradient(112deg,rgba(255,159,187,.17),rgba(250,229,131,.16) 24%,rgba(132,231,204,.16) 46%,rgba(127,180,250,.16) 68%,rgba(203,149,244,.18)),
          linear-gradient(125deg,#182b25,#172626);
      }
      .journal-entry.fx-black::before{
        content:"";position:absolute;inset:0;pointer-events:none;z-index:0;
        background:radial-gradient(ellipse at 5% 90%,rgba(0,0,0,.62),transparent 58%),radial-gradient(ellipse at 96% 4%,rgba(197,171,109,.13),transparent 41%);
      }
      .journal-entry.fx-shiny::after{
        content:"";position:absolute;inset:-55%;pointer-events:none;z-index:0;opacity:.40;
        background:linear-gradient(105deg,transparent 30%,rgba(255,170,219,.1) 38%,rgba(255,245,159,.28) 44%,rgba(158,255,234,.25) 48%,rgba(153,199,255,.25) 53%,rgba(218,160,255,.12) 58%,transparent 67%);
        background-size:190% 100%;animation:bp-new-shimmer 7s linear infinite;
      }
      .journal-entry.fx-black.fx-shiny::after{opacity:.33}
      @keyframes bp-new-shimmer{0%{transform:translateX(-22%)}100%{transform:translateX(22%)}}
      .journal-entry>div,.journal-entry>details{position:relative;z-index:1}
      .journal-entry b{color:#f4e3b6}.journal-entry .journal-summary{color:#b4c9ba;font-size:12px;margin:6px 0}
      .journal-entry .journal-card{font-size:12px;color:#c4d6c8;border-top:1px solid #264534;padding:5px 0}
      .journal-entry .journal-card strong{color:#f2d89c}.journal-entry .journal-card.new{color:#9fe4be}
      .journal-new-mark{display:inline-flex;align-items:center;margin-left:9px;padding:2px 9px;border-radius:99px;background:#d6ae5b;color:#1b2318;font-size:10px;font-weight:900;letter-spacing:.02em;vertical-align:middle;white-space:nowrap}
      .journal-effect-tags{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 1px}
      .journal-effect-tag{display:inline-flex;align-items:center;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;letter-spacing:.02em;border:1px solid #718b79;background:#1a3024;color:#dce7d7}
      .journal-effect-tag.type-black{background:linear-gradient(120deg,#3b3b40,#08080a);color:#e8c66a;border-color:#62616b}
      .journal-effect-tag.type-shiny{background:linear-gradient(110deg,#f6a6c140,#f9e58b40,#9fe8c840,#9ccdf640,#c9a8f240);color:#f3e7fb;border-color:#bdb2ed}
      .journal-effect-tag.type-species{background:#1b4331;color:#b9efcc;border-color:#5bb887}
      .journal-effect-tag.type-secret{background:#4b3b20;color:#ffe8a6;border-color:#c49c50}
      /* Badges des raretés découvertes. Mythique visible même en doublon. */
      .journal-effect-tag.type-rarity-c{border-color:#7e9290;color:#e3e9e7;background:#24352f}
      .journal-effect-tag.type-rarity-u{border-color:#59b97c;color:#c7f5d2;background:#203d2d}
      .journal-effect-tag.type-rarity-r{border-color:#439ae5;color:#c6e8ff;background:#183754}
      .journal-effect-tag.type-rarity-e{border-color:#b368ed;color:#f0d7ff;background:#3a2455}
      .journal-effect-tag.type-rarity-l{border-color:#e9b53d;color:#fff1b7;background:linear-gradient(110deg,#5b4120,#352d20)}
      .journal-effect-tag.type-rarity-m{border-color:#ff766b;color:#ffe1c1;background:linear-gradient(110deg,#622a37,#3c1e39);box-shadow:0 0 7px rgba(247,92,109,.22)}
      /* Variantes nouvelles : conserver la couleur de rareté sur le contour du badge. */
      .journal-effect-tag.tag-variant-black{background:linear-gradient(115deg,#090b10,#303138 48%,#07080c);color:#f3e5c4;text-shadow:0 0 5px #d5bd7740}
      .journal-effect-tag.tag-variant-shiny:not(.tag-variant-black){background:linear-gradient(108deg,#f6a6c132,#f9e58b32,#9fe8c832,#9ccdf632,#c9a8f232);text-shadow:0 0 5px #ffffff42}
      .journal-effect-tag.tag-variant-shiny.tag-variant-black{box-shadow:inset 0 0 6px #b1defc44,0 0 7px #c19ad044}

      @media (prefers-reduced-motion:reduce){.journal-entry,.journal-entry::after{animation:none!important}}
      .history-stat{padding:9px 13px;background:#1a3527;border:1px solid #54725a;border-radius:12px;font-size:12px}
      .star-button{background:#1b3325;color:#e5d6a5;border:1px solid #6c704c;border-radius:9px;padding:8px 11px;font-size:12px;font-weight:800;white-space:nowrap}
      .star-button[aria-pressed="true"]{background:#dfbf75;border-color:#ffe9ac;color:#253020;box-shadow:0 0 0 1px #ffecad40}
      .journal-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .favorite-meta{font-size:11px;color:#d9bd7a;margin-top:3px}
      .opt-row{display:grid;grid-template-columns:180px 1fr 85px 95px;align-items:center;gap:13px;padding:13px 10px;border-bottom:1px solid #38503d}
      .opt-row:last-child{border:0}.opt-row.best{background:#233e2e;border-radius:10px}
      .meter{height:9px;background:#0c1a13;border-radius:8px;overflow:hidden}.meter div{height:100%;background:#c9b26e;border-radius:8px}
      .prob{font-weight:900;color:#f2d89d;font-variant-numeric:tabular-nums;text-align:right}.count{font-size:11px;color:#a8bea8;text-align:right}
      .tag{font-size:10px;padding:3px 8px;background:#446847;border-radius:99px;color:#e8f4e3;margin-left:6px}
      .opt-toggle{display:flex;align-items:center;gap:10px;font-size:13px;cursor:pointer}.opt-toggle input{width:19px;height:19px;min-height:auto;accent-color:#e4c985}
      .opt-header{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      #view-opt .opt-panel{margin:11px 0;padding:16px}
      .opt-fields{display:grid;grid-template-columns:minmax(155px,1.35fr) minmax(100px,.7fr) minmax(145px,1.25fr) minmax(85px,.65fr) minmax(130px,1fr);gap:10px;align-items:end}
      .opt-fields .field{min-width:0}
      .opt-fields .field input,.opt-fields .field select{width:100%}
      .opt-gold-choice{align-self:stretch;border:1px solid #536a54;background:#152a1c;border-radius:10px;padding:8px 10px;gap:8px;display:grid;grid-template-columns:20px 1fr;align-content:center;font-weight:700;font-size:12px;line-height:1.35}
      .opt-gold-choice input{grid-row:span 2}
      .opt-gold-choice small{display:block;color:#aabfae;font-size:11px;font-weight:500;grid-column:2}
      .opt-start{min-height:44px;padding:10px 12px;white-space:nowrap}
      .opt-estimate{margin:10px 2px 0;color:#aebfae;font-size:12px}
      .opt-probabilities{margin-top:12px}
      .opt-probabilities h3{margin:0 0 8px}
      .opt-suggestion{margin:10px 0 0;font-size:12px;color:#c5d6c6}
      #view-opt .opt-row{padding:10px 8px}
      @media(max-width:850px){.opt-fields{grid-template-columns:repeat(4,minmax(0,1fr))}.opt-fields>.field:first-child{grid-column:span 2}.opt-gold-choice{grid-column:span 2}.opt-start{grid-column:span 2}}
      @media(max-width:540px){.opt-fields{grid-template-columns:repeat(2,minmax(0,1fr))}.opt-fields>.field:first-child{grid-column:span 2}.opt-gold-choice{grid-column:span 2}.opt-start{grid-column:span 2}}
      .footer{font-size:11px;color:#779784;border-top:1px solid #314638;padding:9px 25px;display:flex;justify-content:space-between;gap:12px}
      @media(max-width:740px){.shell{height:98vh}.head{padding:13px}.content{padding:15px}.head-actions .pill{display:none}.tabs{padding:6px 8px 0}.tab{padding:11px 9px;font-size:12px}.stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.opt-row{grid-template-columns:90px 1fr 70px;gap:6px}.opt-row .count{display:none}.footer{padding:8px 12px}h1{font-size:23px}}

/* BlackPilot / Developer skin — companion to the minimal GitHub Pages site.
   No logic, odds, booster art or persistence are modified. */
:host {
  --bp-bg: #0a0b0d;
  --bp-surface: #0d0e11;
  --bp-raised: #141518;
  --bp-line: #282a30;
  --bp-line-strong: #3a3b40;
  --bp-text: #e9e9ea;
  --bp-muted: #a9abb3;
  --bp-faint: #737681;
  --bp-accent: #ffd465;
  --bp-code: #8cabd4;
  --bp-green: #73c995;
  --bp-mono: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  --bp-sans: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
  color: var(--bp-text);
  font: 14px/1.55 var(--bp-sans);
  color-scheme: dark;
}
* { scrollbar-color: #3a3c42 #0e0e10; }
::selection{background:rgba(255,212,101,.26);color:#fff}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--bp-accent);outline-offset:3px}
.shell{
  width:min(1090px,100%);height:min(910px,96vh);background:var(--bp-bg);
  border:1px solid var(--bp-line);border-radius:11px;
  box-shadow:0 32px 100px #000b,0 8px 26px #0009;
  animation:bp-shell-in .38s cubic-bezier(.16,.76,.28,1) both;
}
@keyframes bp-shell-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.head{
  padding:21px 30px 19px;
  background:var(--bp-bg);border-bottom:1px solid var(--bp-line);
  align-items:center;
}
.mark{gap:4px;align-items:baseline}
.symbol{
  display:inline;width:auto;height:auto;border:0;border-radius:0;
  color:var(--bp-accent);font:800 clamp(28px,3vw,40px)/1 var(--bp-mono);
  text-shadow:0 0 15px #ffd46525;background:transparent;
}
.eyebrow{
  font:11px/1.6 var(--bp-mono);text-transform:lowercase;
  color:var(--bp-faint);letter-spacing:0;margin:3px 0 0 3px;
}
h1{
  color:var(--bp-text);margin:0;font:700 clamp(25px,3vw,34px)/1.13 var(--bp-mono);
  letter-spacing:-.07em;
}
.desc{display:none}
.head-actions{gap:14px}
.pill{
  background:transparent;border:0;border-radius:0;padding:0;
  font:11px/1.4 var(--bp-mono);color:var(--bp-muted);
}
.pill::before{content:'●';color:var(--bp-green);font-size:10px;margin-right:8px}
.close{
  border:1px solid var(--bp-line-strong);border-radius:5px;
  width:36px;height:36px;background:#141519;color:#c5c6cb;
  font:22px/1 var(--bp-mono);transition:color .15s,border-color .15s;
}
.close:hover{color:var(--bp-accent);border-color:#8f7741;background:#1a1916}
.tabs{
  gap:0;padding:0 26px;background:#0b0c0f;
  border-bottom:1px solid var(--bp-line);scrollbar-width:thin;
}
.tab{
  position:relative;border:0;border-bottom:1px solid transparent;
  margin-bottom:-1px;padding:17px 18px 16px;
  background:transparent;color:var(--bp-faint);
  font:600 16px/1.3 var(--bp-mono);letter-spacing:-.03em;
  transition:color .18s,background .18s;
}
.tab:hover{background:#141519;color:var(--bp-text)}
.tab[aria-selected="true"]{border-bottom-color:var(--bp-accent);color:var(--bp-accent);background:transparent}
.tab #fav-count{font-size:12px;color:inherit;opacity:.8}
.content{padding:27px 30px 32px;background:var(--bp-bg)}
.view:not([hidden]){animation:bp-view-in .26s ease both}
@keyframes bp-view-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
h2{
  margin:0 0 9px;color:var(--bp-text);
  font:600 clamp(26px,3.8vw,40px)/1.18 var(--bp-mono);letter-spacing:-.065em;
}
h3{font:600 14px/1.55 var(--bp-mono);color:#dddddf;letter-spacing:-.02em}
p{color:var(--bp-muted)}
.subtitle{font:12px/1.6 var(--bp-sans);color:var(--bp-faint)}
.row.between{gap:15px}
.section,#view-boost .section,#view-opt .opt-panel,.opt-probabilities{
  background:transparent;border:1px solid var(--bp-line);border-radius:5px;
  box-shadow:none;padding:17px 18px;margin:17px 0;
}
.section > .row > h3{margin:0}
.button{
  background:var(--bp-accent);border:1px solid #d6af57;border-radius:4px;
  color:#171713;padding:10px 15px;
  font:650 12px/1.5 var(--bp-mono);
  transition:background .16s,border-color .16s,color .16s,transform .16s;
  box-shadow:none;
}
.button:hover:not(:disabled){background:#ffe5a0;border-color:#ffe5a0;transform:translateY(-1px)}
.button.secondary,.button.ghost{
  background:#151518;border-color:#34353b;color:#dedee0;
}
.button.secondary:hover:not(:disabled),.button.ghost:hover:not(:disabled){background:#201c16;border-color:#ac8c4c;color:var(--bp-accent)}
.button.danger{background:transparent;border-color:#754a50;color:#ed9ca6}
.button.danger:hover:not(:disabled){background:#311c22;border-color:#cf7e86;color:#fff}
label{font:550 12px/1.4 var(--bp-mono);color:var(--bp-muted)}
input,select{
  background:#111215;color:var(--bp-text);border:1px solid var(--bp-line-strong);
  border-radius:4px;padding:9px 10px;min-height:39px;
}
input:focus,select:focus{border-color:var(--bp-accent)}
input::placeholder{color:#686a75}
.field small{color:var(--bp-faint)}
.stat-grid{gap:0;margin:15px 0;border:1px solid var(--bp-line);border-radius:5px;overflow:hidden}
.stat{
  background:transparent;border:0;border-right:1px solid var(--bp-line);border-radius:0;
  padding:14px 16px;
}
.stat:last-child{border-right:0}
.stat b{font:650 25px/1.3 var(--bp-mono);color:var(--bp-text);letter-spacing:-.05em}
.stat span{font:11px/1.6 var(--bp-mono);color:var(--bp-faint)}
.chips{gap:5px;margin:18px 0}
.chip{
  background:transparent;border:1px solid var(--bp-line);border-radius:3px;
  color:var(--bp-muted);padding:9px 12px;font:550 11px/1.35 var(--bp-mono);
}
.chip:hover{color:var(--bp-text);border-color:#6a6250}
.chip[aria-pressed=true]{background:#262015;color:var(--bp-accent);border-color:#8f7741}
.line{border-bottom:1px solid var(--bp-line);padding:12px 8px}
.line.self{background:#18170f;border-radius:0;border-left:2px solid var(--bp-accent)}
.pos{color:var(--bp-accent);font:600 12px var(--bp-mono)}
.nickname{color:var(--bp-text);font-weight:600}
.value{color:var(--bp-muted);font:600 13px var(--bp-mono)}
.ranking{min-height:100px}
.pack-group-title{
  color:var(--bp-faint);font:600 11px/1.5 var(--bp-mono);
  letter-spacing:.03em;text-transform:lowercase;margin:1px 0 10px;
}
.pack-pick-grid{gap:8px}
.pack-pick{
  background:#0c0d10;color:var(--bp-text);
  border:1px solid var(--bp-line);border-radius:4px;
  transition:border-color .16s,background .16s,transform .16s;
}
.pack-pick:hover{background:#151517;border-color:#84724b;transform:translateY(-2px)}
.pack-pick[aria-pressed=true]{background:#1b1913;border-color:var(--bp-accent);box-shadow:inset 0 0 0 1px #ffd46529}
.pack-pick[aria-pressed=true]::after{
  content:'✓';right:7px;top:7px;background:var(--bp-accent);color:#151515;
  border-radius:3px;width:19px;height:19px;font:700 12px/19px var(--bp-mono);
}
.pack-pick b{font:600 12px/1.35 var(--bp-mono);letter-spacing:-.02em}
.pack-pick .pack-cost,.pack-pick[aria-pressed=true] .pack-cost{color:var(--bp-faint);font:11px/1.4 var(--bp-mono)}
.pack-pick[aria-pressed=true] .pack-cost{color:var(--bp-accent)}
/* Official Livarium booster illustrations are deliberately left untouched. */
.manual-estimate{color:var(--bp-muted);font:12px/1.5 var(--bp-mono)}
.manual-estimate b{color:var(--bp-accent);font:650 22px var(--bp-mono)}
#view-boost .stat-grid{margin:11px 0}
#view-boost .stat{padding:12px 14px}
#view-boost .section{padding:15px 17px;margin:13px 0}
#view-boost .pack-pick{padding:9px 5px 10px;gap:7px}
#view-boost .pack-area+.pack-area{margin-top:19px}
#view-boost .manual-bar{margin-top:15px}
#view-boost .manual-actions{margin-top:11px}
.notice{background:#18160e;border-left:2px solid var(--bp-accent);border-radius:0;padding:12px;color:var(--bp-muted)}
.bar{height:3px;border:0;border-radius:0;background:#28282b;margin:14px 0}
.fill{border-radius:0;background:var(--bp-accent)}
.status{font:12px/1.65 var(--bp-mono);color:var(--bp-muted)}
.log{
  max-height:350px;background:#07080a;border:1px solid #202127;
  border-radius:4px;padding:12px 15px;
  color:#c8c8cf;font:12px/1.85 var(--bp-mono);
}
.log-item{border-bottom:1px solid #24252a;padding:11px 0}
.log-meta{color:var(--bp-accent);font-weight:600}
.log-bilan{color:#a7aab2}
.log-card{padding:1px 0 1px 7px}
.log-card-name{color:#e1e2e4}
.log-card-rarity{color:#838690}
.log-normal{color:var(--bp-faint)}
.log-separator{color:#46464d}
.log-summary{
  background:#14120d;border:1px solid #5b4b2a;
  border-radius:3px;padding:10px 13px;margin-bottom:12px;
}
.log-summary .log-meta{color:var(--bp-accent);font:600 12px/1.5 var(--bp-mono)}
.log-info{color:#848791}
.journal{gap:10px}
.journal-entry{
  --bp-entry-fill:linear-gradient(90deg,#121316,#0b0c0f);
  --bp-entry-border:linear-gradient(90deg,#3b3d42,#23252a);
  --bp-glow:transparent;
  border-width:1px;border-radius:4px;padding:14px 15px;box-shadow:none;
}
.journal-entry.tier-c{--bp-entry-border:linear-gradient(90deg,#777c80,#28292d)}
.journal-entry.tier-u{--bp-entry-border:linear-gradient(90deg,#66ae7b,#28292d)}
.journal-entry.tier-r{--bp-entry-border:linear-gradient(90deg,#629bd4,#28292d)}
.journal-entry.tier-e{--bp-entry-border:linear-gradient(90deg,#aa82d2,#28292d)}
.journal-entry.tier-l{--bp-entry-border:linear-gradient(90deg,#d9af5d,#28292d)}
.journal-entry.tier-m{--bp-entry-border:linear-gradient(90deg,#e77f79,#28292d)}
.journal-entry.is-highlighted{box-shadow:none}
.journal-entry.has-secret:not(.is-highlighted){--bp-entry-border:linear-gradient(90deg,#d1ae64,#2c2d31);box-shadow:none}
.journal-entry.fx-black{--bp-entry-fill:linear-gradient(95deg,#18191e,#0b0c0e)}
.journal-entry.fx-shiny:not(.fx-black){--bp-entry-fill:linear-gradient(95deg,#1c1b20,#0b0c0e)}
.journal-entry.fx-black::before,.journal-entry.fx-shiny::after{display:none}
.journal-entry b{color:var(--bp-text)}
.journal-entry .journal-summary{color:var(--bp-muted)}
.journal-entry .journal-card{border-top-color:var(--bp-line);color:#bfc1c8}
.journal-entry .journal-card strong{color:#dedee1}
.journal-entry .journal-card.new{color:#a2d9b4}
.journal-new-mark{border-radius:3px;background:#332912;color:var(--bp-accent);font:650 10px/1.5 var(--bp-mono);padding:2px 6px}
.journal-effect-tags{gap:5px}
.journal-effect-tag{
  background:#18191c;color:#b8bbc4;border-color:#3a3b41;
  border-radius:3px;padding:3px 7px;font:600 10px/1.4 var(--bp-mono);
  letter-spacing:0;text-shadow:none;box-shadow:none;
}
.journal-effect-tag.type-black,.journal-effect-tag.tag-variant-black{background:#202025;color:#d4be89;border-color:#686050;text-shadow:none}
.journal-effect-tag.type-shiny,.journal-effect-tag.tag-variant-shiny:not(.tag-variant-black){background:#161f21;color:#99d7db;border-color:#447a82;text-shadow:none}
.journal-effect-tag.type-species{background:#14231b;color:#99d1a8;border-color:#3f6650}
.journal-effect-tag.type-secret{background:#241d12;color:#ffd465;border-color:#8f7440}
.journal-effect-tag.type-rarity-c{background:#1b1d1f}
.journal-effect-tag.type-rarity-u{background:#152019}
.journal-effect-tag.type-rarity-r{background:#131c25}
.journal-effect-tag.type-rarity-e{background:#20182b}
.journal-effect-tag.type-rarity-l{background:#261d11}
.journal-effect-tag.type-rarity-m{background:#28191c;box-shadow:none}
.journal-effect-tag.tag-variant-shiny.tag-variant-black{box-shadow:none}
.history-stat{background:#121315;border-color:var(--bp-line);border-radius:3px;color:var(--bp-muted)}
.star-button{background:#151518;color:var(--bp-accent);border-color:#4e442c;border-radius:4px;font:600 11px var(--bp-mono)}
.star-button[aria-pressed=true]{background:var(--bp-accent);color:#181714;border-color:var(--bp-accent);box-shadow:none}
.favorite-meta{color:var(--bp-accent)}
.opt-row{border-bottom:1px solid var(--bp-line)}
.opt-row.best{background:#17160e;border-left:2px solid var(--bp-accent);border-radius:0}
.meter{height:4px;background:#242529;border-radius:0}
.meter div{background:var(--bp-accent);border-radius:0}
.prob{font:600 12px var(--bp-mono);color:var(--bp-accent)}
.count{color:var(--bp-faint);font:11px var(--bp-mono)}
.tag{background:#2b2616;color:var(--bp-accent);border-radius:3px;font:11px var(--bp-mono)}
.opt-toggle input{accent-color:var(--bp-accent)}
.opt-gold-choice{
  background:#111215;border:1px solid var(--bp-line-strong);border-radius:4px;
  color:var(--bp-muted);font-weight:500;
}
.opt-gold-choice small{color:var(--bp-faint)}
.opt-estimate,.opt-suggestion{color:var(--bp-muted);font:12px/1.65 var(--bp-mono)}
.footer{
  background:var(--bp-bg);color:var(--bp-faint);
  border-top:1px solid var(--bp-line);font:11px/1.55 var(--bp-mono);
  padding:12px 30px;
}

/* Variantes d'ouverture : les effets visuels d'avant restent actifs dans le
   nouveau skin noir/or. On ne colore que les boosters avec une vraie nouveauté.
   La rareté la plus élevée des NOUVELLES cartes est déjà définie par openingStyle(). */
.journal-entry.is-highlighted{border-width:2px;box-shadow:0 0 23px var(--bp-glow),0 7px 22px rgba(0,0,0,.32)}
.journal-entry.tier-c{--bp-entry-border:linear-gradient(125deg,#d0d5d4,#7e9290 32%,#4c6461 64%,#d0d5d4);--bp-glow:rgba(153,177,170,.20)}
.journal-entry.tier-u{--bp-entry-border:linear-gradient(125deg,#bcf1a0,#59b97c 32%,#27764d 65%,#aeeaaa);--bp-glow:rgba(72,174,103,.23)}
.journal-entry.tier-r{--bp-entry-border:linear-gradient(125deg,#bcf0ff,#439ae5 30%,#245cb6 62%,#9ad8ff);--bp-glow:rgba(56,141,223,.29)}
.journal-entry.tier-e{--bp-entry-border:linear-gradient(125deg,#f6d4ff,#b368ed 26%,#6636ac 60%,#dfb1ff);--bp-glow:rgba(166,90,218,.31)}
.journal-entry.tier-l{--bp-entry-border:linear-gradient(125deg,#fff1ad,#e9b53d 26%,#ba8428 62%,#ffdd7d 84%,#e9b53d);--bp-glow:rgba(233,181,61,.28)}
.journal-entry.tier-m{--bp-entry-border:linear-gradient(125deg,#ffe4b9,#ff766b 24%,#c82f58 56%,#ffd166 83%,#ffa6a1);--bp-glow:rgba(247,92,109,.34)}
.journal-entry.has-secret:not(.is-highlighted){border-width:2px;--bp-entry-border:linear-gradient(120deg,#ffe9a0,#c49740,#ffe9a0);box-shadow:0 0 19px rgba(230,180,69,.20)}
.journal-entry.fx-black{--bp-entry-fill:radial-gradient(ellipse at 87% 14%,rgba(152,143,131,.20),transparent 42%),repeating-linear-gradient(128deg,rgba(255,230,161,.018) 0 2px,transparent 2px 13px),linear-gradient(125deg,#0b0c0e,#25262c 49%,#08090c)}
.journal-entry.fx-shiny:not(.fx-black){--bp-entry-fill:linear-gradient(112deg,rgba(255,159,187,.17),rgba(250,229,131,.16) 24%,rgba(132,231,204,.16) 46%,rgba(127,180,250,.16) 68%,rgba(203,149,244,.18)),linear-gradient(125deg,#15161a,#101318)}
.journal-entry.fx-black::before,.journal-entry.fx-shiny::after{display:block}
/* Le fond et les reflets restent liés à la meilleure carte nouvelle. */
.footer{display:flex;align-items:center;gap:15px;justify-content:space-between;flex-wrap:wrap}
.footer .footer-brand{white-space:nowrap;color:var(--bp-muted);font-weight:550}
.footer .bp-version{color:var(--bp-accent);font-weight:650}
.footer .footer-website{color:var(--bp-accent);text-decoration:none;border-bottom:1px solid #ffd46565;white-space:nowrap;transition:color .18s,border-color .18s}
.footer .footer-website:hover{color:#ffe8a6;border-bottom-color:#ffe8a6}
.footer .footer-website[aria-disabled=true]{color:var(--bp-faint);border:0;cursor:default}
.footer #updated{margin-left:auto;text-align:right}
@media (max-width:520px){.footer .footer-brand{display:inline}.footer #updated{width:100%;margin-left:0;text-align:left;font-size:10px}}
@media (max-width:740px){
  .shell{height:min(97dvh,1000px);border-radius:5px}
  .head{padding:13px 17px}
  .head-actions .pill{display:none}
  h1{font-size:26px}
  .symbol{font-size:31px}
  .tabs{padding:0 8px}
  .tab{padding:14px 12px;font-size:15px}
  .content{padding:18px 15px}
  .stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stat:nth-child(2){border-right:0}
  .stat:nth-child(-n+2){border-bottom:1px solid var(--bp-line)}
  .opt-row{grid-template-columns:90px 1fr 70px;gap:6px}
  .opt-row .count{display:none}
  .footer{padding:10px 15px}
}
@media (max-width:520px){
  .head{padding:11px 12px}
  .content{padding:16px 12px}
  h2{font-size:25px}
  .section,#view-boost .section,#view-opt .opt-panel,.opt-probabilities{padding:12px;margin:11px 0}
  .pack-pick-grid,.pack-pick-grid.free{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tabs{padding:0 5px}
  .tab{padding:13px 12px;font-size:14px}
  .footer .footer-brand{display:inline}
  .log{font-size:11px;padding:9px}
}
@media (prefers-reduced-motion:reduce){.shell,.view:not([hidden]){animation:none}}

/* BLACKPILOT_RANK_DELTA_CSS_START */
#view-rank .line{grid-template-columns:minmax(74px,104px) minmax(0,1fr) minmax(112px,170px)}
#view-rank .pos,#view-rank .value{display:grid;align-items:center;white-space:nowrap;min-width:0;font-variant-numeric:tabular-nums}
#view-rank .pos{grid-template-columns:42px 18px;justify-content:center;column-gap:4px}
#view-rank .value{grid-template-columns:34px minmax(58px,1fr);justify-content:end;column-gap:8px}
#view-rank .bp-rank-pos-main,#view-rank .bp-rank-value-main{display:block;min-width:0}
#view-rank .bp-rank-pos-main{text-align:right}
#view-rank .bp-rank-value-main{text-align:right}
#view-rank .bp-rank-pos-delta,#view-rank .bp-rank-value-delta{display:flex;align-items:center;justify-content:flex-start;min-width:0}
#view-rank .bp-rank-value-delta{justify-content:flex-end}
#view-rank .bp-rank-delta{font-size:11px;line-height:1.35;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
#view-rank .bp-rank-delta.up{color:#86e5a5}
#view-rank .bp-rank-delta.down{color:#ff929a}
@media(max-width:540px){
  #view-rank .line{grid-template-columns:69px minmax(0,1fr) 116px;gap:6px;padding:8px 3px}
  #view-rank .pos{grid-template-columns:38px 16px;column-gap:3px}
  #view-rank .value{grid-template-columns:30px minmax(52px,1fr);column-gap:6px}
  #view-rank .bp-rank-delta{font-size:10px}
}
/* BLACKPILOT_RANK_DELTA_CSS_END */
    </style>
    <section class="shell" role="dialog" aria-modal="true" aria-label="Livarium BlackPilot">
      <header class="head">
        <div class="mark"><div class="symbol" aria-hidden="true">*</div><div><h1>blackpilot</h1><div class="eyebrow">livarium / addon</div></div></div>
        <div class="head-actions"><span class="pill" id="connection">Connexion…</span><button class="close" id="close" title="Fermer">×</button></div>
      </header>
      <nav class="tabs" aria-label="Sections">
        <button class="tab" data-tab="rank" aria-selected="true">classement</button>
        <button class="tab" data-tab="boost" aria-selected="false">boosters</button>
        <button class="tab" data-tab="opt" aria-selected="false">optimisation</button>
        <button class="tab" data-tab="journal" aria-selected="false">historique</button>
        <button class="tab" data-tab="favs" aria-selected="false">favoris <span id="fav-count">0</span></button>
      </nav>
      <div class="content">
        <section class="view" id="view-rank"><div class="row between"><div><h2>classement</h2><p class="subtitle">Les 50 meilleurs joueurs, plus ta position.</p></div><button class="button secondary" id="rank-refresh">↻ Actualiser</button></div><div id="metrics" class="chips"></div><div id="rank-status" class="status"></div><div id="rank-list" class="section ranking"></div></section>
        <section class="view" id="view-boost" hidden>
          <div class="row between"><h2>boosters</h2><button class="button secondary" id="boost-refresh">↻ Actualiser</button></div>
          <div id="stats-boost" class="stat-grid"></div>
          <div class="section" style="margin-bottom:0">
            <div id="pack-choice" aria-label="Sélection des boosters">
              <div class="pack-area"><div class="pack-group-title">Charges gratuites</div><div class="pack-pick-grid free" id="pack-free-grid"></div></div>
              <div class="pack-area"><div class="pack-group-title">Légende · 40 graines / offert si jeton</div><div class="pack-pick-grid" id="pack-gold-grid"></div></div>
            </div>
            <div class="manual-bar">
              <div class="manual-estimate" aria-live="polite"><b id="estimate">—</b><span id="estimate-detail">Sélectionne un booster</span></div>
              <div class="field"><label for="count">Quantité</label><input id="count" type="number" min="1" max="1000" step="1" placeholder="Auto" value=""/></div>
              <div class="field"><label for="delay">Délai (s)</label><input id="delay" type="number" value="0.6" min="0" max="1" step="0.1"/></div>
            </div>
            <div class="manual-actions"><button id="open-many" class="button secondary">Ouvrir</button><button id="open-all" class="button">Tout ouvrir</button></div>
          </div>
        </section>
        <section class="view" id="view-opt" hidden>
          <div class="row between"><h2>optimisation</h2><button class="button secondary" id="opt-refresh">↻ Actualiser</button></div>
          <div id="stats-opt" hidden></div>
          <div class="section opt-panel">
            <div class="opt-fields">
              <div class="field"><label for="opt-goal">Maximiser</label><select id="opt-goal"><option value="black">Nouvelles black</option><option value="shiny">Nouvelles brillantes</option><option value="species">Nouvelles espèces</option></select></div>
              <div class="field"><label for="opt-count">Quantité</label><input id="opt-count" type="number" min="1" max="1000" step="1" value="" placeholder="Auto"/></div>
              <label class="opt-toggle opt-gold-choice" for="opt-gold"><input type="checkbox" id="opt-gold"/> Utiliser les graines <small>Légende · 40 / booster</small></label>
              <div class="field"><label for="opt-delay">Délai (s)</label><input id="opt-delay" type="number" min="0" max="1" step="0.1" value="0.6"/></div>
              <button class="button opt-start" id="start-opt">Tout ouvrir</button>
            </div>
            <div id="opt-estimate" class="opt-estimate" aria-live="polite">—</div>
          </div>
          <div class="section opt-probabilities">
            <h3 id="opt-prob-title">Probabilités · nouvelle black card</h3>
            <div id="odds"></div>
            <div class="opt-suggestion" id="recommend"></div>
          </div>
        </section>
        <section class="view" id="view-journal" hidden>
          <div class="row between"><div><h2>historique</h2><p class="subtitle">Chaque booster et ses 5 cartes. Rejoue l’animation quand tu veux, sans nouvelle requête.</p></div><div class="row"><button id="export-journal" class="button secondary">Exporter JSON</button><button id="clear-journal" class="button danger">Effacer l’historique</button></div></div>
          <div class="row" id="journal-stats" style="margin:15px 0"></div><div class="journal" id="journal"></div>
          <p class="subtitle" style="margin-top:13px">Historique conservé pour cet onglet (jusqu’aux 200 dernières ouvertures). Rejeu via les animations originales du site, sans nouveau tirage.</p>
        </section>
        <section class="view" id="view-favs" hidden>
          <div class="row between"><div><h2>favoris</h2><p class="subtitle">Épinglées dans le stockage local du navigateur. Elles restent ici après la fermeture de Chrome, même si tu effaces le journal temporaire.</p></div><button id="export-favs" class="button secondary">Exporter mes favoris (JSON)</button></div>
          <div id="fav-status" class="status"></div>
          <div class="row" id="fav-stats" style="margin:15px 0"></div>
          <div class="journal" id="fav-list"></div>
          <p class="subtitle" style="margin-top:14px">Les favoris sont sauvegardés dans le <code>localStorage</code> de livarium.fr. Ils disparaîtront si tu effaces les données de ce site ou utilises une navigation privée. Pense à exporter tes favoris pour les sauvegarder ailleurs.</p>
        </section>
        <section id="opening-activity" class="section hidden" style="margin-top:8px"><div class="row between"><h3 style="margin:0">Activité des ouvertures</h3><button class="button danger" id="stop" hidden>Arrêter après cette requête</button></div><div class="bar"><div class="fill" id="progress"></div></div><div class="status" id="activity">Aucune opération en cours.</div><div class="log" id="log">Les résultats des ouvertures apparaîtront ici.</div></section>
      </div>
      <footer class="footer"><span class="footer-brand">blackpilot <strong class="bp-version">v${VERSION}</strong></span><a id="bp-website" class="footer-website" target="_blank" rel="noopener noreferrer" title="Ouvrir le site BlackPilot pour installer les mises à jour">site / mises à jour ↗</a><span id="updated">Données serveur : non chargées</span></footer>
    </section>
  `;
  document.body.appendChild(host);
  // BLACKPILOT_THEMES_START — independent, local-only appearance module.
  (() => {
// Shared decorative renderer: no game API, no clicks, no per-frame DOM changes.
function createAmbient(canvas, getSettings, shouldPause=()=>false, getQuality=()=>({fps:30,dpr:1.5,density:120,glow:8})){
  const ctx=canvas.getContext('2d'); if(!ctx)return {destroy(){},wake(){}};
  let raf=0,last=0,particles=[],signature='',dead=false,sleeping=true;
  const kinds=['snow','bubbles','fireflies','embers','leaves','pollen','stars','rain','aurora','lightning','sakura','frost','storm'];
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const random=(a,b)=>a+Math.random()*(b-a);
  function spawn(kind){return {kind,x:Math.random(),y:Math.random(),r:random(1,4),v:random(.035,.13),phase:random(0,Math.PI*2),angle:random(0,6.28)};}
  function frame(t){
    raf=0;if(dead)return;
    const s=getSettings(),quality=getQuality(),enabled=s.effects.filter(k=>kinds.includes(k));
    function sleep(){if(!sleeping){canvas.width=1;canvas.height=1;sleeping=true;}last=0;}
    if(!canvas.isConnected||document.hidden||shouldPause()||!enabled.length||motion.matches){sleep();return;}
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h){sleep();return;}
    const interval=1000/quality.fps;
    if(last&&t-last<interval-2){raf=requestAnimationFrame(frame);return;}
    sleeping=false;
    const density=Math.min(s.density,quality.density),dpr=Math.min(devicePixelRatio||1,quality.dpr),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const dt=last?Math.min((t-last)/1000,.12):0;last=t;
    const active=enabled.filter(k=>!['aurora','lightning','frost','storm'].includes(k)),key=active.join(',')+':'+density;
    if(signature!==key){particles=[];signature=key;for(let i=0;active.length&&i<density;i++)particles.push(spawn(active[i%active.length]));}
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
      const n=Math.min(48,Math.round(density*.36));ctx.strokeStyle='#d8f4ff';ctx.lineWidth=.85;
      for(let i=0;i<n;i++){const side=i%4,u=rnd(),len=(8+rnd()*23)*scale;ctx.save();ctx.translate(side===0?0:side===1?w:u*w,side===2?0:side===3?h:u*h);ctx.rotate([0,Math.PI,Math.PI/2,-Math.PI/2][side]+(rnd()-.5)*.8);ctx.globalAlpha=a*(.25+.3*rnd());ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(len,0);for(const q of [.32,.58,.82]){ctx.moveTo(len*q,0);ctx.lineTo(len*q-len*.21,-len*.24);ctx.moveTo(len*q,0);ctx.lineTo(len*q-len*.21,len*.24);}ctx.stroke();ctx.restore();}
      ctx.restore();
    }
    if(enabled.includes('storm')){
      // A slowly fading, local lightning bolt; no full-screen flash or strobe.
      const period=8/Math.min(spd,1.5),seconds=t/1000,cycle=seconds%period;
      if(cycle<1.15){let seed=(Math.floor(seconds/period)+1)*9719;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};const start=w*(.12+rnd()*.76),length=h*(.26+rnd()*.30);let x=start,y=-5;const pts=[[x,y]];for(let i=1;i<=9;i++){x+=(rnd()-.5)*Math.min(w*.1,64)*scale;y=length*i/9;pts.push([x,y]);}ctx.save();ctx.globalAlpha=a*.72*Math.min(1,cycle/.12)*Math.max(0,1-cycle/1.15);ctx.strokeStyle='#c9d9ff';ctx.lineWidth=1.6*scale;ctx.shadowColor='#9faaff';ctx.shadowBlur=Math.min(15,quality.glow)*scale;ctx.beginPath();pts.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.stroke();for(const i of [3,6]){const [px,py]=pts[i];ctx.lineWidth=.8*scale;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+(i===3?-1:1)*28*scale,py+length*.09);ctx.lineTo(px+(i===3?-1:1)*19*scale,py+length*.19);ctx.stroke();}ctx.restore();}
    }
    for(const p of particles){const k=p.kind,up=['bubbles','embers'].includes(k),float=['fireflies','pollen','stars'].includes(k);p.y+=dt*spd*p.v*(float?.13:up?-1:k==='rain'?5:k==='sakura'?.62:1);p.x+=dt*spd*Math.sin(t*.001+p.phase)*(k==='rain'?.015:k==='sakura'?.046:.012);if(p.y>1.08)p.y=-.08;if(p.y<-.08)p.y=1.08;if(p.x>1.05)p.x=-.05;if(p.x<-.05)p.x=1.05;
      const x=p.x*w,y=p.y*h,r=p.r*scale;ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;
      if(k==='bubbles'){ctx.strokeStyle='#b9eaff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,r*2.2,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#b9eaff20';ctx.fill();ctx.fillStyle='#ffffffaa';ctx.beginPath();ctx.arc(-r*.7,-r*.8,r*.45,0,7);ctx.fill();}
      else if(k==='leaves'){ctx.rotate(p.angle+t*.0008*spd);ctx.fillStyle=['#a6cb69','#d99946','#a75b2b'][Math.floor(p.phase)%3];ctx.beginPath();ctx.ellipse(0,0,r*2.4,r,0,0,7);ctx.fill();ctx.strokeStyle='#f6d79d99';ctx.beginPath();ctx.moveTo(-r*1.6,0);ctx.lineTo(r*1.6,0);ctx.stroke();}
      else if(k==='sakura'){ctx.rotate(p.angle+Math.sin(t*.001*spd+p.phase)*.8);ctx.scale(.6+.4*Math.abs(Math.sin(t*.0009*spd+p.phase)),1);ctx.fillStyle=['#ffd3e4','#f4a8c9','#ffedf5'][Math.floor(p.phase)%3];ctx.beginPath();ctx.moveTo(0,r*2);ctx.bezierCurveTo(-r*2,-r*.1,-r*1.6,-r*2,0,-r*1.15);ctx.bezierCurveTo(r*1.6,-r*2,r*2,-r*.1,0,r*2);ctx.fill();ctx.strokeStyle='#bd658d66';ctx.lineWidth=.6;ctx.stroke();}
      else if(k==='rain'){ctx.strokeStyle='#9fc5e4';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-2,8+r*3);ctx.stroke();}
      else if(k==='snow'){ctx.fillStyle='#effaff';ctx.beginPath();ctx.arc(0,0,r*.75,0,7);ctx.fill();}
      else{ctx.globalAlpha=a*(.25+.75*Math.abs(Math.sin(t*.0015*spd+p.phase)));ctx.shadowColor=k==='embers'?'#ff7b32':k==='stars'?'#e4f2ff':'#eaff91';ctx.shadowBlur=Math.min(10,quality.glow)*scale;ctx.fillStyle=k==='embers'?'#ff9b40':k==='stars'?'#e4f2ff':k==='pollen'?'#f8d66b':'#eaff91';ctx.beginPath();ctx.arc(0,0,r*.6,0,7);ctx.fill();}ctx.restore();}
    raf=requestAnimationFrame(frame);
  }
  function wake(){if(!dead&&!raf)raf=requestAnimationFrame(frame);}
  const resize=new ResizeObserver(wake);resize.observe(canvas);
  document.addEventListener('visibilitychange',wake);motion.addEventListener?.('change',wake);
  // Wake when an inactive preview becomes visible or a booster dialog closes.
  const poll=setInterval(wake,500);wake();
  return {wake,destroy(){dead=true;cancelAnimationFrame(raf);clearInterval(poll);resize.disconnect();document.removeEventListener('visibilitychange',wake);motion.removeEventListener?.('change',wake);ctx.clearRect(0,0,canvas.width,canvas.height);}};
}
// Local rendering quality: no changes to the game state or native FX engine.
function performanceQuality(mode,album=false){
  if(mode==='full')return {fps:60,dpr:2,density:120,glow:15};
  if(mode==='eco')return {fps:20,dpr:1,density:30,glow:0};
  return album?{fps:24,dpr:1,density:50,glow:4}:{fps:30,dpr:1.5,density:90,glow:8};
}
function createAlbumOptimizer(){
  const attr='data-bp-visible-card',modeAttr='data-bp-render-mode';
  const sheet=document.createElement('style');sheet.id='blackpilot-performance-style';
  sheet.textContent=`
#view-album[${modeAttr}="auto"] .slot:not([${attr}]):not(:focus-within),
#view-album[${modeAttr}="auto"] .slot:not([${attr}]):not(:focus-within) *,
#view-album[${modeAttr}="auto"] .slot:not([${attr}]):not(:focus-within)::before,
#view-album[${modeAttr}="auto"] .slot:not([${attr}]):not(:focus-within)::after,
#view-album[${modeAttr}="auto"] .slot:not([${attr}]):not(:focus-within) *::before,
#view-album[${modeAttr}="auto"] .slot:not([${attr}]):not(:focus-within) *::after,
#view-album[${modeAttr}="eco"] .slot:not(:hover):not(:focus-within),
#view-album[${modeAttr}="eco"] .slot:not(:hover):not(:focus-within) *,
#view-album[${modeAttr}="eco"] .slot:not(:hover):not(:focus-within)::before,
#view-album[${modeAttr}="eco"] .slot:not(:hover):not(:focus-within)::after,
#view-album[${modeAttr}="eco"] .slot:not(:hover):not(:focus-within) *::before,
#view-album[${modeAttr}="eco"] .slot:not(:hover):not(:focus-within) *::after{animation-play-state:paused!important;will-change:auto!important}
`;
  document.head.append(sheet);
  let album=null,mode='auto',pending=0,disposed=false;
  const slots=new Set();
  const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries)if(slots.has(entry.target))entry.target.toggleAttribute(attr,entry.isIntersecting);
  },{rootMargin:'80px'}):null;
  function scan(){
    if(pending)cancelAnimationFrame(pending);pending=0;if(disposed)return;
    const next=document.getElementById('view-album');
    if(album!==next){album?.removeAttribute(modeAttr);for(const slot of slots){io?.unobserve(slot);slot.removeAttribute(attr);}slots.clear();album=next;}
    if(!album)return;
    // Without IntersectionObserver leave native animations unchanged in auto.
    album.setAttribute(modeAttr,mode==='auto'&&!io?'full':mode);
    for(const slot of slots)if(!album.contains(slot)||mode!=='auto'){io?.unobserve(slot);slot.removeAttribute(attr);slots.delete(slot);}
    if(mode==='auto'&&io)for(const slot of album.querySelectorAll('.slot'))if(!slots.has(slot)){slots.add(slot);io.observe(slot);}
  }
  function schedule(){if(!pending&&!disposed)pending=requestAnimationFrame(scan);}
  const observer=new MutationObserver(records=>{if(records.some(r=>{
    if(r.type==='attributes')return r.target===album;
    return r.target===album||album?.contains(r.target)&&!r.target.closest?.('.slot')||(!album||!album.isConnected);
  }))schedule();});
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
  function setMode(value){mode=value;scan();}
  scan();
  return {setMode,destroy(){disposed=true;cancelAnimationFrame(pending);observer.disconnect();io?.disconnect();for(const slot of slots)slot.removeAttribute(attr);slots.clear();album?.removeAttribute(modeAttr);sheet.remove();}};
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
        <div class="bp-live-main"><div class="bp-live-header"><div class="bp-live-stats"><div><b>848 / 851</b><small>Espèces</small><i class="bp-live-progress"></i></div><div><b>3 / 10</b><small>Boosters</small><i class="bp-live-progress short"></i></div><div><b>3473</b><small>Boosters ouverts</small></div><div><b>32</b><small>Graines</small></div><div><b>11</b><small>ADN récolté</small></div></div></div>
        <div class="bp-live-body"><section class="bp-live-panel"><h4>Choisis ton booster</h4><p>Chaque booster contient 5 cartes. La rareté de chaque carte suit le statut de l’espèce sur la Liste rouge de l’UICN.</p><div class="bp-live-packs"><div><img class="bp-live-pack" src="data:image/webp;base64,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" alt="Biome"><b>Biome</b><small>350 animaux</small></div><div><img class="bp-live-pack" src="data:image/webp;base64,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" alt="Hexapoda"><b>Hexapoda</b><small>250 insectes</small></div><div><img class="bp-live-pack" src="data:image/webp;base64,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" alt="Extincta"><b>Extincta</b><small>251 espèces disparues</small></div></div><div class="bp-live-bottom"><i class="bp-live-legend-art">♧</i><div><b>Booster Légende</b><small>1 Épique ou mieux garantie.</small></div><span class="bp-live-button">Il te manque 8 graines</span></div></section>
        <section class="bp-live-badges"><h4>Mes badges</h4><div class="bp-live-badge-grid"><div class="bp-live-badge-tile"><img src="data:image/webp;base64,UklGRiwEAABXRUJQVlA4ICAEAACwEACdASo8ADwAPlUmj0YjoiEhJhVbsHAKiUAWI+XxJOoHJQ5sfEljDec326YbOAb13ADSxTQ/IT9O+jJ1lvRjD8cGgaLchVOD0R1/HuRkV0dVmPzGwt1trBYxuEu5ViVQDL+KM9+D+R+TdJYb3CNgyLWMjQQOBYQ5IiWK022K2aq1TptW2yOA8pU5k8AAAP792sr00tQUMJ4p2Oep1nTL80FHTIS3XhjSJkwaOJ4ECLWOJ8SED1FAKSoKIjvC62PDDeIWltXCEvU78By9JQBIcJsXtv5qrvyXSGH6IksKPVPIIgYJ5AJuz46UDxietnJFnkHysW7DwmCEspSDsNlzWPAXXEKnhEO4EVSyKUvqPa5uZIXa15Wrh54iib24zWZHuU8TOja/xVHq+RCz9GC0QI539Q2rvpnfv8uCDBDjN04yUErWQDee6ePbPv4it8WSqu+te8lwDXZNyU4fBPRNFQJAxmr0lMhzFpYWFiRLkpnacKkr3MhuRUBczFaFzt83XW6QvqpS3b02IheMbG4waOfzgy82pjqW4cLAkalPoc9ByYIuTp5BG3zyqf9sOR+ozk/oxXkwqVTCuklBUkn26QL/A4Fxelz4YKhlr1UiilT6qLOh3l7akHSLASx8kgnu4f9sjx7gRt+6/fH1pfbFXcLSJT4Zkox0frM1s5DbYwt0CL5u0Cr+MoDaio7qc/qmXtGFCIABvVRcLuv4hnH+TJVOU//ramI0iOVSUci3h90c+DFb/7NaplJN6S3ndaxxr8UejTB9PfcbqTclwgp6rVOM709CL9HdbblGe1zfS8K90dWWhdBGP3wDubAQ/4/7OVZBAc/of1t2yH7Jqt5PgSXlltXevKMa0yzPWsiAZgAqaEoXT9j+Oml8k48DOo8W+7/vh9glKmzd+r2ceJGn0LYv+XKaRGTHn/769/8PP8Z6Q74N1P8HN7NR9TvEu3vC16HIyQ702/+me/9tOdL4DT7qY+luS/zD/wlFNY06uOlA8U1ru3bCD/zZFzy5fs6c++/rC76L0Iqlr4hWXngDXZpIR3HcBK6054XijKk7BZ8l6kVe/GndSsxbx4Z2yyrIgQWeq4KX7ABo09DJSHwkT84+chJ/A1lH2t9Zhi+glh1r3yU0Yio8mc4ii+YT9LTnl6mkVQolYp+AVDOJR6kA3HJrYoPs4Fau49LKKbVAtWY1yg026kJqJ45T12eZoZgnf8VR8ZwxA9HZvf68Ik0PO4pkkF+xkkJQkno4XvCqQ3TLkuat8KPRSIq1PrW3BbWDD48zIFoKr1GoLTBDky3GF9bukpn8gEoR70vvoxvWQ7h31Vgmi+4QndB6EBQUZfvw/FDTQ8HxEsI6vKg+oGZmEhXg5QxAOeLgT0ZQJ0na9aRBvaahJro4lgKWuLsAAAA=" alt=""><b>Forêt</b></div><div class="bp-live-badge-tile"><img src="data:image/webp;base64,UklGRtQEAABXRUJQVlA4IMgEAADQFACdASo8ADwAPlUijUQjoiEYCgb8OAVEtgBOmXs+4kJ1f+1+QDqVkLQnNujzwHSAf5LqOd5s8gCsjtQyptfffb4F6SaZ75G/q32DP1q/2vrSet30Iv2xVC17ISmj8k8h3RRlJhLKNJe0n/dHxkOloQdCsXr3MftcAIbv3dLb8SJjYcsb0SYGJ4uh+RIYM7b6Df0W5md0Gi+0uWq0Wy98z86958akjj6Hy2P0vfZAAP7+zMeEfsLKPPHuCZCxzGhBhty5WUGSHdSdE7pHkTgQUO5W7pVJ5rd1Gn3gb2Wd+e7Dfcc/R9N1q7Et/FOcWub+bMgk8XidwMmP11vgecfntHd35jBYWEWHOLP2hD7iF5qDHVymJiXjWt9a5SHSnr9rFK3KEoFw+5/0odKWfPyPnI+bskZlS3riTA0xEgvJiG5Z/9Fws3ta77H1P/HAa3U6hm3jB1dfzd6U1fpgKAl+ntQtIv3d4w5XnaWCNzDRIZRszI0eipwKf4W89F16pXph5+sYVaAxa2SlI/CRt29weIRPkN1CzFVnOzxKzxrB26MhM0BvEwZ/n66h813IVyqcfsbp+XIwM8l1itkx5hkOeMqu8wEXfrPUnKGI8eLVWd0NAcUl+egy3bLgVHNKoeBpSBHc0DU6zgVhbdIaymkeJe7S+/HZcf9iD3/pEsV+uft9Z2+wW74/zmglLUWNVlb7gkF2PdO3Qa7lr83WFFGZBuxev7AnDIEWrA/Yxy0Ryp0dAHOK/chj/xK1PtKJzesrI3iVF5ef21n/9af5cLUbD3Me/+w6dP/tPsfXpCTyrxq57iOjN3C/i6RVm3uH/wwTZ3+HMHpWZvL15JijP/mbr0H//eBryMLvKFEWKfx4M+Z0q/8UscntGRRoZWW5nmKvldbJc5K5ZzpeT34/KJP/ZrpzUjtELu2jQgB76WHjUdStOfpdHfjnYVyOjOmuvFaTgCEdEU4wmSW5Z+8Q9ocCJd79Cq6rf18b6dP4DM2cJzc+c5QSvFXB8YFn1upJ2EHUW3f0yLsH2hoUiw9nUULViPkVokFi381ltiyB6wzvVWzsLfv06P6f8ESJ000IBU8SxwZZPbK5AK7CXdJBedv5yzpetOiaYW2d1kTW83Jdam/i4KYyxjR0lhD9QU2zdNDS9VcqAA7QuSi8glE0asCrC9y0w37DFW5ilLQUF82oRAEXQ5WD8Un/RAx26Lcw0zQV6+ZUMgQkS+WdYDbInq1s18C25/YJHN5bDyb5nGN6L/yvzqLrtTQ5ZW7ZVyisKnn6I5GV31TMwI3dBUSo2MGlZj2ktTrh8tSy8xnZ0J6uPW0C5TkvJ/SvJX5bOr4g8mUETYEVVy1KvYa2EfZQVEbiwxGe8Edd7vuZTZmDinaw2iBC7Nmz36Iu9UqgZjjy2vgM33EwLWUJiIyHtnDNVGAiwRIr08YHpfUiu7mD3DiUK5Px/b1F3Um+iaZl2shSzTheZRdeeRoH/vSrHZkX7YRF0c7j0AQI2Qq4ulFbYUEqfI0hDT7iyQ91dSyqPjw+LC70dUFsyXHKi68Qln8ZzvLVMV5fv/tA0+HsPccozOumDcM3jDEK8abnb5hdjE/lk/p0A0UQ6i7wUWCCUpgf4qd7JW9OpBxIoAA=" alt=""><b>Océan</b></div><div class="bp-live-badge-tile"><img src="data:image/webp;base64,UklGRkwEAABXRUJQVlA4IEAEAACQEwCdASo8ADwAPlUkjkUjoiEUDAaoOAVEtgBOmYJdW+U80+qP17fDEAwu9uh5iv2Q9XXocuqc3n7yVayU1bqQHXfqfCLSWYtvRg0V/2foQNWa99EImuz95qcxPKVgjIswZEMc6b9xKk98t/ePQ7fhQgyUeHb2rq/ecVNcuI2ET1Sgqzgf+mew+Ib4gnhNrF7uV4hS4e2f8q/5X5sFqeoXgAQx4AAA/v9jmBQVXJCZrqvES4YwczbB5SjQ7BZy8+cJERaCfaHwbhMuTNZY16RG4FZnevmTPQRg4TNV1TU/zWuiWsv/gtNXqAniyf48/kJ1w92hLHRhHSDQBF7hxU9OmeNNHlHAUjx0M8EQNSTyiEkJG+3z5y/sXV5qa3wvNxOJ2pTQQG+Q9F1C/Zgtky1mIbv6nodwKyxa7tJnuLRJZZ+L+k25HhJHncVsT7292WKlCeckiYYdaqb/fv6khmgO6xvD8gP9r2Zy4G/M9lUDZQ/mciyYKJY+GuF7F6RGdS8XgjcQIkTL6AqOGsj9tdmchOqcqWi95vy+oDGyw+emBzN0s4ybESMSbUM1JRPFAaBFxq56L9BAt9S9Q7FWKs81SZvDXRvzHVmQZIB9y7bA8VKjT8Bn5tIR6Jb7+5nIZgaL+X6dquEsSv4EXQqXNs3TMfDjVNVN9WiAymQv4cdL1P/5uHZ237KS/kKp8Wc+qDpFNrMq1RmT+wW8MuPX+Y4dCJaAIMITH+o+GlU0PmVDGu8J/8+St93sweQUq3XxJeX8A854cVcVocSeY/nle4Ci7crVVV9Lzx7wbwl93x21oxIZfVxel+Q9D6/J61A3BWTIINujcFdSBTX/j3gbGwkwhUXHn6911bRxXKmR92K1jfY/stCt/qYuwgQxVHxVW4J9EGs/yGD8qrpp3A8q/35ACqPW7/qs+SPve3z2rIOKHcHfeA1M4nPoC+Jf9FVJozJQpBQtEft+PzyFnXTNYQYHi1f/mM8E/Q8lHmI48ek+3zInASQdO9//B5FFZkCxTAL1XoXq1E2ttu1KSqHwwOHn6tjWH0cVMFgJpFP+2RY04GgPBNaPU60XMwK+8fspeaWufTNmnFCxOOntK/eK8Vs85s49jZq29RPkCBM/DP3sxC0gtCRTjcJP6xSynVDIJYujC4B/oBu0PFCCNvI5AOxfxtGn+0HhY0I9GK6Cn8rjNEhqglyh96Xl4yMYFzget29Qb7d/7Y9cwnGPGdsLdArcfqLPGnwQfz9YJe6+s703DWj2r8gUdXAdm+bxqoiyh0ltNdOaUTtPoxWvsyFu5tQepQOYIjDDYylNu+cTboS0y+lipBNs8DEccUAy7xLZ6X9j6MNAZ3vA2JTfEHq4V7439mrok2fUbPJU0/gG2JdoxtONW7S1kIfswuNA8xHNv9fdDxzo01hllVUQo/T6XgAQecocbJrZ+q/TWzYbGAAAAA==" alt=""><b>Désert</b></div></div></section></div></div>
      </div><p class="subtitle">Aperçu représentatif des couleurs, avec les illustrations du jeu. Le rendu exact et le CSS avancé sont visibles via « Aperçu du jeu ».</p></div>
      <div class="section"><h3>Couleurs personnalisées</h3><div class="bp-theme-colors" id="bp-theme-colors"></div><p class="subtitle">Les couleurs s’appliquent en direct à l’interface. Les illustrations, dos et effets des cartes révélées, médaillons des badges et points de réintroduction restent protégés. Les fonds des tuiles suivent le thème.</p></div>
      <div class="section"><h3>Effets d’ambiance</h3><p class="subtitle">Combine plusieurs effets décoratifs. Ils ne modifient ni les cartes ni les achats du jeu. L’aperçu ci-dessus les montre en direct.</p><div id="bp-theme-effects"></div><label class="bp-fx-per-theme"><input type="checkbox" id="bp-theme-per-theme"> Associer les effets à chaque thème</label><p class="subtitle">Les animations respectent le réglage de réduction des mouvements du navigateur.</p></div>
      <div class="section"><h3>Performances</h3><label for="bp-theme-quality">Qualité des effets</label><select id="bp-theme-quality" style="width:100%;margin:8px 0;padding:9px"><option value="auto">Équilibré (recommandé)</option><option value="full">Qualité maximale</option><option value="eco">Économie · album allégé</option></select><p class="subtitle" id="bp-theme-quality-note"></p></div>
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
    // Native draw markup: renderReveal mounts #reveal inside #stage, with
    // button.flip.glow-b/glow-s/glow-e/... > .inner3d > .face.back/front.
    // Match it in CSS immediately, even before the debounced DOM scan runs.
    // Keep reveal actions, the surrounding page and other controls themeable.
    const drawRoots=[
      '#stage .reveal','#reveal','#stage .flip',
      '.pack-opening','.booster-opening','.opening-overlay','.opening-animation',
      '#jx-ov','.jx-ov','.jx-flap',
      '#sp-ov','#sp-flash','#sp-hint','#sp-title',
      '#qt-hint','#qt-flash','.qt-orbit','.qt-ring'
    ];
    const drawSelector=drawRoots.join(',');
    const protectedRoots=[`[${PROTECTED}]`,...drawRoots];
    const protectedSelector=protectedRoots.join(',');
    const protectedDescendants=protectedRoots.map(sel=>`${sel} *`).join(',');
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
    function opening(){if(!getEffects().pause)return false;const now=performance.now();if(now-openAt<250)return openValue;openAt=now;return openValue=[...document.querySelectorAll('#stage .reveal,#reveal,.pack-opening,.booster-opening,.opening-overlay,[data-opening="true"],.opening-animation')].some(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');}
    const QUALITY_KEY='blackpilot.render-quality.v1';
    let quality='auto';try{const v=localStorage.getItem(QUALITY_KEY);if(['auto','full','eco'].includes(v))quality=v;}catch(_){}
    const albumOptimizer=createAlbumOptimizer();
    const albumVisible=()=>{const el=document.getElementById('view-album');return !!el&&!el.hidden;};
    const performanceShell=root.querySelector('.shell');
    const panelVisible=()=>host.isConnected&&host.style.display!=='none'&&performanceShell.style.display!=='none';
    let previewVisible=typeof IntersectionObserver!=='function';
    const gameFX=createAmbient(gameCanvas,getEffects,()=>panelVisible()||opening()||(quality==='eco'&&albumVisible()),()=>performanceQuality(quality,albumVisible()));
    const demoFX=createAmbient(demoCanvas,getEffects,()=>!panelVisible()||view.hidden||!previewVisible,()=>performanceQuality(quality));
    const previewObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{previewVisible=entries[0]?.isIntersecting===true;demoFX.wake();}):null;
    previewObserver?.observe(demoCanvas);
    function syncQuality(){
      $t('quality').value=quality;albumOptimizer.setMode(quality);
      $t('quality-note').textContent=quality==='full'?'Effets à qualité maximale, sans pause CSS des cartes.':quality==='eco'?'Ambiance suspendue dans l’album ; animations CSS des cartes en pause sauf au survol ou au focus.':'Ambiance limitée à 24 images/s dans l’album (30 ailleurs), animations CSS hors écran suspendues.';
      try{localStorage.setItem(QUALITY_KEY,quality);}catch(_){}gameFX.wake();demoFX.wake();
    }
    $t('quality').onchange=e=>{quality=e.target.value;syncQuality();};syncQuality();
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
      for(const [el] of statFallback)if(!nodes.has(el)||el.closest(protectedSelector)){statFallback.delete(el);el.removeAttribute(STAT_ATTR);}
      if(discover)for(const el of nodes){
        if(el===host||el.shadowRoot||el.closest(protectedSelector)||el.matches('script,style,link,meta,button,a,input,select,textarea,option')||el.closest('button,a,input,select,textarea'))continue;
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
        if(!el.isConnected||el.closest(protectedSelector))continue;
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
      if(el.matches(drawSelector))return true;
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
      const roles=new Map(),add=(el,k)=>{if(el&&el!==document.documentElement&&el!==host&&!el.contains(host)&&!el.closest(protectedSelector))roles.set(el,k);};
      const leafs=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,div,span,p,strong,b,small,label,dt,a,button')].filter(e=>!e.closest(protectedSelector)&&(e.children.length===0||[...e.children].every(c=>c.matches('svg,img,i,icon'))));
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
      const roots=[...document.querySelectorAll(popupSelector)].filter(el=>!el.contains(host)&&!el.closest(protectedSelector)&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
      const candidates=new Set(document.querySelectorAll(controlSelector));
      for(const r of roots){candidates.add(r);for(const e of r.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,div,label,strong,b,small,a,li,button,input,select,textarea'))candidates.add(e);}
      const rules=[],seen=new Set();let id=0;
      for(const el of candidates){
        if(el.contains(host)||el.closest(protectedSelector)||!el.getClientRects().length||getComputedStyle(el).visibility==='hidden')continue;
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
    const GUARD=`:not(:where(${protectedSelector},${protectedDescendants}))`;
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
    function scheduleRefresh(){if(disposed||state.preset==='original')return;if(!timer)timer=setTimeout(refresh,220);}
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
      const fallback=state.preset==='original'?'':`:where(${protectedSelector}):not(:where(${protectedDescendants})){color:var(--bp-native-color,${baseText});fill:var(--bp-native-fill,black);stroke:var(--bp-native-stroke,none)}\n`;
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
    const previousInline=document.createElement('span').style;
    function paletteStyleChanged(el,old){
      previousInline.cssText=old||'';const current=el.style;if(!current)return true;
      const props=new Set([...previousInline,...current]);
      for(const prop of props){if(!relevant(prop)&&!prop.startsWith('--')&&!['display','visibility','opacity'].includes(prop))continue;
        if(previousInline.getPropertyValue(prop)!==current.getPropertyValue(prop)||previousInline.getPropertyPriority(prop)!==current.getPropertyPriority(prop))return true;
      }return false;
    }
    function handleMutations(records){
      let changed=false;
      for(const r of records){
        const el=r.target.nodeType===1?r.target:r.target.parentElement;
        if(irrelevant(el))continue;
        // Protected artwork is not recolored. Its internal animated DOM can
        // change at frame rate, so do not scan the whole game for those changes.
        const protectedRoot=el.closest?.(protectedSelector);
        if(protectedRoot&&protectedRoot!==el)continue;
        if(r.type==='attributes'&&r.attributeName==='style'&&!paletteStyleChanged(el,r.oldValue))continue;
        if(el.matches?.('style,link[rel=stylesheet]')){dirty=true;changed=true;continue;}
        if(r.type==='childList'){
          const nodes=[...r.addedNodes,...r.removedNodes].filter(n=>n.nodeType===1&&!irrelevant(n));
          if(nodes.some(n=>n.matches?.('style,link[rel=stylesheet]')||n.querySelector?.('style,link[rel=stylesheet]')))dirty=true;
          if(nodes.some(n=>!n.matches?.('canvas.fx-cv')||!el.closest?.('.fxw')))changed=true;
        }else if(r.type==='attributes'){if(!el.closest?.(protectedSelector)||el.hasAttribute?.(PROTECTED)||r.attributeName==='class'||r.attributeName==='id')changed=true;}
      }
      if(changed)scheduleRefresh();
    }
    observer=new MutationObserver(handleMutations);
    observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeOldValue:true,attributeFilter:['class','id','style','hidden','data-rarity','data-card-id','data-species-id','data-effect-id','data-badge','data-badge-id','data-achievement-id','viewBox','cx','cy','data-section','data-point-id','data-marker-id','data-reintroduction-id','data-release-id','data-lat','data-lng','data-lon','fill','stroke']});
    function onSheetLoad(e){if(e.target.matches?.('link[rel=stylesheet]')){dirty=true;scheduleRefresh();}}
    document.addEventListener('load',onSheetLoad,true);
    document[LIVE]={originalText:baseText,dispose(keepStyle=false){disposed=true;gameFX.destroy();demoFX.destroy();previewObserver?.disconnect();albumOptimizer.destroy();gameCanvas.remove();observer.disconnect();clearTimeout(timer);cancelAnimationFrame(frame);document.removeEventListener('load',onSheetLoad,true);if(!keepStyle){style?.remove();clearTags();}}};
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
  // BLACKPILOT_ALBUM_START
  // Pure, read-only rules. null = insufficient information, not a match.
  const BPAlbumRules = (() => {
    const fields={copies:'Exemplaires dans l’album',dupes:'Doublons disponibles',black:'Black cards',shiny:'Brillantes',foils:'Black + brillantes',rarity:'Rareté'};
    const ranks={c:'Commune',u:'Peu commune',r:'Rare',e:'Épique',l:'Légendaire',m:'Mythique'};
    const ops={ge:'≥',gt:'>',eq:'=',ne:'≠',le:'≤',lt:'<'};
    const exact=n=>Number.isSafeInteger(n)&&n>=0?[n,n]:[0,Infinity];
    const range=(value,maximum=Infinity)=>value===true?[1,Math.max(1,maximum)]:value==null||value===false?[0,0]:exact(value);
    function compare([lo,hi],op,v){
      switch(op){case 'ge':return lo>=v?true:hi<v?false:null;case 'gt':return lo>v?true:hi<=v?false:null;case 'le':return hi<=v?true:lo>v?false:null;case 'lt':return hi<v?true:lo>=v?false:null;case 'eq':return lo===hi&&lo===v?true:v<lo||v>hi?false:null;case 'ne':{const r=compare([lo,hi],'eq',v);return r===null?null:!r;}default:return null;}
    }
    function combine(values,mode){return !values.length?true:mode==='or'?(values.includes(true)?true:values.includes(null)?null:false):(values.includes(false)?false:values.includes(null)?null:true);}
    const rule=(field='copies',op='ge',value='2')=>({field,op,value:String(value)});
    const group=(rules=[rule()],mode='and')=>({mode,rules});
    const defaults=()=>({active:false,mode:'or',groups:[],scope:'current',sort:'native',direction:'desc',badges:true});
    function normalize(raw){
      const p=defaults();if(!raw||typeof raw!=='object')return p;
      p.active=raw.active===true;p.mode=raw.mode==='and'?'and':'or';p.scope=raw.scope==='all'?'all':'current';
      p.sort=['native','copies','dupes','black','shiny','foils','rarity','name','number'].includes(raw.sort)?raw.sort:'native';p.direction=raw.direction==='asc'?'asc':'desc';p.badges=raw.badges!==false;
      p.groups=(Array.isArray(raw.groups)?raw.groups:[]).slice(0,8).map(g=>group((Array.isArray(g?.rules)?g.rules:[]).slice(0,10).filter(r=>r&&Object.hasOwn(fields,r.field)).map(r=>rule(r.field,(r.field==='rarity'?['eq','ne']:Object.keys(ops)).includes(r.op)?r.op:r.field==='rarity'?'eq':'ge',typeof r.value==='string'||typeof r.value==='number'?String(r.value).slice(0,18):'')),g?.mode==='or'?'or':'and')).filter(g=>g.rules.length);
      return p;
    }
    const valid=r=>r.field==='rarity'?Object.hasOwn(ranks,r.value):/^\d+$/.test(r.value)&&Number.isSafeInteger(Number(r.value));
    function match(row,p){return combine(p.groups.map(g=>combine(g.rules.map(r=>!valid(r)?null:r.field==='rarity'?(r.op==='ne'?row.rarity!==r.value:row.rarity===r.value):compare(row[r.field],r.op,Number(r.value))),g.mode)),p.mode);}
    function sorted(rows,p){
      if(p.sort==='native')return rows.slice();const sign=p.direction==='asc'?1:-1,k=p.sort;
      return rows.slice().sort((a,b)=>{let diff=0;if(k==='name')diff=(a.name||'').localeCompare(b.name||'','fr');else if(k==='number')diff=a.id-b.id;else if(k==='rarity')diff=Object.keys(ranks).indexOf(a.rarity)-Object.keys(ranks).indexOf(b.rarity);else{const av=a[k],bv=b[k],au=av[0]!==av[1],bu=bv[0]!==bv[1];if(au!==bu)return au?1:-1;diff=av[0]-bv[0];}return sign*diff||a.id-b.id;});
    }
    function rowFor(a,s,foil,dupes){
      const id=a.id,copies=exact(s.col?.[id]??0),read=(k,v)=>{try{if(foil){const n=foil(id,v);if(Number.isSafeInteger(n)&&n>=0)return exact(n);}}catch(_){}return range(s[k]?.[id],copies[1]);};
      const black=read('black','b'),shiny=read('shiny','s');let d=[0,Infinity];try{if(dupes)d=exact(dupes(id));}catch(_){}
      return {id,a,name:copies[0]>0?String(a.n||''):'',rarity:a.r,copies,dupes:d,black,shiny,foils:[black[0]+shiny[0],black[1]+shiny[1]]};
    }
    return {fields,ranks,ops,exact,range,compare,combine,rule,group,defaults,normalize,valid,match,sorted,rowFor};
  })();
  (()=>{
    const R=BPAlbumRules,view=document.getElementById('view-album'),album=document.getElementById('album');
    if(!view||!album||!view.contains(album)||document.getElementById('bp-af')||typeof ANIMALS==='undefined'||typeof state==='undefined'||typeof renderAlbum!=='function'||typeof albumList!=='function'||typeof slotHTML!=='function'||typeof setCollections!=='function'||typeof openModal!=='function')return;
    const key='blackpilot.album.filters.v1',savedKey=key+'.saved',nativeRender=renderAlbum,nativeList=albumList;
    const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const opt=(value,name,selected)=>`<option value="${esc(value)}"${value===selected?' selected':''}>${esc(name)}</option>`;
    const options=(obj,val)=>Object.entries(obj).map(([v,n])=>opt(v,n,val)).join('');
    const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback;}catch(_){return fallback;}};
    const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(_){return false;}};
    let p=R.normalize(read(key,null)),saved=read(savedKey,[]);if(!Array.isArray(saved))saved=[];saved=saved.filter(x=>x&&typeof x.name==='string'&&x.config).slice(0,20);
    let page=0,perPage=48,rerenderTimer=0,rendering=false,lastKey='',lastNativeScope='',storageWarning=false;
    const css=document.createElement('style');css.id='bp-af-css';css.textContent=`
#bp-af{border:1px solid color-mix(in srgb,currentColor 24%,transparent);border-radius:14px;padding:14px;margin:14px 0 18px;font:inherit;color:inherit;background:color-mix(in srgb,currentColor 3%,transparent)}
#bp-af *{box-sizing:border-box}#bp-af [hidden],#bp-af-results[hidden],#album[data-bp-af-hidden]{display:none!important}
#bp-af .bp-af-top,#bp-af .bp-af-tools,#bp-af .bp-af-row,#bp-af .bp-af-ghead,#bp-af-results .bp-af-page{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#bp-af .bp-af-top{justify-content:space-between}#bp-af .bp-af-title{font-size:1.04rem;font-weight:800}#bp-af .bp-af-sub{font-size:.82rem;opacity:.8;margin:3px 0 0}
#bp-af button,#bp-af select,#bp-af input,#bp-af-results .bp-af-page button{font:inherit;color:inherit;background:color-mix(in srgb,currentColor 7%,transparent);border:1px solid color-mix(in srgb,currentColor 30%,transparent);border-radius:8px;padding:8px 10px;min-height:36px;max-width:100%;margin:0}
#bp-af button,#bp-af-results .bp-af-page button{cursor:pointer;font-weight:650}#bp-af button:hover,#bp-af-results .bp-af-page button:hover{background:color-mix(in srgb,currentColor 15%,transparent)}#bp-af button:focus-visible,#bp-af input:focus-visible,#bp-af select:focus-visible,#bp-af-results button:focus-visible{outline:2px solid currentColor;outline-offset:2px}#bp-af button:disabled,#bp-af-results button:disabled{opacity:.45;cursor:not-allowed}
#bp-af select option{background:Canvas;color:CanvasText}#bp-af select{min-width:0}#bp-af .bp-af-primary{background:#e5c779;color:#231c0c;border-color:#e5c779}#bp-af .bp-af-primary:hover{background:#f2d896;color:#231c0c}#bp-af .bp-af-tools{margin:12px 0}#bp-af .bp-af-quick{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}#bp-af .bp-af-quick button{font-size:.82rem;border-radius:20px;min-height:30px;padding:5px 10px}
#bp-af .bp-af-group{padding:10px 12px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);border-radius:10px;margin:8px 0}#bp-af .bp-af-ghead{justify-content:space-between;margin-bottom:8px}#bp-af .bp-af-ghead label{font-weight:700;display:flex;gap:8px;align-items:center}#bp-af .bp-af-row{display:grid;grid-template-columns:minmax(135px,2fr) minmax(68px,.6fr) minmax(80px,1fr) 36px;margin:5px 0;gap:6px}#bp-af .bp-af-row input{width:100%;min-width:0}#bp-af .bp-af-row button{padding:4px}#bp-af .bp-af-join{font-size:.78rem;font-weight:800;padding:2px 6px;opacity:.75}#bp-af .bp-af-ghead button{font-size:.8rem}#bp-af .bp-af-tools label{font-size:.83rem;font-weight:650;display:flex;align-items:center;gap:6px}#bp-af .bp-af-tools input[type=checkbox]{min-height:0;accent-color:#c3a257}#bp-af .bp-af-save{border-top:1px solid color-mix(in srgb,currentColor 15%,transparent);padding-top:10px;margin-top:12px}#bp-af .bp-af-save summary{cursor:pointer;font-weight:700}#bp-af .bp-af-save input{width:min(185px,100%)}#bp-af .bp-af-save select{max-width:230px}#bp-af .bp-af-error{font-size:.82rem;color:#d96b57;margin-top:8px}#bp-af .bp-af-note{font-size:.8rem;opacity:.82;margin:6px 0}
#bp-af-results{margin:0 0 20px}#bp-af-results .bp-af-resulthead{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}#bp-af-results .bp-af-resulthead strong{font-size:1.08rem}#bp-af-results .bp-af-page{justify-content:center;margin:14px 0}#bp-af-results .bp-af-tile{min-width:0;display:flex;flex-direction:column;gap:4px}#bp-af-results .bp-af-tile>.slot{width:100%;min-width:0}#bp-af-results .bp-af-counts{display:flex;gap:3px;flex-wrap:wrap;justify-content:center;font-size:.73rem;font-weight:750;line-height:1.3;font-variant-numeric:tabular-nums}#bp-af-results .bp-af-counts span{padding:3px 6px;border-radius:6px;background:color-mix(in srgb,currentColor 10%,transparent);white-space:nowrap}#bp-af-results .bp-af-counts .bp-af-black{background:#252323;color:#ffe9aa}#bp-af-results .bp-af-counts .bp-af-shiny{background:#694a85;color:#fff4ff}#bp-af-results .bp-af-counts .bp-af-none{opacity:.48}#bp-af-results .bp-af-empty{padding:22px;text-align:center;border:1px dashed color-mix(in srgb,currentColor 25%,transparent);border-radius:12px}
@media(max-width:540px){#bp-af{padding:10px}#bp-af .bp-af-row{grid-template-columns:minmax(0,1.5fr) minmax(45px,.55fr) minmax(54px,.7fr) 30px}#bp-af .bp-af-row select,#bp-af .bp-af-row input{padding:6px 4px;font-size:.78rem}#bp-af .bp-af-tools label{flex-wrap:wrap}#bp-af .bp-af-tools select{max-width:100%}#bp-af .bp-af-group{padding:8px}#bp-af-results .bp-af-counts{font-size:.65rem}}
`;document.head.append(css);
    const panel=document.createElement('section');panel.id='bp-af';panel.setAttribute('aria-label','Filtres avancés BlackPilot');
    panel.innerHTML=`<div class="bp-af-top"><div><div class="bp-af-title">Filtres avancés</div><p class="bp-af-sub">BlackPilot · quantités, variantes et conditions ET / OU</p></div><button type="button" class="bp-af-primary" id="bp-af-toggle"></button></div><div id="bp-af-body" hidden><div class="bp-af-quick" aria-label="Filtres rapides"><button type="button" data-preset="dupes">Doublons ≥ 1</button><button type="button" data-preset="black2">Black ×2+</button><button type="button" data-preset="shiny2">Brillantes ×2+</button><button type="button" data-preset="both">Black ET brillante</button><button type="button" data-preset="either">Black OU brillante</button><button type="button" data-preset="missing">Variante manquante</button></div><div class="bp-af-tools"><label>Portée <select id="bp-af-scope"><option value="current">Sélection de l’album</option><option value="all">Tous les boosters</option></select></label><label>Tri <select id="bp-af-sort">${options({native:'Tri du jeu',copies:'Exemplaires',dupes:'Doublons disponibles',black:'Black cards',shiny:'Brillantes',foils:'Black + brillantes',rarity:'Rareté',name:'Nom',number:'Numéro'},'native')}</select></label><button type="button" id="bp-af-direction" aria-label="Inverser le tri"></button><label><input id="bp-af-badges" type="checkbox"> Compteurs sous les cartes</label></div><div class="bp-af-note" id="bp-af-native-note"></div><div id="bp-af-editor"></div><div class="bp-af-tools"><button type="button" id="bp-af-add-group">+ Groupe de conditions</button><button type="button" id="bp-af-reset">Réinitialiser les règles</button></div><details class="bp-af-save"><summary>Mes filtres enregistrés</summary><div class="bp-af-tools"><input id="bp-af-save-name" maxlength="40" placeholder="Nom du filtre" aria-label="Nom du filtre"><button type="button" id="bp-af-save">Enregistrer</button><select id="bp-af-saved" aria-label="Filtres enregistrés"></select><button type="button" id="bp-af-load">Charger</button><button type="button" id="bp-af-delete">Supprimer</button></div></details><div class="bp-af-error" id="bp-af-warning" role="status" aria-live="polite"></div></div>`;
    const results=document.createElement('section');results.id='bp-af-results';results.hidden=true;results.innerHTML='<div class="bp-af-resulthead"><strong id="bp-af-resultcount" role="status" aria-live="polite"></strong><span id="bp-af-resultnote"></span></div><div class="album-grid" id="bp-af-grid"></div><div class="bp-af-page" id="bp-af-pages"><button type="button" id="bp-af-prev">← Précédent</button><span id="bp-af-page-label"></span><button type="button" id="bp-af-next">Suivant →</button></div>';
    album.before(panel,results);const q=id=>document.getElementById('bp-af-'+id);
    function persist(){if(!write(key,p))storageWarning=true;}
    const modeSelect=(cls,mode)=>`<select class="${cls}" aria-label="Combinaison des conditions">${opt('and','ET · toutes',mode)}${opt('or','OU · au moins une',mode)}</select>`;
    function editor(){
      q('editor').innerHTML=(p.groups.length>1?`<div class="bp-af-tools"><label>Entre les groupes ${modeSelect('bp-af-group-mode',p.mode)}</label></div>`:'')+p.groups.map((g,gi)=>`${gi?`<div class="bp-af-join">${p.mode==='and'?'ET':'OU'}</div>`:''}<div class="bp-af-group" data-g="${gi}"><div class="bp-af-ghead"><label>Groupe ${gi+1} ${modeSelect('bp-af-rule-mode',g.mode)}</label><button type="button" data-action="remove-group" aria-label="Supprimer le groupe ${gi+1}">Supprimer le groupe</button></div>${g.rules.map((r,ri)=>`${ri?`<div class="bp-af-join">${g.mode==='and'?'ET':'OU'}</div>`:''}<div class="bp-af-row" data-r="${ri}"><select data-field="field" aria-label="Critère">${options(R.fields,r.field)}</select><select data-field="op" aria-label="Comparaison">${options(r.field==='rarity'?{eq:'=',ne:'≠'}:R.ops,r.op)}</select>${r.field==='rarity'?`<select data-field="value" aria-label="Rareté">${options(R.ranks,r.value)}</select>`:`<input data-field="value" type="number" min="0" step="1" inputmode="numeric" aria-label="Quantité" value="${esc(r.value)}">`}<button type="button" data-action="remove-rule" aria-label="Supprimer la condition">×</button></div>`).join('')}<button type="button" data-action="add-rule"${g.rules.length>=10?' disabled':''}>+ Condition</button></div>`).join('');
      q('add-group').disabled=p.groups.length>=8;
    }
    function savedUI(selected=''){q('saved').innerHTML=opt('','Choisir un filtre',selected)+saved.map((x,i)=>opt(String(i),x.name,selected)).join('');q('load').disabled=q('delete').disabled=!q('saved').value;}
    function controls(){q('toggle').textContent=p.active?'Quitter le mode avancé':'Activer';q('toggle').setAttribute('aria-expanded',String(p.active));q('body').hidden=!p.active;q('scope').value=p.scope;q('sort').value=p.sort;q('direction').textContent=p.direction==='asc'?'↑ Croissant':'↓ Décroissant';q('direction').disabled=p.sort==='native';q('badges').checked=p.badges;editor();}
    function changed(rebuild=true){page=0;persist();if(rebuild)controls();clearTimeout(rerenderTimer);renderAlbum();}
    function preset(type){const b=R.rule('black','ge',1),s=R.rule('shiny','ge',1);p.active=true;p.groups=({dupes:[R.group([R.rule('dupes','ge',1)])],black2:[R.group([R.rule('black','ge',2)])],shiny2:[R.group([R.rule('shiny','ge',2)])],both:[R.group([b,s])],either:[R.group([b,s],'or')],missing:[R.group([R.rule('copies','ge',1),R.rule('black','eq',0)]),R.group([R.rule('copies','ge',1),R.rule('shiny','eq',0)])]})[type]||[];p.mode='or';changed();}
    function scopeAnimals(){
      const list=ANIMALS.filter(a=>a&&Object.hasOwn(R.ranks,a.r));if(p.scope==='all')return list;
      const keys=new Set(setCollections().map(c=>c.k));const selected=typeof colFilter!=='undefined'?colFilter:'all';return list.filter(a=>keys.has(a.c)&&(selected==='all'||a.c===selected));
    }
    function syncResults(){
      album.toggleAttribute('data-bp-af-hidden',p.active);results.hidden=!p.active;if(!p.active){lastKey='';return;}
      q('native-note').textContent=p.scope==='all'?'Tous les boosters, y compris les collections hors onglet. Recherche, rareté et possession du jeu restent appliquées.':'La collection, la recherche, la rareté et la possession sélectionnées dans le jeu restent appliquées.';
      const nativeScope=[p.scope,typeof albumSet!=='undefined'?albumSet:'',typeof colFilter!=='undefined'?colFilter:'',typeof albOwn!=='undefined'?albOwn:'',typeof albQ!=='undefined'?albQ:'',typeof albSort!=='undefined'?albSort:'',typeof filter!=='undefined'?filter:''].join('|');if(lastNativeScope!==nativeScope){page=0;lastNativeScope=nativeScope;}
      const invalid=p.groups.some(g=>g.rules.some(r=>!R.valid(r)));const foil=typeof foilCount==='function'?foilCount:null,dupes=typeof dupesOf==='function'?dupesOf:null;
      const rows=nativeList(scopeAnimals()).map(a=>R.rowFor(a,state,foil,dupes));let uncertain=0;
      const matched=invalid?[]:R.sorted(rows.filter(r=>{const m=R.match(r,p);if(m===null)uncertain++;return m===true;}),p);
      const totalPages=Math.max(1,Math.ceil(matched.length/perPage));page=Math.min(page,totalPages-1);const visible=matched.slice(page*perPage,(page+1)*perPage);
      q('resultcount').textContent=`${matched.length.toLocaleString('fr-FR')} carte${matched.length===1?'':'s'} · ${rows.length.toLocaleString('fr-FR')} dans la sélection`;
      q('resultnote').textContent=[p.badges?'D = doublons · B = Black · ✦ = brillantes':'',uncertain?`${uncertain} quantité${uncertain===1?'':'s'} indéterminée${uncertain===1?'':'s'} exclue${uncertain===1?'':'s'}`:''].filter(Boolean).join(' · ');
      q('warning').textContent=[invalid?'Saisis une quantité entière positive ou nulle dans chaque condition.':'',!foil?'Ancienne version : les quantités de variantes inconnues sont indiquées ≥1 et ne sont pas inventées.':'',storageWarning?'Enregistrement local indisponible.':''].filter(Boolean).join(' ');
      const ids=matched.filter(r=>r.copies[0]>0).map(r=>r.id),countStr=([lo,hi])=>lo===hi?String(lo):lo>0?'≥'+lo:'?';
      const html=visible.map(r=>`<div class="bp-af-tile" data-bp-id="${r.id}">${slotHTML(r.a)}${p.badges?`<div class="bp-af-counts"><span title="Doublons disponibles">D ${countStr(r.dupes)}</span><span class="bp-af-black${r.black[1]===0?' bp-af-none':''}" title="Black cards">B ${countStr(r.black)}</span><span class="bp-af-shiny${r.shiny[1]===0?' bp-af-none':''}" title="Brillantes">✦ ${countStr(r.shiny)}</span></div>`:''}</div>`).join('')||'<div class="bp-af-empty" style="grid-column:1/-1">'+(invalid?'Corrige les conditions pour afficher les résultats.':'Aucune carte ne correspond aux conditions.')+'</div>';
      // Do not rebuild on identical native refreshes. The click handler reads the current navigation list.
      results._bpIds=ids;results._bpById=new Map(matched.map(r=>[String(r.id),r.a]));
      if(html!==lastKey){q('grid').innerHTML=html;lastKey=html;try{if(typeof FX!=='undefined'&&typeof FX.scan==='function')FX.scan(q('grid'));}catch(_){} }
      q('pages').hidden=matched.length<=perPage;q('page-label').textContent=`${page+1} / ${totalPages}`;q('prev').disabled=page===0;q('next').disabled=page+1>=totalPages;
    }
    // Native controls and view navigation keep working. In advanced mode the native
    // renderer receives empty species lists (its large hidden card DOM is not built).
    // Restore albumList immediately, including if a native-render exception occurs.
    function wrappedRender(...args){if(rendering)return nativeRender.apply(this,args);rendering=true;try{if(!p.active){album.removeAttribute('data-bp-af-hidden');results.hidden=true;if(lastKey){q('grid').replaceChildren();results._bpIds=[];results._bpById=new Map();lastKey='';}return nativeRender.apply(this,args);}album.setAttribute('data-bp-af-hidden','');const original=albumList;try{albumList=()=>[];nativeRender.apply(this,args);}finally{albumList=original;}syncResults();}finally{rendering=false;}}
    try{renderAlbum=wrappedRender;}catch(_){panel.remove();results.remove();css.remove();return;}
    q('toggle').onclick=()=>{p.active=!p.active;changed();};q('scope').onchange=e=>{p.scope=e.target.value;changed(false);};q('sort').onchange=e=>{p.sort=e.target.value;changed();};q('direction').onclick=()=>{p.direction=p.direction==='asc'?'desc':'asc';changed();};q('badges').onchange=e=>{p.badges=e.target.checked;changed(false);};
    q('add-group').onclick=()=>{if(p.groups.length<8){p.groups.push(R.group());changed();}};q('reset').onclick=()=>{p={...R.defaults(),active:true};changed();};
    panel.addEventListener('click',e=>{const b=e.target.closest('button[data-preset],button[data-action]');if(!b)return;if(b.dataset.preset){preset(b.dataset.preset);return;}const gi=Number(b.closest('[data-g]')?.dataset.g),ri=Number(b.closest('[data-r]')?.dataset.r),g=p.groups[gi];if(!g)return;if(b.dataset.action==='remove-group')p.groups.splice(gi,1);if(b.dataset.action==='remove-rule'){g.rules.splice(ri,1);if(!g.rules.length)p.groups.splice(gi,1);}if(b.dataset.action==='add-rule'&&g.rules.length<10)g.rules.push(R.rule());changed();});
    function editRule(e){const t=e.target;if(t.matches('.bp-af-group-mode')){p.mode=t.value;changed();return;}const g=p.groups[Number(t.closest('[data-g]')?.dataset.g)];if(!g)return;if(t.matches('.bp-af-rule-mode')){g.mode=t.value;changed();return;}const r=g.rules[Number(t.closest('[data-r]')?.dataset.r)];if(!r||!t.dataset.field)return;const field=t.dataset.field;r[field]=t.value;if(field==='field'){r.op=r.field==='rarity'?'eq':'ge';r.value=r.field==='rarity'?'e':'2';}changed(field!=='value'||t.tagName!=='INPUT');}
    q('editor').addEventListener('change',editRule);q('editor').addEventListener('input',e=>{if(!e.target.matches('input[data-field=value]'))return;clearTimeout(rerenderTimer);const t=e.target;rerenderTimer=setTimeout(()=>{if(t.isConnected)editRule({target:t});},150);});
    q('saved').onchange=()=>{q('load').disabled=q('delete').disabled=!q('saved').value;};q('save').onclick=()=>{const name=q('save-name').value.trim();if(!name){q('save-name').focus();return;}if(p.groups.some(g=>g.rules.some(r=>!R.valid(r))))return;const i=saved.findIndex(x=>x.name===name);if(i<0&&saved.length>=20){q('warning').textContent='20 filtres maximum : supprime un filtre avant d’en créer un autre.';return;}const rec={name,config:R.normalize(p)};if(i<0)saved.push(rec);else saved[i]=rec;if(!write(savedKey,saved))storageWarning=true;q('save-name').value='';savedUI(String(i<0?saved.length-1:i));};q('load').onclick=()=>{const x=saved[Number(q('saved').value)];if(x){p={...R.normalize(x.config),active:true};changed();}};q('delete').onclick=()=>{if(!q('saved').value)return;saved.splice(Number(q('saved').value),1);if(!write(savedKey,saved))storageWarning=true;savedUI();};
    q('prev').onclick=()=>{page=Math.max(0,page-1);syncResults();results.scrollIntoView({block:'start'});};q('next').onclick=()=>{page++;syncResults();results.scrollIntoView({block:'start'});};
    q('grid').addEventListener('click',e=>{const slot=e.target.closest('button.slot[data-id]');if(!slot)return;const a=results._bpById?.get(slot.dataset.id),ids=results._bpIds||[],i=ids.indexOf(a?.id);if(a&&i>=0)openModal(a,{ids,i});});
    controls();savedUI();if(p.active&&!view.hidden)renderAlbum();
  })();
  // BLACKPILOT_ALBUM_END

  // BLACKPILOT_ANALYSIS_START
// Pure model: no game API, no resources, no real draws.
const BPAnalysisMath = (() => {
  const rarity=['c','u','r','e','l','m'];
  const weights={base:{c:1.6,u:1,r:.7,e:.33,l:.2,m:.15},rare:{r:2.7,e:1.67,l:1,m:.37},gold:{e:4.2,l:2.5,m:1.25}};
  const variants={species:1,shiny:.03,black:.015};
  const sets={bio:'Biome',hex:'Hexapoda',ext:'Extincta',mix:'Mixte'};
  function model(animals,pack,variant='species',rules=weights){
    const gold=pack.startsWith('gold-'),kind=pack.replace('gold-','');
    const pool=animals.filter(a=>kind==='mix'?!a.z:kind==='hex'?a.x:kind==='ext'?a.z:!a.x&&!a.z);
    const slots=['base','base','base',kind==='mix'?'rare':'base',gold?'gold':'rare'];
    const factor=variants[variant];
    if(!pool.length||factor===undefined)throw Error('Modèle invalide');
    const tables=slots.map(k=>{const w=pool.map(a=>(rules[k][a.r]||0)*(kind==='ext'&&a.r==='m'?.55:1));const sum=w.reduce((a,b)=>a+b,0);if(!sum)throw Error('Poids invalides');return w.map(x=>x/sum)});
    const groups=rarity.map(r=>({r,ids:pool.map((a,i)=>a.r===r?i:-1).filter(i=>i>=0)})).filter(g=>g.ids.length).map(g=>({...g,p:tables.map(t=>t[g.ids[0]]*factor)}));
    return {pool,tables,groups,factor,variant,pack};
  }
  const missing=(m,owned)=>m.pool.map(a=>!owned.has(a.id));
  const chance=(m,miss)=>1-m.tables.reduce((prod,t)=>prod*(1-t.reduce((s,p,i)=>s+(miss[i]?p*m.factor:0),0)),1);
  const distinct=(m,miss)=>miss.reduce((s,b,i)=>s+(b?1-m.tables.reduce((p,t)=>p*(1-t[i]*m.factor),1):0),0);
  function sampler(m){const cdfs=m.tables.map(t=>{let s=0;return t.map(p=>s+=p)});return (slot,rng)=>{const a=cdfs[slot];let lo=0,hi=a.length-1,u=rng();while(lo<hi){const mid=(lo+hi)>>1;if(u<a[mid])hi=mid;else lo=mid+1}return lo;};}
  function simulate(m,miss,n,rng=Math.random){const pick=sampler(m),rar=Object.fromEntries(rarity.map(r=>[r,0]));let hits=0,newCount=0,shiny=0,black=0;const bySlot=Array.from({length:5},()=>Object.fromEntries(rarity.map(r=>[r,0])));for(let b=0;b<n;b++){const seen=new Set();for(let j=0;j<5;j++){const i=pick(j,rng),u=rng(),v=u<.015?'black':u<.045?'shiny':'species';if(v==='black')black++;if(v==='shiny')shiny++;rar[m.pool[i].r]++;bySlot[j][m.pool[i].r]++;if(miss[i]&&(m.variant==='species'||v===m.variant))seen.add(i);}if(seen.size)hits++;newCount+=seen.size;}return {n,hits,rate:hits/n,newCount,rar,bySlot,shiny,black};}
  // Exact simulation of completion under the model, with geometric skipping of packs
  // containing no missing card. Conditional first hit is sampled, then remaining slots
  // independently; grouped species are exchangeable within a rarity.
  function completion(m,miss,trials=500,rng=Math.random){
    const counts=m.groups.map(g=>g.ids.filter(i=>miss[i]).length),total=counts.reduce((s,n)=>s+n,0);
    if(!total)return {mean:0,median:0,p90:0,trials};
    if(m.groups.some((g,i)=>counts[i]&&g.p.every(x=>!x)))return {unreachable:true};
    const out=[];const random=()=>Math.min(1-Number.EPSILON,Math.max(Number.MIN_VALUE,rng()));
    for(let k=0;k<trials;k++){const c=counts.slice();let left=total,packs=0;
      function masses(j){return c.map((n,g)=>n*m.groups[g].p[j]);}
      function take(j){const w=masses(j),sum=w.reduce((a,b)=>a+b,0);if(!sum)return;let u=random()*sum;for(let g=0;g<w.length;g++){u-=w[g];if(u<0&&c[g]){c[g]--;left--;return;}}}
      while(left){const q=m.tables.map((_,j)=>masses(j).reduce((a,b)=>a+b,0));let fail=1;const first=q.map(x=>{const p=fail*x;fail*=1-x;return p;});const p=first.reduce((a,b)=>a+b,0);if(!(p>0))return {unreachable:true};packs+=p>=1?1:Math.floor(Math.log(random())/Math.log1p(-p))+1;let u=random()*p,j=0;while(j<4&&(u-=first[j])>=0)j++;take(j);for(let s=j+1;s<5&&left;s++){const h=masses(s).reduce((a,b)=>a+b,0);if(random()<h)take(s);}}
      out.push(packs);
    }
    out.sort((a,b)=>a-b);return {mean:out.reduce((s,n)=>s+n,0)/trials,median:out[Math.ceil(.5*trials)-1],p90:out[Math.ceil(.9*trials)-1],trials};
  }
  return {rarity,weights,variants,sets,model,missing,chance,distinct,simulate,completion};
})();
(()=>{
    const key='blackpilot.analysis.v1',seenKey=key+'.seen',id='bp-analysis';
    if(document.getElementById('view-'+id))return;
    if(typeof ANIMALS==='undefined'||typeof state==='undefined'||typeof views==='undefined'||typeof showView!=='function')return;
    const M=BPAnalysisMath, num=x=>Number(x)||0, fmt=x=>Math.round(x).toLocaleString('fr-BE'), pct=x=>(x*100).toLocaleString('fr-BE',{maximumFractionDigits:4})+' %', esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const nativeRules=typeof SPECIES_WEIGHT!=='undefined'&&typeof GUARANTEED_WEIGHT!=='undefined'&&typeof GOLD_WEIGHT!=='undefined'?{base:SPECIES_WEIGHT,rare:GUARANTEED_WEIGHT,gold:GOLD_WEIGHT}:M.weights;
    const catalog=()=>ANIMALS.filter(a=>M.rarity.includes(a.r));
    const owned=v=>new Set(catalog().filter(a=>!!(v==='species'?state.col:state[v])?.[a.id]).map(a=>a.id));
    const copies=a=>num(state.col?.[a.id])+num(state.reint?.[a.id])+num(state.stats?.mu?.d?.[a.id]);

    const css=document.createElement('style');css.id='bp-analysis-css';css.textContent=`
#view-bp-analysis{width:100%;min-width:0;max-width:100%}
#view-bp-analysis[hidden]{display:none!important}
#view-bp-analysis .bp-a-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 18px}
#view-bp-analysis .bp-a-heading h2{margin:0}
#view-bp-analysis h3{margin:0 0 12px;font-size:1.15em}
#view-bp-analysis .bp-a-label{display:block;font-weight:700;margin:0 0 8px}
#view-bp-analysis .bp-a-selectors{margin:0 0 20px}
#view-bp-analysis .bp-a-choice-row{display:grid;grid-template-columns:repeat(var(--bp-a-count),minmax(0,1fr));gap:8px;overflow-x:auto;padding:3px 2px 6px;align-items:stretch}
#view-bp-analysis .bp-a-choice{font:inherit;color:inherit;background:transparent;border:1px solid transparent;border-radius:9px;min-width:0;padding:8px 3px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;cursor:pointer;text-align:center;line-height:1.15;transition:background .15s,border-color .15s}
#view-bp-analysis .bp-a-choice:hover{background:color-mix(in srgb,currentColor 6%,transparent)}
#view-bp-analysis .bp-a-choice[aria-pressed=true]{background:color-mix(in srgb,currentColor 9%,transparent);border-color:currentColor;box-shadow:0 0 0 1px currentColor inset}
#view-bp-analysis .bp-a-choice:focus-visible{outline:2px solid currentColor;outline-offset:2px}
#view-bp-analysis .bp-a-choice b{font-size:.92em;white-space:normal;overflow-wrap:anywhere}
#view-bp-analysis .bp-a-choice small{font-size:.78em;opacity:.8}
#view-bp-analysis .bp-a-art{display:flex;align-items:center;justify-content:center;position:relative;width:100%;height:100px;gap:2px;pointer-events:none}
#view-bp-analysis .bp-a-art img{height:100%;max-width:100%;width:auto;object-fit:contain;display:block;border-radius:5px}
#view-bp-analysis .bp-a-art.bp-a-mix img{max-width:48%;height:83%}
#view-bp-analysis .bp-a-legend-mark{position:absolute;top:3px;right:4px;padding:2px 4px;font-size:10px;font-weight:800;background:#45351b;color:#ffe7a7;border:1px solid #d5b66c;border-radius:5px}
#view-bp-analysis .bp-a-goal img{height:43px;width:33px;object-fit:contain}
#view-bp-analysis .bp-a-goal{flex-direction:row;justify-content:center;min-height:60px}
#view-bp-analysis .bp-a-collections .bp-a-choice{flex-direction:row;justify-content:center;min-height:52px}
#view-bp-analysis .bp-a-collections .bp-a-art{width:30px;height:40px}
#view-bp-analysis .bp-a-all-icon{width:28px;height:28px;flex-shrink:0}
#view-bp-analysis .bp-a-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:25px 0 16px;padding:14px 0 18px;border-block:1px solid color-mix(in srgb,currentColor 18%,transparent)}
#view-bp-analysis .bp-a-metrics>div{min-width:0}
#view-bp-analysis .bp-a-metrics h3{font-size:1em;margin:0 0 8px}
#view-bp-analysis .bp-a-big{font-size:clamp(21px,2.4vw,36px);font-weight:800;line-height:1.1;display:block;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#view-bp-analysis .bp-a-meta{display:block;opacity:.85;font-size:.86em;margin-top:5px}
#view-bp-analysis .bp-a-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#view-bp-analysis input,#view-bp-analysis select{font:inherit;color:inherit;background:color-mix(in srgb,currentColor 5%,transparent);border:1px solid color-mix(in srgb,currentColor 35%,transparent);padding:7px 9px;border-radius:6px;max-width:100%;min-width:0}
#view-bp-analysis #bp-a-n{width:8em}
#view-bp-analysis table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;font-size:.94em}
#view-bp-analysis th,#view-bp-analysis td{padding:10px 8px;text-align:right;border-bottom:1px solid color-mix(in srgb,currentColor 16%,transparent);vertical-align:middle}
#view-bp-analysis th{font-weight:700;white-space:nowrap}
#view-bp-analysis th:first-child,#view-bp-analysis td:first-child{text-align:left}
#view-bp-analysis tbody tr:nth-child(even){background:color-mix(in srgb,currentColor 3%,transparent)}
#view-bp-analysis .bp-a-scroll{overflow:auto;min-width:0}
#view-bp-analysis .bp-a-bar{height:5px;border-radius:8px;background:color-mix(in srgb,currentColor 13%,transparent);overflow:hidden;margin:5px 0}
#view-bp-analysis .bp-a-bar i{display:block;height:100%;background:currentColor}
#view-bp-analysis .bp-a-note{font-size:.85em;opacity:.85;margin:8px 0 0}
#view-bp-analysis .bp-a-stats-heading{margin-top:42px;padding-top:22px;border-top:1px solid color-mix(in srgb,currentColor 25%,transparent)}
#view-bp-analysis .bp-a-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;margin:24px 0 30px}
#view-bp-analysis .bp-a-split>div{min-width:0}
#view-bp-analysis .bp-a-luck{margin:0 0 24px}
#view-bp-analysis .bp-a-duplicates{margin-top:26px}
#view-bp-analysis .bp-a-duplicates .bp-a-controls{justify-content:space-between;margin:10px 0 12px}
#view-bp-analysis .bp-a-search{flex:1;max-width:300px}
#view-bp-analysis .bp-a-sort{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;font-weight:inherit;white-space:nowrap}
#view-bp-analysis .bp-a-duplicates th:first-child,#view-bp-analysis .bp-a-duplicates td:first-child{width:36%}
#view-bp-analysis .bp-a-pagination{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:12px 0}
#view-bp-analysis .bp-a-variant-name{display:flex;align-items:center;gap:8px}
#view-bp-analysis .bp-a-variant-name img{width:22px;height:30px;object-fit:contain}
#view-bp-analysis .bp-a-sim-result:not(:empty){margin:0 0 24px}
#view-bp-analysis details>summary{cursor:pointer}
#tab-bp-analysis.bp-a-new,#m-bp-analysis.bp-a-new{outline:2px solid currentColor;outline-offset:-2px}
@media(max-width:850px){#view-bp-analysis .bp-a-packs{grid-template-columns:repeat(7,minmax(80px,1fr))}#view-bp-analysis .bp-a-art{height:82px}#view-bp-analysis .bp-a-split{grid-template-columns:minmax(0,1fr);gap:22px}#view-bp-analysis .bp-a-metrics{gap:12px}}
@media(max-width:540px){#view-bp-analysis .bp-a-metrics{grid-template-columns:1fr;gap:18px}#view-bp-analysis .bp-a-goal{flex-direction:column}#view-bp-analysis .bp-a-collections{grid-template-columns:repeat(4,minmax(78px,1fr))}#view-bp-analysis th,#view-bp-analysis td{padding:8px 6px}}
`;document.head.append(css);
    const section=document.createElement('section');section.id='view-'+id;section.hidden=true;
    const nativeView=document.getElementById('view-album');if(!nativeView){css.remove();return;}nativeView.after(section);views[id]=section;
    const nav=document.getElementById('tab-album'),mobile=document.querySelector('#sheet [data-go="album"]');
    const icon='<svg class="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 20V4M4 20h16M8 16v-4m4 4V8m4 8V5"/></svg>';
    let fresh=true;try{fresh=localStorage.getItem(seenKey)!=='1';}catch(_){}
    const buttons=[];function makeButton(anchor,mob){if(!anchor)return;const b=document.createElement('button');b.type='button';b.id=mob?'m-'+id:'tab-'+id;b.className=(mob?'mi ':'')+(fresh?'bp-a-new':'');if(!mob){b.setAttribute('role','tab');b.setAttribute('aria-selected','false');}b.dataset.view=id;b.innerHTML=icon+'Analyse'+(fresh?' <span class="tab-count">Nouveau</span>':'');anchor.after(b);buttons.push(b);b.addEventListener('click',()=>{showView(id);section.hidden=false;try{localStorage.setItem(seenKey,'1');}catch(_){}for(const btn of buttons){btn.classList.remove('bp-a-new');btn.querySelector('.tab-count')?.remove();btn.setAttribute('aria-selected','true');}render();window.scrollTo({top:0});});}
    makeButton(nav,false);makeButton(mobile,true);
    // Auth integrations sometimes manage their own views. Hide our view if a native
    // view is opened outside showView, without altering native navigation handlers.
    const navObserver=new MutationObserver(records=>{if(section.hidden)return;if(records.some(r=>r.target!==section&&r.target.parentElement===section.parentElement&&r.target.id.startsWith('view-')&&!r.target.hidden)){section.hidden=true;buttons.forEach(b=>b.setAttribute('aria-selected','false'));}});
    navObserver.observe(section.parentElement,{subtree:true,attributes:true,attributeFilter:['hidden']});
    const packArt={"bio": "data:image/webp;base64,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", "hex": "data:image/webp;base64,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", "ext": "data:image/webp;base64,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"};
    const packs={bio:'Biome',hex:'Hexapoda',ext:'Extincta','gold-bio':'Légende · Biome','gold-hex':'Légende · Hexapoda','gold-ext':'Légende · Extincta','gold-mix':'Légende · Mixte'};
    const vs={species:'Espèces',shiny:'Brillantes',black:'Black cards'};
    const rarNames={c:'Commune',u:'Peu commune',r:'Rare',e:'Épique',l:'Légendaire',m:'Mythique'};
    const collectionNames={all:'Toutes',bio:'Biome',hex:'Hexapoda',ext:'Extincta'};
    const svgUri=s=>'data:image/svg+xml,'+encodeURIComponent(s);
    function goalArt(v){const c=v==='black'?['#12151c','#777c91','#dce2f4']:v==='shiny'?['#654d21','#f2d579','#fff3bf']:['#234737','#9abea0','#ecf5df'];return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 56"><rect x="1" y="1" width="40" height="54" rx="5" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/><rect x="6" y="8" width="30" height="30" rx="3" fill="${c[1]}" opacity=".35"/><path d="M21 13c9 6 10 14 0 21-10-7-9-15 0-21zm0 5v17" fill="none" stroke="${c[2]}" stroke-width="1.7"/><path d="M8 44h26M8 48h16" stroke="${c[1]}" stroke-linecap="round"/>${v==='species'?'':`<path d="M31 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${c[2]}"/>`}</svg>`)}
    const goalImages=Object.fromEntries(Object.keys(vs).map(v=>[v,goalArt(v)]));
    function art(k){const gold=k.startsWith('gold-'),kind=k.replace('gold-','');return `<span class="bp-a-art${kind==='mix'?' bp-a-mix':''}" aria-hidden="true">${(kind==='mix'?['bio','hex']:[kind]).map(x=>`<img alt="" src="${packArt[x]}">`).join('')}${gold?'<span class="bp-a-legend-mark">★</span>':''}</span>`;}
    const allArt='<svg class="bp-a-all-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18m0-18c5 5 5 13 0 18"/></svg>';
    function choices(kind,items,value,visual,extra=''){return `<div class="bp-a-choice-row ${extra}" style="--bp-a-count:${Object.keys(items).length}" role="group" aria-label="${kind==='pack'?'Booster':kind==='variant'?'Objectif':'Collection analysée'}">${Object.entries(items).map(([k,n])=>`<button type="button" class="bp-a-choice${kind==='variant'?' bp-a-goal':''}" data-bp-${kind}="${k}" aria-pressed="${value===k}" title="${esc(n)}">${visual(k)}<b>${kind==='pack'&&k.startsWith('gold-')?esc(n.split(' · ')[1])+'<br><small>Légende</small>':esc(n)}</b></button>`).join('')}</div>`;}
    const bar=(n,t)=>`<div class="bp-a-bar" aria-hidden="true"><i style="width:${t?100*n/t:0}%"></i></div>`;
    const table=(headers,body,extra='')=>`<div class="bp-a-scroll"><table ${extra}><thead><tr>${headers.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
    const count=(n,t)=>`${fmt(n)} / ${fmt(t)}`;
    let pack='bio',variant='species',filter='all',size=10000,gen=0,sort='total',direction=-1,search='',page=0;
    const estimateCache=new Map();let simCache=null;
    function render(){
      const token=++gen,a=catalog(),ownedSets=Object.fromEntries(Object.keys(vs).map(v=>[v,owned(v)])),m=M.model(a,pack,variant,nativeRules),miss=M.missing(m,ownedSets[variant]),p=M.chance(m,miss),left=miss.filter(Boolean).length;
      const modelKey=JSON.stringify([pack,variant,m.pool.map((a,i)=>[a.id,miss[i]])]);
      const pool=a.filter(a=>filter==='all'||(filter==='bio'?!a.x&&!a.z:filter==='hex'?a.x:a.z));
      const variants=Object.keys(vs).map(v=>{const n=pool.filter(x=>ownedSets[v].has(x.id)).length;return `<tr><td><span class="bp-a-variant-name"><img src="${goalImages[v]}" alt=""><b>${vs[v]}</b></span></td><td>${count(n,pool.length)}</td><td>${pool.length?pct(n/pool.length):'—'}${bar(n,pool.length)}</td></tr>`;}).join('');
      const progression=M.rarity.map(r=>{const xs=pool.filter(x=>x.r===r);if(!xs.length)return '';return `<tr><td><span style="color:var(--r-${r},currentColor)">${rarNames[r]}</span></td>${Object.keys(vs).map(v=>{const n=xs.filter(x=>ownedSets[v].has(x.id)).length;return `<td>${count(n,xs.length)}<small class="bp-a-meta">${pct(n/xs.length)}</small></td>`;}).join('')}</tr>`;}).join('');
      const rows=pool.map(x=>({name:x.n,total:copies(x),held:num(state.col?.[x.id]),released:num(state.reint?.[x.id]),donated:num(state.stats?.mu?.d?.[x.id])}));
      const total=a.reduce((s,x)=>s+copies(x),0);
      const luck=[['Brillantes',state.nShiny,.03],['Black cards',state.nBlack,.015]].map(([label,real,prob])=>{if(!Number.isFinite(real)||!total)return `<tr><td>${label}</td><td>${pct(prob)}</td><td colspan="4">Données insuffisantes</td></tr>`;const expected=total*prob,z=(real-expected)/Math.sqrt(total*prob*(1-prob));return `<tr><td>${label}</td><td>${pct(prob)}</td><td>${fmt(real)}</td><td>${fmt(expected)}</td><td>${pct(real/total)}</td><td>${z>0?'+':''}${z.toFixed(2)} σ</td></tr>`;}).join('');
      const rarityTable=M.rarity.map(r=>{const ids=m.pool.map((a,i)=>a.r===r?i:-1).filter(i=>i>=0);return ids.length?`<tr><td><span style="color:var(--r-${r},currentColor)">${rarNames[r]}</span></td><td>${ids.length}</td>${m.tables.map(t=>`<td>${pct(ids.reduce((s,i)=>s+t[i],0))}</td>`).join('')}</tr>`:'';}).join('');
      section.innerHTML=`
        <div class="section-head bp-a-heading"><h2>Analyse</h2><button class="btn" id="bp-a-refresh" type="button">Actualiser</button></div>
        <div class="bp-a-selectors"><span class="bp-a-label">Booster</span>${choices('pack',packs,pack,art,'bp-a-packs')}</div>
        <div class="bp-a-selectors"><span class="bp-a-label">Objectif</span>${choices('variant',vs,variant,v=>`<img src="${goalImages[v]}" alt="">`)}</div>
        <div class="bp-a-metrics">
          <div><h3>Chance de nouvelle carte</h3><span class="bp-a-big">${pct(p)}</span><small class="bp-a-meta">Par booster · ${fmt(left)} manquantes</small></div>
          <div><h3>Estimation de complétion</h3><div id="bp-a-est" aria-live="polite">${left?'Calcul…':'<span class="bp-a-big">0</span><small class="bp-a-meta">Collection complète</small>'}</div></div>
          <div><h3>Simulateur d’ouverture</h3><div class="bp-a-controls"><input type="number" id="bp-a-n" aria-label="Nombre de boosters simulés" value="${size}" min="100" max="100000" step="100"><button type="button" class="btn primary" id="bp-a-run">Simuler</button></div><small class="bp-a-meta">Boosters · sans dépense</small></div>
        </div>
        <div id="bp-a-sim" class="bp-a-sim-result" role="status"></div>
        <h3>Taux de drop</h3>${table(['Rareté','Espèces','1ʳᵉ','2ᵉ','3ᵉ','4ᵉ','5ᵉ'],rarityTable)}
        <details class="bp-a-note"><summary>Hypothèses de calcul</summary>Tirages ordinaires indépendants, hors cartes secrètes ou ultimes. La complétion utilise 500 parcours simulés pour le booster choisi, sans bonus. La simulation de la chance utilise une collection de départ fixe. « Espèces » inclut toutes les variantes.</details>
        <div class="section-head bp-a-heading bp-a-stats-heading"><h2>Statistiques</h2></div>
        <div class="bp-a-luck"><h3>Indice de chance</h3>${table(['Variante','Taux prévu','Obtenues','Attendues','Taux réel','Écart'],luck)}<p class="bp-a-note">${fmt(total)} cartes recensées · toutes collections · estimation historique selon les compteurs du jeu.</p></div>
        <div class="bp-a-selectors"><span class="bp-a-label">Collection analysée</span>${choices('filter',collectionNames,filter,k=>k==='all'?allArt:art(k),'bp-a-collections')}</div>
        <div class="bp-a-split"><div><h3>Complétion des variantes</h3>${table(['Variante','Obtenues','Progression'],variants)}<p class="bp-a-note">Espèces : toutes variantes confondues.</p></div><div><h3>Progression par rareté</h3>${table(['Rareté','Espèces','Brillantes','Black'],progression)}</div></div>
        <div class="bp-a-duplicates"><h3>Analyse des doublons</h3><div class="bp-a-controls"><input type="search" class="bp-a-search" id="bp-a-search" placeholder="Rechercher une espèce…" aria-label="Rechercher une espèce"><div class="bp-a-controls"><button class="btn" type="button" id="bp-a-most">Plus obtenues</button><button class="btn" type="button" id="bp-a-least">Moins obtenues</button></div></div>
          <div class="bp-a-scroll"><table id="bp-a-duplicates-table"><thead><tr>${[['name','Espèce'],['held','Album'],['released','Réintroductions'],['donated','Dons au musée'],['total','Total obtenu']].map(([k,n])=>`<th scope="col" data-bp-sort-th="${k}"><button type="button" class="bp-a-sort" data-bp-sort="${k}">${n}<span aria-hidden="true"></span></button></th>`).join('')}</tr></thead><tbody id="bp-a-duplicates-body"></tbody></table></div>
          <div class="bp-a-pagination"><small id="bp-a-page-label"></small><div class="bp-a-controls"><button class="btn" type="button" id="bp-a-prev">←</button><button class="btn" type="button" id="bp-a-next">→</button></div></div><p class="bp-a-note">Total = album + réintroductions + dons au musée. Espèces jamais obtenues incluses.</p></div>`;
      const $=s=>section.querySelector('#bp-a-'+s);
      $('refresh').onclick=()=>{estimateCache.clear();simCache=null;render();};
      for(const [kind,set] of [['pack',v=>{pack=v;simCache=null;}],['variant',v=>{variant=v;simCache=null;}],['filter',v=>{filter=v;page=0;}]])section.querySelectorAll(`[data-bp-${kind}]`).forEach(btn=>btn.onclick=()=>{const v=btn.getAttribute('data-bp-'+kind);if(btn.getAttribute('aria-pressed')==='true')return;set(v);render();section.querySelector(`[data-bp-${kind}="${v}"]`)?.focus({preventScroll:true});});
      function showEstimate(c){$('est').innerHTML=c.unreachable?'Impossible avec ce booster':`<span class="bp-a-big">${fmt(c.mean)} <small style="font-size:.46em">boosters</small></span><small class="bp-a-meta">Médiane ${fmt(c.median)} · 90 % ≤ ${fmt(c.p90)}</small>`;}
      if(left){if(estimateCache.has(modelKey))showEstimate(estimateCache.get(modelKey));else setTimeout(()=>{if(gen!==token||section.hidden)return;try{const c=M.completion(m,miss,500);if(estimateCache.size>=24)estimateCache.clear();estimateCache.set(modelKey,c);showEstimate(c);}catch(e){$('est').textContent='Estimation indisponible';}},25);}
      if(simCache?.key===modelKey)$('sim').innerHTML=simCache.html;
      $('n').onchange=e=>{size=Math.max(100,Math.min(100000,Math.floor(num(e.target.value)||10000)));e.target.value=size;};
      $('run').onclick=()=>{size=Math.max(100,Math.min(100000,Math.floor(num($('n').value)||10000)));$('n').value=size;const btn=$('run');btn.disabled=true;$('sim').textContent='Simulation…';setTimeout(()=>{if(gen!==token)return;try{const t=M.simulate(m,miss,size),sigma=Math.sqrt(p*(1-p)/size),ok=Math.abs(t.rate-p)<=4*sigma+1/size;const html=`<b>${fmt(t.n)} boosters simulés</b> · Théorie ${pct(p)} · Simulation ${pct(t.rate)}<small class="bp-a-meta">${ok?'Compatible avec la théorie':'Écart inhabituel'} · ${fmt(t.shiny)} brillantes · ${fmt(t.black)} black cards</small><details class="bp-a-note"><summary>Raretés simulées par position</summary>${table(['Rareté','Total','1','2','3','4','5'],M.rarity.map(r=>`<tr><td>${rarNames[r]}</td><td>${fmt(t.rar[r])}</td>${t.bySlot.map(slot=>`<td>${pct(slot[r]/t.n)}</td>`).join('')}</tr>`).join(''))}</details>`;simCache={key:modelKey,html};$('sim').innerHTML=html;}catch(e){$('sim').textContent='Simulation indisponible : '+e.message;}finally{btn.disabled=false;}},25);};
      const collator=new Intl.Collator('fr',{sensitivity:'base'}),normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      function renderRows(){const filtered=rows.filter(x=>normalize(x.name).includes(normalize(search))).sort((x,y)=>direction*(sort==='name'?collator.compare(x.name,y.name):x[sort]-y[sort])||collator.compare(x.name,y.name));const len=filtered.length,max=Math.max(0,Math.ceil(len/15)-1);page=Math.min(page,max);$('duplicates-body').innerHTML=filtered.slice(page*15,page*15+15).map(x=>`<tr><td>${esc(x.name)}</td><td>${fmt(x.held)}</td><td>${fmt(x.released)}</td><td>${fmt(x.donated)}</td><td><b>${fmt(x.total)}</b></td></tr>`).join('')||'<tr><td colspan="5">Aucune espèce trouvée.</td></tr>';$('page-label').textContent=len?`${page*15+1}–${Math.min(len,page*15+15)} sur ${len} espèces`:'0 espèce';$('prev').disabled=page===0;$('next').disabled=page===max;section.querySelectorAll('[data-bp-sort-th]').forEach(th=>{const active=th.dataset.bpSortTh===sort;th.setAttribute('aria-sort',active?(direction===1?'ascending':'descending'):'none');th.querySelector('span').textContent=active?(direction===1?' ↑':' ↓'):'';});for(const [id,d] of [['most',-1],['least',1]]){$(id).setAttribute('aria-pressed',String(sort==='total'&&direction===d));}}
      $('search').value=search;$('search').oninput=e=>{search=e.target.value;page=0;renderRows();};$('prev').onclick=()=>{page--;renderRows();};$('next').onclick=()=>{page++;renderRows();};for(const [id,d] of [['most',-1],['least',1]])$(id).onclick=()=>{sort='total';direction=d;page=0;renderRows();};section.querySelectorAll('[data-bp-sort]').forEach(b=>b.onclick=()=>{const k=b.dataset.bpSort;direction=k===sort?-direction:k==='name'?1:-1;sort=k;page=0;renderRows();});renderRows();
    }
    new MutationObserver(()=>{if(!section.hidden&&!section.firstChild)render();}).observe(section,{attributes:true,attributeFilter:['hidden']});
  })();
  // BLACKPILOT_ANALYSIS_END
  const $ = id => root.getElementById(id);
  // URL publique fixe ; le module thèmes consulte uniquement version.json pour les mises à jour.
  const updateLink = root.getElementById('bp-website');
  if (/^https:\/\/[^\s]+$/i.test(SITE_URL)) {
    updateLink.href = SITE_URL;
  } else {
    updateLink.removeAttribute('href');
    updateLink.setAttribute('aria-disabled', 'true');
    updateLink.title = 'Installe BlackPilot depuis sa page GitHub Pages pour activer ce lien.';
  }

  const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = n => new Intl.NumberFormat('fr-BE',{maximumFractionDigits:0}).format(Number(n)||0);
  const pct = n => (100*n).toLocaleString('fr-BE',{minimumFractionDigits:2,maximumFractionDigits:3})+' %';
  const sleep = ms => new Promise(resolve=>setTimeout(resolve,ms));
  const NAME={bio:'Biome',hex:'Hexapoda',ext:'Extincta'};
  const RARITY_NAME={c:'Commune',u:'Peu commune',r:'Rare',e:'Épique',l:'Légendaire',m:'Mythique'};
  // Public species catalogue names, scientific names and photo slugs, extracted from the provided game JavaScript.
  const CARD_META=[["Renard roux","Vulpes vulpes",null],["Raton laveur","Procyon lotor",null],["Écureuil roux","Sciurus vulgaris",null],["Flamant rose","Phoenicopterus roseus",null],["Kangourou roux","Osphranter rufus",null],["Pygargue à tête blanche","Haliaeetus leucocephalus",null],["Loup gris","Canis lupus",null],["Grand dauphin","Tursiops truncatus",null],["Toucan toco","Ramphastos toco",null],["Chouette effraie","Tyto alba",null],["Jaguar","Panthera onca",null],["Manchot empereur","Aptenodytes forsteri",null],["Bison d'Europe","Bison bonasus",null],["Zèbre des plaines","Equus quagga",null],["Rhinocéros blanc","Ceratotherium simum",null],["Loup à crinière","Chrysocyon brachyurus",null],["Lion","Panthera leo",null],["Ours blanc","Ursus maritimus",null],["Guépard","Acinonyx jubatus",null],["Girafe","Giraffa camelopardalis",null],["Panda géant","Ailuropoda melanoleuca",null],["Hippopotame","Hippopotamus amphibius",null],["Tigre","Panthera tigris",null],["Éléphant de savane","Loxodonta africana",null],["Requin-baleine","Rhincodon typus",null],["Panda roux","Ailurus fulgens",null],["Chimpanzé","Pan troglodytes",null],["Orang-outan de Bornéo","Pongo pygmaeus",null],["Gorille des plaines","Gorilla gorilla gorilla",null],["Axolotl","Ambystoma mexicanum",null],["Hérisson d'Europe","Erinaceus europaeus","european-hedgehog"],["Blaireau européen","Meles meles","european-badger"],["Lynx boréal","Lynx lynx","eurasian-lynx"],["Ours brun","Ursus arctos","brown-bear"],["Martin-pêcheur d'Europe","Alcedo atthis","common-kingfisher"],["Cigogne blanche","Ciconia ciconia","white-stork"],["Loutre d'Europe","Lutra lutra","eurasian-otter"],["Lynx pardelle","Lynx pardinus","iberian-lynx"],["Vison d'Europe","Mustela lutreola","european-mink"],["Suricate","Suricata suricatta","meerkat"],["Autruche d'Afrique","Struthio camelus","common-ostrich"],["Okapi","Okapia johnstoni","okapi"],["Lycaon","Lycaon pictus","african-wild-dog"],["Rhinocéros noir","Diceros bicornis","black-rhinoceros"],["Éléphant d'Asie","Elephas maximus","asian-elephant"],["Dragon de Komodo","Varanus komodoensis","komodo-dragon"],["Rhinocéros indien","Rhinoceros unicornis","indian-rhinoceros"],["Pangolin javanais","Manis javanica","sunda-pangolin"],["Tapir de Malaisie","Tapirus indicus","malayan-tapir"],["Paon bleu","Pavo cristatus","indian-peafowl"],["Nasique","Nasalis larvatus","proboscis-monkey"],["Macaque japonais","Macaca fuscata","japanese-macaque"],["Canard mandarin","Aix galericulata","mandarin-duck"],["Ours lippu","Melursus ursinus","sloth-bear"],["Bison d'Amérique","Bison bison","american-bison"],["Paresseux à gorge brune","Bradypus variegatus","brown-throated-sloth"],["Capybara","Hydrochoerus hydrochaeris","capybara"],["Ara rouge","Ara macao","scarlet-macaw"],["Tamanoir","Myrmecophaga tridactyla","giant-anteater"],["Tamarin lion doré","Leontopithecus rosalia","golden-lion-tamarin"],["Alligator d'Amérique","Alligator mississippiensis","american-alligator"],["Phyllobate terrible","Phyllobates terribilis","golden-poison-frog"],["Condor de Californie","Gymnogyps californianus","california-condor"],["Koala","Phascolarctos cinereus","koala"],["Ornithorynque","Ornithorhynchus anatinus","platypus"],["Échidné à nez court","Tachyglossus aculeatus","short-beaked-echidna"],["Diable de Tasmanie","Sarcophilus harrisii","tasmanian-devil"],["Kakapo","Strigops habroptila","kakap"],["Martin-chasseur géant","Dacelo novaeguineae","laughing-kookaburra"],["Wombat commun","Vombatus ursinus","common-wombat"],["Crocodile marin","Crocodylus porosus","saltwater-crocodile"],["Quokka","Setonix brachyurus","quokka"],["Kéa","Nestor notabilis","kea"],["Émeu d'Australie","Dromaius novaehollandiae","emu"],["Casoar à casque","Casuarius casuarius","southern-cassowary"],["Sphénodon","Sphenodon punctatus","tuatara"],["Baleine à bosse","Megaptera novaeangliae","humpback-whale"],["Baleine bleue","Balaenoptera musculus","blue-whale"],["Tortue imbriquée","Eretmochelys imbricata","hawksbill-sea-turtle"],["Grand requin blanc","Carcharodon carcharias","great-white-shark"],["Requin-marteau halicorne","Sphyrna lewini","scalloped-hammerhead"],["Dugong","Dugong dugon","dugong"],["Loutre de mer","Enhydra lutris","sea-otter"],["Narval","Monodon monoceros","narwhal"],["Tortue luth","Dermochelys coriacea","leatherback-sea-turtle"],["Cachalot","Physeter macrocephalus","sperm-whale"],["Béluga","Delphinapterus leucas","beluga-whale"],["Raie manta océanique","Mobula birostris","giant-oceanic-manta-ray"],["Panthère des neiges","Panthera uncia","snow-leopard"],["Harfang des neiges","Bubo scandiacus","snowy-owl"],["Renard polaire","Vulpes lagopus","arctic-fox"],["Morse","Odobenus rosmarus","walrus"],["Renne","Rangifer tarandus","reindeer"],["Bœuf musqué","Ovibos moschatus","muskox"],["Manchot royal","Aptenodytes patagonicus","king-penguin"],["Albatros hurleur","Diomedea exulans","wandering-albatross"],["Bouquetin des Alpes","Capra ibex","alpine-ibex"],["Gypaète barbu","Gypaetus barbatus","bearded-vulture"],["Macareux moine","Fratercula arctica","atlantic-puffin"],["Vigogne","Vicugna vicugna","vicu-a"],["Cerf élaphe","Cervus elaphus","red-deer"],["Sanglier","Sus scrofa","wild-boar"],["Castor d'Europe","Castor fiber","eurasian-beaver"],["Héron cendré","Ardea cinerea","grey-heron"],["Martre des pins","Martes martes","european-pine-marten"],["Chat forestier","Felis silvestris","european-wildcat"],["Aigle royal","Aquila chrysaetos","golden-eagle"],["Hibou grand-duc","Bubo bubo","eurasian-eagle-owl"],["Salamandre tachetée","Salamandra salamandra","fire-salamander"],["Tortue d'Hermann","Testudo hermanni","hermann-s-tortoise"],["Hamster d'Europe","Cricetus cricetus","european-hamster"],["Huppe fasciée","Upupa epops","eurasian-hoopoe"],["Rouge-gorge familier","Erithacus rubecula","european-robin"],["Anguille d'Europe","Anguilla anguilla","european-eel"],["Loir gris","Glis glis","edible-dormouse"],["Léopard","Panthera pardus","leopard"],["Hyène tachetée","Crocuta crocuta","spotted-hyena"],["Bonobo","Pan paniscus","bonobo"],["Zèbre de Grévy","Equus grevyi","grevy-s-zebra"],["Bec-en-sabot du Nil","Balaeniceps rex","shoebill"],["Grue royale","Balearica regulorum","grey-crowned-crane"],["Perroquet jaco","Psittacus erithacus","grey-parrot"],["Crocodile du Nil","Crocodylus niloticus","nile-crocodile"],["Maki catta","Lemur catta","ring-tailed-lemur"],["Aye-aye","Daubentonia madagascariensis","aye-aye"],["Fennec","Vulpes zerda","fennec-fox"],["Messager sagittaire","Sagittarius serpentarius","secretarybird"],["Mandrill","Mandrillus sphinx","mandrill"],["Addax","Addax nasomaculatus","addax"],["Panthère nébuleuse","Neofelis nebulosa","clouded-leopard"],["Ours noir d'Asie","Ursus thibetanus","asian-black-bear"],["Ours malais","Helarctos malayanus","sun-bear"],["Gavial du Gange","Gavialis gangeticus","gharial"],["Cobra royal","Ophiophagus hannah","king-cobra"],["Vautour royal","Sarcogyps calvus","red-headed-vulture"],["Rhinocéros de Sumatra","Dicerorhinus sumatrensis","sumatran-rhinoceros"],["Siamang","Symphalangus syndactylus","siamang"],["Binturong","Arctictis binturong","binturong"],["Calao bicorne","Buceros bicornis","great-hornbill"],["Rhinopithèque de Roxellane","Rhinopithecus roxellana","golden-snub-nosed-monkey"],["Aigle des Philippines","Pithecophaga jefferyi","philippine-eagle"],["Salamandre géante de Chine","Andrias davidianus","chinese-giant-salamander"],["Grue du Japon","Grus japonensis","red-crowned-crane"],["Tarsier des Philippines","Carlito syrichta","philippine-tarsier"],["Puma","Puma concolor","cougar"],["Ocelot","Leopardus pardalis","ocelot"],["Ours noir","Ursus americanus","american-black-bear"],["Ours à lunettes","Tremarctos ornatus","spectacled-bear"],["Harpie féroce","Harpia harpyja","harpy-eagle"],["Putois à pieds noirs","Mustela nigripes","black-footed-ferret"],["Loutre géante","Pteronura brasiliensis","giant-otter"],["Ara hyacinthe","Anodorhynchus hyacinthinus","hyacinth-macaw"],["Iguane marin","Amblyrhynchus cristatus","marine-iguana"],["Fou à pieds bleus","Sula nebouxii","blue-footed-booby"],["Tamarin empereur","Saguinus imperator","emperor-tamarin"],["Rainette aux yeux rouges","Agalychnis callidryas","agalychnis-callidryas"],["Tatou à neuf bandes","Dasypus novemcinctus","nine-banded-armadillo"],["Opossum de Virginie","Didelphis virginiana","virginia-opossum"],["Phalanger volant","Petaurus breviceps","sugar-glider"],["Kangourou arboricole","Dendrolagus goodfellowi","goodfellow-s-tree-kangaroo"],["Numbat","Myrmecobius fasciatus","numbat"],["Grand bilby","Macrotis lagotis","greater-bilby"],["Lézard à collerette","Chlamydosaurus kingii","frilled-neck-lizard"],["Moloch","Moloch horridus","thorny-devil"],["Ménure superbe","Menura novaehollandiae","superb-lyrebird"],["Kiwi de Mantell","Apteryx mantelli","north-island-brown-kiwi"],["Manchot antipode","Megadyptes antipodes","yellow-eyed-penguin"],["Paradisier de Raggi","Paradisaea raggiana","raggiana-bird-of-paradise"],["Cacatoès à huppe jaune","Cacatua galerita","sulphur-crested-cockatoo"],["Takahé","Porphyrio hochstetteri","takahe"],["Chat marsupial à queue tachetée","Dasyurus maculatus","spotted-tailed-quoll"],["Loriquet arc-en-ciel","Trichoglossus moluccanus","rainbow-lorikeet"],["Rorqual commun","Balaenoptera physalus","fin-whale"],["Dauphin d'Hector","Cephalorhynchus hectori","hector-s-dolphin"],["Tortue verte","Chelonia mydas","green-sea-turtle"],["Tortue caouanne","Caretta caretta","loggerhead-sea-turtle"],["Requin-tigre","Galeocerdo cuvier","tiger-shark"],["Requin mako","Isurus oxyrinchus","shortfin-mako-shark"],["Poisson-lune","Mola mola","ocean-sunfish"],["Napoléon","Cheilinus undulatus","humphead-wrasse"],["Dragon de mer feuillu","Phycodurus eques","leafy-seadragon"],["Phoque moine de Méditerranée","Monachus monachus","mediterranean-monk-seal"],["Lamantin des Caraïbes","Trichechus manatus","west-indian-manatee"],["Grand requin-marteau","Sphyrna mokarran","great-hammerhead"],["Dauphin à long bec","Stenella longirostris","spinner-dolphin"],["Limule","Limulus polyphemus","atlantic-horseshoe-crab"],["Baleine boréale","Balaena mysticetus","bowhead-whale"],["Phoque du Groenland","Pagophilus groenlandicus","harp-seal"],["Manchot Adélie","Pygoscelis adeliae","adelie-penguin"],["Manchot papou","Pygoscelis papua","gentoo-penguin"],["Sterne arctique","Sterna paradisaea","arctic-tern"],["Glouton","Gulo gulo","wolverine"],["Lièvre d'Amérique","Lepus americanus","snowshoe-hare"],["Chamois","Rupicapra rupicapra","chamois"],["Marmotte des Alpes","Marmota marmota","alpine-marmot"],["Condor des Andes","Vultur gryphus","andean-condor"],["Tahr de l'Himalaya","Hemitragus jemlahicus","himalayan-tahr"],["Léopard de mer","Hydrurga leptonyx","leopard-seal"],["Lagopède alpin","Lagopus muta","rock-ptarmigan"],["Hermine","Mustela erminea","stoat"],["Grand tétras","Tetrao urogallus","western-capercaillie"],["Cigogne noire","Ciconia nigra","black-stork"],["Vautour moine","Aegypius monachus","cinereous-vulture"],["Vipère d'Orsini","Vipera ursinii","meadow-viper"],["Desman des Pyrénées","Galemys pyrenaicus","pyrenean-desman"],["Écrevisse à pattes blanches","Austropotamobius pallipes","white-clawed-crayfish"],["Ange de mer","Squatina squatina","angelshark"],["Phacochère commun","Phacochoerus africanus","common-warthog"],["Gnou bleu","Connochaetes taurinus","blue-wildebeest"],["Caracal","Caracal caracal","caracal"],["Calao terrestre du Sud","Bucorvus leadbeateri","southern-ground-hornbill"],["Hippopotame pygmée","Choeropsis liberiensis","pygmy-hippopotamus"],["Pangolin à ventre blanc","Phataginus tricuspis","white-bellied-pangolin"],["Vautour africain","Gyps africanus","white-backed-vulture"],["Chat de Pallas","Otocolobus manul","pallas-s-cat"],["Faisan doré","Chrysolophus pictus","golden-pheasant"],["Python réticulé","Malayopython reticulatus","reticulated-python"],["Saïga","Saiga tatarica","saiga-antelope"],["Gaur","Bos gaurus","gaur"],["Takin","Budorcas taxicolor","takin"],["Dhole","Cuon alpinus","dhole"],["Coati roux","Nasua nasua","south-american-coati"],["Moufette rayée","Mephitis mephitis","striped-skunk"],["Colibri à gorge rubis","Archilochus colubris","ruby-throated-hummingbird"],["Quetzal resplendissant","Pharomachrus mocinno","resplendent-quetzal"],["Tapir terrestre","Tapirus terrestris","south-american-tapir"],["Tatou géant","Priodontes maximus","giant-armadillo"],["Tamarin pinché","Saguinus oedipus","cotton-top-tamarin"],["Wallaby de Bennett","Notamacropus rufogriseus","red-necked-wallaby"],["Phalanger renard","Trichosurus vulpecula","common-brushtail-possum"],["Cacatoès banksien","Calyptorhynchus banksii","red-tailed-black-cockatoo"],["Wallaby des rochers à pattes jaunes","Petrogale xanthopus","yellow-footed-rock-wallaby"],["Gecko à crête","Correlophus ciliatus","crested-gecko"],["Renard volant à tête grise","Pteropus poliocephalus","grey-headed-flying-fox"],["Cagou huppé","Rhynochetos jubatus","kagu"],["Pieuvre commune","Octopus vulgaris","common-octopus"],["Marsouin commun","Phocoena phocoena","harbour-porpoise"],["Otarie de Steller","Eumetopias jubatus","steller-sea-lion"],["Requin à pointes noires","Carcharhinus melanopterus","blacktip-reef-shark"],["Hippocampe jaune","Hippocampus kuda","yellow-seahorse"],["Tortue olivâtre","Lepidochelys olivacea","olive-ridley-sea-turtle"],["Requin-zèbre","Stegostoma tigrinum","zebra-shark"],["Lièvre arctique","Lepus arcticus","arctic-hare"],["Phoque de Weddell","Leptonychotes weddellii","weddell-seal"],["Lynx du Canada","Lynx canadensis","canada-lynx"],["Bruant des neiges","Plectrophenax nivalis","snow-bunting"],["Gorfou sauteur","Eudyptes chrysocome","southern-rockhopper-penguin"],["Chinchilla à longue queue","Chinchilla lanigera","long-tailed-chinchilla"],["Loup d'Éthiopie","Canis simensis","ethiopian-wolf"],["Grue de Sibérie","Leucogeranus leucogeranus","siberian-crane"],["Ocellé de Gross","Pseudochazara cingovskii","h-pseudochazara-cingovskii"],["Ocellé andalou","Pseudochazara williamsi","h-pseudochazara-williamsi"],["Thestor de Kaplan","Thestor kaplani","h-thestor-kaplani"],["Rosier de Ceylan","Atrophaneura jophon","h-atrophaneura-jophon"],["Sphinx des prairies","Euproserpinus wiesti","h-euproserpinus-wiesti"],["Ornithoptère de la reine Alexandra","Ornithoptera alexandrae","h-ornithoptera-alexandrae"],["Machaon jamaïcain","Papilio homerus","h-papilio-homerus"],["Machaon de Ludlow","Bhutanitis ludlowi","h-bhutanitis-ludlowi"],["Cuivré de la bistorte","Lycaena helle","h-lycaena-helle"],["Moiré des Sudètes","Erebia sudetica","h-erebia-sudetica"],["Bogong","Agrotis infusa","h-agrotis-infusa"],["Sablé piémontais","Polyommatus humedasae","h-polyommatus-humedasae"],["Piéride de la capucine","Pieris cheiranthi","h-pieris-cheiranthi"],["Paon de Luçon","Papilio chikae","h-papilio-chikae"],["Baronia à antennes courtes","Baronia brevicornis","h-baronia-brevicornis"],["Ocellé rouméliote","Pseudochazara orestes","h-pseudochazara-orestes"],["Cuivré de Bathurst","Paralucia spinifera","h-paralucia-spinifera"],["Azuré bétique","Polyommatus golgus","h-polyommatus-golgus"],["Porte-queue de Godeffroy","Papilio godeffroyi","h-papilio-godeffroyi"],["Hespérie du Dakota","Hesperia dacotae","h-hesperia-dacotae"],["Isabelle","Graellsia isabellae","h-graellsia-isabellae"],["Bacchante","Lopinga achine","h-lopinga-achine"],["Ornithoptère de Bornéo","Troides andromache","h-troides-andromache"],["Apollon autocrate","Parnassius autocrator","h-parnassius-autocrator"],["Vulcain de Kamehameha","Vanessa tameamea","h-vanessa-tameamea"],["Nymphe d'Électre","Idea electra","h-idea-electra"],["Papillon La Pâture","Papilio phorbanta","h-papilio-phorbanta"],["Cuivré des Balkans","Lycaena ottomanus","h-lycaena-ottomanus"],["Moiré provençal","Erebia epistygne","h-erebia-epistygne"],["Cuivré d'Hermès","Lycaena hermes","h-lycaena-hermes"],["Ornithoptère de Buru","Troides prattorum","h-troides-prattorum"],["Porte-queue de Jordan","Papilio jordani","h-papilio-jordani"],["Hespérie de la ballote","Carcharodus baeticus","h-carcharodus-baeticus"],["Nacré de l'Uncompahgre","Boloria acrocnema","h-boloria-acrocnema"],["Ornithoptère d'Obi","Ornithoptera aesacus","h-ornithoptera-aesacus"],["Voilier de Levassor","Graphium levassori","h-graphium-levassori"],["Kaisar-i-Hind","Teinopalpus imperialis","h-teinopalpus-imperialis"],["Papillon de Gifu","Luehdorfia japonica","h-luehdorfia-japonica"],["Azuré du serpolet","Phengaris arion","h-phengaris-arion"],["Cuivré des marais","Lycaena dispar","h-lycaena-dispar"],["Petit Apollon","Parnassius phoebus","h-parnassius-phoebus"],["Faux Apollon","Archon apollinus","h-archon-apollinus"],["Azuré des paluds","Phengaris nausithous","h-phengaris-nausithous"],["Monarque","Danaus plexippus","h-danaus-plexippus"],["Belle-Dame","Vanessa cardui","h-vanessa-cardui"],["Vulcain","Vanessa atalanta","h-vanessa-atalanta"],["Apollon","Parnassius apollo","h-parnassius-apollo"],["Flambé","Iphiclides podalirius","h-iphiclides-podalirius"],["Morio","Nymphalis antiopa","h-nymphalis-antiopa"],["Sylvandre","Hipparchia fagi","h-hipparchia-fagi"],["Papillon du céleri","Papilio polyxenes","h-papilio-polyxenes"],["Diane","Zerynthia polyxena","h-zerynthia-polyxena"],["Thècle du chêne","Favonius quercus","h-favonius-quercus"],["Thècle du bouleau","Thecla betulae","h-thecla-betulae"],["Petit monarque","Danaus chrysippus","h-danaus-chrysippus"],["Vice-roi","Limenitis archippus","h-limenitis-archippus"],["Porte-queue africain","Papilio dardanus","h-papilio-dardanus"],["Ornithoptère goliath","Ornithoptera goliath","h-ornithoptera-goliath"],["Ornithoptère commun","Troides helena","h-troides-helena"],["Voilier bleu","Graphium sarpedon","h-graphium-sarpedon"],["Grand porte-queue","Papilio cresphontes","h-papilio-cresphontes"],["Machaon bleu","Battus philenor","h-battus-philenor"],["Piéride des jardins","Phoebis sennae","h-phoebis-sennae"],["Pensée bleue","Junonia orithya","h-junonia-orithya"],["Polyphème d'Amérique","Antheraea polyphemus","h-antheraea-polyphemus"],["Semi-Apollon","Parnassius mnemosyne","h-parnassius-mnemosyne"],["Aurore de Provence","Anthocharis euphenoides","h-anthocharis-euphenoides"],["Tristan","Aphantopus hyperantus","h-aphantopus-hyperantus"],["Libellule bekko","Libellula angelina","h-libellula-angelina"],["Demoiselle cramoisie d'Hawaï","Megalagrion leptodemas","h-megalagrion-leptodemas"],["Libellule des Bonin","Boninthemis insularis","h-boninthemis-insularis"],["Demoiselle de Seidenschwarz","Risiocnemis seidenschwarzi","h-risiocnemis-seidenschwarzi"],["Nymphe de Grèce","Pyrrhosoma elisabethae","h-pyrrhosoma-elisabethae"],["Aeschne thylacine","Acanthaeschna victoria","h-acanthaeschna-victoria"],["Demoiselle d'Ueno","Rhinocypha uenoi","h-rhinocypha-uenoi"],["Presba rustique","Syncordulia serendipator","h-syncordulia-serendipator"],["Agrion de San Francisco","Ischnura gemina","h-ischnura-gemina"],["Demoiselle du Pacifique","Megalagrion pacificum","h-megalagrion-pacificum"],["Demoiselle orange et noire d'Hawaï","Megalagrion xanthomelas","h-megalagrion-xanthomelas"],["Caloptéryx de Syrie","Calopteryx syriaca","h-calopteryx-syriaca"],["Aeschne des Galápagos","Rhionaeschna galapagoensis","h-rhionaeschna-galapagoensis"],["Demoiselle bleue des rivières","Metacnemis valida","h-metacnemis-valida"],["Libellule de De Fonseka","Lyriothemis defonsekai","h-lyriothemis-defonsekai"],["Demoiselle d'Austen","Drepanosticta austeni","h-drepanosticta-austeni"],["Cordulie splendide","Macromia splendens","h-macromia-splendens"],["Déesse précieuse","Nehalennia speciosa","h-nehalennia-speciosa"],["Lutin arlequin","Pseudagrion newtoni","h-pseudagrion-newtoni"],["Libellule pourpre","Libellula jesseana","h-libellula-jesseana"],["Presba dorée","Syncordulia legator","h-syncordulia-legator"],["Demoiselle Umma","Umma femina","h-umma-femina"],["Orthetrum insaisissable","Orthetrum rubens","h-orthetrum-rubens"],["Libellule à manteau sombre","Brachythemis fuscopalliata","h-brachythemis-fuscopalliata"],["Chlorogomphe aux ailes jaunes","Chlorogomphus xanthoptera","h-chlorogomphus-xanthoptera"],["Gomphe du Levant","Onychogomphus macrodon","h-onychogomphus-macrodon"],["Demoiselle Zoé","Paraphlebia zoe","h-paraphlebia-zoe"],["Pétalure du Chili","Phyllopetalia excrescens","h-phyllopetalia-excrescens"],["Gomphe de Graslin","Gomphus graslinii","h-gomphus-graslinii"],["Agrion de Mercure","Coenagrion mercuriale","h-coenagrion-mercuriale"],["Leste élégant","Chlorolestes elegans","h-chlorolestes-elegans"],["Gomphe à trois cornes","Ceratogomphus triceraticus","h-ceratogomphus-triceraticus"],["Pennipatte orangé","Platycnemis acutipennis","h-platycnemis-acutipennis"],["Anax empereur","Anax imperator","h-anax-imperator"],["Caloptéryx éclatant","Calopteryx splendens","h-calopteryx-splendens"],["Caloptéryx vierge","Calopteryx virgo","h-calopteryx-virgo"],["Libellule déprimée","Libellula depressa","h-libellula-depressa"],["Libellule à quatre taches","Libellula quadrimaculata","h-libellula-quadrimaculata"],["Æschne bleue","Aeshna cyanea","h-aeshna-cyanea"],["Sympétrum rouge sang","Sympetrum sanguineum","h-sympetrum-sanguineum"],["Crocothémis écarlate","Crocothemis erythraea","h-crocothemis-erythraea"],["Libellule globe-trotter","Pantala flavescens","h-pantala-flavescens"],["Orthétrum réticulé","Orthetrum cancellatum","h-orthetrum-cancellatum"],["Cordulégastre annelé","Cordulegaster boltonii","h-cordulegaster-boltonii"],["Nymphe au corps de feu","Pyrrhosoma nymphula","h-pyrrhosoma-nymphula"],["Leste vert","Chalcolestes viridis","h-chalcolestes-viridis"],["Anax de juin","Anax junius","h-anax-junius"],["Trithémis pourpré","Trithemis annulata","h-trithemis-annulata"],["Libellule pie des rizières","Neurothemis tullia","h-neurothemis-tullia"],["Hémiphlébie","Hemiphlebia mirabilis","h-hemiphlebia-mirabilis"],["Aeschne majestueuse","Epiaeschna heros","h-epiaeschna-heros"],["Nécrophore américain","Nicrophorus americanus","h-nicrophorus-americanus"],["Hanneton de Cromwell","Prodontria lewisi","h-prodontria-lewisi"],["Cicindèle des dunes roses","Cicindela albissima","h-cicindela-albissima"],["Élaphre vert du delta","Elaphrus viridis","h-elaphrus-viridis"],["Longicorne géant des Fidji","Xixuthrus heros","h-xixuthrus-heros"],["Bupreste splendide","Buprestis splendens","h-buprestis-splendens"],["Cicindèle puritaine","Cicindela puritana","h-cicindela-puritana"],["Longicorne des Carpates","Pseudogaurotina excellens","h-pseudogaurotina-excellens"],["Longicorne de Pitt","Xylotoles costatus","h-xylotoles-costatus"],["Rosalie des Alpes","Rosalia alpina","h-rosalia-alpina"],["Grand capricorne","Cerambyx cerdo","h-cerambyx-cerdo"],["Grand dytique","Dytiscus latissimus","h-dytiscus-latissimus"],["Longicorne à dents de sabre","Macrodontia cervicornis","h-macrodontia-cervicornis"],["Morime funèbre","Morimus funereus","h-morimus-funereus"],["Taupin violacé","Limoniscus violaceus","h-limoniscus-violaceus"],["Ténébrion de Frégate","Polposipus herculeanus","h-polposipus-herculeanus"],["Carabe d'Olympe","Carabus olympiae","h-carabus-olympiae"],["Graphodère à deux lignes","Graphoderus bilineatus","h-graphoderus-bilineatus"],["Coléoptère des grottes glacées","Glacicavicola bathyscioides","h-glacicavicola-bathyscioides"],["Charançon girafe","Trachelophorus giraffa","h-trachelophorus-giraffa"],["Pique-prune","Osmoderma eremita","h-osmoderma-eremita"],["Carabe embrouillé","Carabus intricatus","h-carabus-intricatus"],["Lucane cerf-volant","Lucanus cervus","h-lucanus-cervus"],["Luciole commune","Photinus pyralis","h-photinus-pyralis"],["Cucujus vermillon","Cucujus cinnaberinus","h-cucujus-cinnaberinus"],["Lucane tétraodon","Lucanus tetraodon","h-lucanus-tetraodon"],["Monochame tailleur","Monochamus sartor","h-monochamus-sartor"],["Bousier empereur","Sulcophanaeus imperator","h-sulcophanaeus-imperator"],["Luciole synchrone","Photinus carolinus","h-photinus-carolinus"],["Bousier buffle","Bubas bubalus","h-bubas-bubalus"],["Bousier rouleur austral","Scarabaeus ambiguus","h-scarabaeus-ambiguus"],["Lucane barberousse","Lucanus barbarossa","h-lucanus-barbarossa"],["Bousier indigo","Canthon indigaceus","h-canthon-indigaceus"],["Luciole d'hiver","Ellychnia corrusca","h-ellychnia-corrusca"],["Lepture treillissée","Evodinus clathratus","h-evodinus-clathratus"],["Fourmi dinosaure","Nothomyrmecia macrops","h-nothomyrmecia-macrops"],["Bourdon de Franklin","Bombus franklini","h-bombus-franklini"],["Bourdon à tache rousse","Bombus affinis","h-bombus-affinis"],["Fourmi relique du Sri Lanka","Aneuretus simoni","h-aneuretus-simoni"],["Fourmi Dracula","Adetomyrma venatrix","h-adetomyrma-venatrix"],["Bourdon de Crotch","Bombus crotchii","h-bombus-crotchii"],["Bourdon des plaines du Sud","Bombus fraternus","h-bombus-fraternus"],["Bourdon de Hauer","Bombus haueri","h-bombus-haueri"],["Bourdon à tête courte","Bombus brachycephalus","h-bombus-brachycephalus"],["Bourdon géant de Patagonie","Bombus dahlbomii","h-bombus-dahlbomii"],["Abeille géante de Wallace","Megachile pluto","h-megachile-pluto"],["Bourdon à bandes jaunes","Bombus terricola","h-bombus-terricola"],["Bourdon de l'Ouest","Bombus occidentalis","h-bombus-occidentalis"],["Bourdon américain","Bombus pensylvanicus","h-bombus-pensylvanicus"],["Bourdon doré","Bombus fervidus","h-bombus-fervidus"],["Bourdon alpin","Bombus alpinus","h-bombus-alpinus"],["Bourdon velouté","Bombus confusus","h-bombus-confusus"],["Fourmi amazone luisante","Polyergus lucidus","h-polyergus-lucidus"],["Bourdon de Morrison","Bombus morrisoni","h-bombus-morrisoni"],["Fourmi parasite ultime","Teleutomyrmex schneideri","h-teleutomyrmex-schneideri"],["Bourdon des pommiers","Bombus pomorum","h-bombus-pomorum"],["Fourmi rousse des bois","Formica rufa","h-formica-rufa"],["Fourmi des prés","Formica pratensis","h-formica-pratensis"],["Fourmi velue des bois","Formica lugubris","h-formica-lugubris"],["Collète des prés salés","Colletes halophilus","h-colletes-halophilus"],["Bourdon des champs","Bombus pascuorum","h-bombus-pascuorum"],["Anthophore aux pattes poilues","Anthophora plumipes","h-anthophora-plumipes"],["Andrène fauve","Andrena fulva","h-andrena-fulva"],["Collète du lierre","Colletes hederae","h-colletes-hederae"],["Abeille maçonne","Megachile parietina","h-megachile-parietina"],["Bourdon des arbres","Bombus hypnorum","h-bombus-hypnorum"],["Bourdon fébrile","Bombus impatiens","h-bombus-impatiens"],["Bourdon funèbre","Bombus funebris","h-bombus-funebris"],["Bourdon des friches","Bombus ruderatus","h-bombus-ruderatus"],["Mélecte deuil","Melecta luctuosa","h-melecta-luctuosa"],["Macropis d'Europe","Macropis europaea","h-macropis-europaea"],["Nomade de Goodenough","Nomada goodeniana","h-nomada-goodeniana"],["Bourdon à face jaune","Bombus vosnesenskii","h-bombus-vosnesenskii"],["Amégille des Canaries","Amegilla canifrons","h-amegilla-canifrons"],["Mégachile à pattes de lièvre","Megachile lagopoda","h-megachile-lagopoda"],["Bourdon des Pyrénées","Bombus pyrenaeus","h-bombus-pyrenaeus"],["Grillon des rochers de Mahé","Phalangacris alluaudi","h-phalangacris-alluaudi"],["Criquet de Maspalomas","Dericorys minutus","h-dericorys-minutus"],["Sauterelle de Duplessis","Griffiniana duplessisae","h-griffiniana-duplessisae"],["Criquet danseur d'Épire","Chorthippus lacustris","h-chorthippus-lacustris"],["Grillon des mélèzes","Oecanthus laricis","h-oecanthus-laricis"],["Éphippigère de Baetica","Baetica ustulata","h-baetica-ustulata"],["Criquet du mont Baldo","Pseudoprumna baldensis","h-pseudoprumna-baldensis"],["Sauterelle verte de La Palma","Calliphona palmensis","h-calliphona-palmensis"],["Criquet caméléon","Kosciuscola tristis","h-kosciuscola-tristis"],["Magicienne dentelée","Saga pedo","h-saga-pedo"],["Wētāpunga","Deinacrida heteracantha","h-deinacrida-heteracantha"],["Wētā géant des Poor Knights","Deinacrida fallai","h-deinacrida-fallai"],["Wētā géant du détroit de Cook","Deinacrida rugosa","h-deinacrida-rugosa"],["Éphippigère de Provence","Ephippiger provincialis","h-ephippiger-provincialis"],["Dectique des Pouilles","Decticus loudoni","h-decticus-loudoni"],["Grillon de Jérusalem du Muwu","Ammopelmatus muwu","h-ammopelmatus-muwu"],["Grillon des cavernes de Tasmanie","Tasmanoplectron isolatum","h-tasmanoplectron-isolatum"],["Mante religieuse","Mantis religiosa","h-mantis-religiosa"],["Empuse commune","Empusa pennata","h-empusa-pennata"],["Mante iris","Iris oratoria","h-iris-oratoria"],["Mante naine","Ameles spallanzania","h-ameles-spallanzania"],["Mante africaine","Sphodromantis viridis","h-sphodromantis-viridis"],["Mante fleur égyptienne","Blepharopsis mendica","h-blepharopsis-mendica"],["Mante sans ailes","Apteromantis aptera","h-apteromantis-aptera"],["Grillon d'Italie","Oecanthus pellucens","h-oecanthus-pellucens"],["Méconème tambourinaire","Meconema thalassinum","h-meconema-thalassinum"],["Œdipode rouge","Oedipoda germanica","h-oedipoda-germanica"],["Œdipode bleu d'Ibérie","Oedipoda coerulea","h-oedipoda-coerulea"],["Éphippigère des vignes","Ephippiger ephippiger","h-ephippiger-ephippiger"],["Truxale","Acrida ungarica","h-acrida-ungarica"],["Leptophye ponctuée","Leptophyes punctatissima","h-leptophyes-punctatissima"],["Tétrix des clairières","Tetrix undulata","h-tetrix-undulata"],["Barbitiste ventru","Polysarcus denticauda","h-polysarcus-denticauda"],["Criquet à armure","Acanthoplus discoidalis","h-acanthoplus-discoidalis"],["Criquet de Java","Valanga nigricornis","h-valanga-nigricornis"],["Barbitiste nuptial","Andreiniimon nuptialis","h-andreiniimon-nuptialis"],["Grillon des sables de Coachella","Macrobaenetes valgum","h-macrobaenetes-valgum"],["Phasme de l'île Lord Howe","Dryococelus australis","h-dryococelus-australis"],["Perle sans ailes du mont Donna Buang","Riekoperla darlingtoni","h-riekoperla-darlingtoni"],["Perle géante des Alpes australiennes","Thaumatoperla alpina","h-thaumatoperla-alpina"],["Perle des Otways","Eusthenia nothofagi","h-eusthenia-nothofagi"],["Syrphe des Canaries","Chrysotoxum triarcuatum","h-chrysotoxum-triarcuatum"],["Cigale de 17 ans","Magicicada septendecim","h-magicicada-septendecim"],["Cigale naine de 17 ans","Magicicada cassini","h-magicicada-cassini"],["Cigale périodique","Magicicada septendecula","h-magicicada-septendecula"],["Syrphe superbe","Sericomyia superbiens","h-sericomyia-superbiens"],["Chéilosie de l'ail des ours","Cheilosia fasciata","h-cheilosia-fasciata"],["Criorhine des renoncules","Criorhina ranunculi","h-criorhina-ranunculi"],["Syrphe des vieux arbres","Brachypalpus valgus","h-brachypalpus-valgus"],["Chrysotoxe à bandes","Chrysotoxum fasciolatum","h-chrysotoxum-fasciolatum"],["Sphégine élégante","Sphegina elegans","h-sphegina-elegans"],["Pipize noctiluque","Pipiza noctiluca","h-pipiza-noctiluca"],["Criorhine asilique","Criorhina asilica","h-criorhina-asilica"],["Syrphe de l'ail des ours","Portevinia maculata","h-portevinia-maculata"],["Chéilosie bleutée","Cheilosia caerulescens","h-cheilosia-caerulescens"],["Grenouille rousse","Rana temporaria","b-rana-temporaria"],["Triton crêté","Triturus cristatus","b-triturus-cristatus"],["Couleuvre helvétique","Natrix helvetica","b-natrix-helvetica"],["Lézard vert occidental","Lacerta bilineata","b-lacerta-bilineata"],["Faucon pèlerin","Falco peregrinus","b-falco-peregrinus"],["Mésange bleue","Cyanistes caeruleus","b-cyanistes-caeruleus"],["Rollier d'Europe","Coracias garrulus","b-coracias-garrulus"],["Outarde canepetière","Tetrax tetrax","b-tetrax-tetrax"],["Esturgeon européen","Acipenser sturio","b-acipenser-sturio"],["Saumon atlantique","Salmo salar","b-salmo-salar"],["Genette commune","Genetta genetta","b-genetta-genetta"],["Grand rhinolophe","Rhinolophus ferrumequinum","b-rhinolophus-ferrumequinum"],["Élan","Alces alces","b-alces-alces"],["Pélican frisé","Pelecanus crispus","b-pelecanus-crispus"],["Crapaud de Kihansi","Nectophrynoides asperginis","b-nectophrynoides-asperginis"],["Gorille de montagne","Gorilla beringei beringei","b-gorilla-beringei-beringei"],["Bongo","Tragelaphus eurycerus","b-tragelaphus-eurycerus"],["Éléphant de forêt d'Afrique","Loxodonta cyclotis","b-loxodonta-cyclotis"],["Caméléon panthère","Furcifer pardalis","b-furcifer-pardalis"],["Tortue radiée","Astrochelys radiata","b-astrochelys-radiata"],["Mamba noir","Dendroaspis polylepis","b-dendroaspis-polylepis"],["Pintade vulturine","Acryllium vulturinum","b-acryllium-vulturinum"],["Inséparable de Fischer","Agapornis fischeri","b-agapornis-fischeri"],["Grenouille goliath","Conraua goliath","b-conraua-goliath"],["Fossa","Cryptoprocta ferox","b-cryptoprocta-ferox"],["Propithèque de Verreaux","Propithecus verreauxi","b-propithecus-verreauxi"],["Serval","Leptailurus serval","b-leptailurus-serval"],["Protoptère","Protopterus annectens","b-protopterus-annectens"],["Cerf du père David","Elaphurus davidianus","b-elaphurus-davidianus"],["Gibbon à mains blanches","Hylobates lar","b-hylobates-lar"],["Saola","Pseudoryx nghetinhensis","b-pseudoryx-nghetinhensis"],["Loris lent","Nycticebus coucang","b-nycticebus-coucang"],["Chat pêcheur","Prionailurus viverrinus","b-prionailurus-viverrinus"],["Dauphin de l'Irrawaddy","Orcaella brevirostris","b-orcaella-brevirostris"],["Gecko tokay","Gekko gecko","b-gekko-gecko"],["Dragon volant","Draco volans","b-draco-volans"],["Lophophore resplendissant","Lophophorus impejanus","b-lophophorus-impejanus"],["Spatule à face noire","Platalea minor","b-platalea-minor"],["Bécasseau spatule","Calidris pygmaea","b-calidris-pygmaea"],["Arowana d'Asie","Scleropages formosus","b-scleropages-formosus"],["Combattant du Siam","Betta splendens","b-betta-splendens"],["Rhacophore de Wallace","Rhacophorus nigropalmatus","b-rhacophorus-nigropalmatus"],["Muntjac de Reeves","Muntiacus reevesi","b-muntiacus-reevesi"],["Tourterelle de Socorro","Zenaida graysoni","b-zenaida-graysoni"],["Tortue serpentine","Chelydra serpentina","b-chelydra-serpentina"],["Monstre de Gila","Heloderma suspectum","b-heloderma-suspectum"],["Anaconda vert","Eunectes murinus","b-eunectes-murinus"],["Grenouille de verre de Fleischmann","Hyalinobatrachium fleischmanni","b-hyalinobatrachium-fleischmanni"],["Dendrobate à tapirer","Dendrobates tinctorius","b-dendrobates-tinctorius"],["Kinkajou","Potos flavus","b-potos-flavus"],["Coyote","Canis latrans","b-canis-latrans"],["Margay","Leopardus wiedii","b-leopardus-wiedii"],["Atèle de Geoffroy","Ateles geoffroyi","b-ateles-geoffroyi"],["Hoazin","Opisthocomus hoazin","b-opisthocomus-hoazin"],["Coq-de-roche péruvien","Rupicola peruvianus","b-rupicola-peruvianus"],["Amazone de Porto Rico","Amazona vittata","b-amazona-vittata"],["Grand Géocoucou","Geococcyx californianus","b-geococcyx-californianus"],["Lépisosté alligator","Atractosteus spatula","b-atractosteus-spatula"],["Corbeau d'Hawaï","Corvus hawaiiensis","b-corvus-hawaiiensis"],["Martin-chasseur de Guam","Todiramphus cinnamominus","b-todiramphus-cinnamominus"],["Wombat à nez poilu du Nord","Lasiorhinus krefftii","b-lasiorhinus-krefftii"],["Opossum pygmée des montagnes","Burramys parvus","b-burramys-parvus"],["Scinque à langue bleue","Tiliqua scincoides","b-tiliqua-scincoides"],["Varan de Gould","Varanus gouldii","b-varanus-gouldii"],["Tortue à nez de cochon","Carettochelys insculpta","b-carettochelys-insculpta"],["Tui","Prosthemadera novaeseelandiae","b-prosthemadera-novaeseelandiae"],["Cacatoès rosalbin","Eolophus roseicapilla","b-eolophus-roseicapilla"],["Kaka","Nestor meridionalis","b-nestor-meridionalis"],["Dipneuste australien","Neoceratodus forsteri","b-neoceratodus-forsteri"],["Rainette de White","Litoria caerulea","b-litoria-caerulea"],["Grenouille corroboree","Pseudophryne corroboree","b-pseudophryne-corroboree"],["Kangourou gris","Macropus giganteus","b-macropus-giganteus"],["Cœlacanthe","Latimeria chalumnae","b-latimeria-chalumnae"],["Poisson-clown à trois bandes","Amphiprion ocellaris","b-amphiprion-ocellaris"],["Poisson-scie commun","Pristis pristis","b-pristis-pristis"],["Thon rouge de l'Atlantique","Thunnus thynnus","b-thunnus-thynnus"],["Poisson-lion","Pterois volitans","b-pterois-volitans"],["Baleine franche de l'Atlantique Nord","Eubalaena glacialis","b-eubalaena-glacialis"],["Baleine grise","Eschrichtius robustus","b-eschrichtius-robustus"],["Vaquita","Phocoena sinus","b-phocoena-sinus"],["Tortue de Kemp","Lepidochelys kempii","b-lepidochelys-kempii"],["Tricot rayé","Laticauda colubrina","b-laticauda-colubrina"],["Frégate superbe","Fregata magnificens","b-fregata-magnificens"],["Fou de Bassan","Morus bassanus","b-morus-bassanus"],["Perroquet à bosse","Bolbometopon muricatum","b-bolbometopon-muricatum"],["Requin-renard pélagique","Alopias pelagicus","b-alopias-pelagicus"],["Requin du Groenland","Somniosus microcephalus","b-somniosus-microcephalus"],["Éléphant de mer austral","Mirounga leonina","b-mirounga-leonina"],["Antilope du Tibet","Pantholops hodgsonii","b-pantholops-hodgsonii"],["Yak sauvage","Bos mutus","b-bos-mutus"],["Phoque annelé","Pusa hispida","b-pusa-hispida"],["Manchot à jugulaire","Pygoscelis antarcticus","b-pygoscelis-antarcticus"],["Pétrel des neiges","Pagodroma nivea","b-pagodroma-nivea"],["Eider à duvet","Somateria mollissima","b-somateria-mollissima"],["Gerfaut","Falco rusticolus","b-falco-rusticolus"],["Guanaco","Lama guanicoe","b-lama-guanicoe"],["Pika d'Amérique","Ochotona princeps","b-ochotona-princeps"],["Gélada","Theropithecus gelada","b-theropithecus-gelada"],["Grenouille du lac Titicaca","Telmatobius culeus","b-telmatobius-culeus"],["Omble chevalier","Salvelinus alpinus","b-salvelinus-alpinus"],["Ours des cavernes","Ursus spelaeus","e-ursus-spelaeus"],["Mammouth de Colomb","Mammuthus columbi","e-mammuthus-columbi"],["Mégacéros","Megaloceros giganteus","e-megaloceros-giganteus"],["Smilodon","Smilodon","e-smilodon"],["Mammouth laineux","Mammuthus primigenius","e-mammuthus-primigenius"],["Rhinocéros laineux","Coelodonta antiquitatis","e-coelodonta-antiquitatis"],["Lion américain","Panthera atrox","e-panthera-atrox"],["Ours à face courte","Arctodus","e-arctodus"],["Castor géant","Castoroides","e-castoroides"],["Hyène des cavernes","Crocuta crocuta spelaea","e-crocuta-crocuta-spelaea"],["Diprotodon","Diprotodon","e-diprotodon"],["Loup sinistre","Aenocyon dirus","e-aenocyon-dirus"],["Doedicurus","Doedicurus","e-doedicurus"],["Elasmotherium","Elasmotherium","e-elasmotherium"],["Genyornis","Genyornis","e-genyornis"],["Gigantopithèque","Gigantopithecus","e-gigantopithecus"],["Glyptodon","Glyptodon","e-glyptodon"],["Homotherium","Homotherium","e-homotherium"],["Macrauchenia","Macrauchenia","e-macrauchenia"],["Mégalania","Varanus priscus","e-varanus-priscus"],["Mégaléchélys","Megalochelys","e-megalochelys"],["Mégathérium","Megatherium","e-megatherium"],["Meiolania","Meiolania","e-meiolania"],["Palorchestes","Palorchestes","e-palorchestes"],["Bison des steppes","Bison priscus","e-bison-priscus"],["Sthenurus","Sthenurus","e-sthenurus"],["Éléphant à défenses droites","Palaeoloxodon antiquus","e-palaeoloxodon-antiquus"],["Lion marsupial","Thylacoleo","e-thylacoleo"],["Toxodon","Toxodon","e-toxodon"],["Zygomaturus","Zygomaturus","e-zygomaturus"],["Mastodonte américain","Mammut","e-mammut"],["Arctotherium","Arctotherium","e-arctotherium"],["Bison à longues cornes","Bison latifrons","e-bison-latifrons"],["Camelops","Camelops","e-camelops"],["Cuvieronius","Cuvieronius","e-cuvieronius"],["Cheval de Scott","Equus scotti","e-equus-scotti"],["Eremotherium","Eremotherium","e-eremotherium"],["Bœuf des buissons","Euceratherium","e-euceratherium"],["Glossotherium","Glossotherium","e-glossotherium"],["Hemiauchenia","Hemiauchenia","e-hemiauchenia"],["Lestodon","Lestodon","e-lestodon"],["Échidné géant","Megalibgwilia","e-megalibgwilia"],["Mekosuchus","Mekosuchus","e-mekosuchus"],["Mixotoxodon","Mixotoxodon","e-mixotoxodon"],["Mylodon","Mylodon","e-mylodon"],["Myotragus","Myotragus","e-myotragus"],["Notiomastodon","Notiomastodon","e-notiomastodon"],["Éléphant nain de Sicile","Palaeoloxodon falconeri","e-palaeoloxodon-falconeri"],["Panochthus","Panochthus","e-panochthus"],["Platygonus","Platygonus","e-platygonus"],["Protemnodon","Protemnodon","e-protemnodon"],["Mammouth nain","Mammuthus exilis","e-mammuthus-exilis"],["Quinkana","Quinkana","e-quinkana"],["Sinomegaceros","Sinomegaceros","e-sinomegaceros"],["Stégodon","Stegodon","e-stegodon"],["Mammouth des steppes","Mammuthus trogontherii","e-mammuthus-trogontherii"],["Tératornis","Teratornis","e-teratornis"],["Wonambi","Wonambi","e-wonambi"],["Phalène géante de Kona","Scotorythra megalophylla","e-scotorythra-megalophylla"],["Piéride de Madère","Pieris wollastoni","e-pieris-wollastoni"],["Criquet des Rocheuses","Melanoplus spretus","e-melanoplus-spretus"],["Azuré de Xerxès","Glaucopsyche xerces","e-glaucopsyche-xerces"],["Azuré de Morant","Lepidochrysops hypopolia","e-lepidochrysops-hypopolia"],["Libythée de Maurice","Libythea cinyras","e-libythea-cinyras"],["Phasme de Ridley","Pseudobactricia ridleyi","e-pseudobactricia-ridleyi"],["Charançon de Santa Maria","Neocnemis occidentalis","e-neocnemis-occidentalis"],["Écrevisse fuligineuse","Pacifastacus nigrescens","e-pacifastacus-nigrescens"],["Renard d'Avus","Dusicyon avus","e-dusicyon-avus"],["Lémurien-paresseux","Palaeopropithecus","e-palaeopropithecus"],["Aurochs","Bos primigenius","e-bos-primigenius"],["Pika sarde","Prolagus sardus","e-prolagus-sardus"],["Hippotrague bleu","Hippotragus leucophaeus","e-hippotragus-leucophaeus"],["Nésophonte de Porto Rico","Nesophontes edithae","e-nesophontes-edithae"],["Ours de l'Atlas","Ursus arctos crowtheri","e-ursus-arctos-crowtheri"],["Bubale","Alcelaphus buselaphus buselaphus","e-alcelaphus-buselaphus-buselaphus"],["Lion du Cap","Panthera leo melanochaitus","e-panthera-leo-melanochaitus"],["Wapiti de l'Est","Cervus canadensis canadensis","e-cervus-canadensis-canadensis"],["Grizzly du Mexique","Ursus arctos nelsoni","e-ursus-arctos-nelsoni"],["Quagga","Equus quagga quagga","e-equus-quagga-quagga"],["Tarpan","Equus ferus ferus","e-equus-ferus-ferus"],["Rhytine de Steller","Hydrodamalis gigas","e-hydrodamalis-gigas"],["Loup des Malouines","Dusicyon australis","e-dusicyon-australis"],["Potorou à face large","Potorous platyops","e-potorous-platyops"],["Wallaby-lièvre de l'Est","Lagorchestes leporides","e-lagorchestes-leporides"],["Rat-kangourou du désert","Caloprymnus campestris","e-caloprymnus-campestris"],["Rougette","Pteropus subniger","e-pteropus-subniger"],["Mélomys de Bramble Cay","Melomys rubicola","e-melomys-rubicola"],["Rat musqué de Sainte-Lucie","Megalomys luciae","e-megalomys-luciae"],["Roussette de l'île Percy","Pteropus brunneus","e-pteropus-brunneus"],["Rat-lapin à pieds blancs","Conilurus albipes","e-conilurus-albipes"],["Mulgara à queue en crête","Dasycercus cristicauda","e-dasycercus-cristicauda"],["Éléphant de Syrie","Elephas maximus asurus","e-elephas-maximus-asurus"],["Loutre du Japon","Lutra nippon","e-lutra-nippon"],["Tigre de Bali","Panthera tigris balica","e-panthera-tigris-balica"],["Grizzly de Californie","Ursus arctos californicus","e-ursus-arctos-californicus"],["Loup de Hokkaidō","Canis lupus hattai","e-canis-lupus-hattai"],["Loup de Terre-Neuve","Canis lupus beothucus","e-canis-lupus-beothucus"],["Thylacine","Thylacinus cynocephalus","e-thylacinus-cynocephalus"],["Bettong de l'Est","Bettongia penicillata","e-bettongia-penicillata"],["Petit rat à nid de bâtons","Leporillus apicalis","e-leporillus-apicalis"],["Roussette de Guam","Pteropus tokudae","e-pteropus-tokudae"],["Fossa géant","Cryptoprocta spelea","e-cryptoprocta-spelea"],["Rat musqué de la Martinique","Megalomys desmarestii","e-megalomys-desmarestii"],["Bandicoot à pieds de cochon du Nord","Chaeropus yirratji","e-chaeropus-yirratji"],["Wallaby de Grey","Notamacropus greyi","e-notamacropus-greyi"],["Souris sauteuse à longue queue","Notomys longicaudatus","e-notomys-longicaudatus"],["Rat de Maclear","Rattus macleari","e-rattus-macleari"],["Wallaby à queue cornée","Onychogalea lunata","e-onychogalea-lunata"],["Cerf de Schomburgk","Rucervus schomburgki","e-rucervus-schomburgki"],["Rat bouledogue","Rattus nativitatis","e-rattus-nativitatis"],["Bandicoot de Nullarbor","Perameles papillon","e-perameles-papillon"],["Archaeoindris","Archaeoindris","e-archaeoindris"],["Dauphin du Yangzi","Lipotes vexillifer","e-lipotes-vexillifer"],["Tigre de la Caspienne","Panthera tigris virgata","e-panthera-tigris-virgata"],["Tigre de Java","Panthera tigris sondaica","e-panthera-tigris-sondaica"],["Bouquetin des Pyrénées","Capra pyrenaica pyrenaica","e-capra-pyrenaica-pyrenaica"],["Rhinocéros noir d'Afrique de l'Ouest","Diceros bicornis longipes","e-diceros-bicornis-longipes"],["Loup du Japon","Canis lupus hodophilax","e-canis-lupus-hodophilax"],["Petit bilby","Macrotis leucura","e-macrotis-leucura"],["Bandicoot à pieds de cochon du Sud","Chaeropus ecaudatus","e-chaeropus-ecaudatus"],["Gazelle d'Arabie saoudite","Gazella saudiya","e-gazella-saudiya"],["Hippopotame de Lemerle","Hippopotamus lemerlei","e-hippopotamus-lemerlei"],["Otarie du Japon","Zalophus japonicus","e-zalophus-japonicus"],["Phoque moine des Caraïbes","Monachus tropicalis","e-monachus-tropicalis"],["Panthère nébuleuse de Taïwan","Neofelis nebulosa brachyura","e-neofelis-nebulosa-brachyura"],["Gazelle de la reine de Saba","Gazella bilkis","e-gazella-bilkis"],["Lémurien-koala","Megaladapis","e-megaladapis"],["Bandicoot rayé de Liverpool Plains","Perameles fasciata","e-perameles-fasciata"],["Escargot de Gaudichaud","Littoridina gaudichaudii","e-littoridina-gaudichaudii"],["Escargot haricot","Partula faba","e-partula-faba"],["Partule de Langford","Partula langfordi","e-partula-langfordi"],["Amastre allongée","Amastra elongata","e-amastra-elongata"],["Amastre à lèvre épaisse","Amastra crassilabrum","e-amastra-crassilabrum"],["Solitaire de Rodrigues","Pezophaps solitaria","e-pezophaps-solitaria"],["Talève de La Réunion","Porphyrio caerulescens","e-porphyrio-caerulescens"],["Ibis de La Réunion","Threskiornis solitarius","e-threskiornis-solitarius"],["Dodo","Raphus cucullatus","e-raphus-cucullatus"],["Perroquet à large bec","Lophopsittacus mauritianus","e-lophopsittacus-mauritianus"],["Perruche de Raiatea","Cyanoramphus ulietanus","e-cyanoramphus-ulietanus"],["Amazone de la Martinique","Amazona martinicana","e-amazona-martinicana"],["Perruche de Tahiti","Cyanoramphus zealandicus","e-cyanoramphus-zealandicus"],["Bihoreau des Bermudes","Nyctanassa carcinocatactes","e-nyctanassa-carcinocatactes"],["Pigeon de Liverpool","Caloenas maculata","e-caloenas-maculata"],["Râle rouge de Maurice","Aphanapteryx bonasia","e-aphanapteryx-bonasia"],["Huppe de Sainte-Hélène","Upupa antaios","e-upupa-antaios"],["Râle de Tahiti","Gallirallus pacificus","e-gallirallus-pacificus"],["Chevalier de Moorea","Prosobonia ellisi","e-prosobonia-ellisi"],["Moa-nalo","Thambetochenini","e-thambetochenini"],["Ouette de La Réunion","Alopochen kervazoi","e-alopochen-kervazoi"],["Buse des Bermudes","Bermuteo avivorus","e-bermuteo-avivorus"],["Aigle de Haast","Harpagornis moorei","e-harpagornis-moorei"],["Xénique de Stephens","Xenicus lyalli","e-xenicus-lyalli"],["Râle des Chatham","Gallirallus modestus","e-gallirallus-modestus"],["Nestor de Norfolk","Nestor productus","e-nestor-productus"],["Émeu de l'île Kangourou","Dromaius baudinianus","e-dromaius-baudinianus"],["Pigeon hollandais","Alectroenas nitidissimus","e-alectroenas-nitidissimus"],["Grand pingouin","Pinguinus impennis","e-pinguinus-impennis"],["Pigeon des Bonin","Columba versicolor","e-columba-versicolor"],["Coua de Delalande","Coua delalandei","e-coua-delalandei"],["Chevalier de Tahiti","Prosobonia leucoptera","e-prosobonia-leucoptera"],["Talève blanche","Porphyrio albus","e-porphyrio-albus"],["Grand psittirostre de koa","Rhodacanthis palmeri","e-rhodacanthis-palmeri"],["ʻUla-ʻai-hāwane","Ciridops anna","e-ciridops-anna"],["Huppe de Bourbon","Fregilupus varius","e-fregilupus-varius"],["Eider du Labrador","Camptorhynchus labradorius","e-camptorhynchus-labradorius"],["Moho d'Hawaï","Moho apicalis","e-moho-apicalis"],["Perruche de Newton","Psittacula exsul","e-psittacula-exsul"],["Ara tricolore","Ara tricolor","e-ara-tricolor"],["Kioéa","Chaetoptila angustipluma","e-chaetoptila-angustipluma"],["Caille de Nouvelle-Zélande","Coturnix novaezelandiae","e-coturnix-novaezelandiae"],["Grive des Bonin","Zoothera terrestris","e-zoothera-terrestris"],["Blongios de Nouvelle-Zélande","Ixobrychus novaezelandiae","e-ixobrychus-novaezelandiae"],["Psittirostre à gros bec","Chloridops kona","e-chloridops-kona"],["Mascarin de La Réunion","Mascarinus mascarin","e-mascarinus-mascarin"],["Piopio de l'île du Nord","Turnagra tanagra","e-turnagra-tanagra"],["Mamo d'Hawaï","Drepanis pacifica","e-drepanis-pacifica"],["Roselin des Bonin","Carpodacus ferreorostris","e-carpodacus-ferreorostris"],["Apapane de Laysan","Himatione fraithii","e-himatione-fraithii"],["Grand amakihi","Viridonia sagittirostris","e-viridonia-sagittirostris"],["Nukupuʻu de Kauaʻi","Hemignathus hanapepe","e-hemignathus-hanapepe"],["Râle à ailes barrées","Hypotaenidia poeciloptera","e-hypotaenidia-poeciloptera"],["Marouette d'Hawaï","Zapornia sandwichensis","e-zapornia-sandwichensis"],["Émeu de King Island","Dromaius novaehollandiae minor","e-dromaius-novaehollandiae-minor"],["Tourte voyageuse","Ectopistes migratorius","e-ectopistes-migratorius"],["Huia","Heteralocha acutirostris","e-heteralocha-acutirostris"],["Stourne de Kosrae","Aplonis corvina","e-aplonis-corvina"],["Petit psittirostre de koa","Rhodacanthis flaviceps","e-rhodacanthis-flaviceps"],["Quiscale à bec grêle","Quiscalus palustris","e-quiscalus-palustris"],["Huîtrier des Canaries","Haematopus meadewaldoi","e-haematopus-meadewaldoi"],["Conure de Caroline","Conuropsis carolinensis","e-conuropsis-carolinensis"],["Méliphage de Chatham","Anthornis melanocephala","e-anthornis-melanocephala"],["Pigeon de Choiseul","Microgoura meeki","e-microgoura-meeki"],["Gérygone de Lord Howe","Gerygone insularis","e-gerygone-insularis"],["Mamo noir","Drepanis funerea","e-drepanis-funerea"],["Ninoxe rieuse","Sceloglaux albifacies","e-sceloglaux-albifacies"],["ʻŌʻō de Molokaʻi","Moho bishopi","e-moho-bishopi"],["Stourne de Norfolk","Aplonis fusca","e-aplonis-fusca"],["Perruche de paradis","Psephotellus pulcherrimus","e-psephotellus-pulcherrimus"],["Petit akialoa","Akialoa obscura","e-akialoa-obscura"],["Akialoa d'Oʻahu","Akialoa ellisiana","e-akialoa-ellisiana"],["ʻĀkepa d'Oʻahu","Loxops wolstenholmei","e-loxops-wolstenholmei"],["Fauvette des Chatham","Poodytes rufescens","e-poodytes-rufescens"],["Poule des bruyères","Tympanuchus cupido cupido","e-tympanuchus-cupido-cupido"],["Courlis à bec grêle","Numenius tenuirostris","e-numenius-tenuirostris"],["Æpyornis","Aepyornis","e-aepyornis"],["Grèbe de l'Atitlán","Podilymbus gigas","e-podilymbus-gigas"],["ʻŌʻō de Kauaʻi","Moho braccatus","e-moho-braccatus"],["Xénique des buissons","Xenicus longipes","e-xenicus-longipes"],["Râle de Laysan","Zapornia palmeri","e-zapornia-palmeri"],["Amazone de la Guadeloupe","Amazona violacea","e-amazona-violacea"],["Kāmaʻo","Myadestes myadestinus","e-myadestes-myadestinus"],["Ptilope de Mercier","Ptilinopus mercierii","e-ptilinopus-mercierii"],["Gallinule de Tristan da Cunha","Gallinula nesiotis","e-gallinula-nesiotis"],["Bécassine de l'île du Nord","Coenocorypha barrierensis","e-coenocorypha-barrierensis"],["ʻŌʻū (Psittirostra psittacea)","Psittirostra psittacea","e-psittirostra-psittacea"],["Piopio de l'île du Sud","Turnagra capensis","e-turnagra-capensis"],["Émeraude de Gould","Riccordia elegans","e-riccordia-elegans"],["Po-o-uli masqué","Melamprosops phaeosoma","e-melamprosops-phaeosoma"],["Grèbe d'Alaotra","Tachybaptus rufolavatus","e-tachybaptus-rufolavatus"],["Rousserolle de Guam","Acrocephalus luscinius","e-acrocephalus-luscinius"],["Kākāwahie","Paroreomyza flammea","e-paroreomyza-flammea"],["Harle des Auckland","Mergus australis","e-mergus-australis"],["Cormoran de Pallas","Urile perspicillatus","e-urile-perspicillatus"],["Zostérops robuste","Zosterops strenuus","e-zosterops-strenuus"],["Zostérops à poitrine blanche","Zosterops albogularis","e-zosterops-albogularis"],["Zostérops de Marianne","Zosterops semiflavus","e-zosterops-semiflavus"],["Nukupuʻu de Maui","Hemignathus affinis","e-hemignathus-affinis"],["Pachyornis","Pachyornis","e-pachyornis"],["Moa de l'Est","Emeus crassus","e-emeus-crassus"],["Grèbe de Colombie","Podiceps andinus","e-podiceps-andinus"],["Moucherolle de San Cristóbal","Pyrocephalus dubius","e-pyrocephalus-dubius"],["Nukupuʻu d'Oʻahu","Hemignathus lucidus","e-hemignathus-lucidus"],["Doré bleu","Sander vitreus glaucus","e-sander-vitreus-glaucus"],["Demoiselle des Galápagos","Azurina eupalama","e-azurina-eupalama"],["Cichlidé du lac Houla","Tristramella intermedia","e-tristramella-intermedia"],["Méné de Durango","Notropis aulidion","e-notropis-aulidion"],["Lézard de la Martinique","Leiocephalus herminieri","e-leiocephalus-herminieri"],["Grenouille de Günther","Nannophrys guentheri","e-nannophrys-guentheri"],["Gecko géant de Delcourt","Hoplodactylus delcourti","e-hoplodactylus-delcourti"],["Rainette variable du Sri Lanka","Pseudophilautus variabilis","e-pseudophilautus-variabilis"],["Tortue de Pinta","Chelonoidis abingdonii","e-chelonoidis-abingdonii"],["Atélope de Chiriquí","Atelopus chiriquiensis","e-atelopus-chiriquiensis"],["Scinque de l'île Christmas","Emoia nativitatis","e-emoia-nativitatis"],["Triton du Yunnan","Cynops wolterstorffi","e-cynops-wolterstorffi"],["Hémione de Syrie","Equus hemionus hemippus","e-equus-hemionus-hemippus"],["Bison du Caucase","Bison bonasus caucasicus","e-bison-bonasus-caucasicus"],["Lion de l'Atlas","Panthera leo leo","e-panthera-leo-leo"],["Cyprinodon de Tecopa","Cyprinodon nevadensis calidae","e-cyprinodon-nevadensis-calidae"],["Galliwasp géant de Jamaïque","Celestus occiduus","e-celestus-occiduus"],["Couguar de l'Est","Puma concolor couguar","e-puma-concolor-couguar"],["Mégalodon","Otodus megalodon","e-otodus-megalodon"]];
  // Livarium v2 rarity codes (851 species) derived from the supplied Livarium species table; never includes account data.
  const RARITIES='ccccccccccuuuuuurrrrrreeeeelllucccccurlcceeleerlececcrucccrecelrucelcccreccccelrlrecrrcerrcrrccrcurcccccccccrrlcclcrceereeceecerlrrrlrllerrellrucccrreerrcccccceurcccrecceucrecruerecrrlcrcucccccccrucccccureelcccreelcccurrecccurrlcccurreccurrreccccreelllllleeeeeeeeeeeeeeerrrrrrrrrrrrrrreuuuuuuuccccccccccccccccccccccccclllleeeeeeeeeeeerrrrrrrrrrrruuuuucccccccccccccccccclllleeeeerrrrrrrrrruuucccccccccccccllllleeeeerrrrrrrrrrruuuuccccccccccccccccllleeeeeerrrrrrrrccccccccccccccccccrrllerruuuccccccccccccccccculucccumeulclccuerlccmelerecccrlerccmcucccccuecclccmmllcceccreclclclcclcllcccrerrurcccuccccecmlmmmmmlelmmelllmllllmelellleleeleeeeeeeeleeeeeleellllelelccccrucrreerrreucrucucruuucucrurrecccucccccecccccccccecccccccrceccccerrccrrrrrrrrrrerrerrereeccrrrrurrrccruruururccrccrcccuurccrcccccccccccccrcccceccccrccuuccrcccccrccuceeccrccccruurccccccccrcl';
  const WEIGHTS={normal:BPAnalysisMath.weights.base,guaranteed:BPAnalysisMath.weights.rare,gold:BPAnalysisMath.weights.gold};
  const setForId = id => id<250 || (id>=500&&id<600) ? 'bio' : id<500 ? 'hex' : 'ext';
  const species=Array.from(RARITIES,(r,id)=>({id,r,set:setForId(id)}));
  let snapshot=null,loading=false,busy=false,stopRequested=false,activeTab='rank',rankMetric='species',lastRanking=null,rankTimer=null;
  // Multiple pack types can be selected; requests use a round-robin among the affordable types.
  const PACK_CHOICES=[
    {id:'bio',name:'Biome',type:'leaf',gold:false,desc:'1 charge'},
    {id:'hex',name:'Hexapoda',type:'bug',gold:false,desc:'1 charge'},
    {id:'ext',name:'Extincta',type:'fossil',gold:false,desc:'1 charge'},
    {id:'gold-bio',name:'Légende Biome',type:'leaf',gold:true,desc:'40 graines'},
    {id:'gold-hex',name:'Légende Hexapoda',type:'bug',gold:true,desc:'40 graines'},
    {id:'gold-ext',name:'Légende Extincta',type:'fossil',gold:true,desc:'40 graines'},
    {id:'gold-mix',name:'Légende Mixte',type:'mix',gold:true,desc:'40 graines'}
  ];
  const selectedPacks=new Set(['bio']);
  const HISTORY_KEY='livarium-blackpilot-openings-v2';
  const HISTORY_LIMIT=200;
  // The browsing history is limited to this tab; starred openings are stored separately and durably.
  const FAVORITES_KEY='livarium-blackpilot-favorites-v1';
  const FAVORITES_LIMIT=1000;
  let openingHistory=[];
  let favorites=[];
  let favoriteStorageIssue='';
  try{const saved=JSON.parse(sessionStorage.getItem(HISTORY_KEY)||'[]');if(Array.isArray(saved))openingHistory=saved.slice(-HISTORY_LIMIT);}catch(e){}
  try{
    const saved=JSON.parse(localStorage.getItem(FAVORITES_KEY)||'[]');
    if(Array.isArray(saved))favorites=saved.filter(r=>r && typeof r==='object' && Array.isArray(r.cards)).slice(-FAVORITES_LIMIT);
    else favoriteStorageIssue='Les anciens favoris ont un format non reconnu.';
  }catch(e){favoriteStorageIssue='Favoris non lisibles ou stockage local inaccessible : '+e.message;}
  // Stable identification for old records that did not have an explicit uid.
  function recordId(rec){return String(rec.uid || [rec.time,rec.kind,(rec.cards||[]).map(c=>c.id).join('-')].join('|'));}
  function persistFavorites(next){
    try{localStorage.setItem(FAVORITES_KEY,JSON.stringify(next));favorites=next;favoriteStorageIssue='';return true;}
    catch(e){favoriteStorageIssue='Enregistrement impossible : '+e.message;log(favoriteStorageIssue);return false;}
  }
  function toggleFavorite(rec){
    const id=recordId(rec),has=favorites.some(r=>recordId(r)===id);
    if(!has && favorites.length>=FAVORITES_LIMIT){favoriteStorageIssue='Limite de '+FAVORITES_LIMIT+' favoris atteinte. Exporte ou retire des favoris.';renderFavorites();return;}
    const next=has?favorites.filter(r=>recordId(r)!==id):[...favorites,{...rec,uid:id,pinnedAt:Date.now()}];
    if(persistFavorites(next)){
      log((has?'★ Favori retiré':'★ Ouverture enregistrée en favori')+' : '+(rec.kind||'booster')+'.');
    }
    renderJournal();renderFavorites();
  }
  const metrics={species:'Espèces',legend:'Légendaires',myth:'Mythiques',shiny:'Brillantes',black:'Black cards',reint:'Réintroductions',opened:'Boosters ouverts'};
  const UPDATE_REQUIRED='Livarium a été mis à jour. Recharge la page avant de continuer.';
  const updateRequired=()=>document.__blackpilotGameUpdateRequired===true;
  async function game(action,args={}){
    if(updateRequired())throw Object.assign(new Error(UPDATE_REQUIRED),{code:'old_client'});
    try{
      const online=window.LivariumOnline;
      if(typeof online?.call==='function')return await online.call(action,args);
      if(typeof window.LivariumAuth?.game==='function')return await window.LivariumAuth.game(action,args);
      throw Error('Connexion au compte Livarium introuvable.');
    }catch(error){
      if(error?.code==='old_client'){
        document.__blackpilotGameUpdateRequired=true;
        snapshot=null;stopRequested=true;
        updateConnection();updateStats();renderOdds();
        for(const id of ['boost-refresh','opt-refresh','open-many','open-all','start-opt'])$(id).disabled=true;
        throw Object.assign(new Error(UPDATE_REQUIRED),{code:'old_client'});
      }
      throw error;
    }
  }
  function stamp(t=Date.now()){return new Date(t).toLocaleTimeString('fr-BE',{hour:'2-digit',minute:'2-digit',second:'2-digit'});}
  function logBlock(node){
    const box=$('log');
    if(box.textContent.startsWith('Les résultats'))box.replaceChildren();
    box.prepend(node);
    while(box.children.length>205)box.lastElementChild.remove();
  }
  function log(s){
    const row=document.createElement('div');row.className='log-item log-info';
    row.textContent='['+stamp()+'] '+s;logBlock(row);
  }
  function textSpan(cls,txt){const el=document.createElement('span');el.className=cls;el.textContent=txt;return el;}
  function appendLogLine(box,cls,value){const el=document.createElement('div');el.className=cls;el.textContent=value;box.append(el);return el;}
  function logOpening(rec,num){
    const block=document.createElement('section');block.className='log-item log-opening';
    const cards=rec.cards||[],gold=String(rec.kind).startsWith('gold-');
    const name=gold?'Légende '+(NAME[String(rec.kind).slice(5)]||'Mixte'):(NAME[rec.kind]||rec.kind);
    const sp=cards.filter(c=>c.isNew).length;
    const nb=cards.filter(c=>c.newBlack).length;
    const ns=cards.filter(c=>c.newShiny).length;
    appendLogLine(block,'log-meta','['+stamp(rec.time)+'] Booster '+num+' | '+name);
    appendLogLine(block,'log-bilan','Bilan : '+sp+' nouvelle(s) espèce(s), '+nb+' nouvelle(s) black, '+ns+' nouvelle(s) brillante(s)');
    cards.forEach((card,i)=>{
      const line=document.createElement('div');line.className='log-card';
      line.append(textSpan('log-card-name',(i+1)+'. '+card.n));
      line.append(textSpan('log-card-rarity',' ('+card.rarity+') | '));
      const tags=[];
      if(card.isNew)tags.push(['log-new-species','NOUVELLE ESPÈCE']);
      if(card.newBlack)tags.push(['log-new-black','NOUVELLE BLACK']);
      if(card.newShiny)tags.push(['log-new-shiny','NOUVELLE BRILLANTE']);
      if(card.isUltimate||rec.space===i)tags.push(['log-new-ultimate','ULTIME']);
      if(!tags.length)line.append(textSpan('log-normal',card.black?'black':card.shiny?'brillante':'normale'));
      else tags.forEach(([cls,tag],j)=>{if(j)line.append(textSpan('log-normal',' · '));line.append(textSpan(cls,tag));});
      block.append(line);
    });
    if(rec.space>=0&&!cards.length)appendLogLine(block,'log-new-ultimate','Carte ultime · L’Espace-temps');
    if(rec.ultimates?.length)appendLogLine(block,'log-new-ultimate','ULTIME : '+rec.ultimates.join(', '));
    appendLogLine(block,'log-separator','───────────────────────────────────────────────────────────────────');
    logBlock(block);
  }
  function logSessionSummary({done,freeUsed,goldUsed,speciesNew,blackNew,shinyNew,auto}){
    const block=document.createElement('section');block.className='log-item log-summary';
    appendLogLine(block,'log-meta','['+stamp()+'] RÉSUMÉ :');
    appendLogLine(block,'log-bilan',done+' ouvert(s) '+(auto?'en auto':'en série')+' | '+freeUsed+' gratuit(s) + '+goldUsed+' Légende(s) |');
    appendLogLine(block,'log-bilan',speciesNew+' nouvelle(s) espèce(s) · '+blackNew+' nouvelle(s) black · '+shinyNew+' nouvelle(s) brillante(s)');
    appendLogLine(block,'log-separator','───────────────────────────────────────────────────────────────────');
    logBlock(block);
  }
  function cardDetails(card,before,after){
    if(card?.space===true || card?.type==='space'){
      return {id:null,n:'L’Espace-temps',scientific:'',rarity:'Ultime',r:'ultimate',src:null,black:false,shiny:false,newBlack:false,newShiny:false,isNew:false,isUltimate:true,gain:0};
    }
    const id=Number(card.id), meta=CARD_META[id]||['Espèce #'+(id+1),'',null];
    const black=Boolean(card.black),shiny=Boolean(card.shiny);
    const newBlack=black && (typeof card.newBlack==='boolean'?card.newBlack:!before?.black?.[id]);
    const newShiny=shiny && (typeof card.newShiny==='boolean'?card.newShiny:!before?.shiny?.[id]);
    const isNew=typeof card.isNew==='boolean'?card.isNew:!before?.col?.[id];
    const path='https://livarium.fr/photos/'+(meta[2]||String(id).padStart(2,'0'))+'.webp';
    return {id,n:meta[0],scientific:meta[1],rarity:RARITY_NAME[RARITIES[id]]||'Inconnue',r:RARITIES[id]||'?',src:path,black,shiny,newBlack,newShiny,isNew,gain:card.gain??null};
  }
  function cardFlags(c){return [c.isNew?'NOUVELLE ESPÈCE':null,c.newBlack?'NOUVELLE BLACK':c.black?'Black card':null,c.newShiny?'NOUVELLE BRILLANTE':c.shiny?'Brillante':null].filter(Boolean).join(' · ')||'Doublon / normale';}
  function recordOpening(choice,response,before,after,odds,origin,oddsTarget=null){
    const cards=response.cards.map(c=>cardDetails(c,before,after));
    const rec={uid:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12),time:Date.now(),kind:choice,origin:origin==='optimal'?'optimal':'manual',odds:Number.isFinite(odds)?odds:null,cards,seedsGained:Number(response.seedsGained)||0,
      completed:(response.completed||[]).map(x=>String(x.key||x)).slice(0,30),
      unlocked:(response.unlocked||[]).map(x=>String(x.id||x)).slice(0,30),
      ultimates:(response.ultimates||[]).map(String).slice(0,30),space:response.space??-1};
    openingHistory.push(rec);if(openingHistory.length>HISTORY_LIMIT)openingHistory.shift();
    try{sessionStorage.setItem(HISTORY_KEY,JSON.stringify(openingHistory));}catch(e){ /* Recording stays in memory. */ }
    renderJournal();
    const sequence=Number.isFinite(Number(after?.opened))?Number(after.opened):openingHistory.length;
    logOpening(rec,sequence);
    return rec;
  }
  function isSecret(rec){
    return (typeof rec.space==='number' && rec.space>=0) ||
      (Array.isArray(rec.ultimates) && rec.ultimates.some(k=>k==='ultSpace'||k==='ultDeep'));
  }
  const RARITY_ORDER={c:1,u:2,r:3,e:4,l:5,m:6};
  const RARITY_CODE={Commune:'c','Peu commune':'u',Rare:'r','Épique':'e','Légendaire':'l',Mythique:'m'};
  const RARITY_LABEL={c:'Commune',u:'Peu commune',r:'Rare',e:'Épique',l:'Légendaire',m:'Mythique'};
  function rarityCode(c){
    return RARITY_ORDER[c.r] ? c.r : (RARITY_CODE[c.rarity]||'');
  }
  function isFreshCard(c){return Boolean(c.isNew||c.newShiny||c.newBlack);}
  function openingStyle(rec){
    const cards=Array.isArray(rec.cards)?rec.cards:[];
    // Le contour suit d'abord la rareté des cartes réellement nouvelles.
    // À rareté égale, une nouvelle black prime sur une nouvelle brillante,
    // qui prime sur une espèce découverte pour la première fois.
    // Une mythique en doublon ne change jamais le contour.
    const fresh=cards.filter(isFreshCard).map(card=>({
      card,rarityRank:RARITY_ORDER[rarityCode(card)]||0,
      tiePriority:card.newBlack?3:card.newShiny?2:1
    }));
    fresh.sort((a,b)=>b.rarityRank-a.rarityRank||b.tiePriority-a.tiePriority);
    const selected=fresh.length?fresh[0].card:null;
    const tier=selected ? rarityCode(selected):'';
    // Les deux effets de fond proviennent uniquement de la carte choisie.
    // Une black de rareté inférieure reste affichée en badge, mais n'assombrit
    // pas un booster dont la meilleure nouveauté est une espèce plus rare.
    const selectedBlack=Boolean(selected?.newBlack);
    const selectedShiny=Boolean(selected?.newShiny);
    const secret=isSecret(rec);
    return {
      selected,tier,selectedBlack,selectedShiny,secret,
      className:(tier?' tier-'+tier+' is-highlighted':'')+
        (selectedBlack?' fx-black':'')+(selectedShiny?' fx-shiny':'')+
        (secret?' has-secret':'')
    };
  }
  function cardBadges(cards){
    // Un badge correspond à une carte à montrer, et affiche sa rareté et sa variante.
    // Exception demandée : une Mythique obtenue en doublon reste signalée.
    // En cas de nouvelle variante sur une nouvelle espèce, une seule étiquette
    // est émise pour la carte, sans répéter séparément « nouvelle espèce ».
    const noteworthy=cards.map((card,index)=>({card,index,tier:rarityCode(card)}))
      .filter(({card,tier})=>Boolean(card.isNew||card.newShiny||card.newBlack||tier==='m'));
    // Les cartes les plus rares en premier ; pour une même rareté, black puis
    // brillante puis nouvelle espèce, mais une étiquette par carte.
    noteworthy.sort((a,b)=>(RARITY_ORDER[b.tier]||0)-(RARITY_ORDER[a.tier]||0)||
      Number(b.card.newBlack)-Number(a.card.newBlack)||
      Number(b.card.newShiny)-Number(a.card.newShiny)||a.index-b.index);
    return noteworthy.map(({card,tier})=>{
      const black=Boolean(card.newBlack),shiny=Boolean(card.newShiny);
      let variant='';
      if(black && shiny)variant=' brillante black';
      else if(black)variant=' black';
      else if(shiny)variant=' brillante';
      const label=(RARITY_LABEL[tier]||card.rarity||'Inconnue')+variant;
      const classes='journal-effect-tag '+(tier?'type-rarity-'+tier:'')+
        (black?' tag-variant-black':'')+(shiny?' tag-variant-shiny':'');
      return '<span class="'+classes+'" title="'+safe(card.n||'Carte #'+(card.id??'?'))+'">'+
        (black?'◈ ':shiny?'✧ ':'')+safe(label)+'</span>';
    });
  }
  function openingHtml(rec,idx,where){
    const cards=Array.isArray(rec.cards)?rec.cards:[];
    const speciesNew=cards.filter(c=>c.isNew).length;
    const style=openingStyle(rec);
    const secretFound=style.secret;
    const gold=String(rec.kind||'').startsWith('gold-');
    const packLabel=gold?'Légende '+(NAME[String(rec.kind).slice(5)]||'Mixte'):NAME[rec.kind]||rec.kind||'Inconnu';
    const id=recordId(rec),pinned=favorites.some(f=>recordId(f)===id);
    const mode=rec.origin==='manual'?' · manuel':rec.origin==='optimal'?' · optimisé':'';
    const favButton='<button type="button" class="star-button" data-star="'+safe(id)+'" aria-pressed="'+pinned+'" title="'+(pinned?'Retirer des favoris':'Enregistrer durablement dans les favoris')+'">'+(pinned?'★ En favoris':'☆ Favori')+'</button>';
    const nativeButton='<button type="button" class="button secondary" data-native="'+idx+'" data-from="'+safe(where)+'">🎬 Animation Livarium</button>';
    // Une étiquette par carte remarquable, sans totaux ni tags génériques.
    const badges=[...cardBadges(cards),
      secretFound?'<span class="journal-effect-tag type-secret">✦ Carte secrète</span>':null
    ].filter(Boolean).join('');
    return '<article class="journal-entry'+style.className+(pinned?' is-favorite':'')+'"><div class="row between"><div><b>Booster · '+safe(packLabel)+'</b>'+
      (speciesNew?'<span class="journal-new-mark">+ '+speciesNew+' espèce'+(speciesNew>1?'s':'')+'</span>':'')+
      '<div class="journal-summary">'+safe(new Date(rec.time).toLocaleString('fr-BE'))+safe(mode)+'</div>'+
      (badges?'<div class="journal-effect-tags">'+badges+'</div>':'')+
      (where==='favs'?'<div class="favorite-meta">★ Épinglé le '+safe(new Date(rec.pinnedAt||rec.time).toLocaleString('fr-BE'))+'</div>':'')+'</div><div class="journal-actions">'+favButton+nativeButton+'</div></div>'+
      '<details><summary style="cursor:pointer;color:#dbc895">Afficher les '+cards.length+' cartes</summary>'+cards.map(c=>'<div class="journal-card '+(c.isNew?'new':'')+'"><strong>'+safe(c.n)+'</strong> · '+safe(c.rarity)+' · '+safe(cardFlags(c))+'</div>').join('')+
      (secretFound?'<div class="journal-card new"><strong>✦ Carte secrète</strong> · L’Espace-temps</div>':'')+'</details></article>';
  }
  function renderJournal(){
    const all=openingHistory.slice().reverse();
    const totalCards=openingHistory.flatMap(x=>x.cards||[]);
    const totalBlack=totalCards.filter(c=>c.black).length;
    const totalNewBlack=totalCards.filter(c=>c.newBlack).length;
    const totalNewSpecies=totalCards.filter(c=>c.isNew).length;
    const totalNewShiny=totalCards.filter(c=>c.newShiny).length;
    $('journal-stats').innerHTML=[['Boosters',openingHistory.length],['Black obtenues',totalBlack],['Nouvelles black',totalNewBlack],['Nouvelles espèces',totalNewSpecies],['Nouvelles brillantes',totalNewShiny]].map(([label,n])=>'<span class="history-stat"><b>'+fmt(n)+'</b> '+label+'</span>').join('');
    $('journal').innerHTML=all.length?all.map((rec,j)=>openingHtml(rec,openingHistory.length-1-j,'journal')).join(''):'<div class="notice">Aucun booster ouvert avec BlackPilot dans cet onglet pour le moment.</div>';
  }
  function renderFavorites(){
    $('fav-count').textContent=String(favorites.length);
    $('fav-status').textContent=favoriteStorageIssue;
    const all=favorites.slice().reverse();
    const newSpecies=favorites.reduce((n,r)=>n+(r.cards||[]).filter(c=>c.isNew).length,0);
    const secrets=favorites.filter(isSecret).length;
    $('fav-stats').innerHTML=[['Ouvertures favorites',favorites.length],['Nouvelles espèces',newSpecies],['Cartes secrètes',secrets]].map(([label,n])=>'<span class="history-stat"><b>'+fmt(n)+'</b> '+label+'</span>').join('');
    $('fav-list').innerHTML=all.length?all.map((rec,j)=>openingHtml(rec,favorites.length-1-j,'favs')).join(''):'<div class="notice">Pas encore de favoris. Dans Historique, clique sur ☆ Favori à côté d’un booster pour l’épingler ici.</div>';
  }
  // Native playback uses Livarium's rendering routines, never its opening action.
  // In particular, DO NOT call startOpen() or game('open') when replaying.
  let nativeReturn=null;
  let nativeReturnTab='journal';
  let nativeTimers=[];
  function clearNativeTimers(){nativeTimers.forEach(clearTimeout);nativeTimers=[];}
  function stopNativeReplay(){
    clearNativeTimers();
    if(nativeReturn){nativeReturn.remove();nativeReturn=null;}
    try{if(typeof renderPacks==='function' && !busy)renderPacks();}catch(e){log('Retour : '+e.message);}
    host.style.display='flex';
    setTab(nativeReturnTab);
  }
  function nativeReplayAvailable(){
    return typeof renderReveal==='function' && typeof renderPacks==='function' &&
      typeof showView==='function' && typeof ANIMALS!=='undefined' &&
      Array.isArray(ANIMALS) && !!document.getElementById('stage');
  }
  function startNativeReplay(rec){
    if(busy){$('activity').textContent='Termine les ouvertures avant de revoir une animation.';return;}
    if(!nativeReplayAvailable()){
      log('Animation native indisponible sur cette version de Livarium.');return;
    }
    if(document.querySelector('#stage .reveal')){
      log('Une animation Livarium est déjà affichée. Termine-la avant de rejouer un booster.');return;
    }
    if(!Array.isArray(rec.cards)||rec.cards.length!==5){log('Historique incomplet : animation native impossible.');return;}
    const draws=rec.cards.map(c=>{
      const a=ANIMALS[Number(c.id)];
      if(!a)return null;
      return {a,black:!!c.black,shiny:!!c.shiny,isNew:!!c.isNew,
        newBlack:!!c.newBlack,newShiny:!!c.newShiny,gain:Number(c.gain)||0};
    });
    if(draws.some(x=>x===null)){log('Une espèce n’existe plus dans le code de ce navigateur. Animation native indisponible.');return;}
    clearNativeTimers();
    const back=document.createElement('button');
    back.type='button';back.id='livarium-blackpilot-native-return';
    back.style.cssText='position:fixed;right:18px;bottom:18px;z-index:2147483647;border:1px solid #d6bd81;border-radius:12px;padding:13px 18px;font:700 14px system-ui;color:#17291f;background:#f1ddaa;box-shadow:0 6px 26px #0008;cursor:pointer';
    back.style.setProperty('color','#17291f','important');back.style.setProperty('background','#f1ddaa','important');back.style.setProperty('border-color','#d6bd81','important');
    back.textContent='← Retour à BlackPilot · Replay sans dépense';
    back.onclick=stopNativeReplay;
    nativeReturn=back;
    try{
      showView('open');
      renderPacks();
      const kind=rec.kind.startsWith('gold-')?'gold':rec.kind;
      const packId={bio:'pack-forest',hex:'pack-hex',ext:'pack-ext',gold:'pack-gold'}[kind];
      const pack=document.getElementById(packId);
      host.style.display='none';
      document.body.appendChild(back);
      window.scrollTo({top:0,behavior:'smooth'});
      // Re-create the native pack shake/tear effects for display only.
      // There is no pack click, server action, or resource consumption here.
      if(pack){
        pack.classList.add('shake');
        try{if(typeof Sound!=='undefined')Sound.play('shake');}catch(e){}
        nativeTimers.push(setTimeout(()=>{
          if(!back.isConnected)return;
          pack.classList.remove('shake');pack.classList.add('tear');
          try{if(typeof Sound!=='undefined')Sound.play('tear');}catch(e){}
          try{if(typeof juicyTear==='function')juicyTear(pack);}catch(e){log('Effet paquet : '+e.message);}
        },450));
      }
      nativeTimers.push(setTimeout(()=>{
        if(!back.isConnected)return;
        try{renderReveal(draws,[],[]);}catch(e){log('Impossible de rejouer l’animation native : '+e.message);stopNativeReplay();}
      },pack?900:50));
      log('Replay natif : '+rec.cards.map(c=>c.n).join(', ')+' · aucune requête de booster envoyée.');
    }catch(e){log('Animation native indisponible : '+e.message);stopNativeReplay();}
  }
  // Delegated actions work in the temporary journal and in the permanent Favorites tab.
  function onOpeningAction(event){
    const star=event.target.closest('button[data-star]');
    if(star){
      const id=star.dataset.star;
      const rec=openingHistory.find(r=>recordId(r)===id)||favorites.find(r=>recordId(r)===id);
      if(rec)toggleFavorite(rec);
      return;
    }
    const native=event.target.closest('button[data-native]');
    if(native){
      const where=native.dataset.from==='favs'?'favs':'journal';
      const rec=(where==='favs'?favorites:openingHistory)[Number(native.dataset.native)];
      if(rec){nativeReturnTab=where;startNativeReplay(rec);}
    }
  }
  $('journal').addEventListener('click',onOpeningAction);
  $('fav-list').addEventListener('click',onOpeningAction);
  $('clear-journal').onclick=()=>{if(!openingHistory.length||!confirm('Effacer l’historique local des ouvertures dans cet onglet ?'))return;openingHistory=[];try{sessionStorage.removeItem(HISTORY_KEY);}catch(e){}renderJournal();};
  $('export-favs').onclick=()=>{
    const blob=new Blob([JSON.stringify({format:'blackpilot-favorites-v1',exportedAt:new Date().toISOString(),favorites},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='livarium-blackpilot-favoris.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  };
  $('export-journal').onclick=()=>{
    const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),openings:openingHistory},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='livarium-blackpilot-historique.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  };
  function updateConnection(){const ok=typeof window.LivariumAuth?.game==='function';$('connection').textContent=updateRequired()?'Mise à jour nécessaire':ok?'● Compte : API disponible':'○ Compte : API indisponible';}
  const GAME_PACK_CSS = ".pack-timer {\n                display: block;\n                font-variant-numeric: tabular-nums;\n                color: var(--accent);\n                font-weight: 700\n            }\n.packs {\n                display: flex;\n                gap: 28px;\n                justify-content: center;\n                flex-wrap: wrap;\n                align-items: flex-start\n            }\n.pack-wrap {\n                display: flex;\n                flex-direction: column;\n                align-items: center;\n                gap: 12px\n            }\n.pack {\n                width: 170px;\n                aspect-ratio: 5/7.4;\n                max-width: 100%;\n                border: none;\n                border-radius: 14px;\n                position: relative;\n                padding: 0;\n                background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.18), transparent 40%), linear-gradient(160deg,#2f6b45,#174a2e 55%,#0f3320);\n                box-shadow: 0 18px 40px rgba(0,0,0,.45), inset 0 0 0 2px rgba(233,239,225,.15);\n                color: var(--fg);\n                overflow: hidden;\n                isolation: isolate;\n                transform: perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--ty,0px));\n                transition: transform .3s cubic-bezier(.2,.8,.2,1)\n            }\n.pack.gold {\n                background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.3), transparent 40%), linear-gradient(160deg,#c99a35,#8a6219 55%,#5b3e0c)\n            }\n.pack:hover:not(:disabled) {\n                --ty: -6px\n            }\n.pack.tilting {\n                transition: transform .08s linear\n            }\n.pack:disabled {\n                opacity: .45;\n                cursor: not-allowed\n            }\n.pack.hex {\n                background: radial-gradient(circle at 30% 20%, rgba(255,235,200,.22), transparent 40%), linear-gradient(160deg,#9a5a22,#5e3112 55%,#2e1607)\n            }\n.pack.hex::after {\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,240,215,.55),rgba(255,255,255,0) 42%), linear-gradient(115deg,transparent 18%,rgba(255,210,140,.34) 30%,rgba(255,245,225,.5) 38%,rgba(150,210,120,.3) 46%,transparent 60%,rgba(255,235,200,.18) 72%,transparent 82%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%)\n            }\n.pack.hex .inner strong {\n                color: #f6e3bf\n            }\n.pack.hex .inner em {\n                color: #ecd2a8\n            }\n.pack-sub {\n                display: block;\n                font-size: 12px;\n                opacity: .75\n            }\n.pack.locked {\n                background: radial-gradient(circle at 30% 20%, rgba(255,235,200,.16), transparent 40%), linear-gradient(160deg,#4a2e18,#2c1a0c 55%,#170d05);\n                cursor: not-allowed;\n                transition: transform .3s cubic-bezier(.2,.8,.2,1),filter .25s\n            }\n.pack.locked::after {\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,240,215,.45),rgba(255,255,255,0) 42%), linear-gradient(115deg,transparent 18%,rgba(255,220,170,.28) 30%,rgba(255,245,225,.42) 38%,rgba(210,150,90,.25) 46%,transparent 60%,rgba(255,235,200,.15) 72%,transparent 82%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%)\n            }\n.pack.locked:hover {\n                --ty: 0px\n            }\n.pack.locked:hover,.pack.locked:active,.pack.locked:focus-visible,.pack.locked.nope {\n                filter: grayscale(1) brightness(.72)\n            }\n.pack.locked.nope {\n                animation: nope .4s\n            }\n.pack.locked .inner strong {\n                color: #f1dcb8;\n                letter-spacing: .01em\n            }\n.pack.locked .inner em {\n                color: #e2c79c\n            }\n.pack.locked .lock-ico {\n                filter: drop-shadow(0 1px 0 rgba(255,255,255,.2)) drop-shadow(0 -1px 1px rgba(0,0,0,.5))\n            }\n.pack .crimp {\n                position: absolute;\n                left: 0;\n                right: 0;\n                height: 14px;\n                background: repeating-linear-gradient(90deg,rgba(0,0,0,.25) 0 6px,transparent 6px 12px)\n            }\n.pack .crimp.t {\n                top: 0;\n                border-radius: 14px 14px 0 0\n            }\n.pack .crimp.b {\n                bottom: 0;\n                border-radius: 0 0 14px 14px\n            }\n.pack .inner {\n                position: absolute;\n                inset: 14px 10px;\n                display: flex;\n                flex-direction: column;\n                align-items: center;\n                justify-content: center;\n                gap: 8px\n            }\n.pack .inner strong {\n                font: 800 22px/1 var(--font-display)\n            }\n.pack .inner em {\n                font-style: normal;\n                font-size: 12px;\n                letter-spacing: .12em;\n                text-transform: uppercase;\n                opacity: .85\n            }\n.pack.shake {\n                animation: shake .5s\n            }\n.pack.tear {\n                animation: tear .45s forwards\n            }\n.pack-label {\n                font-size: 14px;\n                color: var(--muted)\n            }\n.pack-label b {\n                color: var(--fg)\n            }\n.pack::before {\n                content: \"\";\n                position: absolute;\n                inset: 0;\n                z-index: 1;\n                pointer-events: none;\n                border-radius: inherit;\n                background: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='300'%3E%3Cfilter id='c' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='turbulence' baseFrequency='.018 .022' numOctaves='3' seed='11'/%3E%3CfeDiffuseLighting lighting-color='%23fff' surfaceScale='2.6'%3E%3CfeDistantLight azimuth='235' elevation='42'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url%28%23c%29'/%3E%3C/svg%3E\") center/cover no-repeat,url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url%28%23n%29'/%3E%3C/svg%3E\") 0 0/140px 140px, repeating-linear-gradient(98deg,rgba(255,255,255,.06) 0 1px,transparent 1px 7px);\n                mix-blend-mode: overlay;\n                opacity: .7\n            }\n.pack::after {\n                content: \"\";\n                position: absolute;\n                inset: -1px;\n                z-index: 2;\n                pointer-events: none;\n                border-radius: inherit;\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,255,255,.55),rgba(255,255,255,0) 42%), linear-gradient(115deg,transparent 18%,rgba(220,255,235,.32) 30%,rgba(255,255,255,.5) 38%,rgba(140,230,190,.28) 46%,transparent 60%,rgba(255,255,255,.18) 72%,transparent 82%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%);\n                mix-blend-mode: overlay;\n                animation: foil 7s ease-in-out infinite alternate\n            }\n.pack.gold::after {\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,255,255,.6),rgba(255,255,255,0) 42%), linear-gradient(115deg,transparent 12%,rgba(255,120,190,.38) 24%,rgba(255,236,120,.48) 33%,rgba(120,240,200,.42) 42%,rgba(120,180,255,.42) 51%,rgba(210,140,255,.38) 60%,transparent 74%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%);\n                mix-blend-mode: overlay;\n                opacity: .9\n            }\n.pack.tilting::after {\n                animation: none\n            }\n@keyframes foil {\n                from {\n                    background-position: center,0% 0%\n                }\n\n                to {\n                    background-position: center,100% 100%\n                }\n            }\n.pack .inner strong {\n                text-shadow: 0 1px 0 rgba(255,255,255,.28),0 -1px 1px rgba(0,0,0,.45)\n            }\n.pack.gold .inner strong,.pack.gold .inner em {\n                text-shadow: 0 1px 2px rgba(60,35,0,.65)\n            }\n.pack .inner svg {\n                filter: drop-shadow(0 1px 0 rgba(255,255,255,.25)) drop-shadow(0 -1px 1px rgba(0,0,0,.4))\n            }\n.mini-pack .pack {\n                position: absolute;\n                top: 0;\n                left: 0;\n                width: 170px;\n                max-width: none;\n                transform: scale(.66)!important;\n                transform-origin: 0 0;\n                pointer-events: none;\n                filter: none!important\n            }\n.pack.locked.axo {\n                background: radial-gradient(circle at 30% 20%,rgba(255,255,255,.28),transparent 40%),linear-gradient(160deg,#f3aecb,#de7aa5 55%,#b2507c)\n            }\n.pack.locked.axo::after {\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,255,255,.55),rgba(255,255,255,0) 42%), linear-gradient(115deg,transparent 18%,rgba(255,230,245,.35) 30%,rgba(255,255,255,.5) 38%,rgba(255,170,215,.3) 46%,transparent 60%,rgba(255,255,255,.18) 72%,transparent 82%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%)\n            }\n.pack.locked.axo .inner strong {\n                color: #fff4f8;\n                text-shadow: 0 1px 2px rgba(110,30,65,.6)\n            }\n.pack.locked.axo .inner em {\n                color: #fff0f6\n            }\n.pack-ghost {\n                width: 112px;\n                height: 166px;\n                border-radius: 10px;\n                border: 2px dashed var(--line);\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                background: var(--bg-2)\n            }\n.pack-ghost span {\n                font: 800 40px var(--font-display);\n                color: var(--muted)\n            }\n@keyframes wormfoil {\n                to {\n                    --wa: 360deg\n                }\n            }\n@keyframes spfoil {\n                to {\n                    --sa: 360deg\n                }\n            }\n.pack.dino {\n                background: radial-gradient(circle at 30% 20%,rgba(255,220,190,.22),transparent 40%),linear-gradient(160deg,#9b3f26,#5a1f12 55%,#250b06)\n            }\n.pack.dino::after {\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,230,210,.5),rgba(255,255,255,0) 42%),linear-gradient(115deg,transparent 18%,rgba(255,170,120,.34) 30%,rgba(255,240,220,.5) 38%,rgba(255,200,120,.28) 46%,transparent 60%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%)\n            }\n.pack.dino .inner strong {\n                color: #fbe6cc\n            }\n.pack.dino .inner em {\n                color: #f1c8a4\n            }\n.pack.ext {\n                background: radial-gradient(circle at 30% 20%,rgba(255,255,255,.12),transparent 42%),linear-gradient(160deg,#3a3d42,#1a1b1e 50%,#060607);\n                box-shadow: 0 18px 40px rgba(0,0,0,.55),inset 0 0 0 2px rgba(220,225,232,.22)\n            }\n.pack.ext::after {\n                background: radial-gradient(circle at var(--mx,28%) var(--my,18%),rgba(255,255,255,.55),rgba(255,255,255,0) 42%),linear-gradient(115deg,transparent 16%,rgba(200,208,220,.32) 28%,rgba(255,255,255,.55) 37%,rgba(170,180,195,.3) 46%,transparent 60%,rgba(255,255,255,.16) 72%,transparent 82%);\n                background-size: 100% 100%,260% 260%;\n                background-position: center,var(--sx,30%) var(--sy,30%)\n            }\n.pack.ext .crimp {\n                background: repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 6px,transparent 6px 12px)\n            }\n.pack.ext .inner strong {\n                color: #f1f3f6;\n                letter-spacing: .02em\n            }\n.pack.ext .inner em {\n                color: #aeb4bd\n            }";
  const GAME_FP_ART = {"bio": "<span class=\"fp-in\" style=\"--base:#0b1530;--glow:#fde68a;--lt:#ffffff;--grad:linear-gradient(120deg,#f472b6,#fde68a 20%,#86efac 38%,#7dd3fc 56%,#c4b5fd 74%,#f472b6)\"><span class=\"bp-body\"><svg class=\"bp-art\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><defs><radialGradient id=\"fpb-pg\" cx=\".38\" cy=\".35\" r=\".75\"><stop offset=\"0\" stop-color=\"#7dd3fc\"/><stop offset=\".55\" stop-color=\"#0284c7\"/><stop offset=\"1\" stop-color=\"#082f49\"/></radialGradient>\n<radialGradient id=\"fpb-pbg\" cx=\".5\" cy=\".45\" r=\".7\"><stop offset=\"0\" stop-color=\"#1e3a5f\"/><stop offset=\"1\" stop-color=\"#050b18\"/></radialGradient>\n<clipPath id=\"fpb-pc\"><circle cx=\"100\" cy=\"168\" r=\"62\"/></clipPath></defs>\n<rect width=\"200\" height=\"300\" fill=\"url(#fpb-pbg)\"/>\n<g fill=\"#fff\"><circle cx=\"7\" cy=\"11\" r=\"0.5\" opacity=\"0.35\"/><circle cx=\"48\" cy=\"78\" r=\"0.85\" opacity=\"0.5\"/><circle cx=\"89\" cy=\"145\" r=\"1.2\" opacity=\"0.6499999999999999\"/><circle cx=\"130\" cy=\"212\" r=\"0.5\" opacity=\"0.7999999999999999\"/><circle cx=\"171\" cy=\"279\" r=\"0.85\" opacity=\"0.35\"/><circle cx=\"12\" cy=\"46\" r=\"1.2\" opacity=\"0.5\"/><circle cx=\"53\" cy=\"113\" r=\"0.5\" opacity=\"0.6499999999999999\"/><circle cx=\"94\" cy=\"180\" r=\"0.85\" opacity=\"0.7999999999999999\"/><circle cx=\"135\" cy=\"247\" r=\"1.2\" opacity=\"0.35\"/><circle cx=\"176\" cy=\"14\" r=\"0.5\" opacity=\"0.5\"/><circle cx=\"17\" cy=\"81\" r=\"0.85\" opacity=\"0.6499999999999999\"/><circle cx=\"58\" cy=\"148\" r=\"1.2\" opacity=\"0.7999999999999999\"/><circle cx=\"99\" cy=\"215\" r=\"0.5\" opacity=\"0.35\"/><circle cx=\"140\" cy=\"282\" r=\"0.85\" opacity=\"0.5\"/><circle cx=\"181\" cy=\"49\" r=\"1.2\" opacity=\"0.6499999999999999\"/><circle cx=\"22\" cy=\"116\" r=\"0.5\" opacity=\"0.7999999999999999\"/><circle cx=\"63\" cy=\"183\" r=\"0.85\" opacity=\"0.35\"/><circle cx=\"104\" cy=\"250\" r=\"1.2\" opacity=\"0.5\"/><circle cx=\"145\" cy=\"17\" r=\"0.5\" opacity=\"0.6499999999999999\"/><circle cx=\"186\" cy=\"84\" r=\"0.85\" opacity=\"0.7999999999999999\"/><circle cx=\"27\" cy=\"151\" r=\"1.2\" opacity=\"0.35\"/><circle cx=\"68\" cy=\"218\" r=\"0.5\" opacity=\"0.5\"/><circle cx=\"109\" cy=\"285\" r=\"0.85\" opacity=\"0.6499999999999999\"/><circle cx=\"150\" cy=\"52\" r=\"1.2\" opacity=\"0.7999999999999999\"/><circle cx=\"191\" cy=\"119\" r=\"0.5\" opacity=\"0.35\"/><circle cx=\"32\" cy=\"186\" r=\"0.85\" opacity=\"0.5\"/><circle cx=\"73\" cy=\"253\" r=\"1.2\" opacity=\"0.6499999999999999\"/><circle cx=\"114\" cy=\"20\" r=\"0.5\" opacity=\"0.7999999999999999\"/><circle cx=\"155\" cy=\"87\" r=\"0.85\" opacity=\"0.35\"/><circle cx=\"196\" cy=\"154\" r=\"1.2\" opacity=\"0.5\"/><circle cx=\"37\" cy=\"221\" r=\"0.5\" opacity=\"0.6499999999999999\"/><circle cx=\"78\" cy=\"288\" r=\"0.85\" opacity=\"0.7999999999999999\"/><circle cx=\"119\" cy=\"55\" r=\"1.2\" opacity=\"0.35\"/><circle cx=\"160\" cy=\"122\" r=\"0.5\" opacity=\"0.5\"/><circle cx=\"1\" cy=\"189\" r=\"0.85\" opacity=\"0.6499999999999999\"/><circle cx=\"42\" cy=\"256\" r=\"1.2\" opacity=\"0.7999999999999999\"/><circle cx=\"83\" cy=\"23\" r=\"0.5\" opacity=\"0.35\"/><circle cx=\"124\" cy=\"90\" r=\"0.85\" opacity=\"0.5\"/><circle cx=\"165\" cy=\"157\" r=\"1.2\" opacity=\"0.6499999999999999\"/><circle cx=\"6\" cy=\"224\" r=\"0.5\" opacity=\"0.7999999999999999\"/><circle cx=\"47\" cy=\"291\" r=\"0.85\" opacity=\"0.35\"/><circle cx=\"88\" cy=\"58\" r=\"1.2\" opacity=\"0.5\"/><circle cx=\"129\" cy=\"125\" r=\"0.5\" opacity=\"0.6499999999999999\"/><circle cx=\"170\" cy=\"192\" r=\"0.85\" opacity=\"0.7999999999999999\"/><circle cx=\"11\" cy=\"259\" r=\"1.2\" opacity=\"0.35\"/><circle cx=\"52\" cy=\"26\" r=\"0.5\" opacity=\"0.5\"/></g>\n<circle cx=\"100\" cy=\"168\" r=\"74\" fill=\"#38bdf8\" opacity=\".12\"/><circle cx=\"100\" cy=\"168\" r=\"62\" fill=\"url(#fpb-pg)\"/>\n<g clip-path=\"url(#fpb-pc)\"><g transform=\"translate(44 137) rotate(-20) scale(0.42)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#16a34a\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#4ade80\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(60 173) rotate(40) scale(0.36)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#15803d\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#4ade80\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(108 129) rotate(10) scale(0.5)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#22c55e\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#86efac\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(118 183) rotate(-40) scale(0.4)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#16a34a\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#4ade80\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(80 211) rotate(5) scale(0.34)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#15803d\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#4ade80\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(130 157) rotate(70) scale(0.3)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#22c55e\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#86efac\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(255,255,255,.25)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g>\n<path d=\"M38 168a62 62 0 0 0 124 0\" fill=\"#000\" opacity=\".28\"/></g>\n<ellipse cx=\"100\" cy=\"168\" rx=\"92\" ry=\"20\" fill=\"none\" stroke=\"#fde68a\" stroke-width=\"1.5\" opacity=\".7\" transform=\"rotate(-18 100 168)\" stroke-dasharray=\"2 5\"/>\n<g transform=\"translate(18 205) rotate(-30) scale(0.22)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#fde68a\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#fff7cc\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(0,0,0,.2)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(170 135) rotate(150) scale(0.2)\"><path d=\"M0 0C28-34 82-36 118 0C82 36 28 34 0 0Z\" fill=\"#fde68a\"/><path d=\"M0 0C30-16 80-17 118 0C80 10 30 12 0 0Z\" fill=\"#fff7cc\" opacity=\".55\"/><path d=\"M4 0H112M30 0l14-12M55 0l14-13M80 0l12-10M30 0l14 12M55 0l14 13M80 0l12 10\" stroke=\"rgba(0,0,0,.2)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g></svg><svg class=\"bp-crinkle\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><filter id=\"fpb-cr\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".035 .05\" numOctaves=\"3\" seed=\"31\" result=\"n\"/><feSpecularLighting in=\"n\" surfaceScale=\"2.6\" specularConstant=\"1.1\" specularExponent=\"22\" lighting-color=\"#ffffff\" result=\"s\"><fePointLight class=\"lp\" x=\"60\" y=\"40\" z=\"120\"/></feSpecularLighting><feComposite in=\"s\" in2=\"SourceAlpha\" operator=\"in\"/></filter></defs><rect width=\"200\" height=\"300\" filter=\"url(#fpb-cr)\"/></svg><span class=\"bp-holo\"></span><span class=\"bp-glare\"></span><span class=\"bp-logo\"><span class=\"bp-brand\"><svg viewBox=\"0 0 24 24\" width=\"22\" aria-hidden=\"true\"><path d=\"M4 20C4 10 10 4 20 4 20 14 14 20 4 20Z\" fill=\"currentColor\"/><path d=\"M5 19L15 9\" stroke=\"rgba(0,0,0,.35)\" stroke-width=\"1.4\"/></svg>Livarium</span><strong>Biome</strong><em>5 cartes</em></span><span class=\"bp-crimp t\"></span><span class=\"bp-crimp b\"></span></span></span><span class=\"fp-tear\" aria-hidden=\"true\"><i></i></span>", "hex": "<span class=\"fp-in\" style=\"--base:#5a2a0c;--glow:#fcd34d;--lt:#fff7d6;--grad:linear-gradient(120deg,#78350f,#fbbf24 26%,#fff3b0 42%,#d97706 58%,#fde68a 76%,#78350f)\"><span class=\"bp-body\"><svg class=\"bp-art\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"fph-dg2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff3b0\"/><stop offset=\".45\" stop-color=\"#fbbf24\"/><stop offset=\".46\" stop-color=\"#92400e\"/><stop offset=\"1\" stop-color=\"#3b1a05\"/></linearGradient>\n<linearGradient id=\"fph-dw2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fffbeb\" stop-opacity=\".2\"/><stop offset=\".5\" stop-color=\"#fef3c7\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fde68a\" stop-opacity=\".25\"/></linearGradient></defs>\n<rect width=\"200\" height=\"300\" fill=\"url(#fph-dg2)\"/>\n<g stroke=\"#fef3c7\" stroke-width=\"1\" fill=\"none\" opacity=\".35\"><ellipse cx=\"60\" cy=\"220\" rx=\"40\" ry=\"8\"/><ellipse cx=\"60\" cy=\"220\" rx=\"24\" ry=\"4\"/><ellipse cx=\"150\" cy=\"260\" rx=\"34\" ry=\"7\"/></g>\n<g fill=\"#a16207\"><path d=\"M40 250a26 9 0 1 0 1 0Z\"/><path d=\"M130 200a22 7 0 1 0 1 0Z\"/></g>\n<g fill=\"#ca8a04\"><ellipse cx=\"66\" cy=\"250\" rx=\"26\" ry=\"9\"/><ellipse cx=\"152\" cy=\"200\" rx=\"22\" ry=\"7\"/></g><path d=\"M66 250L90 247 88 252Z\" fill=\"#92400e\"/><path d=\"M152 200L172 198 170 202Z\" fill=\"#92400e\"/>\n<g transform=\"translate(150 240)\"><path d=\"M0 0C-6-10-2-20 4-24 8-16 6-6 0 0Z\" fill=\"#fde68a\"/><path d=\"M0 0C6-10 12-16 18-16 14-8 8-2 0 0Z\" fill=\"#fff7d6\"/><path d=\"M0 0C-8-6-16-8-20-6-14 0-8 2 0 0Z\" fill=\"#fff7d6\"/></g>\n<g fill=\"#92400e\"><path d=\"M8 300L14 150 18 300Z\"/><path d=\"M20 300L30 170 30 300Z\"/><path d=\"M180 300L188 160 192 300Z\"/></g><ellipse cx=\"14\" cy=\"148\" rx=\"3\" ry=\"10\" fill=\"#5a2a0c\"/><ellipse cx=\"188\" cy=\"158\" rx=\"3\" ry=\"10\" fill=\"#5a2a0c\"/>\n<g transform=\"translate(100 150) rotate(-10)\">\n<ellipse cx=\"-30\" cy=\"-10\" rx=\"34\" ry=\"8\" fill=\"url(#fph-dw2)\" stroke=\"#fef3c7\" stroke-width=\".6\" transform=\"rotate(-12 -30 -10)\"/><ellipse cx=\"-28\" cy=\"8\" rx=\"30\" ry=\"7\" fill=\"url(#fph-dw2)\" stroke=\"#fef3c7\" stroke-width=\".6\" transform=\"rotate(12 -28 8)\"/>\n<ellipse cx=\"30\" cy=\"-10\" rx=\"34\" ry=\"8\" fill=\"url(#fph-dw2)\" stroke=\"#fef3c7\" stroke-width=\".6\" transform=\"rotate(12 30 -10)\"/><ellipse cx=\"28\" cy=\"8\" rx=\"30\" ry=\"7\" fill=\"url(#fph-dw2)\" stroke=\"#fef3c7\" stroke-width=\".6\" transform=\"rotate(-12 28 8)\"/>\n<rect x=\"-3\" y=\"-4\" width=\"6\" height=\"64\" rx=\"3\" fill=\"#1c1203\"/><path d=\"M-3 10H3M-3 20H3M-3 30H3M-3 40H3M-3 50H3\" stroke=\"#fbbf24\" stroke-width=\"1.2\"/>\n<ellipse cx=\"0\" cy=\"-6\" rx=\"6\" ry=\"9\" fill=\"#2a1a05\"/><circle cx=\"-4\" cy=\"-16\" r=\"4.5\" fill=\"#b45309\"/><circle cx=\"4\" cy=\"-16\" r=\"4.5\" fill=\"#b45309\"/><circle cx=\"-5\" cy=\"-17.5\" r=\"1.4\" fill=\"#fef3c7\"/><circle cx=\"3\" cy=\"-17.5\" r=\"1.4\" fill=\"#fef3c7\"/></g></svg><svg class=\"bp-crinkle\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><filter id=\"fph-cr\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".035 .05\" numOctaves=\"3\" seed=\"17\" result=\"n\"/><feSpecularLighting in=\"n\" surfaceScale=\"2.6\" specularConstant=\"1.1\" specularExponent=\"22\" lighting-color=\"#fff7d6\" result=\"s\"><fePointLight class=\"lp\" x=\"60\" y=\"40\" z=\"120\"/></feSpecularLighting><feComposite in=\"s\" in2=\"SourceAlpha\" operator=\"in\"/></filter></defs><rect width=\"200\" height=\"300\" filter=\"url(#fph-cr)\"/></svg><span class=\"bp-holo\"></span><span class=\"bp-glare\"></span><span class=\"bp-logo\"><span class=\"bp-brand\"><svg viewBox=\"0 0 24 24\" width=\"20\" aria-hidden=\"true\" fill=\"currentColor\"><ellipse cx=\"12\" cy=\"14\" rx=\"5\" ry=\"7\"/><circle cx=\"12\" cy=\"5.5\" r=\"2.8\"/><path d=\"M7 11L3 9M7 14H2.5M7.5 17L4 20M17 11L21 9M17 14H21.5M16.5 17L20 20M10.5 3.5L9 1M13.5 3.5L15 1\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\"/></svg>Livarium</span><strong>Hexapoda</strong><em>5 insectes</em></span><span class=\"bp-crimp t\"></span><span class=\"bp-crimp b\"></span></span></span><span class=\"fp-tear\" aria-hidden=\"true\"><i></i></span>", "leg": "<span class=\"fp-in\" style=\"--base:#5a3a0c;--glow:#fde68a;--lt:#fff7d6;--grad:linear-gradient(120deg,#6b4a12,#fbbf24 24%,#fff7d6 40%,#b8860b 56%,#fde68a 74%,#6b4a12)\"><span class=\"bp-body\"><svg class=\"bp-art\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><defs><radialGradient id=\"fpl-db\" cx=\".5\" cy=\".58\" r=\".8\"><stop offset=\"0\" stop-color=\"#1f2a12\"/><stop offset=\"1\" stop-color=\"#050803\"/></radialGradient><filter id=\"fpl-dbl\"><feGaussianBlur stdDeviation=\"6\"/></filter></defs>\n<rect width=\"200\" height=\"300\" fill=\"url(#fpl-db)\"/><g fill=\"#fff\"><circle cx=\"151.2\" cy=\"213.4\" r=\"1.2\" opacity=\"0.42\"/><circle cx=\"41.1\" cy=\"33.6\" r=\"0.5\" opacity=\"0.97\"/><circle cx=\"182.2\" cy=\"226.1\" r=\"0.5\" opacity=\"0.89\"/><circle cx=\"126.3\" cy=\"86.2\" r=\"0.5\" opacity=\"0.44\"/><circle cx=\"158.4\" cy=\"193.9\" r=\"0.9\" opacity=\"0.56\"/><circle cx=\"84.8\" cy=\"6.3\" r=\"0.9\" opacity=\"0.95\"/><circle cx=\"9.7\" cy=\"228.0\" r=\"0.9\" opacity=\"0.85\"/><circle cx=\"120.4\" cy=\"142.8\" r=\"0.9\" opacity=\"0.75\"/><circle cx=\"6.2\" cy=\"123.9\" r=\"1.2\" opacity=\"0.69\"/><circle cx=\"19.7\" cy=\"140.7\" r=\"0.5\" opacity=\"0.70\"/><circle cx=\"43.3\" cy=\"258.7\" r=\"0.5\" opacity=\"0.72\"/><circle cx=\"57.4\" cy=\"130.8\" r=\"0.7\" opacity=\"0.54\"/><circle cx=\"150.1\" cy=\"16.2\" r=\"0.9\" opacity=\"0.67\"/><circle cx=\"98.3\" cy=\"239.0\" r=\"0.7\" opacity=\"0.98\"/><circle cx=\"118.5\" cy=\"287.2\" r=\"0.9\" opacity=\"0.73\"/><circle cx=\"31.8\" cy=\"244.6\" r=\"0.7\" opacity=\"0.67\"/><circle cx=\"22.0\" cy=\"191.0\" r=\"0.5\" opacity=\"0.67\"/><circle cx=\"198.2\" cy=\"168.4\" r=\"0.5\" opacity=\"0.76\"/><circle cx=\"71.1\" cy=\"120.4\" r=\"1.2\" opacity=\"0.93\"/><circle cx=\"149.0\" cy=\"126.6\" r=\"0.5\" opacity=\"0.59\"/><circle cx=\"60.6\" cy=\"128.4\" r=\"0.7\" opacity=\"0.60\"/><circle cx=\"176.8\" cy=\"70.1\" r=\"1.2\" opacity=\"0.43\"/><circle cx=\"118.8\" cy=\"206.8\" r=\"0.5\" opacity=\"0.58\"/><circle cx=\"65.3\" cy=\"46.6\" r=\"1.2\" opacity=\"0.78\"/><circle cx=\"148.4\" cy=\"50.9\" r=\"1.2\" opacity=\"0.80\"/><circle cx=\"51.4\" cy=\"69.3\" r=\"0.9\" opacity=\"0.65\"/><circle cx=\"177.0\" cy=\"71.4\" r=\"0.7\" opacity=\"0.52\"/><circle cx=\"150.9\" cy=\"248.0\" r=\"0.7\" opacity=\"0.82\"/><circle cx=\"195.0\" cy=\"216.9\" r=\"0.9\" opacity=\"0.45\"/><circle cx=\"65.6\" cy=\"56.8\" r=\"0.5\" opacity=\"0.46\"/><circle cx=\"131.6\" cy=\"58.6\" r=\"0.7\" opacity=\"0.99\"/><circle cx=\"159.0\" cy=\"220.0\" r=\"1.2\" opacity=\"0.53\"/><circle cx=\"21.9\" cy=\"273.4\" r=\"0.9\" opacity=\"0.48\"/><circle cx=\"77.7\" cy=\"10.2\" r=\"1.2\" opacity=\"0.91\"/><circle cx=\"87.3\" cy=\"66.7\" r=\"0.9\" opacity=\"0.65\"/><circle cx=\"28.4\" cy=\"181.1\" r=\"1.2\" opacity=\"0.35\"/><circle cx=\"48.5\" cy=\"255.9\" r=\"1.2\" opacity=\"0.90\"/><circle cx=\"133.6\" cy=\"195.7\" r=\"0.7\" opacity=\"0.79\"/><circle cx=\"128.3\" cy=\"136.2\" r=\"0.9\" opacity=\"0.52\"/><circle cx=\"140.1\" cy=\"268.4\" r=\"0.7\" opacity=\"0.86\"/><circle cx=\"142.6\" cy=\"188.9\" r=\"0.9\" opacity=\"0.90\"/><circle cx=\"96.5\" cy=\"5.9\" r=\"1.2\" opacity=\"0.69\"/><circle cx=\"132.2\" cy=\"261.9\" r=\"0.9\" opacity=\"0.86\"/><circle cx=\"77.7\" cy=\"147.0\" r=\"0.5\" opacity=\"0.37\"/><circle cx=\"108.7\" cy=\"48.3\" r=\"0.7\" opacity=\"0.69\"/><circle cx=\"20.2\" cy=\"172.4\" r=\"0.7\" opacity=\"0.82\"/><circle cx=\"102.4\" cy=\"191.8\" r=\"0.9\" opacity=\"0.69\"/><circle cx=\"82.1\" cy=\"284.4\" r=\"0.7\" opacity=\"0.99\"/><circle cx=\"36.8\" cy=\"154.1\" r=\"0.5\" opacity=\"0.82\"/><circle cx=\"122.8\" cy=\"191.3\" r=\"0.9\" opacity=\"0.53\"/></g>\n<ellipse cx=\"100\" cy=\"195\" rx=\"54\" ry=\"100\" fill=\"#fbbf24\" opacity=\".14\" filter=\"url(#fpl-dbl)\"/><line x1=\"100.0\" y1=\"108.0\" x2=\"100.0\" y2=\"108.0\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"100.0\" cy=\"108.0\" r=\"5.2\" fill=\"#fbbf24\" opacity=\"1.00\"/><circle cx=\"100.0\" cy=\"108.0\" r=\"2.0\" fill=\"#fef3c7\" opacity=\"0.55\"/><circle cx=\"112.6\" cy=\"111.9\" r=\"5.1\" fill=\"#fbbf24\" opacity=\"0.99\"/><circle cx=\"87.4\" cy=\"111.9\" r=\"2.1\" fill=\"#fef3c7\" opacity=\"0.56\"/><line x1=\"123.9\" y1=\"115.8\" x2=\"76.1\" y2=\"115.8\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"123.9\" cy=\"115.8\" r=\"4.9\" fill=\"#fbbf24\" opacity=\"0.96\"/><circle cx=\"76.1\" cy=\"115.8\" r=\"2.3\" fill=\"#fef3c7\" opacity=\"0.59\"/><circle cx=\"132.8\" cy=\"119.7\" r=\"4.5\" fill=\"#fbbf24\" opacity=\"0.90\"/><circle cx=\"67.2\" cy=\"119.7\" r=\"2.7\" fill=\"#fef3c7\" opacity=\"0.65\"/><line x1=\"138.3\" y1=\"123.6\" x2=\"61.7\" y2=\"123.6\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"138.3\" cy=\"123.6\" r=\"4.1\" fill=\"#fbbf24\" opacity=\"0.84\"/><circle cx=\"61.7\" cy=\"123.6\" r=\"3.1\" fill=\"#fef3c7\" opacity=\"0.71\"/><circle cx=\"140.0\" cy=\"127.5\" r=\"3.6\" fill=\"#fbbf24\" opacity=\"0.77\"/><circle cx=\"60.0\" cy=\"127.5\" r=\"3.6\" fill=\"#fef3c7\" opacity=\"0.78\"/><line x1=\"137.6\" y1=\"131.4\" x2=\"62.4\" y2=\"131.4\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"137.6\" cy=\"131.4\" r=\"3.1\" fill=\"#fbbf24\" opacity=\"0.70\"/><circle cx=\"62.4\" cy=\"131.4\" r=\"4.1\" fill=\"#fef3c7\" opacity=\"0.85\"/><circle cx=\"131.4\" cy=\"135.3\" r=\"2.6\" fill=\"#fbbf24\" opacity=\"0.64\"/><circle cx=\"68.6\" cy=\"135.3\" r=\"4.6\" fill=\"#fef3c7\" opacity=\"0.91\"/><line x1=\"122.0\" y1=\"139.2\" x2=\"78.0\" y2=\"139.2\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"122.0\" cy=\"139.2\" r=\"2.3\" fill=\"#fbbf24\" opacity=\"0.59\"/><circle cx=\"78.0\" cy=\"139.2\" r=\"4.9\" fill=\"#fef3c7\" opacity=\"0.96\"/><circle cx=\"110.3\" cy=\"143.1\" r=\"2.1\" fill=\"#fbbf24\" opacity=\"0.56\"/><circle cx=\"89.7\" cy=\"143.1\" r=\"5.1\" fill=\"#fef3c7\" opacity=\"0.99\"/><line x1=\"97.7\" y1=\"147.0\" x2=\"102.3\" y2=\"147.0\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"97.7\" cy=\"147.0\" r=\"2.0\" fill=\"#fbbf24\" opacity=\"0.55\"/><circle cx=\"102.3\" cy=\"147.0\" r=\"5.2\" fill=\"#fef3c7\" opacity=\"1.00\"/><circle cx=\"85.2\" cy=\"150.9\" r=\"2.1\" fill=\"#fbbf24\" opacity=\"0.57\"/><circle cx=\"114.8\" cy=\"150.9\" r=\"5.1\" fill=\"#fef3c7\" opacity=\"0.98\"/><line x1=\"74.3\" y1=\"154.8\" x2=\"125.7\" y2=\"154.8\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"74.3\" cy=\"154.8\" r=\"2.4\" fill=\"#fbbf24\" opacity=\"0.60\"/><circle cx=\"125.7\" cy=\"154.8\" r=\"4.8\" fill=\"#fef3c7\" opacity=\"0.95\"/><circle cx=\"65.9\" cy=\"158.7\" r=\"2.8\" fill=\"#fbbf24\" opacity=\"0.66\"/><circle cx=\"134.1\" cy=\"158.7\" r=\"4.4\" fill=\"#fef3c7\" opacity=\"0.89\"/><line x1=\"61.1\" y1=\"162.6\" x2=\"138.9\" y2=\"162.6\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"61.1\" cy=\"162.6\" r=\"3.2\" fill=\"#fbbf24\" opacity=\"0.72\"/><circle cx=\"138.9\" cy=\"162.6\" r=\"4.0\" fill=\"#fef3c7\" opacity=\"0.83\"/><circle cx=\"60.2\" cy=\"166.5\" r=\"3.7\" fill=\"#fbbf24\" opacity=\"0.79\"/><circle cx=\"139.8\" cy=\"166.5\" r=\"3.5\" fill=\"#fef3c7\" opacity=\"0.76\"/><line x1=\"63.3\" y1=\"170.4\" x2=\"136.7\" y2=\"170.4\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"63.3\" cy=\"170.4\" r=\"4.2\" fill=\"#fbbf24\" opacity=\"0.86\"/><circle cx=\"136.7\" cy=\"170.4\" r=\"3.0\" fill=\"#fef3c7\" opacity=\"0.69\"/><circle cx=\"70.1\" cy=\"174.3\" r=\"4.7\" fill=\"#fbbf24\" opacity=\"0.92\"/><circle cx=\"129.9\" cy=\"174.3\" r=\"2.5\" fill=\"#fef3c7\" opacity=\"0.63\"/><line x1=\"80.0\" y1=\"178.2\" x2=\"120.0\" y2=\"178.2\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"80.0\" cy=\"178.2\" r=\"5.0\" fill=\"#fbbf24\" opacity=\"0.97\"/><circle cx=\"120.0\" cy=\"178.2\" r=\"2.2\" fill=\"#fef3c7\" opacity=\"0.58\"/><circle cx=\"91.9\" cy=\"182.1\" r=\"5.2\" fill=\"#fbbf24\" opacity=\"1.00\"/><circle cx=\"108.1\" cy=\"182.1\" r=\"2.0\" fill=\"#fef3c7\" opacity=\"0.55\"/><line x1=\"104.7\" y1=\"186.0\" x2=\"95.3\" y2=\"186.0\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"104.7\" cy=\"186.0\" r=\"5.2\" fill=\"#fbbf24\" opacity=\"1.00\"/><circle cx=\"95.3\" cy=\"186.0\" r=\"2.0\" fill=\"#fef3c7\" opacity=\"0.55\"/><circle cx=\"116.9\" cy=\"189.9\" r=\"5.0\" fill=\"#fbbf24\" opacity=\"0.98\"/><circle cx=\"83.1\" cy=\"189.9\" r=\"2.2\" fill=\"#fef3c7\" opacity=\"0.57\"/><line x1=\"127.5\" y1=\"193.8\" x2=\"72.5\" y2=\"193.8\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"127.5\" cy=\"193.8\" r=\"4.8\" fill=\"#fbbf24\" opacity=\"0.94\"/><circle cx=\"72.5\" cy=\"193.8\" r=\"2.4\" fill=\"#fef3c7\" opacity=\"0.61\"/><circle cx=\"135.2\" cy=\"197.7\" r=\"4.4\" fill=\"#fbbf24\" opacity=\"0.88\"/><circle cx=\"64.8\" cy=\"197.7\" r=\"2.8\" fill=\"#fef3c7\" opacity=\"0.67\"/><line x1=\"139.4\" y1=\"201.6\" x2=\"60.6\" y2=\"201.6\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"139.4\" cy=\"201.6\" r=\"3.9\" fill=\"#fbbf24\" opacity=\"0.81\"/><circle cx=\"60.6\" cy=\"201.6\" r=\"3.3\" fill=\"#fef3c7\" opacity=\"0.74\"/><circle cx=\"139.6\" cy=\"205.5\" r=\"3.4\" fill=\"#fbbf24\" opacity=\"0.74\"/><circle cx=\"60.4\" cy=\"205.5\" r=\"3.8\" fill=\"#fef3c7\" opacity=\"0.81\"/><line x1=\"135.7\" y1=\"209.4\" x2=\"64.3\" y2=\"209.4\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"135.7\" cy=\"209.4\" r=\"2.9\" fill=\"#fbbf24\" opacity=\"0.67\"/><circle cx=\"64.3\" cy=\"209.4\" r=\"4.3\" fill=\"#fef3c7\" opacity=\"0.88\"/><circle cx=\"128.3\" cy=\"213.3\" r=\"2.5\" fill=\"#fbbf24\" opacity=\"0.62\"/><circle cx=\"71.7\" cy=\"213.3\" r=\"4.7\" fill=\"#fef3c7\" opacity=\"0.93\"/><line x1=\"117.9\" y1=\"217.2\" x2=\"82.1\" y2=\"217.2\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"117.9\" cy=\"217.2\" r=\"2.2\" fill=\"#fbbf24\" opacity=\"0.57\"/><circle cx=\"82.1\" cy=\"217.2\" r=\"5.0\" fill=\"#fef3c7\" opacity=\"0.98\"/><circle cx=\"105.8\" cy=\"221.1\" r=\"2.0\" fill=\"#fbbf24\" opacity=\"0.55\"/><circle cx=\"94.2\" cy=\"221.1\" r=\"5.2\" fill=\"#fef3c7\" opacity=\"1.00\"/><line x1=\"93.0\" y1=\"225.0\" x2=\"107.0\" y2=\"225.0\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"93.0\" cy=\"225.0\" r=\"2.0\" fill=\"#fbbf24\" opacity=\"0.55\"/><circle cx=\"107.0\" cy=\"225.0\" r=\"5.2\" fill=\"#fef3c7\" opacity=\"1.00\"/><circle cx=\"81.0\" cy=\"228.9\" r=\"2.2\" fill=\"#fbbf24\" opacity=\"0.58\"/><circle cx=\"119.0\" cy=\"228.9\" r=\"5.0\" fill=\"#fef3c7\" opacity=\"0.97\"/><line x1=\"70.9\" y1=\"232.8\" x2=\"129.1\" y2=\"232.8\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"70.9\" cy=\"232.8\" r=\"2.5\" fill=\"#fbbf24\" opacity=\"0.62\"/><circle cx=\"129.1\" cy=\"232.8\" r=\"4.7\" fill=\"#fef3c7\" opacity=\"0.93\"/><circle cx=\"63.7\" cy=\"236.7\" r=\"2.9\" fill=\"#fbbf24\" opacity=\"0.68\"/><circle cx=\"136.3\" cy=\"236.7\" r=\"4.3\" fill=\"#fef3c7\" opacity=\"0.87\"/><line x1=\"60.3\" y1=\"240.6\" x2=\"139.7\" y2=\"240.6\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"60.3\" cy=\"240.6\" r=\"3.4\" fill=\"#fbbf24\" opacity=\"0.75\"/><circle cx=\"139.7\" cy=\"240.6\" r=\"3.8\" fill=\"#fef3c7\" opacity=\"0.80\"/><circle cx=\"60.8\" cy=\"244.5\" r=\"3.9\" fill=\"#fbbf24\" opacity=\"0.82\"/><circle cx=\"139.2\" cy=\"244.5\" r=\"3.3\" fill=\"#fef3c7\" opacity=\"0.73\"/><line x1=\"65.4\" y1=\"248.4\" x2=\"134.6\" y2=\"248.4\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"65.4\" cy=\"248.4\" r=\"4.4\" fill=\"#fbbf24\" opacity=\"0.89\"/><circle cx=\"134.6\" cy=\"248.4\" r=\"2.8\" fill=\"#fef3c7\" opacity=\"0.66\"/><circle cx=\"73.4\" cy=\"252.3\" r=\"4.8\" fill=\"#fbbf24\" opacity=\"0.94\"/><circle cx=\"126.6\" cy=\"252.3\" r=\"2.4\" fill=\"#fef3c7\" opacity=\"0.61\"/><line x1=\"84.2\" y1=\"256.2\" x2=\"115.8\" y2=\"256.2\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"84.2\" cy=\"256.2\" r=\"5.1\" fill=\"#fbbf24\" opacity=\"0.98\"/><circle cx=\"115.8\" cy=\"256.2\" r=\"2.1\" fill=\"#fef3c7\" opacity=\"0.57\"/><circle cx=\"96.5\" cy=\"260.1\" r=\"5.2\" fill=\"#fbbf24\" opacity=\"1.00\"/><circle cx=\"103.5\" cy=\"260.1\" r=\"2.0\" fill=\"#fef3c7\" opacity=\"0.55\"/><line x1=\"109.3\" y1=\"264.0\" x2=\"90.7\" y2=\"264.0\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"109.3\" cy=\"264.0\" r=\"5.2\" fill=\"#fbbf24\" opacity=\"0.99\"/><circle cx=\"90.7\" cy=\"264.0\" r=\"2.0\" fill=\"#fef3c7\" opacity=\"0.56\"/><circle cx=\"121.0\" cy=\"267.9\" r=\"5.0\" fill=\"#fbbf24\" opacity=\"0.97\"/><circle cx=\"79.0\" cy=\"267.9\" r=\"2.2\" fill=\"#fef3c7\" opacity=\"0.58\"/><line x1=\"130.7\" y1=\"271.8\" x2=\"69.3\" y2=\"271.8\" stroke=\"#fde68a\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"130.7\" cy=\"271.8\" r=\"4.6\" fill=\"#fbbf24\" opacity=\"0.92\"/><circle cx=\"69.3\" cy=\"271.8\" r=\"2.6\" fill=\"#fef3c7\" opacity=\"0.63\"/><circle cx=\"137.2\" cy=\"275.7\" r=\"4.2\" fill=\"#fbbf24\" opacity=\"0.86\"/><circle cx=\"62.8\" cy=\"275.7\" r=\"3.0\" fill=\"#fef3c7\" opacity=\"0.69\"/><line x1=\"139.9\" y1=\"279.6\" x2=\"60.1\" y2=\"279.6\" stroke=\"#7dd3fc\" stroke-width=\"2.4\" opacity=\".55\"/><circle cx=\"139.9\" cy=\"279.6\" r=\"3.7\" fill=\"#fbbf24\" opacity=\"0.79\"/><circle cx=\"60.1\" cy=\"279.6\" r=\"3.5\" fill=\"#fef3c7\" opacity=\"0.76\"/><circle cx=\"138.6\" cy=\"283.5\" r=\"3.2\" fill=\"#fbbf24\" opacity=\"0.72\"/><circle cx=\"61.4\" cy=\"283.5\" r=\"4.0\" fill=\"#fef3c7\" opacity=\"0.83\"/></svg><svg class=\"bp-crinkle\" viewBox=\"0 0 200 300\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><defs><filter id=\"fpl-cr\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".035 .05\" numOctaves=\"3\" seed=\"23\" result=\"n\"/><feSpecularLighting in=\"n\" surfaceScale=\"2.6\" specularConstant=\"1.1\" specularExponent=\"22\" lighting-color=\"#fff7d6\" result=\"s\"><fePointLight class=\"lp\" x=\"60\" y=\"40\" z=\"120\"/></feSpecularLighting><feComposite in=\"s\" in2=\"SourceAlpha\" operator=\"in\"/></filter></defs><rect width=\"200\" height=\"300\" filter=\"url(#fpl-cr)\"/></svg><span class=\"bp-holo\"></span><span class=\"bp-glare\"></span><span class=\"bp-logo\"><span class=\"bp-brand\"><svg viewBox=\"0 0 24 24\" width=\"20\" aria-hidden=\"true\" fill=\"currentColor\"><path d=\"M12 2l2.6 6.6L21.5 9l-5.3 4.5L17.9 21 12 17.2 6.1 21l1.7-7.5L2.5 9l6.9-.4Z\"/></svg>Livarium</span><strong>Légende</strong><em>5 cartes · 1 Épique+</em></span><span class=\"bp-crimp t\"></span><span class=\"bp-crimp b\"></span></span></span><span class=\"fp-tear\" aria-hidden=\"true\"><i></i></span>"};
  const GAME_FP_CSS = ".leg-pack .fp-in {\n                transform: scale(.56);\n                filter: drop-shadow(0 14px 16px rgba(0,0,0,.55))\n            }\n.leg-pack .fp-tear {\n                display: none\n            }\n.leg-pack.duo .d1 .fp-in {\n                left: -2px;\n                top: 14px;\n                transform: rotate(-10deg) scale(.5)\n            }\n.leg-pack.duo .d2 .fp-in {\n                left: 52px;\n                top: -2px;\n                transform: rotate(9deg) scale(.5)\n            }\n.pack.fp {\n                background: 0 0;\n                box-shadow: none;\n                overflow: visible;\n                border-radius: 0;\n                isolation: isolate;\n                filter: drop-shadow(0 18px 22px rgba(0,0,0,.5))\n            }\n.pack.fp::after,.pack.fp::before {\n                display: none!important\n            }\n.pack.fp:disabled {\n                opacity: .5;\n                filter: grayscale(.5) drop-shadow(0 18px 22px rgba(0,0,0,.4))\n            }\n.fp-in {\n                position: absolute;\n                left: 0;\n                top: 0;\n                width: 200px;\n                height: 296px;\n                transform: scale(.85);\n                transform-origin: 0 0;\n                pointer-events: none\n            }\n.fp-in .bp-body {\n                position: absolute;\n                inset: 0;\n                overflow: hidden;\n                background: #000;\n                clip-path: polygon(0 3.2%,2.5% 0,5% 3.2%,7.5% 0,10% 3.2%,12.5% 0,15% 3.2%,17.5% 0,20% 3.2%,22.5% 0,25% 3.2%,27.5% 0,30% 3.2%,32.5% 0,35% 3.2%,37.5% 0,40% 3.2%,42.5% 0,45% 3.2%,47.5% 0,50% 3.2%,52.5% 0,55% 3.2%,57.5% 0,60% 3.2%,62.5% 0,65% 3.2%,67.5% 0,70% 3.2%,72.5% 0,75% 3.2%,77.5% 0,80% 3.2%,82.5% 0,85% 3.2%,87.5% 0,90% 3.2%,92.5% 0,95% 3.2%,97.5% 0,100% 3.2%,100% 96.8%,97.5% 100%,95% 96.8%,92.5% 100%,90% 96.8%,87.5% 100%,85% 96.8%,82.5% 100%,80% 96.8%,77.5% 100%,75% 96.8%,72.5% 100%,70% 96.8%,67.5% 100%,65% 96.8%,62.5% 100%,60% 96.8%,57.5% 100%,55% 96.8%,52.5% 100%,50% 96.8%,47.5% 100%,45% 96.8%,42.5% 100%,40% 96.8%,37.5% 100%,35% 96.8%,32.5% 100%,30% 96.8%,27.5% 100%,25% 96.8%,22.5% 100%,20% 96.8%,17.5% 100%,15% 96.8%,12.5% 100%,10% 96.8%,7.5% 100%,5% 96.8%,2.5% 100%,0 96.8%)\n            }\n.fp-in .bp-art,.fp-in .bp-crinkle {\n                position: absolute;\n                inset: 0;\n                width: 100%;\n                height: 100%\n            }\n.fp-in .bp-crinkle {\n                mix-blend-mode: overlay;\n                opacity: .95\n            }\n.fp-in .bp-holo {\n                position: absolute;\n                inset: 0;\n                mix-blend-mode: color-dodge;\n                opacity: .32;\n                background: var(--grad);\n                background-size: 220% 220%;\n                background-position: var(--hx,30%) var(--hy,30%)\n            }\n#pack-forest .bp-holo {\n                opacity: .5\n            }\n#pack-gold .bp-holo {\n                opacity: .16\n            }\n.fp-in .bp-glare {\n                position: absolute;\n                inset: 0;\n                mix-blend-mode: soft-light;\n                background: radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.9),rgba(255,255,255,0) 42%)\n            }\n.fp-in .bp-crimp {\n                position: absolute;\n                left: 0;\n                right: 0;\n                height: 8%;\n                z-index: 3;\n                background: repeating-linear-gradient(90deg,rgba(255,255,255,.22) 0 2px,rgba(0,0,0,.25) 2px 4px),var(--grad);\n                background-size: auto,250% 100%;\n                background-position: 0 0,var(--hx,30%) 0;\n                box-shadow: inset 0 -2px 3px rgba(0,0,0,.45)\n            }\n.fp-in .bp-crimp.t {\n                top: 0\n            }\n.fp-in .bp-crimp.b {\n                bottom: 0;\n                box-shadow: inset 0 2px 3px rgba(0,0,0,.45)\n            }\n.fp-in .bp-logo {\n                position: absolute;\n                left: 10%;\n                right: 10%;\n                top: 9.5%;\n                z-index: 4;\n                display: flex;\n                flex-direction: column;\n                align-items: center;\n                gap: 2px;\n                padding: 9px 6px 8px;\n                border-radius: 12px;\n                background: linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,.2));\n                backdrop-filter: blur(1.5px);\n                box-shadow: inset 0 0 0 1px rgba(255,255,255,.18),0 6px 16px rgba(0,0,0,.35)\n            }\n.fp-in .bp-brand {\n                display: flex;\n                align-items: center;\n                gap: 5px;\n                font: 800 11px var(--font-body);\n                letter-spacing: .28em;\n                text-transform: uppercase;\n                color: var(--glow)\n            }\n.fp-in .bp-logo strong {\n                font: 800 34px/1 var(--font-display);\n                letter-spacing: .02em;\n                background: var(--grad);\n                background-size: 220% 100%;\n                background-position: var(--hx,30%) 0;\n                -webkit-background-clip: text;\n                background-clip: text;\n                color: transparent;\n                filter: drop-shadow(0 2px 0 rgba(0,0,0,.6))\n            }\n#pack-hex .bp-logo strong {\n                font-size: 28px\n            }\n#pack-gold .bp-logo strong {\n                font-size: 30px\n            }\n.fp-in .bp-logo em {\n                font: 700 10.5px var(--font-body);\n                letter-spacing: .08em;\n                text-transform: uppercase;\n                color: var(--lt);\n                opacity: .85;\n                font-style: normal\n            }\n.fp-tear {\n                position: absolute;\n                left: 0;\n                right: 0;\n                top: 9%;\n                height: 6px;\n                pointer-events: none;\n                z-index: 5\n            }\n.fp-tear i {\n                display: block;\n                height: 100%;\n                width: 0;\n                border-radius: 4px;\n                background: linear-gradient(90deg,#fff6c9,#ffd166);\n                box-shadow: 0 0 12px #ffd166,0 0 26px rgba(255,209,102,.8)\n            }\n.pack.fp.shake {\n                animation: fpcharge .1s linear 5\n            }\n.pack.fp.tear {\n                animation: fpburst .4s cubic-bezier(.5,0,.75,0) forwards\n            }";
  // Render the game's original booster markup. No alternative card artwork.
  const GAME_LEAF = `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 4c9 7 12 17 6 28-3 4-6 8-6 8s-3-4-6-8C10 21 13 11 22 4z" fill="#c9a24a" opacity=".85"/><path d="M22 8v32" stroke="#173c29" stroke-width="2"/><path d="M22 17l-6-4M22 24l7-5M22 31l-7-4" stroke="#173c29" stroke-width="1.8" fill="none"/></svg>`;
  const GAME_BUG = `<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="26" rx="9" ry="12" fill="#c9a24a" opacity=".85"/><circle cx="22" cy="11.5" r="4.6" fill="#c9a24a" opacity=".85"/><path d="M22 15v23" stroke="#3a2412" stroke-width="2"/><path d="M19.5 8 15.5 4M24.5 8l4-4M13 21H7.5M13 28H6.5M14.5 34 10 38.5M31 21h5.5M31 28h6.5M29.5 34l4.5 4.5" stroke="#c9a24a" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/></svg>`;
  function originalIcon(p){
    const kind=p.type;
    if(kind==='mix')return '<span class="leg-duo">'+originalIcon({...p,type:'leaf'})+originalIcon({...p,type:'bug'})+'</span>';
    const id=kind==='leaf'?'pack-forest':kind==='bug'?'pack-hex':'pack-ext';
    // Prefer the actual loaded pack icon, including newer Extincta artwork.
    const pageIcon=document.querySelector('#'+id+' .inner svg, .pack.'+(kind==='fossil'?'ext':kind==='bug'?'hex':'forest')+' .inner svg');
    if(pageIcon)return pageIcon.outerHTML;
    if(kind==='leaf')return typeof LEAF==='string'?LEAF:GAME_LEAF;
    if(kind==='bug')return typeof BUG==='string'?BUG:GAME_BUG;
    // No invented Extincta icon. The wrapper still uses the original Extincta CSS.
    return '';
  }
  function packArt(p){
    const kind=p.gold?'leg':p.type==='leaf'?'bio':p.type==='bug'?'hex':'ext';
    const realFromPage=kind==='bio'?document.getElementById('pack-forest'):
      kind==='hex'?document.getElementById('pack-hex'):
      kind==='leg'?document.getElementById('pack-gold'):document.getElementById('pack-ext');
    let art=null;
    if(realFromPage?.classList.contains('fp'))art=realFromPage.innerHTML;
    else if(typeof FP==='object'&&FP?.[kind])art=FP[kind];
    else art=GAME_FP_ART[kind]||null;
    // The FP art is the actual inline SVG and foil markup shipped in Livarium.
    if(art){
      const css=p.gold?'gold':'hex'===kind?'hex':'ext'===kind?'ext':'';
      return `<span class="pack fp ${css}" aria-hidden="true">${art}</span>`;
    }
    const css=p.gold?'gold':p.type==='bug'?'hex':p.type==='fossil'?'ext':'';
    const label=p.gold?'Légende':p.type==='leaf'?'Biome':p.type==='bug'?'Hexapoda':'Extincta';
    const icon=originalIcon(p);
    // Extincta falls back to original pack CSS if this game build exposes no FP.ext artwork.
    return `<span class="pack ${css}" aria-hidden="true"><span class="crimp t"></span><span class="inner">${icon}<strong>${label}</strong><em>5 cartes</em></span><span class="crimp b"></span></span>`;
  }
  function installOfficialPackCSS(){
    const rules=[];
    for(const sheet of document.styleSheets){
      if(sheet.ownerNode?.id==='blackpilot-livarium-theme')continue;
      try{
        for(const rule of sheet.cssRules){
          const selector=rule.selectorText||'';
          if(selector.includes('.pack')||selector.includes('.crimp')||selector.includes('.fp')||selector.includes('.bp-'))rules.push(rule.cssText);
          else if(rule.type===CSSRule.KEYFRAMES_RULE&&rule.name==='foil')rules.push(rule.cssText);
        }
      }catch(e){} // An unrelated cross-origin stylesheet may be unreadable.
    }
    const st=document.createElement('style');
    st.textContent=(rules.length>7?rules.join('\n'):GAME_PACK_CSS+'\n'+GAME_FP_CSS)+`\n
      .pack-pick .pack{display:block;width:min(99px,100%);max-width:100%;height:auto;pointer-events:none;color:#f3e4c4}
      .pack-pick .pack.fp{height:147px;aspect-ratio:5/7.4;overflow:visible}
      .pack-pick .pack.fp .fp-in{transform:scale(.49);transform-origin:top left}
      .pack-pick .pack .inner{inset:10px 6px;gap:4px}
      .pack-pick .pack .inner strong{font-size:clamp(11px,1.3vw,16px);line-height:1.05}
      .pack-pick .pack .inner em{font-size:9px;letter-spacing:.04em}
      .pack-pick .pack .inner svg{display:block;width:clamp(29px,3.8vw,48px);height:auto;flex-shrink:0}
      .pack-pick .pack .inner .leg-duo{display:flex;align-items:center;justify-content:center;gap:0}
      .pack-pick .pack .inner .leg-duo svg{width:clamp(20px,2.7vw,34px)}`;
    root.appendChild(st);
  }
  function selectedKinds(){return PACK_CHOICES.filter(p=>selectedPacks.has(p.id));}
  function wallet(){return {charges:Math.max(0,Math.floor(Number(snapshot?.charges)||0)),seeds:Math.max(0,Number(snapshot?.seeds)||0),tokens:Math.max(0,Math.floor(Number(snapshot?.tokens)||0))};}
  function eligiblePack(kind){const w=wallet();return kind.startsWith('gold-')?(w.tokens>0||w.seeds>=40):w.charges>0;}
  function estimateCount(){
    if(!snapshot)return null;
    const w=wallet(),list=selectedKinds(),free=list.some(p=>!p.gold),gold=list.some(p=>p.gold);
    return (free?w.charges:0)+(gold?w.tokens+Math.floor(w.seeds/40):0);
  }
  function renderPackTiles(){
    for(const group of [false,true]){
      $(group?'pack-gold-grid':'pack-free-grid').innerHTML=PACK_CHOICES.filter(p=>p.gold===group).map(p=>
        `<button class="pack-pick" type="button" data-pack="${p.id}" aria-pressed="${selectedPacks.has(p.id)}" ${busy?'disabled':''} title="${safe(p.name)}">
          ${packArt(p)}<b>${safe(p.name)}</b><span class="pack-cost">${p.desc}</span>
        </button>`).join('');
    }
    updateManualPreview();
  }
  function updateManualPreview(){
    const count=estimateCount(),selected=selectedKinds();
    $('estimate').textContent=count===null?'—':fmt(count)+' disponible'+(count!==1?'s':'');
    const specified=$('count').value.trim();
    $('estimate-detail').textContent=!selected.length?'Aucun booster sélectionné':count===null?'Connecte-toi au jeu':
      (specified?specified+' demandé'+(specified==='1'?'':'s')+' · '+selected.length+' type(s)':'Estimation actuelle · '+selected.length+' type(s)');
    $('open-many').disabled=busy||updateRequired()||!selected.length||count===0||count===null;
    $('open-all').disabled=busy||updateRequired()||!selected.length||count===0||count===null;
  }
  function updateStats(){
    const data={
      charges:snapshot?.charges ?? null,seeds:snapshot?.seeds ?? null,tokens:snapshot?.tokens ?? null,
      opened:snapshot?.opened ?? null,blacks:snapshot?.black?Object.keys(snapshot.black).filter(id=>Boolean(snapshot.black[id])).length:null
    };
    const boost=[['Charges',data.charges===null?'—':fmt(data.charges)+' / 10'],['Graines',data.seeds===null?'—':fmt(data.seeds)],['Jetons',data.tokens===null?'—':fmt(data.tokens)],['Disponibles',estimateCount()===null?'—':fmt(estimateCount())]];
    const opt=[['Charges',data.charges===null?'—':fmt(data.charges)+' / 10'],['Graines',data.seeds===null?'—':fmt(data.seeds)],['Boosters ouverts',data.opened===null?'—':fmt(data.opened)],['Black cards',data.blacks===null?'—':fmt(data.blacks)+' / '+species.length]];
    const draw=items=>items.map(([label,val])=>`<div class="stat"><b>${safe(val)}</b><span>${safe(label)}</span></div>`).join('');
    $('stats-boost').innerHTML=draw(boost);$('stats-opt').innerHTML=draw(opt);
    $('updated').textContent=snapshot?'Dernier état serveur : '+new Date().toLocaleTimeString('fr-BE'):'Données serveur : non chargées';
    updateManualPreview();
  }
  async function loadState(){
    if(updateRequired()){$('activity').textContent=UPDATE_REQUIRED;for(const id of ['boost-refresh','opt-refresh','start-opt'])$(id).disabled=true;return;}
    if(loading)return;
    loading=true;
    updateConnection();
    try{
      const answer=await game('load',{});
      if(!answer?.state || !answer.state.black)throw Error('État serveur incomplet (champ black manquant).');
      snapshot=answer.state;updateStats();renderOdds();
      $('activity').textContent='Synchronisation réussie. '+fmt(snapshot.charges)+' booster(s) disponible(s).';
    }catch(error){$('activity').textContent='Impossible de lire le compte : '+error.message;log('Erreur de lecture : '+error.message);}
    finally{loading=false;}
  }
  function availableCount(){return estimateCount();}
  function argsForKind(kind){
    if(kind.startsWith('gold-'))return {gold:true,mode:kind.slice(5)};
    if(kind==='ext')return {gold:false,mode:'ext'};
    return {gold:false,hex:kind==='hex'};
  }
  // Per-draw weights for each set and guarantee slot. Scores represent the chance
  // of finding at least one NEW requested card, not the chance of any rare card.
  const OBJECTIVES={
    black:{state:'black',rate:.015,title:'nouvelle black card',short:'black'},
    shiny:{state:'shiny',rate:.03,title:'nouvelle brillante',short:'brillante'},
    species:{state:'col',rate:1,title:'nouvelle espèce',short:'espèce'}
  };
  function goalKey(){return $('opt-goal').value in OBJECTIVES?$('opt-goal').value:'black';}
  function goalInfo(){return OBJECTIVES[goalKey()];}
  function cardTargetProbability(sets,weightType){
    let total=0,missing=0;
    const goal=goalInfo(),owned=snapshot?.[goal.state]||{};
    for(const a of species){
      if(!sets.includes(a.set))continue;
      let w=WEIGHTS[weightType][a.r]||0;
      if(a.set==='ext'&&a.r==='m')w*=.55;
      total+=w;
      if(!owned[a.id])missing+=w;
    }
    return total?goal.rate*missing/total:0;
  }
  function allOdds(){
    const odds=[],goal=goalInfo(),owned=snapshot?.[goal.state]||{};
    for(const set of ['bio','hex','ext']){
      const p=cardTargetProbability([set],'normal');
      const g=cardTargetProbability([set],'guaranteed');
      const gold=cardTargetProbability([set],'gold');
      const total=species.filter(x=>x.set===set).length;
      const missing=species.filter(x=>x.set===set&&!owned[x.id]).length;
      odds.push({kind:set,label:NAME[set],cost:0,probability:1-(1-p)**4*(1-g),missing,total});
      odds.push({kind:'gold-'+set,label:'Légende '+NAME[set],cost:40,probability:1-(1-p)**4*(1-gold),missing,total});
    }
    const mix=['bio','hex'];
    const a=cardTargetProbability(mix,'normal');
    const g=cardTargetProbability(mix,'guaranteed');
    const b=cardTargetProbability(mix,'gold');
    odds.push({kind:'gold-mix',label:'Légende Mixte',cost:40,
      probability:1-(1-a)**3*(1-g)*(1-b),
      missing:species.filter(x=>mix.includes(x.set)&&!owned[x.id]).length,
      total:species.filter(x=>mix.includes(x.set)).length});
    return odds.sort((x,y)=>y.probability-x.probability);
  }
  const MAX_OPENINGS=1000;
  function goldCap(){return MAX_OPENINGS;}
  function optQtyValue(){
    const raw=$('opt-count').value.trim();
    if(raw==='')return MAX_OPENINGS;
    const n=Number(raw);
    if(!Number.isInteger(n)||n<1||n>MAX_OPENINGS)throw Error('Quantité : entier de 1 à 1000.');
    return n;
  }
  function eligibleOdds(allowGold,remainingGold){
    const charges=Math.max(0,Number(snapshot?.charges)||0);
    const seeds=Math.max(0,Number(snapshot?.seeds)||0);
    return allOdds().filter(x=>x.cost
      ? allowGold&&remainingGold>0&&seeds>=40
      : charges>0);
  }
  // Use free charges as well as seeds when enabled; choose the best set of each
  // pool. The resource balance and goal-specific odds are recalculated after each draw.
  function chooseOptimizedNext(allowGold,remainingGold,lastPool=null){
    const eligible=eligibleOdds(allowGold,remainingGold).filter(x=>x.probability>0);
    const bestFree=eligible.find(x=>!x.cost);
    const bestGold=eligible.find(x=>x.cost);
    if(bestFree&&bestGold)return lastPool==='free'?bestGold:bestFree;
    return bestFree||bestGold||null;
  }
  function renderOdds(){
    const goal=goalInfo(),allowGold=$('opt-gold').checked;
    const qtyText=$('opt-count').value.trim();
    $('start-opt').disabled=busy||updateRequired();
    $('start-opt').textContent=qtyText?'Ouvrir '+qtyText:'Tout ouvrir';
    $('opt-prob-title').textContent='Probabilités · '+goal.title;
    if(!snapshot){
      $('odds').textContent='Connecte-toi pour afficher les probabilités.';
      $('opt-estimate').textContent='—';
      $('recommend').textContent='';
      return;
    }
    const odds=allOdds();
    const eligible=eligibleOdds(allowGold,goldCap()).filter(x=>x.probability>0);
    const bestFree=eligible.find(x=>!x.cost),bestGold=eligible.find(x=>x.cost);
    const free=Math.max(0,Math.floor(Number(snapshot.charges)||0));
    const gold=Math.floor(Math.max(0,Number(snapshot.seeds)||0)/40);
    const available=free+(allowGold?gold:0);
    $('opt-estimate').textContent=qtyText
      ? qtyText+' ouverture(s) maximum · '+free+' charge(s)'+(allowGold?' · '+gold+' Légende achetable(s) maintenant':'')
      : '≈ '+fmt(available)+' disponible(s) maintenant · graines gagnées recalculées après chaque booster';
    const maxProbability=Math.max(.001,...odds.map(x=>x.probability));
    $('odds').innerHTML=odds.map(x=>{
      const usable=x.cost?allowGold&&gold>0:free>0;
      const highlight=x.cost?bestGold?.kind===x.kind:bestFree?.kind===x.kind;
      return `<div class="opt-row ${highlight?'best':''}" style="${usable?'':'opacity:.5'}"><strong>${safe(x.label)}${highlight?'<span class="tag">Meilleur</span>':''}</strong><div class="meter"><div style="width:${Math.min(100,x.probability/maxProbability*100).toFixed(2)}%"></div></div><span class="prob">${pct(x.probability)}</span><span class="count">${x.missing} manquantes</span></div>`;
    }).join('');
    const picks=[bestFree&&('Charges : '+bestFree.label+' ('+pct(bestFree.probability)+')'),bestGold&&('Graines : '+bestGold.label+' ('+pct(bestGold.probability)+')')].filter(Boolean);
    $('recommend').textContent=picks.join(' · ')||'Aucune nouvelle '+goal.short+' possible avec les ressources disponibles.';
  }
  // BLACKPILOT_RANK_DELTA_START
  // One last distinct snapshot per metric, persisted on this browser and origin.
  const bpRankStoragePrefix = 'blackpilot.ranking.v1:';
  const bpRankPrevious = new Map();
  function bpRankReadPairs(items){
    if(!Array.isArray(items))throw Error('Classement local invalide');
    const result=new Map();
    for(const entry of items){
      if(!Array.isArray(entry)||entry.length!==2)throw Error('Entrée locale invalide');
      const [key,data]=entry;
      if(typeof key!=='string'||!key||result.has(key)||!data||!Number.isSafeInteger(data.rank)||!Number.isSafeInteger(data.value))throw Error('Valeurs locales invalides');
      result.set(key,{rank:data.rank,value:data.value});
    }
    return result;
  }
  function bpRankGet(which){
    if(bpRankPrevious.has(which))return bpRankPrevious.get(which);
    try{
      const raw=JSON.parse(localStorage.getItem(bpRankStoragePrefix+which)||'null');
      if(!raw||raw.schema!==1||typeof raw.signature!=='string'||!Number.isSafeInteger(raw.at)||raw.at<0||raw.at>8640000000000000||typeof raw.compared!=='boolean')return undefined;
      const snapshot=bpRankReadPairs(raw.snapshot),deltas=bpRankReadPairs(raw.deltas);
      if([...deltas.keys()].some(key=>!snapshot.has(key)))return undefined;
      const cached={signature:raw.signature,snapshot,deltas,at:raw.at,compared:raw.compared};
      bpRankPrevious.set(which,cached);
      return cached;
    }catch(_){return undefined;}
  }
  function bpRankSave(which,entry){
    bpRankPrevious.set(which,entry);
    try{
      localStorage.setItem(bpRankStoragePrefix+which,JSON.stringify({schema:1,signature:entry.signature,snapshot:[...entry.snapshot],deltas:[...entry.deltas],at:entry.at,compared:entry.compared}));
    }catch(_){/* Storage unavailable: keep working in memory for this session. */}
  }
  let bpRankVisible = null;
  let bpRankRequest = 0;
  function bpRankIdentity(row){
    for(const field of ['user_id','player_id','profile_id','id']){
      if((typeof row[field]==='string'&&row[field].trim()) || (typeof row[field]==='number'&&Number.isFinite(row[field])))return field+':'+String(row[field]);
    }
    return typeof row.pseudo==='string'&&row.pseudo.trim()?'pseudo:'+row.pseudo:(row.is_me?'self':null);
  }
  function bpRankNumber(value){
    if(value===null||value===undefined||typeof value==='boolean'||(typeof value==='string'&&!value.trim()))return null;
    const n=Number(value);return Number.isSafeInteger(n)?n:null;
  }
  function bpRankSnapshot(rows){
    const result=new Map(),ambiguous=new Set();
    for(const row of rows){
      const key=bpRankIdentity(row);if(!key||ambiguous.has(key))continue;
      if(result.has(key)){result.delete(key);ambiguous.add(key);continue;}
      result.set(key,{rank:bpRankNumber(row.rank),value:bpRankNumber(row.value)});
    }
    return result;
  }
  function bpRankSignature(rows){
    return JSON.stringify(rows.map(r=>JSON.stringify([
      bpRankIdentity(r),String(r.pseudo||'Joueur'),
      bpRankNumber(r.rank),bpRankNumber(r.value)
    ])).sort());
  }
  function bpRankDiff(now,before){
    if(!now||!before)return {rank:0,value:0};
    return {
      rank:now.rank!==null&&before.rank!==null?before.rank-now.rank:0,
      value:now.value!==null&&before.value!==null?now.value-before.value:0
    };
  }
  function bpRankChange(n,position){
    if(!n)return '';
    const amount=fmt(Math.abs(n));
    const label=position?(n>0?'Places gagnées : ':'Places perdues : ')+amount:(n>0?'Gain : ':'Baisse : ')+amount;
    return `<span class="bp-rank-delta ${n>0?'up':'down'}" title="${safe(label)}" aria-label="${safe(label)}">${position?(n>0?'↑':'↓'):(n>0?'+':'−')}${safe(amount)}</span>`;
  }
  function bpRankRender(rows,entry){
    const html=rows.map(r=>{
      const delta=entry.deltas.get(bpRankIdentity(r))||{rank:0,value:0};
      return `<div class="line ${r.is_me?'self':''}"><span class="pos"><span class="bp-rank-pos-main">${safe(r.rank)}</span><span class="bp-rank-pos-delta">${bpRankChange(delta.rank,true)}</span></span><span class="nickname">${safe(r.pseudo||'Joueur')}${r.is_me?' · toi':''}</span><span class="value"><span class="bp-rank-value-delta">${bpRankChange(delta.value,false)}</span><span class="bp-rank-value-main">${fmt(r.value)}</span></span></div>`;
    }).join('');
    const mine=rows.find(r=>r.is_me),changed=entry.deltas.size;
    const comparison=entry.compared?(changed?` · ${changed} joueur(s) avec évolution`:' · Aucun écart comparable'):' · Premier chargement';
    const date=new Date(entry.at).toLocaleString('fr-BE');
    entry.html=html||'Aucun joueur classé.';
    entry.status=`${rows.length} joueurs affichés · ${mine?'ta place : '+mine.rank:'ta place non indiquée'} · ${date}${comparison}`;
    return entry;
  }
  async function loadLeaderboard(force=false){
    const box=$('rank-list'),status=$('rank-status');
    const which=rankMetric,request=++bpRankRequest;
    if(typeof window.LivariumAuth?.rpc!=='function'){$('rank-refresh').disabled=false;status.textContent='Fonction leaderboard indisponible dans cette session.';return;}
    $('rank-refresh').disabled=true;
    const cached=bpRankGet(which);
    const switched=bpRankVisible!==which;
    if(switched){
      box.innerHTML=cached?.html||'';
      status.textContent=cached?.status||('Chargement de '+metrics[which].toLowerCase()+'…');
      bpRankVisible=which;
    }
    try{
      const rows=await window.LivariumAuth.rpc('leaderboard',{metric:which});
      if(request!==bpRankRequest||which!==rankMetric||!host.isConnected)return;
      if(!Array.isArray(rows)||rows.some(r=>!r||typeof r!=='object'||Array.isArray(r)))throw Error('Réponse de classement inattendue.');
      if(rows.some(r=>bpRankNumber(r.rank)===null||bpRankNumber(r.value)===null))throw Error('Classement incomplet.');
      const signature=bpRankSignature(rows),previous=bpRankGet(which);
      if(previous?.signature===signature){
        const self=JSON.stringify(rows.filter(r=>r.is_me).map(r=>[bpRankIdentity(r),bpRankNumber(r.rank)]).sort());
        const needsRender=!previous.html||previous.self!==self;
        if(needsRender){bpRankRender(rows,previous);previous.self=self;}
        if(needsRender||switched)box.innerHTML=previous.html;
        if(status.textContent!==previous.status)status.textContent=previous.status;
        lastRanking=rows;
        return;
      }
      const current=bpRankSnapshot(rows),deltas=new Map();
      for(const [key,now] of current){
        const delta=bpRankDiff(now,previous?.snapshot.get(key));
        if(delta.rank||delta.value)deltas.set(key,delta);
      }
      const entry=bpRankRender(rows,{signature,snapshot:current,deltas,at:Date.now(),compared:!!previous});
      entry.self=JSON.stringify(rows.filter(r=>r.is_me).map(r=>[bpRankIdentity(r),bpRankNumber(r.rank)]).sort());
      box.innerHTML=entry.html;status.textContent=entry.status;
      bpRankSave(which,entry);
      lastRanking=rows;
    }catch(e){if(request===bpRankRequest&&which===rankMetric)status.textContent='Impossible de lire le classement : '+e.message;}
    finally{if(request===bpRankRequest)$('rank-refresh').disabled=false;}
  }
  // BLACKPILOT_RANK_DELTA_END
  $('metrics').innerHTML=Object.entries(metrics).map(([key,label])=>`<button class="chip" data-m="${key}" aria-pressed="${key==='species'}">${label}</button>`).join('');
  $('metrics').addEventListener('click',event=>{
    const b=event.target.closest('button[data-m]');if(!b)return;
    rankMetric=b.dataset.m;
    root.querySelectorAll('button[data-m]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    loadLeaderboard();
  });
  $('rank-refresh').onclick=()=>loadLeaderboard(true);
  function setTab(key){
    activeTab=key;
    root.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.tab===key)));
    root.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='view-'+key);
    $('opening-activity').classList.toggle('hidden',key!=='boost'&&key!=='opt');
    if(key==='opt')renderOdds();
    if(key==='journal')renderJournal();
    if(key==='favs')renderFavorites();
  }
  root.querySelectorAll('.tab').forEach(t=>t.onclick=()=>setTab(t.dataset.tab));
  function close(){if(nativeReturn)stopNativeReplay();if(busy){stopRequested=true;$('activity').textContent='Arrêt demandé. Ferme l’interface après la requête en cours.';return;}if(rankTimer)clearInterval(rankTimer);host.remove();}
  $('close').onclick=close;
  host.addEventListener('click',event=>{if(event.composedPath()[0]===host)close();});
  $('boost-refresh').onclick=loadState;$('opt-refresh').onclick=loadState;
  $('opt-gold').onchange=renderOdds;
  $('opt-goal').onchange=renderOdds;
  $('opt-count').oninput=renderOdds;
  $('opt-delay').oninput=renderOdds;
  $('pack-choice').addEventListener('click',e=>{
    const b=e.target.closest('button[data-pack]');
    if(!b||busy)return;
    if(selectedPacks.has(b.dataset.pack))selectedPacks.delete(b.dataset.pack);
    else selectedPacks.add(b.dataset.pack);
    renderPackTiles();updateStats();
  });
  $('count').addEventListener('input',updateManualPreview);
  renderPackTiles();
  function delayValue(mode='manual'){const d=Number($(mode==='optimal'?'opt-delay':'delay').value);if(!Number.isFinite(d)||d<0||d>1)throw Error('Délai attendu entre 0 et 1 seconde.');return d*1000;}
  function qtyValue(){
    const raw=$('count').value.trim();
    const n=raw===''?estimateCount():Number(raw);
    if(!Number.isInteger(n)||n<1||n>1000)throw Error('Quantité attendue entre 1 et 1000.');
    return n;
  }
  function busyUI(flag){
    busy=flag;
    for(const id of ['count','delay','open-many','open-all','start-opt','opt-gold','opt-goal','opt-count','opt-delay','boost-refresh','opt-refresh'])$(id).disabled=flag||updateRequired();
    $('stop').hidden=!flag;
    renderPackTiles();
  }
  $('stop').onclick=()=>{stopRequested=true;log('Arrêt demandé par l’utilisateur.');};
  function countNewBlack(before,after,answer){
    if(before&&after){const a=before.black||{},b=after.black||{};return Object.keys(b).filter(id=>b[id]&&!a[id]).length;}
    return (answer.cards||[]).filter(c=>c.newBlack).length;
  }
  async function doOpen(mode,n,{all=false}={}){
    if(updateRequired()){$('activity').textContent=UPDATE_REQUIRED;return;}
    if(busy)return;
    let wait,allowGold=false,limitGold=0;
    try{
      wait=delayValue(mode);
      if(!Number.isInteger(n)||n<1||n>1000)throw Error('Quantité entière attendue entre 1 et 1000.');
      if(mode==='optimal'){
        allowGold=$('opt-gold').checked;
        limitGold=allowGold?goldCap():0;
      }
    }catch(e){$('activity').textContent=e.message;return;}
    if(!snapshot){await loadState();if(!snapshot)return;}
    if(mode==='manual'&&(!selectedKinds().length||availableCount()<1)){
      $('activity').textContent='Sélectionne au moins un booster disponible.';return;
    }
    const manualAll=mode==='manual'&&all;
    let manualCursor=0;
    if(mode==='optimal'&&!eligibleOdds(allowGold,limitGold).some(x=>x.probability>0)){
      $('activity').textContent='Aucun booster disponible avec une nouvelle '+goalInfo().short+' possible.';return;
    }
    const autoOptimal=mode==='optimal'&&$('opt-count').value.trim()==='';
    const selectedNames=selectedKinds().map(p=>p.name).join(' · ');
    const goal=goalInfo();
    const confirmation= mode==='optimal'
      ? `${$('opt-count').value.trim()===''?'Tout ouvrir (1 000 maximum)':'Ouvrir '+n+' booster(s)'} pour maximiser les chances de ${goal.title} ?\n`+
        `Charges gratuites : ${fmt(snapshot.charges)}. ${allowGold?'Graines utilisées pour les boosters Légende (40 par paquet).':'Aucun achat Légende.'}\n`+
        `Graines actuelles : ${fmt(snapshot.seeds)} · Délai : ${wait/1000} s. Les graines gagnées seront prises en compte après chaque ouverture.`
      : `${manualAll?'Tout ouvrir':'Ouvrir '+n+' booster(s)'} : ${selectedNames} ?\n`+
        `Disponibles maintenant : ${fmt(availableCount())}. Délai : ${wait/1000} s.\n`+
        'Les graines gagnées pendant la session seront automatiquement réutilisées pour les Légende sélectionnés.';
    if(!confirm(confirmation))return;
    stopRequested=false;busyUI(true);$('progress').style.width='0%';
    let done=0,blackFound=0,blackNew=0,shinies=0,reason='',goldUsed=0,freeUsed=0,lastPool=null,speciesNew=0,shinyNew=0;
    log((mode==='optimal'?'Optimisation '+goal.title:'Démarrage manuel')+' : '+n+' ouverture(s) max · '+(mode==='manual'?selectedNames:(allowGold?'graines autorisées':'sans Légende'))+'.');
    try{
      for(let index=0;index<n;index++){
        if(stopRequested){reason='Arrêt manuel';break;}
        let choice=null,bestProbability=null;
        if(mode==='optimal'){
          const best=chooseOptimizedNext(allowGold,limitGold-goldUsed,lastPool);
          if(!best){reason='Charges épuisées et/ou graines insuffisantes (ou plafond Légende atteint)';break;}
          if(best.probability<=0){reason='Objectif atteint';break;}
          choice=best.kind;bestProbability=best.probability;
          $('activity').textContent=`#${index+1} · ${best.label} · ${pct(best.probability)} de ${goal.title} · ${fmt(snapshot.charges)} charge(s), ${fmt(snapshot.seeds)} graine(s)`;
        }else{
          const picks=selectedKinds();
          for(let offset=0;offset<picks.length;offset++){
            const ix=(manualCursor+offset)%picks.length;
            if(eligiblePack(picks[ix].id)){choice=picks[ix].id;manualCursor=(ix+1)%picks.length;break;}
          }
          if(!choice){reason='Ressources épuisées';break;}
          $('activity').textContent=`Ouverture ${done+1}${manualAll?'':'/'+n} · ${PACK_CHOICES.find(p=>p.id===choice).name}…`;
        }
        const before=snapshot;
        let response;
        try{
          response=await game('open',argsForKind(choice));
          if(!Array.isArray(response?.cards))throw Error('Le serveur n’a pas renvoyé la liste des cartes.');
        }catch(e){reason='Serveur : '+e.message;log('Refus / erreur : '+e.message);break;}
        const currentPool=choice.startsWith('gold-')?'gold':'free';
        if(mode==='optimal')lastPool=currentPool;
        if(currentPool==='gold')goldUsed++;else freeUsed++;
        const newBlack=countNewBlack(before,response.state,response);
        const gotBlack=response.cards.filter(card=>card.black).length;
        const gotShiny=response.cards.filter(card=>card.shiny).length;
        done++;blackFound+=gotBlack;blackNew+=newBlack;shinies+=gotShiny;
        if(response.state){
          snapshot=response.state;updateStats();renderOdds();
          const oldSeeds=Number(before?.seeds)||0,newSeeds=Number(snapshot.seeds)||0;
          const oldTokens=Number(before?.tokens)||0,newTokens=Number(snapshot.tokens)||0;
          if(newSeeds>=40&&oldSeeds<40&&((mode==='optimal'&&allowGold)||(mode==='manual'&&selectedKinds().some(p=>p.gold))))
            log(`✦ ${fmt(newSeeds)} graines : un booster Légende est maintenant disponible !`);
          if(currentPool==='gold')log(`Légende · graines : ${fmt(oldSeeds)} → ${fmt(newSeeds)} · jetons : ${fmt(oldTokens)} → ${fmt(newTokens)}.`);
        }
        const rec=recordOpening(choice,response,before,response.state,mode==='optimal'?bestProbability:null,mode,mode==='optimal'?goal.title:null);
        speciesNew+=(rec.cards||[]).filter(c=>c.isNew).length;
        shinyNew+=(rec.cards||[]).filter(c=>c.newShiny).length;
        const remainingFree=Math.max(0,Math.floor(Number(snapshot?.charges)||0));
        const remainingGold=allowGold?Math.min(Math.max(0,limitGold-goldUsed),Math.floor(Math.max(0,Number(snapshot?.seeds)||0)/40)):0;
        const remaining=mode==='manual'?availableCount():remainingFree+remainingGold;
        const progressMax=(autoOptimal||manualAll)?Math.max(done,done+remaining):n;
        $('progress').style.width=(done/Math.max(1,progressMax)*100).toFixed(1)+'%';
        $('activity').textContent=`${(autoOptimal||manualAll)?done+' ouvert(s) · auto':done+'/'+n} · ${freeUsed} gratuit(s) + ${goldUsed} Légende · ${blackFound} black (${blackNew} nouvelles) · ${shinies} brillantes`;
        if(!response.state){reason='État serveur absent : arrêt pour éviter des données périmées';break;}
        if(done<n&&wait>0)await sleep(wait);
      }
    }finally{
      busyUI(false);
      const tail=reason?' · '+reason:' · terminé';
      if((autoOptimal||manualAll)&&!stopRequested&&(reason.startsWith('Charges épuisées')||reason.startsWith('Ressources épuisées')||done>=n))$('progress').style.width='100%';
      $('activity').textContent=`${(autoOptimal||manualAll)?done+' ouvert(s) en auto':done+'/'+n+' ouverts'} · ${freeUsed} gratuits + ${goldUsed} Légende · ${blackFound} black · ${blackNew} nouvelles black · ${shinies} brillantes${tail}`;
      logSessionSummary({done,freeUsed,goldUsed,speciesNew,blackNew,shinyNew,auto:autoOptimal||manualAll});
      try{if(!updateRequired()&&typeof window.LivariumOnline?.resync==='function')await window.LivariumOnline.resync();}catch(e){log('Affichage du jeu non synchronisé : '+e.message);}
      if(snapshot){updateStats();renderOdds();}
    }
  }
  $('open-many').onclick=()=>{try{doOpen('manual',qtyValue());}catch(e){$('activity').textContent=e.message;}};
  $('open-all').onclick=()=>doOpen('manual',MAX_OPENINGS,{all:true});
  $('start-opt').onclick=()=>{try{doOpen('optimal',optQtyValue());}catch(e){$('activity').textContent=e.message;}};
  installOfficialPackCSS();renderJournal();renderFavorites();updateConnection();updateStats();renderOdds();loadLeaderboard();loadState();
  rankTimer=setInterval(()=>{if(document.getElementById(ID)&&!busy)loadLeaderboard();},3600000);
})();
