import asyncio, sys
from playwright.async_api import async_playwright
BASE="http://localhost:8765/"; IMG=open("/tmp/fxshots/shot0.jpg","rb").read(); R=[]
def ok(n,c,x=""): R.append(c); print(("PASS " if c else "FAIL ")+n+("" if c else " — "+str(x)))
async def run(p,dev):
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome"); ctx=await b.new_context(**p.devices[dev]); pg=await ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e)))
    await ctx.route(lambda u: not u.startswith("http://localhost"), lambda r: r.fulfill(status=200,content_type="image/jpeg",body=IMG) if r.request.resource_type=="image" else r.abort())
    t=f"[{dev}]"
    await pg.goto(BASE+"#/home"); await pg.evaluate("localStorage.clear();localStorage.setItem('leonida-companion:v1',JSON.stringify({done:{},fav:{},set:{spoiler:false,chapter:'2',welcomed:true},ui:{}}))"); await pg.reload(); await pg.wait_for_selector(".postcard")
    await pg.goto(BASE+"#/activities?focus=a-cowboy-hat"); await pg.wait_for_timeout(400)
    ok(t+" built-in exact picture shows", await pg.locator("#i-a-cowboy-hat .item-photo img").count()==1)
    await pg.goto(BASE+"#/garage?focus=v-firebug"); await pg.wait_for_timeout(400)
    ok(t+" unchecked picture hidden", await pg.locator("#i-v-firebug .item-photo").count()==0)
    await pg.goto(BASE+"#/more/pictures"); await pg.wait_for_timeout(300)
    ok(t+" 64 to check", "12 showing, 0 hidden, 52 to check" in await pg.inner_text("#view"))
    await pg.click('[data-act="webstart"]'); await pg.wait_for_selector(".webrev img")
    first=await pg.inner_text(".wr-name b")
    await pg.click('[data-act="webmark"][data-v="exact"]'); await pg.wait_for_timeout(200)
    second=await pg.inner_text(".wr-name b")
    ok(t+" advances", first!=second and "51 left" in await pg.inner_text(".webrev h2"), (first,second))
    await pg.click('[data-act="webmark"][data-v="context"]'); await pg.wait_for_timeout(200)
    await pg.click('[data-act="webmark"][data-v="wrong"]'); await pg.wait_for_timeout(200)
    await pg.click('[data-act="webstop"]'); await pg.wait_for_timeout(200)
    ok(t+" counts", "14 showing, 1 hidden, 49 to check" in await pg.inner_text("#view"))
    await pg.reload(); await pg.wait_for_timeout(500)
    ok(t+" choices persist", "14 showing, 1 hidden, 49 to check" in await pg.inner_text("#view"))
    ids=await pg.evaluate("Object.entries(JSON.parse(localStorage.getItem('leonida-companion:webpics')))")
    D={"a-wyman-dominator","a-necklace","a-cowboy-hat","a-c1-cash","a-motel-cards","a-motel-books","g-mitchell","g-pg-station","g-thompson","g-ne15","a-bret-decks","a-minigolf"}
    ex=[k for k,v in ids if v=="exact" and k not in D][0]; cx=[k for k,v in ids if v=="context" and k not in D][0]; wr=[k for k,v in ids if v=="wrong"][0]
    route={"m":"story/%s","v":"garage","w":"weapons","a":"activities"}
    async def go(i):
        await pg.goto(BASE+"#/search?q=x"); 
        await pg.evaluate(f"location.hash='#/{'garage' if i.startswith('v-') else 'weapons' if i.startswith('w-') else 'activities' if i.startswith('a-') else 'story/'+i.split('-')[0][1:]}?focus={i}'"); await pg.wait_for_timeout(500)
    await go(ex); ok(t+" exact shows as main", await pg.locator(f"#i-{ex} .item-photo img").count()==1, ex)
    await go(cx); ok(t+" area-only in gallery only", await pg.locator(f"#i-{cx} .item-photo").count()==0 and await pg.locator(f"#i-{cx} .pic").count()==1, cx)
    await go(wr); ok(t+" wrong not shown", await pg.locator(f"#i-{wr} .pic").count()==0, wr)
    await go(ex); await pg.locator(f'#i-{ex} [data-act="unweb"]').click(); await pg.wait_for_timeout(400)
    ok(t+" hide from card", await pg.locator(f"#i-{ex} .item-photo").count()==0)
    ok(t+" no JS errors", not errs, errs[:2]); await b.close()
async def main():
    async with async_playwright() as p:
        for d in ["iPhone 13","Pixel 7"]: await run(p,d)
    print(f"{sum(R)}/{len(R)}"); sys.exit(0 if all(R) else 1)
asyncio.run(main())
