/* Checks the camera-reading dictionary: sample texts in five languages must give the expected meaning,
   ordinary sentences must give none.  Run: node scripts/test-camread.js */
const fs=require("fs"), path=require("path");
const s=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8"); const K=(en,bn)=>({en,bn});
const a=s.indexOf("const CR_GROUPS="), b=s.indexOf("/* Shared image clean-up");
eval(s.slice(a,b)+";global.crMatch=crMatch;global.CR_SIGNS=CR_SIGNS;");
const cases=[["ar","مخرج طوارئ","emexit"],["ar","ممنوع الدخول","noentry"],["ar","مياه غير صالحة للشرب","nodrink"],["ar","عقد عمل\nالراتب الشهري ١٥٠٠ ريال","contract"],
 ["ja","非常口","emexit"],["ja","混ぜるな危険 塩素系","nomix"],["ja","関係者以外立入禁止","noentry"],["ja","お手洗い","toilet"],
 ["zh","安全出口","emexit"],["zh","禁止入内","noentry"],["zh","小心地滑","wet"],["zh","女士专用","womenonly"],
 ["en","DANGER HIGH VOLTAGE","electric"],["en","Women only","womenonly"],["en","Keep out of reach of children","children"],["en","Free of charge","free"],
 ["fr","Sortie de secours","emexit"],["fr","Eau non potable","nodrink"],["fr","Entrée interdite","noentry"],["fr","Pharmacie","pharmacy"]];
const plain={en:"The weather tomorrow will be sunny with a light breeze in the afternoon.",fr:"Le temps sera ensoleillé demain avec une légère brise.",
 ja:"明日の天気は晴れで、午後は弱い風が吹くでしょう。",zh:"明天天气晴朗，下午有微风。很多家庭周末去公园一起野餐。"};
let bad=0;
for(const [l,t,want] of cases){ const ids=crMatch(t,l).map(h=>h.id); if(!ids.includes(want)){ bad++; console.log("MISS",l,t,"→",ids.join(",")); } }
for(const [l,t] of Object.entries(plain)){ const ids=crMatch(t,l).map(h=>h.id); if(ids.length){ bad++; console.log("FALSE",l,"→",ids.join(",")); } }
const ids=new Set(CR_SIGNS.map(x=>x[0])); for(const x of CR_SIGNS){ for(const l of ["en","fr","ar","ja","zh"]) if(!x[3][l]){ bad++; console.log("NO FORM",x[0],l); } for(const h of x[4]||[]) if(!ids.has(h)){ bad++; console.log("BAD HIDE",x[0],h); } }
console.log(bad?bad+" problems":`${cases.length} sign texts matched, ${Object.keys(plain).length} ordinary sentences gave nothing, ${CR_SIGNS.length} meanings in 5 languages`);
process.exit(bad?1:0);
