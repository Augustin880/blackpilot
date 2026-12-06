// Pure model: no game API, no resources, no real draws.
const BPAnalysisMath = (() => {
  const rarity=['c','u','r','e','l','m'];
  const weights={base:{c:1.6,u:1,r:.7,e:.33,l:.2,m:.12},rare:{r:2.7,e:1.67,l:1,m:.3},gold:{e:4.2,l:2.5,m:.8}};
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
if(typeof module!=='undefined'&&module.exports)module.exports=BPAnalysisMath;
