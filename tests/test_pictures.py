import asyncio, json, sys
from playwright.async_api import async_playwright
BASE="http://localhost:8765/"
PACK="/tmp/fx/media-local/leonida-image-pack.json"
R=[]
def ok(n,c,x=""): R.append((n,bool(c))); print(("PASS " if c else "FAIL ")+n+(" — "+str(x) if x and not c else ""))
async def run(p, dev):
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
    ctx=await b.new_context(**p.devices[dev], accept_downloads=True); pg=await ctx.new_page(); await ctx.add_init_script("Object.defineProperty(window,'LC_WEBPICS',{get(){return []},set(v){},configurable:true})"); errs=[]; ext=[]
    pg.on("pageerror",lambda e: errs.append(str(e)))
    import re as _re
    BAN=set(_re.findall(r'\d: "(https://[^"]+)"', open("js/app.js").read()))
    pg.on("request",lambda r: ext.append(r.url) if r.resource_type=="image" and not r.url.startswith(("http://localhost","blob:","data:")) and r.url not in BAN else None)
    t=f"[{dev}]"
    await pg.goto(BASE+"#/home"); await pg.evaluate("localStorage.setItem('leonida-companion:v1',JSON.stringify({done:{},fav:{},set:{spoiler:false,chapter:'2',welcomed:true},ui:{}}));localStorage.setItem('leonida-companion:webpics',JSON.stringify(Object.fromEntries(['a-wyman-dominator','a-necklace','a-cowboy-hat','a-c1-cash','a-motel-cards','a-motel-books','g-mitchell','g-pg-station','g-thompson','g-ne15','a-bret-decks','a-minigolf'].map(k=>[k,'wrong']))))"); await pg.reload(); await pg.wait_for_selector(".postcard")
    await pg.goto(BASE+"#/more/pictures"); await pg.wait_for_selector("#picpack",state="attached")
    await pg.set_input_files("#picpack",PACK); await pg.wait_for_function("document.getElementById('toast').textContent.includes('imported')",timeout=8000)
    ok(t+" pack import", "7 pictures imported" in await pg.inner_text("#toast"), await pg.inner_text("#toast"))
    await pg.goto(BASE+"#/garage?focus=v-firebug"); await pg.wait_for_timeout(500)
    src=await pg.get_attribute("#i-v-firebug .item-photo img","src")
    ok(t+" exact picture on card", src and src.startswith("blob:"), src)
    ok(t+" gallery in details", await pg.locator("#i-v-firebug .pic").count()==1)
    await pg.goto(BASE+"#/activities?focus=a-necklace"); await pg.wait_for_timeout(400)
    ok(t+" context pic shows in gallery, not as main", await pg.locator("#i-a-necklace .pic").count()==1 and await pg.locator("#i-a-necklace .item-photo").count()==0)
    await pg.goto(BASE+"#/activities?focus=a-wyman-dominator"); await pg.wait_for_timeout(400)
    ok(t+" own PS5 pic from pack", await pg.locator("#i-a-wyman-dominator .pic").count()==2 and "Your screenshot" in await pg.inner_text("#i-a-wyman-dominator .pics") and await pg.locator("#i-a-wyman-dominator .item-photo").count()==1)
    await pg.reload(); await pg.wait_for_timeout(800)
    await pg.goto(BASE+"#/garage?focus=v-firebug"); await pg.wait_for_timeout(400)
    ok(t+" pictures persist after reload", await pg.locator("#i-v-firebug .item-photo img").count()==1)
    await pg.goto(BASE+"#/more/pictures"); await pg.wait_for_selector("#picpack",state="attached")
    await pg.set_input_files("#picpack",PACK); await pg.wait_for_function("document.getElementById('toast').textContent.includes('imported')",timeout=8000)
    ok(t+" re-import skips duplicates", "0 pictures imported, 7 skipped" in await pg.inner_text("#toast"), await pg.inner_text("#toast"))
    # bulk PS5 assign
    await pg.set_input_files("#picbulk",["/tmp/fxshots/shot0.jpg","/tmp/fxshots/shot1.jpg"]); await pg.wait_for_selector(".assign-img")
    ok(t+" assign queue shows 2", "2 left" in await pg.inner_text(".assign h2"))
    await pg.fill("#picq","bunto"); await pg.wait_for_timeout(150)
    await pg.locator('[data-act="assignpic"][data-entry="w-bronto"]').click()
    await pg.wait_for_function("document.querySelector('.assign h2')?.textContent.includes('1 left')")
    ok(t+" assigned, queue advances", "1 left" in await pg.inner_text(".assign h2"))
    await pg.click('[data-act="skippic"]'); await pg.wait_for_timeout(200)
    ok(t+" queue done", await pg.locator(".assign").count()==0)
    await pg.goto(BASE+"#/weapons?focus=w-bronto"); await pg.wait_for_timeout(400)
    ok(t+" own screenshot is main picture", await pg.locator("#i-w-bronto .item-photo img").count()==1)
    # per-card add
    await pg.goto(BASE+"#/story/2?focus=c2-moses"); await pg.wait_for_timeout(400)
    await pg.set_input_files('#i-c2-moses [data-addpic]',"/tmp/fxshots/shot1.jpg"); await pg.wait_for_timeout(900)
    ok(t+" add from card", await pg.locator("#i-c2-moses .pic").count()==1 and await pg.locator("#i-c2-moses .item-photo").count()==1)
    await pg.locator('#i-c2-moses [data-act="rmpic"]').click(); await pg.click("#mYes"); await pg.wait_for_timeout(500)
    ok(t+" remove picture", await pg.locator("#i-c2-moses .pic").count()==0)
    # coverage + offline
    await pg.goto(BASE+"#/more/pictures"); await pg.wait_for_timeout(300)
    cov=await pg.inner_text(".panel table")
    ok(t+" coverage table", "Garage\t1/24" in cov and "Weapons\t1/22" in cov, cov[:120])
    await pg.wait_for_timeout(1200); await ctx.set_offline(True); await pg.reload(); await pg.wait_for_timeout(800)
    await pg.goto(BASE+"#/garage?focus=v-firebug"); await pg.wait_for_timeout(500)
    ok(t+" pictures work offline", await pg.locator("#i-v-firebug .item-photo img").count()==1)
    await ctx.set_offline(False)
    await pg.goto(BASE+"#/more/pictures"); await pg.wait_for_timeout(300)
    async with pg.expect_download() as dl: await pg.click('[data-act="exportpics"]')
    d=await dl.value; data=json.load(open(await d.path()))
    ok(t+" export pack", data["app"]=="leonida-image-pack" and len(data["images"])==8, len(data["images"]))
    await pg.click('[data-act="clearpics"]'); await pg.click("#mYes"); await pg.wait_for_timeout(500)
    await pg.goto(BASE+"#/garage?focus=v-firebug"); await pg.wait_for_timeout(300)
    ok(t+" delete all", await pg.locator("#i-v-firebug .item-photo").count()==0)
    await pg.set_input_files("#i-v-firebug [data-addpic]","/tmp/fximg/notimage.txt"); await pg.wait_for_timeout(500)
    ok(t+" non-image rejected cleanly", await pg.locator("#i-v-firebug .pic").count()==0 and not errs)
    ok(t+" no external image requests", not ext, ext[:3])
    ok(t+" no JS errors", not errs, errs[:3])
    await pg.goto(BASE+"#/more/pictures")
    fixture = next(im for im in json.load(open(PACK, encoding="utf-8"))["images"] if im["entry"] == "v-firebug")
    mixed = {"app": "leonida-image-pack", "images": [
        None, dict(fixture, data="data:image/jpeg;base64,%%%", sha="corrupt"),
        dict(fixture, entry="constructor"), dict(fixture, status="constructor"),
        fixture, fixture,
    ]}
    await pg.set_input_files("#picpack", {
        "name": "mixed.json", "mimeType": "application/json",
        "buffer": json.dumps(mixed).encode("utf-8"),
    })
    await pg.wait_for_function("document.getElementById('toast').textContent.includes('imported')", timeout=8000)
    ok(t+" skips malformed and repeated rows in a single pack",
       "1 pictures imported, 5 skipped" in await pg.inner_text("#toast"),
       await pg.inner_text("#toast"))
    await pg.goto(BASE+"#/garage?focus=v-firebug")
    await pg.wait_for_selector("#i-v-firebug .item-photo img", state="attached")
    ok(t+" valid row survives mixed pack", await pg.locator("#i-v-firebug .pic").count() == 1)
    await b.close()
async def main():
    async with async_playwright() as p:
        for d in ["iPhone 13","Pixel 7"]: await run(p,d)
    f=[r for r in R if not r[1]]; print(f"\n{len(R)-len(f)}/{len(R)} passed"); sys.exit(1 if f else 0)
asyncio.run(main())
