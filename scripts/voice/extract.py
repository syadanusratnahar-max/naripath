# Render every page in Bangla and collect exactly the sentences the app's reader speaks.
import asyncio, json
from playwright.async_api import async_playwright
import os,pathlib
U=pathlib.Path(os.environ.get("NV_APP","index.html")).resolve().as_uri()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get("CHROME","/usr/bin/google-chrome"))
        ctx=await b.new_context(viewport={"width":400,"height":860})
        await ctx.add_init_script("localStorage.setItem('naripath:lang',JSON.stringify('bn'));localStorage.setItem('naripath:tour',JSON.stringify(1));")
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(U+"#home"); await pg.wait_for_timeout(400)
        res=await pg.evaluate("R.filter(r=>!r.office).map(r=>'r-'+r.id)")
        gds=await pg.evaluate("GUIDES.map(g=>'g-'+g.id)")
        les=await pg.evaluate("PS_LESSONS.map(l=>'period-'+l.id)")
        routes=["home","explore","learn","path","settings","about","gaps","navigator","check","allowances","apps","migrate","mother","disaster","map","district",
                "period","period-check","period-group","period-cal","daily","online","money","scam","wages","calm","iron","digital","ask","bolo","people","words","health","sick","dengue","measles","study","lang","lang-ar"]+[f"lang-ar-{i}" for i in range(1,8)]+["tutor","tutor-math","tutor-eng","tutor-sci","tutor-ban","tutor-bgs","camread","area-1","area-3","area-4","area-5","area-6","tools","more"]+les+gds+res
        out=[]
        async def grab(name):
            ch=await pg.evaluate("speechChunks(readableText(document.getElementById('view')))")
            out.append([name,ch])
        for r in routes:
            await pg.goto(U+"#"+r); await pg.wait_for_timeout(120)
            await grab(r)
            ez=await pg.evaluate("EZ.say.flatMap(t=>speechChunks(t))")
            if ez: out.append([r,ez])
            if r=="wages":
                await pg.click("[data-wtab='mat']"); await pg.wait_for_timeout(80); await grab(r)
                out.append([r,await pg.evaluate("EZ.say.flatMap(t=>speechChunks(t))")])
            if r=="scam":
                for seq in (["1","1","1","1"],["0","0","0","0"]):
                    await pg.evaluate("S.scam={i:0,a:[]}; render()")
                    for k,v in enumerate(seq):
                        await pg.click(f"[data-scam='{v}']"); await pg.wait_for_timeout(40)
                        await grab(r); out.append([r,await pg.evaluate("EZ.say.flatMap(t=>speechChunks(t))")])
            if r=="mother":
                for st in ["t1","t2","t3","b0","b1","b6"]:
                    ch=await pg.evaluate(f"(()=>{{EZ.say=[]; const h=mbTips('{st}'); const d=document.createElement('div'); d.innerHTML=h; document.body.appendChild(d); const t=speechChunks(d.innerText); d.remove(); return t.concat(EZ.say.flatMap(x=>speechChunks(x)));}})()")
                    out.append([r,ch])
            if r=="migrate":
                for k in ["abroad","home"]:
                    await pg.click(f"[data-migtab='{k}']"); await pg.wait_for_timeout(80); await grab(r)
            if r=="disaster":
                for k in ["during","after"]:
                    await pg.click(f"[data-distab='{k}']"); await pg.wait_for_timeout(80); await grab(r)
            if r.startswith("tutor"):  # tutor pages for a middle class
                await pg.evaluate("(()=>{S.cls=6; render();})()"); await pg.wait_for_timeout(40); await grab(r)
            if r=="study":  # every class's book list, optional subjects open
                for c in range(1,10):
                    await pg.evaluate(f"(()=>{{S.cls={c}; render(); document.querySelectorAll('.bk-more').forEach(d=>d.open=true);}})()"); await pg.wait_for_timeout(40); await grab(r)
                await pg.evaluate("(()=>{S.cls=0; render();})()")
            if r=="sick":  # every illness tab
                for tab in ["cold","diarr"]:
                    await pg.evaluate(f"(()=>{{S.sick='{tab}'; render();}})()"); await pg.wait_for_timeout(40)
                    await grab(r); out.append([r,await pg.evaluate("EZ.say.flatMap(t=>speechChunks(t))")])
                await pg.evaluate("(()=>{S.sick='fever'; render();})()")
            if r in ("sick","dengue","measles"):  # the "go to a hospital now" card
                await pg.evaluate("(()=>{ Object.keys(S.dg).forEach(k=>S.dg[k]={}); ['sick','dengue','measles'].forEach(k=>S.dg[k]={0:true}); render(); })()"); await pg.wait_for_timeout(40); await grab(r)
                await pg.evaluate("(()=>{ S.dg={}; render(); })()")
            if r=="bolo":  # every situation page of "Just say it", plus the danger and support cards
                ids=await pg.evaluate("BOLO.map(b=>b.id)")
                for bid in ids:
                    await pg.evaluate(f"(()=>{{S.bl.q=raw(BOLO.find(b=>b.id==='{bid}').t); S.bl.pick='{bid}'; render();}})()"); await pg.wait_for_timeout(40)
                    await grab(r); out.append([r,await pg.evaluate("EZ.say.flatMap(t=>speechChunks(t))")])
                await pg.evaluate("(()=>{S.bl.q='মেরে ফেলবে, আর বাঁচতে চাই না'; S.bl.pick=''; render();})()"); await pg.wait_for_timeout(40); await grab(r)
                await pg.evaluate("(()=>{S.bl.q='কেমন আছেন'; S.bl.pick=''; render();})()"); await pg.wait_for_timeout(40); await grab(r)
            if r=="camread":  # result states: every sign meaning, the person-check card, no-text and no-match cards
                for st in ["{stage:'crop',busy:false,full:'',img:'',box:{x:0,y:0,w:1,h:1},hits:null,err:''}",
                           "{stage:'',busy:false,hits:[{id:'contract',g:'work',m:CR_SIGNS.find(x=>x[0]==='contract')[2],found:'x'}],text:'x',lang:'ar',tr:null,img:'',err:'',online:{bangla:'x',english:'x'},note:'fallback',word:{w:'x',bn:'x',en:'x',via:'dict'}}",
                           "{stage:'',busy:false,hits:[],text:'x',lang:'ar',tr:null,img:'',err:'',online:null,note:'',word:{w:'x',bn:'',en:'',via:''}}",
                           "{stage:'',busy:false,hits:CR_SIGNS.map(([id,g,m,f])=>({id,g,m,found:'x'})),text:'x',lang:'ar',tr:null,img:'',err:'',online:null,note:'',word:null}",
                           "{stage:'',busy:false,hits:[],text:'',lang:'ar',tr:null,img:'',err:'',online:null,word:null}"]:
                    await pg.evaluate(f"(()=>{{Object.assign(CR,{st}); crDraw();}})()"); await pg.wait_for_timeout(60)
                    await grab(r); out.append([r,await pg.evaluate("EZ.say.flatMap(t=>speechChunks(t))")])
                await pg.evaluate("(()=>{Object.assign(CR,{stage:'',hits:null,text:'',online:null,word:null}); crDraw();})()")
            if r=="mother":
                await pg.click("[data-mbmode='baby']"); await pg.wait_for_timeout(80); await grab(r)
        # explicit extras: lesson cards, quiz, tour, greetings, voice test, calendar statuses without dates
        extra=await pg.evaluate("""()=>{
          const o=[];
          PS_LESSONS.forEach(l=>psCards(l).forEach(c=>{ o.push(...speechChunks(raw(c[2]?{en:c[2].en+'. '+c[3].en,bn:c[2].bn+'। '+c[3].bn}:c[0]))); }));
          PS_Q.forEach(q=>o.push(...speechChunks(raw(q[0]))));
          TOUR.forEach(s=>o.push(...speechChunks(raw(s.t)+'।\\n'+raw(s.b))));
          GLOSS.forEach(g=>o.push(...speechChunks(raw(g.t)+'।\\n'+raw(g.m))));
          ['শুভ রাত্রি','শুভ সকাল','শুভ দুপুর','শুভ বিকেল','শুভ সন্ধ্যা'].forEach(g=>o.push(g));
          o.push(...speechChunks('আমি নারীপথের কণ্ঠ। আমি আপনাকে প্রতিটি পাতা পড়ে শোনাতে পারি।'),'শ্বাস নিন','শ্বাস ছাড়ুন','খুব ভালো।');
          return o; }""")
        out.append(["_extra",extra])
        out.append(["tutor-bank",await pg.evaluate("[...SCI_BANK,...BAN_BANK,...BGS_BANK].flatMap(b=>speechChunks(raw(b.q)))")])
        months=await pg.evaluate("[...Array(12)].map((_,m)=>new Date(2026,m,18).toLocaleDateString('bn-BD',{day:'numeric',month:'short',year:'numeric'}))")
        keys=await pg.evaluate("(arr)=>Object.fromEntries(arr.map(c=>[c,nvKey(c)]))",list(set(c for _,ch in out for c in ch)))
        json.dump({"pages":out,"keys":keys,"months":months},open(os.environ.get("NV_CHUNKS","chunks.json"),"w"),ensure_ascii=False)
        allc=[c for _,ch in out for c in ch]
        print("pages",len(out),"chunks",len(allc),"unique",len(set(allc)),"chars",sum(len(c) for c in set(allc)),"errs",errs)
        await b.close()
asyncio.run(main())
