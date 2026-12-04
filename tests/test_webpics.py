import asyncio, sys, json, re
from playwright.async_api import async_playwright
BASE="http://localhost:8765/"; IMG=open("/tmp/fxshots/shot0.jpg","rb").read(); R=[]
W=json.loads(re.search(r"LC_WEBPICS = (\[.*\]);",open("js/webpics.js").read(),re.S).group(1))
def ok(n,c,x=""): R.append(c); print(("PASS " if c else "FAIL ")+n+("" if c else " — "+str(x)))
def route_for(i): return "garage" if i.startswith(("v-","g-")) else "weapons" if i.startswith("w-") else "activities" if i.startswith("a-") else "story/"+i.split("-")[0][1:]
async def run(p,dev):
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome"); ctx=await b.new_context(**p.devices[dev]); pg=await ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e)))
    await ctx.route(lambda u: not u.startswith("http://localhost"), lambda r: r.fulfill(status=200,content_type="image/jpeg",body=IMG) if r.request.resource_type=="image" else r.abort())
    t=f"[{dev}]"
    await pg.goto(BASE+"#/home"); await pg.evaluate("localStorage.clear();localStorage.setItem('leonida-companion:v1',JSON.stringify({done:{},fav:{},set:{spoiler:false,chapter:'5',welcomed:true},ui:{}}))"); await pg.reload(); await pg.wait_for_selector(".postcard")
    exact=[m["entry"] for m in W if m["status"]=="VERIFIED_EXACT"]
    e=exact[0]; await pg.goto(BASE+f"#/{route_for(e)}?focus={e}"); await pg.wait_for_timeout(600)
    ok(t+" exact web picture is main", await pg.locator(f"#i-{e} .item-photo img").count()==1, e)
    n=len({m['src'] for m in W if m['entry']==e})
    ok(t+" all pictures in gallery", await pg.locator(f"#i-{e} .pic").count()>=n, (e,n))
    await pg.goto(BASE+"#/garage"); await pg.wait_for_timeout(500)
    ok(t+" garage cards show pictures", await pg.locator(".item-photo img").count()>5, await pg.locator(".item-photo img").count())
    await pg.goto(BASE+f"#/{route_for(e)}?focus={e}"); await pg.wait_for_timeout(500)
    before=await pg.locator(f"#i-{e} .pic").count()
    await pg.locator(f'#i-{e} [data-act="unweb"]').first.click(); await pg.wait_for_timeout(400)
    ok(t+" hide one picture", await pg.locator(f"#i-{e} .pic").count()==before-1)
    await pg.reload(); await pg.wait_for_timeout(600)
    ok(t+" hidden stays hidden", await pg.locator(f"#i-{e} .pic").count()==before-1)
    await pg.goto(BASE+"#/more/pictures"); await pg.wait_for_timeout(300)
    await pg.click('[data-act="unhideall"]'); await pg.wait_for_timeout(300)
    cov=await pg.inner_text(".panel table")
    ok(t+" coverage counts web pictures", not cov.startswith("Story\t0/"), cov[:60])
    await pg.goto(BASE+f"#/{route_for(e)}?focus={e}"); await pg.wait_for_timeout(500)
    ok(t+" show again", await pg.locator(f"#i-{e} .pic").count()==before)
    await pg.locator(f"#i-{e} .pic-view").first.click(); await pg.wait_for_timeout(300)
    ok(t+" full-size viewer opens", await pg.evaluate("document.getElementById('picture-viewer').open"))
    ok(t+" no JS errors", not errs, errs[:2]); await b.close()
async def main():
    async with async_playwright() as p:
        for d in ["iPhone 13","Pixel 7"]: await run(p,d)
    print(f"{sum(R)}/{len(R)}"); sys.exit(0 if all(R) else 1)
asyncio.run(main())
