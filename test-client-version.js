// Local mock only: verifies that the addon respects the game's version refusal.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const src = fs.readFileSync(require('node:path').join(__dirname, 'blackpilot.js'), 'utf8');
const part = src.slice(src.indexOf('  const UPDATE_REQUIRED='), src.indexOf('  function stamp('));
function fixture(useOnline, fail) {
  const nodes = new Map();
  let calls = 0;
  const invoke = async () => { calls++; if (fail) throw Object.assign(new Error('refus'), {code:fail}); return {state:{charges:3}}; };
  const window = useOnline ? {LivariumOnline:{call:invoke}} : {LivariumAuth:{game:invoke}};
  const ctx = vm.createContext({document:{},window,updateConnection(){},updateStats(){},renderOdds(){},$:id=>{if(!nodes.has(id)) nodes.set(id,{});return nodes.get(id);}});
  vm.runInContext('let snapshot={charges:3},stopRequested=false;'+part+';globalThis.api={game,updateRequired,state:()=>({snapshot,stopRequested})};',ctx);
  return {ctx,nodes,api:ctx.api,calls:()=>calls};
}
(async()=>{
  for(const online of [true,false]) {
    const f=fixture(online,'old_client');
    await assert.rejects(f.api.game('load'),{code:'old_client'});
    assert.equal(f.api.updateRequired(),true);
    assert.equal(f.api.state().snapshot,null);
    assert.equal(f.api.state().stopRequested,true);
    for(const id of ['boost-refresh','opt-refresh','open-many','open-all','start-opt']) assert.equal(f.nodes.get(id).disabled,true);
    await assert.rejects(f.api.game('open'),{code:'old_client'});
    assert.equal(f.calls(),1);
    // Reinitializing the interface on the same document must not clear refusal.
    vm.runInContext('(()=>{let snapshot=null,stopRequested=false;'+part+';globalThis.reopened={game,updateRequired};})();',f.ctx);
    assert.equal(f.ctx.reopened.updateRequired(),true);
    await assert.rejects(f.ctx.reopened.game('load'),{code:'old_client'});
    assert.equal(f.calls(),1);
  }
  const transient=fixture(true,'network');
  await assert.rejects(transient.api.game('load'),{code:'network'});
  assert.equal(transient.api.updateRequired(),false);
  await assert.rejects(transient.api.game('load'),{code:'network'});
  assert.equal(transient.calls(),2);
  const ok=fixture(true,null);
  assert.equal((await ok.api.game('load')).state.charges,3);
  assert.equal(ok.api.updateRequired(),false);
  console.log('PASS: native version refusal, no retry, same-document persistence, network errors, success path.');
})().catch(err=>{console.error(err);process.exitCode=1;});
