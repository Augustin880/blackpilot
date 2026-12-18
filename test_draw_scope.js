/* Verify production guard construction and placement, without a browser. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'blackpilot.js'),'utf8');
const extract=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
const guard=vm.runInNewContext(extract("const PROTECTED='", "const LIVE=")+ '\n'+extract('const GUARD=', 'const SEMANTIC=')+'\n'+extract('function guarded(selector)', 'function resolveColorVars')+'\n({protectedSelector,protectedDescendants,GUARD,guarded,drawRoots});');
for(const sel of ['#reveal','#stage .reveal','#stage .flip','#jx-ov','.jx-flap','#sp-flash','#qt-flash']){
  assert(guard.drawRoots.includes(sel),`Missing native reveal root: ${sel}`);
  assert(guard.protectedDescendants.split(',').includes(sel+' *'),`Missing descendant: ${sel}`);
}
const g=guard.GUARD;
assert.equal(guard.guarded('.flip.glow-b .face.back'),'.flip.glow-b .face.back'+g);
assert.equal(guard.guarded('.flip.glow-s .back::before'),'.flip.glow-s .back'+g+'::before');
assert.equal(guard.guarded('.face.back:after'),'.face.back'+g+':after');
assert.equal(guard.guarded('.flip:hover .back, .flip.glow-m::after'),'.flip:hover .back'+g+',.flip.glow-m'+g+'::after');
assert.equal(guard.guarded('button:is(.btn,.flip)[aria-label="a,b"]'),'button:is(.btn,.flip)[aria-label="a,b"]'+g);
assert(!guard.drawRoots.includes('#stage'));assert(!guard.drawRoots.includes('.reveal-actions'));
assert(source.includes('if(el.matches(drawSelector))return true;'));
assert(source.includes('`[${CONTRAST_ATTR}="${id}"]${GUARD}`'));
assert(source.includes('guarded(rule.selectorText)'));assert(source.includes('el.closest(protectedSelector)'));
assert(source.includes(':where(${protectedSelector}):not(:where(${protectedDescendants}))'));
console.log('PASS: native roots and descendants, pseudo-elements, hover, grouped selectors, themeable reveal actions, native inheritance and contrast guards.');
