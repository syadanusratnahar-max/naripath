// Run with Node 22+ and Chrome or Edge installed.
// Set CHROME_PATH for a nonstandard browser location.
// Use --journeys for the six interaction flows, --desktop for desktop widths,
// or --quick to skip individual resource and lesson pages.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const candidates=[process.env.CHROME_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium','/usr/bin/google-chrome'].filter(Boolean);
const executable=candidates.find(p=>fs.existsSync(p));
if(!executable)throw Error('Set CHROME_PATH to a Chrome or Edge executable.');
const page=pathToFileURL(path.resolve(process.argv.slice(2).find(a=>!a.startsWith('--'))||path.join(__dirname,'..','index.html'))).href;
const option=name=>process.argv.includes('--'+name);
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'naripath-mobile-'));
const flags=['--headless=new','--disable-gpu','--no-first-run','--disable-extensions','--remote-debugging-pipe','--user-data-dir='+profile];
if(process.env.NARIPATH_BROWSER_NO_SANDBOX==='1')flags.push('--no-sandbox');
const browser=spawn(executable,[...flags,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','pipe','pipe','pipe']});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let id=0,sessionId,buffer='',log='';
const pending=new Map(),errors=[];
browser.stderr.on('data',b=>{log=(log+b).slice(-1200)});
browser.stdio[4].on('data',b=>{
  buffer+=b.toString();let end;
  while((end=buffer.indexOf('\0'))>=0){
    const chunk=buffer.slice(0,end);buffer=buffer.slice(end+1);if(!chunk)continue;
    const m=JSON.parse(chunk);
    if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(m.error):p.resolve(m.result);}}
    else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);
  }
});
function send(method,params={},root=false){
  return new Promise((resolve,reject)=>{
    const n=++id,timer=setTimeout(()=>{pending.delete(n);reject(Error(method+' timed out '+log));},12000);
    pending.set(n,{resolve,reject,timer});
    browser.stdio[3].write(JSON.stringify({id:n,method,params,...(!root&&sessionId?{sessionId}:{})})+'\0');
  });
}
async function evaluate(expression){
  const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw Error(r.exceptionDetails.text);
  return r.result.value;
}
async function main(){
  try{
    const target=await send('Target.createTarget',{url:'about:blank'},true);
    sessionId=(await send('Target.attachToTarget',{targetId:target.targetId,flatten:true},true)).sessionId;
    await send('Runtime.enable');await send('Page.enable');
    if(process.env.IA_JOURNEYS||option('journeys')){
      const assert=require('node:assert/strict');
      for(const [width,mobile] of [[390,true],[1280,false]]){
        await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile});
        await send('Emulation.setTouchEmulationEnabled',{enabled:mobile,maxTouchPoints:mobile?5:1});
        await send('Page.navigate',{url:page+'#home'});await wait(900);
        await evaluate("document.startViewTransition=undefined;TR.auto=true;S.lang='en';render()");
        const tap=async selector=>{
          const pt=await evaluate(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(selector)})].find(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden');if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
          assert.ok(pt,'Missing visible '+selector);
          if(mobile){
            await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pt[0],y:pt[1]}]});
            await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
          }else{
            await send('Input.dispatchMouseEvent',{type:'mousePressed',x:pt[0],y:pt[1],button:'left',clickCount:1});
            await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:pt[0],y:pt[1],button:'left',clickCount:1});
          }
          await wait(220);
        };
        const at=async r=>assert.equal(await evaluate('route()'),r);
        const home=async()=>{await evaluate("location.hash='home';render()");await wait(180);};
        await tap('[data-ia-query="scholarship"]');await at('explore');
        assert.equal(await evaluate("S.q"),'scholarship');
        await tap('a[href="#r-ugc1"]');await at('r-ugc1');
        assert.ok(await evaluate("document.querySelector('#view h1').innerText.includes('Scholarship')"));
        await home();await tap('a.ia-task[href="#period"]');await at('period');
        await tap('a.ps-item');assert.ok((await evaluate('route()')).startsWith('period-'));
        await home();await tap('a.ia-task[href="#legal"]');await at('legal');
        await tap('.np-content-card a[href^="#r-"]');assert.ok((await evaluate('route()')).startsWith('r-'));
        await home();await tap('a.ia-task[href="#district"]');await at('district');
        await evaluate("(()=>{const e=document.querySelector('#d-pick');e.value='dhaka';e.dispatchEvent(new Event('change',{bubbles:true}));})()");
        await wait(120);assert.equal(await evaluate("S.district"),'dhaka');
        assert.ok(await evaluate("document.querySelector('#view').innerText.includes('Dhaka')"));
        await home();
        if(mobile){await tap('nav.tabs a[href="#more"]');await tap('a.ia-card[href="#support"]');}
        else await tap('nav.np-topnav a[href="#support"]');
        await tap('a.ia-card[href="#navigator"]');await at('navigator');
        await tap('[data-sit="rights"]');await tap('#nav-go');await tap('#nav-restart');
        assert.ok(await evaluate("!!document.querySelector('[data-sit=rights]')"));
        await home();await tap(mobile?'nav.tabs a[href="#path"]':'nav.np-topnav a[href="#path"]');await at('path');
        await tap('.ia-journey-links a[href="#apps"]');await at('apps');
        await tap('[data-appadd="1"]');
        await tap('#app-title');await send('Input.insertText',{text:'Scholarship application'});
        await tap('#app-add button[type="submit"]');assert.ok(await evaluate("S.apps.some(a=>a.title==='Scholarship application')"));
        await home();
        if(mobile){await tap('nav.tabs a[href="#more"]');await tap('a.ia-card[href="#learn"]');}
        else await tap('nav.np-topnav a[href="#learn"]');
        if(mobile){
          assert.ok(await evaluate("document.querySelector('.phone-section-switch [aria-current=page]')?.getAttribute('href')==='#learn'"));
          await tap('.phone-section-switch a[href="#account"]');await at('account');
          await tap('.phone-section-switch a[href="#support"]');await at('support');
          await tap('.phone-section-switch a[href="#learn"]');
        }
        await at('learn');await tap('.ia-card[href="#lang"]');await at('lang');
        await tap('a[href="#lang-ar"]');await at('lang-ar');await tap('a[href="#lang-ar-1"]');await at('lang-ar-1');
        await tap('[data-lgquiz]');assert.ok(await evaluate("!!S.lq"));
        await evaluate("S.lang='bn';S.q='';S.pillar=0;location.hash='explore';render()");await wait(180);
        await tap('#ex-q');await send('Input.insertText',{text:'বৃত্তি'});await wait(150);
        assert.equal(await evaluate("S.q"),'বৃত্তি');
        assert.ok(await evaluate("filtered().length>0"));
        assert.deepEqual(errors,[]);
        if(process.env.IA_SCREENSHOTS){
          await home();await evaluate('window.scrollTo(0,0)');
          const shot=await send('Page.captureScreenshot',{format:'png'});
          fs.writeFileSync(path.join(__dirname,'ia-home-'+width+'.png'),Buffer.from(shot.data,'base64'));
        }
        console.log('Six journeys and Bangla search passed at '+width+' px.');
      }
      return;
    }
    const routes=['home','discover','support','account','explore','path','library','saved','profile','stories','settings','more','gaps','navigator','check','learn','district','allowances','apps','migrate','mother','disaster','map','period','period-check','period-group','period-cal','daily','online','money','scam','wages','calm','iron','digital','ask','bolo','words','health','study','tutor','lang','camread','tools','sick','dengue','measles','people','about'];
    routes.push('guides','opportunities','legal','emergency','checklists','progress','settings-language','settings-accessibility','settings-privacy',...Array.from({length:6},(_,i)=>'topic-'+(i+1)));
    let checked=0;const failures=[];
    for(const width of (process.env.IA_DESKTOP||option('desktop')?[1100,1280,1440]:[320,390,430,768])){
      await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:!(process.env.IA_DESKTOP||option('desktop'))});
      await send('Page.navigate',{url:page+'#home'});await wait(800);
      await evaluate('document.startViewTransition=undefined; navigator.webdriver=true');
      const extra=width===390&&!process.env.IA_QUICK&&!option('quick')?await evaluate(`[
        ...GUIDES.map(g=>'g-'+g.id),...R.map(r=>'r-'+r.id),
        ...PS_LESSONS.map(l=>'period-'+l.id),
        ...LANGS.flatMap(l=>['lang-'+l.code,...LANG_UNITS.map((_,i)=>'lang-'+l.code+'-'+(i+1))]),
        ...TUTOR_SUBJECTS.flatMap(s=>['tutor-'+s.id,...s.topics.map(t=>'tutor-'+s.id+'-'+t.id)]),
        ...[1,3,4,5,6].map(i=>'area-'+i)
      ]`):[];
      for(const lang of ['en','bn']){
        await evaluate('S.lang='+JSON.stringify(lang)+';S.cls=9;render()');
        for(const route of [...routes,...extra]){
          errors.length=0;
          await evaluate('location.hash='+JSON.stringify('#'+route)+';render()');await wait(35);
          const result=await evaluate("({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,content:document.querySelector('#view')?.innerText.length})");
          if(result.scroll>result.width+2||!result.content||errors.length)failures.push({width,lang,route,...result,errors:[...errors]});
          checked++;
        }
      }
    }
    if(failures.length)throw Error(JSON.stringify(failures,null,2));
    console.log('Responsive layout checks passed for '+checked+' page visits.');
  }finally{
    browser.kill();
    await wait(500);
    const resolved=path.resolve(profile),tmp=path.resolve(os.tmpdir());
    if(path.dirname(resolved)===tmp&&path.basename(resolved).startsWith('naripath-mobile-')){
      try{fs.rmSync(resolved,{recursive:true,force:true,maxRetries:3,retryDelay:200});}catch{}
    }
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
