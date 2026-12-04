# Leonida Companion

An unofficial GTA VI story-mode companion for phones. It tracks:
- all 91 main missions, chapter by chapter
- the points of no return and what you lose at each one
- unique cars, garages and weapons
- robberies, side missions, encounters and collectibles

There are no accounts; progress stays on the device. External reference thumbnails load from their credited source websites when online. Each phone keeps its own progress in its browser. It's a static site with no build step, so it runs on GitHub Pages and works offline after the first visit.

**Live site:** https://llcdynamicmedia-web.github.io/leonida-companion/

> Fan-made guide, not affiliated with Rockstar Games or Take-Two Interactive. Reference thumbnails load from credited external URLs. Chapter banners also load from credited external URLs (offline, a drawn scene shows instead). No game images are stored in this repository.

## Features
- **Home:** overall %, current chapter, next recommended task, collection stats and missable warnings.
- **Story:** missions in order with checklists and expandable notes, plus a "do before you move on" list for each chapter.
- **Garage / Weapons / Activities:** filter by chapter, collected / not yet / favorites, type, and missable-only.
- **Global search** (🔍, or press `/` on a keyboard).
- **Spoiler-free mode:** blurs later chapters until you reveal them.
- **Backup and restore:** download a JSON file, or copy/paste a backup code. Reset asks for confirmation first.
- **Installable PWA:** works offline and opens full-screen from the home screen.
- **Reference photos:** matched thumbnails and source links on item cards.
- **Labels:** every entry links its sources. `UNVERIFIED` means only one guide reports it, or guides disagree. `MISSABLE` means confirmed lost. `MAY CLOSE` means timed, or hedged by its sources.

## Install on a phone
**iPhone:** open the site in Safari → Share → **Add to Home Screen** → Add.
**Android:** open it in Chrome → **Install app** (More › Install on your phone), or ⋮ → Add to Home screen.

On iPhone, the home-screen app and Safari keep separate progress. Use the same one each time, or move progress across with More › Backup.

## Project layout
```
index.html            app shell, bottom navigation
css/app.css           all styles
fonts/                Big Shoulders Display + Atkinson Hyperlegible (SIL OFL, bundled for offline)
js/data.js            ALL gameplay data (edit this to add discoveries)
js/app.js             app logic: routing, rendering, filters, search, storage
sw.js                 service worker (offline cache)
manifest.webmanifest  PWA manifest
icons/                app icons
```

## Updating gameplay information
Everything lives in `js/data.js`.

- **Missions:** each entry is `["id", chapter, "Name", "short note"]`, kept in story order.
- **Vehicles, garages, weapons and activities** are objects, for example:
  ```js
  { id:"w-example", ch:3, name:"Example Pistol", where:"Exact place", how:"How to get it",
    keep:"How to keep it (optional)", miss:"hard", status:"reported", src:["source_key"] }
  ```
  - `ch` is the chapter, 1–5. Use 0 for "any time".
  - `miss` is `"hard"` (confirmed missable) or `"soft"` (may close or is timed). Leave it out if the item can be done later.
  - `status` is `"verified"` (several guides agree) or `"reported"` (shown as UNVERIFIED).
  - Garage-list entries also take `cat: "vehicle"` or `"garage"`.
  - Activity entries take `cat: "robbery" | "side" | "encounter" | "collectible" | "secret"`.
  - `src` lists keys from `SOURCES` at the bottom of the file. Add new sources there as `{t:"Title", u:"https://..."}`.
- **Story order for side jobs:** add the item's id to `placement` as `["missionId", "during"]` (picked up inside that mission) or `["missionId", "after"]` (unlocks after it). Missable or side items without a placement are listed just before the chapter's point of no return.
- **Never rename an `id`** after publishing. Progress is saved against it.
- **After any change, bump `VERSION` in `sw.js`** (for example `lc-v1.0.1`), so installed apps fetch the new files.

## Deploying
1. Push to the `main` branch of `llcdynamicmedia-web/leonida-companion`.
2. Under Settings › Pages, set Source to "Deploy from a branch", with `main` and `/ (root)`.
3. The site updates about a minute after each push.

To test locally:
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Testing
The app was tested with Playwright, using iPhone 13 and Pixel 7 emulation. The checks cover:
- every tab
- checklists persisting after a reload
- each filter type
- search
- spoiler mode and settings
- export, import and reset
- the service worker and offline reload
- console errors and missing files

## Known gaps
- Reference thumbnails require an internet connection and depend on external image hosts. Entries without a verified thumbnail provide a linked reference guide.
- Chapters 4 and 5 have less missable and unique-item research than Chapters 1–3.
- Items marked UNVERIFIED should be checked in-game, and patches may move spawns.



## Pictures

Cards show pictures from guide sites (mostly PowerPyx captures, plus Rockstar, Beebom and others), listed in `js/webpics.js`. They load from the source site, are credited and link to the source page; nothing is copied into this repo. GTABase images are left out because GTABase blocks other sites from showing them. Each picture can be hidden per phone ("Hide this picture"; More › Pictures › Show them again).

To change the list: edit `images/manifest.json` (or the CSV), then run `python tools/build_webpics.py`.

Your own PS5 screenshots and picture packs are stored on the device in IndexedDB, work offline and are never uploaded (More › Pictures). Web pictures need a connection.
### Image tool (run on your own computer)

Needs Node and Python 3 with Pillow (`pip install pillow`).

```
node tools/build_manifest.js              # images/manifest.csv: every picture the guide needs (408 slots)
# fill image_url, source_page, creator in manifest.csv for the rows you've found
python tools/leonida_images.py fetch      # downloads listed images into media-local/ (git-ignored)
python tools/leonida_images.py audit      # media-local/audit/index.html + contact sheets: look at every image
python tools/leonida_images.py set v-firebug:exact VERIFIED_EXACT --reason "matches in-game model"
python tools/leonida_images.py ps5 ~/Pictures/PS5     # then fill media-local/ps5-assign.csv
python tools/leonida_images.py ps5 --apply
python tools/leonida_images.py status     # coverage by status
python tools/leonida_images.py pack       # media-local/leonida-image-pack.json → import on the phone
python tools/leonida_images.py publish    # only rows with permission=redistributable go into the site
```

Statuses: VERIFIED_EXACT (can be the main picture), VERIFIED_CONTEXT, OFFICIAL_ARTWORK, NEEDS_REVIEW, REJECTED, MISSING. Only the first three are ever shown. `media-local/` and packs are git-ignored so nothing without redistribution permission is pushed.


## Chapter banner image credits

Loaded from these addresses at view time, not copied:

1. Leonida Keys aerial screenshot, Rockstar Games via [GTA BOOM](https://media.gtaboom.com/variants/1920/media/images/a3/fd/State_of_Leonida_-_Leonida_Keys_Image_1.jpg).
2. Starlet Motel courtyard, gameplay capture by [PowerPyx](https://www.powerpyx.com/wp-content/uploads/gta-6-walkthrough-coffee-break-4.jpg).
3. The Cartel Heist gameplay capture by [PowerPyx](https://www.powerpyx.com/gta-6-the-cartel-heist-walkthrough/).
4. Hotel Dixon and the Vice Beach boardwalk, Rockstar Games trailer frame via [PC Gamer](https://cdn.mos.cms.futurecdn.net/MS7yyZ764EiVuA3ByziuDn.jpg).
5. Vice City harbor skyline, Rockstar Games promotional screenshot via [AltChar](https://media.altchar.com/prod/images/gm_featured_image/06332c0dcc1e-gta-6-vice-city.jpg).
