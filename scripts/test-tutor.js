// Tutor maths check: runs every generator 6,000 times; each question must be well formed
// and its answer must match an independent calculation. Run: node scripts/test-tutor.js
const fs=require("fs"),vm=require("vm");
const ctx={console,S:{lang:"en"},K:(en,bn)=>({en,bn}),bnNum:s=>s,shuffle:a=>a.slice().sort(()=>Math.random()-.5)};
vm.createContext(ctx); const html=fs.readFileSync(require("path").join(__dirname,"..","index.html"),"utf8");
const src=html.slice(html.indexOf("/* ---- শিক্ষক · Maths practice"),html.indexOf("/* ---- শিক্ষক · English"));
vm.runInContext(src+";this.T=MATH_TOPICS;",ctx);
const ev=s=>{ s=String(s); if(/^-?\d+\/\d+$/.test(s)){ const [n,d]=s.split("/").map(Number); return n/d; } return Number(s); };
let bad=0;
for(const t of ctx.T){
  const seen=new Set(); let fails=[];
  for(let i=0;i<3000;i++){
    for(const lang of ["en","bn"]){ ctx.S.lang=lang;
    let g; try{ g=t.gen(); }catch(e){ fails.push("throw "+e.message); break; }
    const q=g.q[lang], a=String(g.a);
    if(!g.opts.includes(a)) fails.push(`answer not in options: ${q} -> ${a} | ${g.opts}`);
    if(new Set(g.opts).size!==g.opts.length) fails.push(`duplicate options: ${q} | ${g.opts}`);
    if(g.opts.length<3) fails.push(`only ${g.opts.length} options: ${q} | ${g.opts}`);
    if(g.opts.some(o=>/NaN|undefined|Infinity/.test(o))) fails.push(`bad option: ${q} | ${g.opts}`);
    if(/NaN|undefined/.test(q+JSON.stringify(g.steps)+JSON.stringify(g.hint))) fails.push(`bad text: ${q}`);
    // independent checks of the answer
    const nums=(q.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
    const chk={add20:()=>nums[0]+nums[1],sub20:()=>nums[0]-nums[1],add100:()=>nums[0]+nums[1],sub100:()=>nums[0]-nums[1],tables:()=>nums[0]*nums[1],divide:()=>nums[0]/nums[1],
      mul2:()=>nums[0]*nums[1],percent:()=>nums[0]*nums[1]/100,sqrt:()=>Math.sqrt(nums[0]),powers:()=>nums[0]**nums[1],integers:()=>nums[0]+nums[1],
      eq1:()=>(nums[2]-nums[1])/nums[0],interest:()=>nums[0]*nums[1]*nums[2]/100,biggest:()=>Math.max(...nums),average:()=>nums.reduce((a,b)=>a+b)/nums.length,
      median:()=>nums.slice().sort((a,b)=>a-b)[(nums.length-1)/2],decimal:()=>(nums[0]+nums[1]).toFixed(1)}[t.id];
    if(chk&&lang==="en"){ const want=chk(); if(String(want)!==a&&Math.abs(ev(a)-Number(want))>1e-9) fails.push(`WRONG ${q} -> ${a}, expected ${want}`); }
    if(t.id==="fracsame"||t.id==="fracdiff"){ if(lang==="en"){ const f=q.match(/(\d+)\/(\d+) \+ (\d+)\/(\d+)/).slice(1).map(Number); if(Math.abs(f[0]/f[1]+f[2]/f[3]-ev(a))>1e-9) fails.push(`WRONG ${q} -> ${a}`); } }
    seen.add(q);
  } }
  const u=[...new Set(fails)]; if(u.length) bad++;
  console.log(`${u.length?"FAIL":"ok  "} ${t.id.padEnd(10)} class ${t.min}-${t.max}  distinct questions: ${seen.size}${u.length?"\n   "+u.slice(0,3).join("\n   "):""}`);
}
console.log(bad?`${bad} topic(s) with problems`:"all topics ok");
process.exit(bad?1:0);
