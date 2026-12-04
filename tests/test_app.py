import asyncio, sys, json
from playwright.async_api import async_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
DEVICES = ["iPhone SE", "iPhone 13", "Pixel 7"]
results = []
def ok(name, cond, extra=""):
    results.append((name, bool(cond), extra)); print(("PASS " if cond else "FAIL ") + name + (" — " + str(extra) if extra and not cond else ""))

async def run(p, devname):
    dev = p.devices[devname]
    b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
    ctx = await b.new_context(**dev)
    pg = await ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    bad = []
    pg.on("response", lambda r: bad.append(r.url) if r.status >= 400 else None)
    tag = devname
    await pg.goto(BASE + "#/home"); await pg.wait_for_selector(".postcard")
    ok(f"[{tag}] home renders", await pg.locator(".postcard").count() == 1)
    for tab in ["story", "garage", "weapons", "activities", "more", "home"]:
        await pg.click(f'.tabbar a[data-tab="{tab}"]'); await pg.wait_for_timeout(150)
        cur = await pg.get_attribute(f'.tabbar a[data-tab="{tab}"]', "aria-current")
        w = await pg.evaluate("[document.documentElement.scrollWidth, innerWidth]")
        ok(f"[{tag}] tab {tab} active, no sideways overflow", cur == "page" and w[0] <= w[1], w)
    # story checklist + persistence
    await pg.click('.tabbar a[data-tab="story"]'); await pg.wait_for_timeout(150)
    first = pg.locator(".chapter .card .tick").first
    await first.click(); await pg.wait_for_timeout(100)
    checked = await pg.locator(".chapter .card .tick").first.get_attribute("aria-checked")
    ok(f"[{tag}] story tick toggles", checked == "true")
    await pg.reload(); await pg.wait_for_selector(".chapter .card")
    ok(f"[{tag}] tick persists after reload", await pg.locator(".chapter .card .tick").first.get_attribute("aria-checked") == "true")
    # expand card
    await pg.locator(".chapter .card .head").first.click()
    ok(f"[{tag}] mission expands", await pg.locator(".chapter .card .more").first.is_visible())
    hrefs = await pg.locator(".chapter .card .more").first.locator(".look a").evaluate_all("a=>a.map(x=>x.href)")
    ok(f"[{tag}] photo + video links", len(hrefs) == 2 and "google.com/search?tbm=isch" in hrefs[0] and "youtube.com/results" in hrefs[1] and "GTA%206" in hrefs[0], hrefs)
    # header title goes Home
    await pg.goto(BASE + "#/weapons"); await pg.wait_for_timeout(200)
    await pg.click(".brand"); await pg.wait_for_timeout(300)
    ok(f"[{tag}] title opens Home", (await pg.evaluate("location.hash")) == "#/home")
    await pg.evaluate("window.scrollTo(0, 800)"); await pg.click(".brand"); await pg.wait_for_timeout(900)
    ok(f"[{tag}] title on Home scrolls to top", await pg.evaluate("window.scrollY") < 5)
    # spoilers shown by default (v1.8)
    await pg.goto(BASE + "#/story/5"); await pg.wait_for_selector("#ch5")
    ok(f"[{tag}] later chapter shown by default", "Hidden until" not in (await pg.locator("#ch5 .ct").text_content()) and await pg.locator("#ch5 .postcard.locked").count() == 0)
    # old saves with spoiler mode on are switched off once
    await pg.evaluate("localStorage.setItem('leonida-companion:v1', JSON.stringify({done:{},fav:{},set:{spoiler:true,chapter:'1',welcomed:true},ui:{}}))"); await pg.reload(); await pg.wait_for_selector("#ch5")
    ok(f"[{tag}] old spoiler setting switched off", await pg.locator("#ch5 .postcard.locked").count() == 0)
    # turning it back on in Settings still works and sticks
    await pg.evaluate("localStorage.setItem('leonida-companion:v1', JSON.stringify({done:{},fav:{},set:{spoiler:true,sp2:true,chapter:'1',welcomed:true},ui:{}}))"); await pg.reload(); await pg.wait_for_selector("#ch5")
    ok(f"[{tag}] later chapter hidden when spoiler mode on", "Hidden until" in (await pg.locator("#ch5 .ct").text_content()) and await pg.locator("#ch5 .postcard.locked").count() == 1)
    await pg.goto(BASE + "#/story/5"); await pg.wait_for_selector("#ch5"); await pg.click('#ch5 [data-act="revealch"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] reveal chapter works", "Top of the World" in (await pg.locator("#ch5 .ct").text_content()))
    # garage filters
    await pg.goto(BASE + "#/garage"); await pg.wait_for_selector(".card")
    total = await pg.locator(".card").count()
    await pg.click('[data-f="ch"][data-v="2"]'); await pg.wait_for_timeout(100)
    n2 = await pg.locator(".card").count()
    chs = await pg.locator(".card .b.ch").all_inner_texts()
    ok(f"[{tag}] chapter filter", 0 < n2 < total and all(c == "Ch 2" for c in chs), (total, n2))
    await pg.click('[data-f="cat"][data-v="garage"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] category filter", await pg.locator(".card").count() >= 1 and await pg.locator(".card .b.opt").count() == await pg.locator(".card").count())
    await pg.click('[data-f="cat"][data-v="all"]'); await pg.click('[data-f="miss"][data-v="1"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] missable filter", await pg.locator(".card").count() == await pg.locator(".card .b.miss, .card .b.soft").count())
    await pg.click('[data-f="miss"][data-v="0"]')
    await pg.locator(".card .tick").first.click(); await pg.click('[data-f="st"][data-v="done"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] collected filter", await pg.locator(".card").count() == 1)
    await pg.click('[data-f="st"][data-v="todo"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] not-yet filter", await pg.locator(".card.done").count() == 0 and await pg.locator(".card").count() == n2 - 1)
    await pg.click('[data-f="st"][data-v="all"]')
    await pg.locator(".card .fav").nth(1).click(); await pg.click('[data-f="st"][data-v="fav"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] favorites filter", await pg.locator(".card").count() == 1)
    await pg.click('[data-f="st"][data-v="all"]'); await pg.click('[data-f="ch"][data-v="all"]')
    # weapons & activities lists
    await pg.goto(BASE + "#/weapons"); await pg.wait_for_selector(".card")
    ok(f"[{tag}] weapons list", await pg.locator(".card").count() >= 20)
    await pg.goto(BASE + "#/activities"); await pg.wait_for_selector(".card")
    await pg.click('[data-f="cat"][data-v="robbery"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] activities category", await pg.locator(".card").count() >= 5)
    # search
    await pg.click("#openSearch"); await pg.fill("#q", "dominator"); await pg.wait_for_timeout(150)
    n = await pg.locator(".res").count()
    ok(f"[{tag}] search finds results", n >= 2, n)
    await pg.locator(".res").first.click(); await pg.wait_for_timeout(300)
    ok(f"[{tag}] search result opens item", await pg.locator(".card.flash .more").first.is_visible() and await pg.locator("#search").is_hidden())
    await pg.click("#openSearch"); await pg.fill("#q", "saving"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] search finds guides", await pg.locator(".res", has_text="Saving").count() >= 1)
    await pg.click("#closeSearch")
    # guides
    for sub in ["beginner", "controls", "money", "inventory", "saving", "settings", "backup", "install", "sources"]:
        await pg.goto(BASE + "#/more/" + sub); await pg.wait_for_selector("h1")
        ok(f"[{tag}] more/{sub}", "not found" not in (await pg.inner_text("main")).lower())
    # settings: chapter select + spoiler switch
    await pg.goto(BASE + "#/more/settings"); await pg.select_option("#chSel", "3"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] chapter setting updates header", "Chapter 3" in await pg.inner_text("#topSub"))
    await pg.click('[data-act="spoiler"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] spoiler switch", await pg.get_attribute('[data-act="spoiler"]', "aria-checked") == "false")
    # backup roundtrip
    await pg.goto(BASE + "#/more/backup")
    code = await pg.evaluate("localStorage.getItem('leonida-companion:v1')")
    st = json.loads(code); bk = json.dumps({"app": "leonida-companion", "v": 1, "done": st["done"], "fav": st["fav"], "set": st["set"]})
    await pg.goto(BASE + "#/more/settings"); await pg.click('[data-act="reset"]'); await pg.click("#mYes"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] reset clears progress", json.loads(await pg.evaluate("localStorage.getItem('leonida-companion:v1')"))["done"] == {})
    await pg.goto(BASE + "#/more/backup"); await pg.fill("#impText", bk); await pg.click('[data-act="import"]'); await pg.click("#mYes"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] import restores progress", json.loads(await pg.evaluate("localStorage.getItem('leonida-companion:v1')"))["done"] == st["done"])
    await pg.fill("#impText", "nonsense"); await pg.click('[data-act="import"]'); await pg.wait_for_timeout(100)
    ok(f"[{tag}] bad import rejected", "valid" in (await pg.inner_text("#toast")))
    async with pg.expect_download() as dl:
        await pg.click('[data-act="export"]')
    d = await dl.value
    ok(f"[{tag}] export downloads file", d.suggested_filename.endswith(".json"))
    # PWA: SW + offline
    await pg.goto(BASE + "#/home"); await pg.wait_for_timeout(1500)
    reg = await pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>!!(r&&r.active))")
    ok(f"[{tag}] service worker active", reg)
    mf = await pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json()).then(j=>j.icons.length)")
    ok(f"[{tag}] manifest loads with icons", mf == 3)
    await ctx.set_offline(True); await pg.reload(); await pg.wait_for_selector(".postcard", timeout=5000)
    ok(f"[{tag}] works offline", await pg.locator(".postcard").count() == 1)
    await ctx.set_offline(False)

    # --- walkthrough features ---
    await pg.evaluate("localStorage.clear()"); await pg.goto(BASE + "#/home"); await pg.reload(); await pg.wait_for_selector(".welcome")
    ok(f"[{tag}] welcome shows on first run", await pg.locator(".welcome").count() == 1)
    await pg.click('[data-act="pickch"][data-ch="2"]'); await pg.wait_for_timeout(150)
    ok(f"[{tag}] picker offers to tick Chapter 1", "Chapter 1" in await pg.inner_text("#mTitle"))
    await pg.click("#mNo"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] picking chapter sets Ch2 and hides welcome", "Chapter 2" in await pg.inner_text("#topSub") and await pg.locator(".welcome").count() == 0)
    ok(f"[{tag}] Do next list", await pg.locator(".todoi").count() >= 2)
    ok(f"[{tag}] chapter tip on home", await pg.locator(".tipbox").count() == 1)
    ok(f"[{tag}] postcard on home", "Port Gellhorn" in await pg.inner_text(".postcard .place"))
    await pg.click(".postcard"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] postcard opens chapter", "#/story/2" in pg.url and await pg.get_attribute('.chtab[href="#/story/2"]', "aria-current") == "true")
    await pg.click('.chtab[href="#/story/3"]'); await pg.wait_for_timeout(150)
    ok(f"[{tag}] chapter tabs switch", await pg.locator("#ch3").count() == 1)
    await pg.goto(BASE + "#/story/2"); await pg.wait_for_selector("#ch2 .card")
    ok(f"[{tag}] chapter tips open", await pg.locator("#ch2 .tips[open] li").count() == 6)
    ok(f"[{tag}] fonts loaded", await pg.evaluate("document.fonts.check('900 20px \"Big Shoulders\"') && document.fonts.check('16px Atkinson')"))
    ok(f"[{tag}] mission notes visible without tapping", await pg.locator("#ch2 .card .note").first.is_visible())
    await pg.locator("#i-c2-slam-dunk .head").click(); await pg.click('#i-c2-slam-dunk [data-act="upto"]'); await pg.click("#mYes"); await pg.wait_for_timeout(150)
    st = json.loads(await pg.evaluate("localStorage.getItem('leonida-companion:v1')"))
    ok(f"[{tag}] 'up to here' ticks earlier missions", len(st["done"]) == 28 and "c2-slam-dunk" not in st["done"], len(st["done"]))
    ok(f"[{tag}] NEXT UP badge on Slam Dunk", await pg.locator("#i-c2-slam-dunk .b.next").count() == 1)
    await pg.click("#toast .undo"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] undo reverts catch-up", json.loads(await pg.evaluate("localStorage.getItem('leonida-companion:v1')"))["done"] == {})
    await pg.locator("#ch2 .card .tick").first.click(); await pg.click("#toast .undo"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] undo single tick", await pg.locator("#ch2 .card .tick").first.get_attribute("aria-checked") == "false")
    for sub in ["howto","protips"]:
        await pg.goto(BASE + "#/more/" + sub); await pg.wait_for_selector("h1")
        ok(f"[{tag}] more/{sub}", await pg.locator(".panel").count() >= 4)

    # --- stuck/help ---
    await pg.goto(BASE + "#/home"); await pg.wait_for_selector(".askbar")
    await pg.click(".askbar"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] ask bar opens search with common problems", await pg.locator("#results .help").count() >= 4)
    await pg.fill("#q", "car gone"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] 'car gone' answers first", await pg.locator("#results .help").first.get_attribute("id") == "h-h-car-gone" and await pg.locator("#results .help[open] li").count() >= 2)
    await pg.fill("#q", "jason greyed out"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] 'jason greyed out' finds fix", await pg.locator("#results .help").first.get_attribute("id") == "h-h-jason-grey")
    await pg.fill("#q", "moses"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] search shows tips + items", await pg.locator("#results .res").count() >= 3)
    await pg.click("#closeSearch")
    await pg.locator('a.qchip[href="#/help?focus=h-save"]').click(); await pg.wait_for_timeout(200)
    ok(f"[{tag}] common problem link opens answer", await pg.locator("#h-h-save[open]").count() == 1)
    ok(f"[{tag}] help page lists all answers", await pg.locator("#helplist .help").count() == 18)
    await pg.fill("#helpq", "no mission"); await pg.wait_for_timeout(150)
    ok(f"[{tag}] help filter", await pg.locator("#helplist .help").first.get_attribute("id") == "h-h-next-mission")
    await pg.fill("#helpq", "zzzz"); await pg.wait_for_timeout(100)
    ok(f"[{tag}] help empty state", await pg.locator("#helplist .empty").count() == 1)
    await pg.goto(BASE + "#/home"); await pg.wait_for_timeout(200)
    await pg.screenshot(path=f"/home/claude/tests/{devname.replace(' ','_')}_home.png")
    await pg.goto(BASE + "#/story"); await pg.wait_for_timeout(200)
    await pg.screenshot(path=f"/home/claude/tests/{devname.replace(' ','_')}_story.png")
    await pg.goto(BASE + "#/garage"); await pg.wait_for_timeout(200)
    await pg.screenshot(path=f"/home/claude/tests/{devname.replace(' ','_')}_garage.png")
    errs = [e for e in errs if "Failed to load resource" not in e or "net::ERR_INTERNET_DISCONNECTED" not in e]
    ok(f"[{tag}] no JS errors", not [e for e in errs if "ERR_INTERNET_DISCONNECTED" not in e and "ERR_TUNNEL" not in e], errs[:5])
    ok(f"[{tag}] no missing assets", not [u for u in bad if "favicon" not in u], bad[:5])
    await b.close()

async def main():
    async with async_playwright() as p:
        for d in DEVICES: await run(p, d)
    f = [r for r in results if not r[1]]
    print(f"\n{len(results)-len(f)}/{len(results)} passed")
    sys.exit(1 if f else 0)
asyncio.run(main())
