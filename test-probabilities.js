const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const addon=fs.readFileSync(require('path').join(__dirname,'blackpilot.js'),'utf8');
const engine=addon.split('const BPAnalysisMath = ')[1].split('\n(()=>{')[0];
const M=vm.runInNewContext('const BPAnalysisMath = '+engine+';BPAnalysisMath');
// Load ONLY the published rules and catalogue from the user's local source.
const source=fs.readFileSync(process.argv[2],'utf8');
const catalog=source.slice(source.indexOf('  , ANIMALS = ')+14,source.indexOf('  , BIO = ANIMALS.filter'));
const rules=source.slice(source.indexOf('  , SPECIES_WEIGHT = '),source.indexOf('  , GOLD_PRICE = ')).replace(/^  , /,'const ');
const draw=source.slice(source.indexOf('function pickWeighted('),source.indexOf('const speciesOwned ='));
let seed=12345678;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const math=Object.create(Math);math.random=rng;
const ctx=vm.createContext({CREDITS:{},Math:math});
vm.runInContext(rules+';\nconst ANIMALS='+catalog+';\nconst BIO=ANIMALS.filter(e=>!e.x&&!e.z),HEX=ANIMALS.filter(e=>e.x),EXT=ANIMALS.filter(e=>e.z),BIOHEX=BIO.concat(HEX);\n'+draw+'\nglobalThis.A=ANIMALS;globalThis.draw=openBooster;',ctx);
const animals=ctx.A;assert.equal(animals.length,851);
const meta=JSON.parse(addon.match(/const CARD_META=(\[.*?\]);/)[1]);
const rarities=addon.match(/const RARITIES='([curelm]+)'/)[1];
assert.equal(meta.length,animals.length);assert.equal(rarities.length,animals.length);
for(const a of animals){assert.equal(meta[a.id][0],a.n);assert.equal(meta[a.id][1],a.s);assert.equal(meta[a.id][2],a.ph||null);assert.equal(rarities[a.id],a.r);}
assert.equal(M.weights.base.m,.15);assert.equal(M.weights.rare.m,.37);assert.equal(M.weights.gold.m,1.25);
assert.equal(animals.filter(a=>a.z).length,251);
const report=[];
for(const pack of ['bio','hex','ext','gold-bio','gold-hex','gold-ext','gold-mix']){
 const kind=pack.replace('gold-',''),gold=pack.startsWith('gold-');
 const m=M.model(animals,pack),missing=new Set(m.pool.filter((a,i)=>i%17===0).map(a=>a.id)),mask=m.pool.map(a=>missing.has(a.id));
 const n=50000,counts=Array.from({length:5},()=>Object.fromEntries(M.rarity.map(r=>[r,0])));let hit=0,shiny=0,black=0;let variantHit={shiny:0,black:0};
 for(let k=0;k<n;k++){const cards=ctx.draw(gold,kind==='hex',kind);if(cards.some(c=>missing.has(c.a.id)))hit++;for(const v of ['shiny','black'])if(cards.some(c=>c[v]&&missing.has(c.a.id)))variantHit[v]++;cards.forEach((c,j)=>{counts[j][c.a.r]++;shiny+=+c.shiny;black+=+c.black;});}
 let maxZ=0;function check(actual,p,nn){const sd=Math.sqrt(nn*p*(1-p));assert(Math.abs(actual-nn*p)<=5*sd+1,`Mismatch ${pack} ${actual} ${p} ${nn}`);if(sd)maxZ=Math.max(maxZ,Math.abs(actual-nn*p)/sd);}
 const p=M.chance(m,mask);check(hit,p,n);for(let j=0;j<5;j++)for(const r of M.rarity){const expected=m.tables[j].reduce((s,p,i)=>s+(m.pool[i].r===r?p:0),0);check(counts[j][r],expected,n);}
 check(shiny,.03,n*5);check(black,.015,n*5);for(const v of ['shiny','black'])check(variantHit[v],M.chance(M.model(animals,pack,v),mask),n);
 const simulated=M.simulate(m,mask,n,rng);check(simulated.hits,p,n);check(simulated.shiny,.03,n*5);check(simulated.black,.015,n*5);
 const one=m.pool.map((a,i)=>i===0),oneP=M.chance(m,one),c=M.completion(m,one,10000,rng);assert(Math.abs(c.mean-1/oneP)<=.07/oneP);
 report.push({pack,pool:m.pool.length,expectedPercent:p*100,gamePercent:hit/n*100,addonPercent:simulated.rate*100,maxZ,oneCardExpected:1/oneP,oneCardMean:c.mean});
}
// Two missing species: exact inclusion-exclusion E[T]=1/pA+1/pB-1/p(A or B).
const m=M.model(animals,'bio'),mask=m.pool.map((a,i)=>i===0||i===1),p=M.chance(m,mask),p1=M.chance(m,m.pool.map((a,i)=>i===0)),p2=M.chance(m,m.pool.map((a,i)=>i===1));const exact=1/p1+1/p2-1/p,c=M.completion(m,mask,20000,rng);assert(Math.abs(c.mean-exact)<.045*exact);
assert.equal(M.completion(m,m.pool.map(()=>false)).mean,0);assert.equal(M.chance(m,m.pool.map(()=>false)),0);
console.log(JSON.stringify({seed:12345678,drawsPerType:50000,types:report,twoMissing:{exact,simulated:c.mean},checks:'PASS'},null,2));
