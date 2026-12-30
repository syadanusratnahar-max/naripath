/* Regression checks for camera reading and online fallback. Run: node scripts/test-camflow.js */
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm"), assert=require("node:assert/strict");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const language=html.slice(html.indexOf("function crLanguage("),html.indexOf("async function crDecode("));
const run=html.slice(html.indexOf("async function crRun("),html.indexOf("function crDone("));
function setup(reply,online=true){
  const CR={cv:{},box:{x:0,y:0,w:1,h:1}}, calls={post:0,offline:0};
  const ctx={CR,navigator:{onLine:online},crLangNow:()=>"ar",crOnlineOK:()=>online,
    crJPEG:()=>"data:image/jpeg;base64,AA",crGray:()=>({}),crDraw:()=>{},crDone:()=>{},
    crTidy:t=>String(t||"").trim(),crMatch:()=>[],
    crPost:async()=>{calls.post++;if(reply instanceof Error)throw reply;return reply;},
    crOffline:async()=>{calls.offline++;CR.text="offline text";CR.hits=[];}};
  const api=vm.runInNewContext(language+"\n"+run+"\n;({crRun,crLanguage})",ctx);
  return {CR,calls,...api};
}
(async()=>{
  let t=setup({});
  for(const [v,want] of [["arabi","ar"],["Arabic","ar"],["ja-JP","ja"],["Japanese","ja"],["Chinese","zh"],["English","en"],["French","fr"],["unknown",""]]) assert.equal(t.crLanguage(v),want);
  t=setup({lang:"arabi",original:"مخرج طوارئ",bangla:"জরুরি প্রস্থান"});
  await t.crRun(false,true);assert.equal(t.CR.lang,"ar");assert.equal(t.CR.via,"online");assert.equal(t.calls.offline,0);
  t=setup({lang:"ar",original:"",bangla:""});await t.crRun(false,true);assert.equal(t.CR.via,"offline");assert.equal(t.CR.note,"fallback");assert.equal(t.calls.offline,1);
  t=setup(new Error("timeout"));await t.crRun(true,true);assert.equal(t.calls.offline,1);assert.equal(t.CR.busy,false);
  t=setup({lang:"en",original:"Exit",bangla:""});await t.crRun(false,true);assert.equal(t.CR.lang,"en");assert.equal(t.CR.note,"translation");assert.equal(t.CR.text,"Exit");
  t=setup({});await t.crRun(false,false);assert.equal(t.calls.post,0);assert.equal(t.calls.offline,1);
  t=setup({},false);await t.crRun(false,true);assert.equal(t.calls.post,0);assert.equal(t.calls.offline,1);
  console.log("Camera flow checks passed.");
})().catch(e=>{console.error(e);process.exitCode=1;});
