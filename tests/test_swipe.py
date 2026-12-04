import asyncio, sys
from playwright.async_api import async_playwright
BASE="http://localhost:8765/"; R=[]
def ok(n,c,x=""): R.append(c); print(("PASS " if c else "FAIL ")+n+("" if c else " — "+str(x)))
SWIPE="""async ([dx,dy]) => { const el=document.querySelector('.pc-swipe .postcard'); const r=el.getBoundingClientRect(); const x=r.left+r.width/2, y=r.top+r.height/2;
 const t=(X,Y)=>new Touch({identifier:1,target:el,clientX:X,clientY:Y});
 el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[t(x,y)],changedTouches:[t(x,y)]}));
 for(let i=1;i<=6;i++){ el.dispatchEvent(new TouchEvent('touchmove',{bubbles:true,touches:[t(x+dx*i/6,y+dy*i/6)],changedTouches:[t(x+dx*i/6,y+dy*i/6)]})); await new Promise(r=>setTimeout(r,16)); }
 el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],changedTouches:[t(x+dx,y+dy)]})); }"""
async def run(p,dev):
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome"); ctx=await b.new_context(**p.devices[dev]); pg=await ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e))); t=f"[{dev}]"
    await ctx.route(lambda u: not u.startswith("http://localhost"), lambda r: r.abort())
    await pg.goto(BASE+"#/home"); await pg.evaluate("localStorage.setItem('leonida-companion:v1',JSON.stringify({done:{},fav:{},set:{chapter:'2',welcomed:true},ui:{}}))")
    await pg.goto(BASE+"#/story/2"); await pg.reload(); await pg.wait_for_selector(".pc-swipe")
    await pg.evaluate(SWIPE,[-150,10]); await pg.wait_for_timeout(400)
    ok(t+" swipe left goes to next chapter", await pg.evaluate("location.hash")=="#/story/3", await pg.evaluate("location.hash"))
    ok(t+" dots follow", await pg.locator(".pc-dots i").nth(2).get_attribute("class")=="on")
    await pg.evaluate(SWIPE,[150,-5]); await pg.wait_for_timeout(400)
    ok(t+" swipe right goes back", await pg.evaluate("location.hash")=="#/story/2")
    await pg.evaluate(SWIPE,[-30,0]); await pg.wait_for_timeout(400)
    ok(t+" short drag stays", await pg.evaluate("location.hash")=="#/story/2")
    await pg.evaluate(SWIPE,[-40,-200]); await pg.wait_for_timeout(400)
    ok(t+" vertical drag doesn't change chapter", await pg.evaluate("location.hash")=="#/story/2")
    ok(t+" banner snaps back", await pg.evaluate("document.querySelector('.pc-swipe .postcard').style.transform") in ("","none"))
    await pg.goto(BASE+"#/story/1"); await pg.wait_for_selector(".pc-swipe")
    await pg.evaluate(SWIPE,[150,0]); await pg.wait_for_timeout(400)
    ok(t+" no chapter before 1", await pg.evaluate("location.hash")=="#/story/1" and await pg.locator(".pc-nav.prev").count()==0)
    await pg.click(".pc-nav.next"); await pg.wait_for_timeout(300)
    ok(t+" arrow button works", await pg.evaluate("location.hash")=="#/story/2")
    await pg.goto(BASE+"#/story/5"); await pg.wait_for_selector(".pc-swipe")
    await pg.evaluate(SWIPE,[-150,0]); await pg.wait_for_timeout(400)
    ok(t+" no chapter after 5", await pg.evaluate("location.hash")=="#/story/5" and await pg.locator(".pc-nav.next").count()==0)
    bw=await pg.evaluate("document.documentElement.scrollWidth<=window.innerWidth")
    ok(t+" no sideways overflow", bw)
    ok(t+" no JS errors", not errs, errs[:2]); await b.close()
async def main():
    async with async_playwright() as p:
        for d in ["iPhone SE","iPhone 13","Pixel 7"]: await run(p,d)
    print(f"{sum(R)}/{len(R)}"); sys.exit(0 if all(R) else 1)
asyncio.run(main())
