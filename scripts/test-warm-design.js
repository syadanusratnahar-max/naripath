const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(x=>x.trim());
for(const s of scripts)new vm.Script(s);
assert.equal(scripts.length,1);
const source=scripts[0].replace(/\nrender\(\);\s*$/,'\n');
assert.notEqual(source,scripts[0]);
const storage=new Map();
const element=()=>({addEventListener(){},setAttribute(){},removeAttribute(){},classList:{add(){},remove(){},toggle(){}},style:{},querySelector(){return null},querySelectorAll(){return []},appendChild(){},dataset:{}});
const doc={addEventListener(){},querySelector(){return null},querySelectorAll(){return []},getElementById(){return element()},documentElement:element(),body:element()};
const ctx={document:doc,console,URL,URLSearchParams,Intl,Date,Math,JSON,Set,Map,Promise,RegExp,Array,Object,String,Number,Boolean,Error,Symbol,Uint8Array,
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
  location:{hash:'#home',href:'https://example.test/'},navigator:{onLine:true,language:'en'},addEventListener(){},
  matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout,clearTimeout,requestAnimationFrame(){},
  fetch:async()=>({ok:false}),window:null,self:null};
ctx.window=ctx;ctx.self=ctx;
vm.createContext(ctx);vm.runInContext(source,ctx,{timeout:30000});
function run(expr){return vm.runInContext(expr,ctx,{timeout:30000});}
for(const lang of ['en','bn']){
 run('S.lang='+JSON.stringify(lang));
 for(const [expr,needle] of [
  ['viewHome()','np-introduction'],['viewWarmExplore()','np-directory-layout'],
  ['npDashShell(viewPath(),"path")','np-dash-side'],['npLibrary()','np-library-head'],
  ['npStories()','np-story-compose'],['npProfile()','np-profile-form'],
  ['viewPeople()','np-support-search'],['viewGuide("health")','data-np-save-guide'],
  ['npDashShell(viewSettings(),"settings")','np-dashboard']
 ]){const out=run(expr);assert.ok(out.includes(needle),lang+' '+expr);}
}
run('S.lang="en";npSavedGuides=["health"];S.saved=["ugc1"];');
assert.ok(run('npLibrary()').includes('#g-health'));
assert.ok(run('npLibrary(true)').includes('#r-ugc1'));
assert.ok(!run('npLibrary(true)').includes('#g-health'));
run('S.hide=true;S.revealed=false;');
assert.ok(run('npLibrary()').includes('reveal-btn'));
assert.ok(!run('npLibrary()').includes('#r-ugc1'));
run('S.hide=false;npSupportQuery="999";');
assert.equal(run('npSupportGroups().flatMap(g=>g.list).length'),1);
run('npSupportQuery="no matching service 98765";');
assert.equal(run('npSupportGroups().length'),0);
run('S.q="";S.pillar=2;');
assert.ok(run('npGuideMatches().every(g=>g.p===2)'));
console.log('Library privacy, guide filters and support search checks passed.');
console.log('Warm design syntax and bilingual view smoke checks passed.');

