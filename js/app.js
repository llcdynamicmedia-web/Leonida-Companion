/* Leonida Companion — application logic. Gameplay data lives in js/data.js. */
(function () {
  "use strict";
  var D = window.LC_DATA;
  if (!D) { document.getElementById("view").textContent = "Data file failed to load. Reload the page."; return; }

  var KEY = "leonida-companion:v1";
  var view = document.getElementById("view");

  // External reference media: show verified matches, with source-page fallback.
  var ITEM_PHOTOS = {
  "v-moses-sultan": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/moses-sultan.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/moses-sultan",
    "credit": "GTABase"
  },
  "v-firebug": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/firebug-dominator.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/firebug-dominator",
    "credit": "GTABase"
  },
  "v-tj-caracara": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/truth-and-justice-caracara.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/truth-justice-caracara",
    "credit": "GTABase"
  },
  "v-smuggler-caracara": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/smuggler-caracara.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/smuggler-caracara",
    "credit": "GTABase"
  },
  "v-cheater-rebel": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/busted-cheater-rebel.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/busted-cheater-rebel",
    "credit": "GTABase"
  },
  "v-circles-youga": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/circles-of-hell-youga.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/circles-of-hell-youga",
    "credit": "GTABase"
  },
  "v-ghost-cruiser": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/ghost-cruiser.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/ghost-cruiser",
    "credit": "GTABase"
  },
  "v-love-buggy": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/love-buggy-outlaw.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/love-buggy-outlaw",
    "credit": "GTABase"
  },
  "v-squalo": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/shining-sea-squalo.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/shining-sea-squalo",
    "credit": "GTABase"
  },
  "v-lovefist": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/love-fist-youga.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/love-fist-youga",
    "credit": "GTABase"
  },
  "w-donnie-38": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/donnies-h-l-38.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/donnies-h-l-38",
    "credit": "GTABase"
  },
  "w-marabunta": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/marabunta-grande-hobo.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/marabunta-grande-hobo",
    "credit": "GTABase"
  },
  "w-gutterball": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/gutterball-moreland-850.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/gutterball-moreland-850",
    "credit": "GTABase"
  },
  "w-scrapper": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/scrapper-vf5c.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/scrapper-vf5c",
    "credit": "GTABase"
  },
  "w-vatra-kolt": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/kolt-associates-vatra.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/kolt-associates-vatra",
    "credit": "GTABase"
  },
  "w-kolt-556": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/kolt-associates-556.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/kolt-associates-556",
    "credit": "GTABase"
  },
  "w-clunker-556": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/clunker-556.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/clunker-556",
    "credit": "GTABase"
  },
  "w-nachtdurst": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/darknite-drifter.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/darknite-drifter",
    "credit": "GTABase"
  },
  "w-bronto": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/buntosaurus-bat.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/brontasaurus-bat",
    "credit": "GTABase"
  },
  "w-final-chapter": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/final-chapter-kvga-12.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/final-chapter-kvga-12",
    "credit": "GTABase"
  },
  "w-monty-1992": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/montys-1922.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/montys-1992",
    "credit": "GTABase"
  },
  "w-gil-kalinga": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/gils-kalinga-50.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/gils-kalinga-50",
    "credit": "GTABase"
  },
  "w-sm69-bret": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/killtelligence-sm-69.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/killtelligence-sm-69",
    "credit": "GTABase"
  },
  "w-akulus-kingfishers": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/kingfishers-akulus.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/kingfishers-akulus",
    "credit": "GTABase"
  },
  "w-lowpoint-nipper": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/low-point-nipper-38.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/low-point-nipper-38",
    "credit": "GTABase"
  },
  "w-pete-kz59": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/petes-kz-59.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/petes-kz-59",
    "credit": "GTABase"
  },
  "w-furry-dw9": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/furry-dw-9.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/furry-dw-9",
    "credit": "GTABase"
  },
  "w-iron-oak": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/iron-oak-wcr1.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/iron-oak-wcr-1",
    "credit": "GTABase"
  },
  "w-little-cuba-hind": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/little-cuba-hind-3.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/little-cuba-hind",
    "credit": "GTABase"
  },
  "w-cockroach": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/cockroach-xtreme-556.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/cockroach-xtreme-556",
    "credit": "GTABase"
  },
  "w-black-eagle": {
    "image": "https://www.gtabase.com/images/gta-6/weapons/black-eagle-import-m306-tmr.jpg",
    "page": "https://www.gtabase.com/gta-6/weapons/black-eagle-import-m306-tmr",
    "credit": "GTABase"
  },
  "a-new-look": {
    "image": "https://www.gtabase.com/images/gta-6/missions/new-look.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/new-look",
    "credit": "GTABase"
  },
  "a-pick-up-gun": {
    "image": "https://www.gtabase.com/images/gta-6/missions/pick-up-a-gun-2.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/pick-up-a-gun",
    "credit": "GTABase"
  },
  "a-shirley-scooter": {
    "image": "https://www.gtabase.com/images/gta-6/missions/steal-the-scooter.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/steal-the-scooter",
    "credit": "GTABase"
  },
  "v-growler": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/vanessas-growler.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/vanessas-growler",
    "credit": "GTABase"
  },
  "v-dominator-buggy": {
    "image": "https://www.gtabase.com/images/gta-6/vehicles/standouts/wymans-dominator-buggy.jpg",
    "page": "https://www.gtabase.com/gta-6/vehicles/wymans-dominator-buggy",
    "credit": "GTABase"
  },
  "v-impound": {
    "image": "https://www.gtabase.com/images/Impound%20Mini.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/impounded-vehicle",
    "credit": "GTABase"
  },
  "a-shirley-rum": {
    "image": "https://www.gtabase.com/images/gta-6/missions/get-shirleys-rum.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/get-shirleys-rum",
    "credit": "GTABase"
  },
  "a-yago-race": {
    "image": "https://www.gtabase.com/images/gta-6/missions/race-against-yago.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/race-against-yago",
    "credit": "GTABase"
  },
  "a-kyle": {
    "image": "https://www.gtabase.com/images/gta-6/missions/side-missions/check-out-mckittrick-farm.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/check-out-mckittrick-farm",
    "credit": "GTABase"
  },
  "a-thrillbillies": {
    "image": "https://www.gtabase.com/images/gta-6/missions/thrillbillies.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/thrillbillies",
    "credit": "GTABase"
  },
  "a-halifax": {
    "image": "https://www.gtabase.com/images/gta-6/missions/dubious-provenance.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/dubious-provenance",
    "credit": "GTABase"
  },
  "a-boobie-bricks": {
    "image": "https://www.gtabase.com/images/gta-6/missions/bricked-up.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/bricked-up",
    "credit": "GTABase"
  },
  "a-club-scenes": {
    "image": "https://www.gtabase.com/images/gta-6/missions/top-billing.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/top-billing",
    "credit": "GTABase"
  },
  "a-find-felipe": {
    "image": "https://www.gtabase.com/images/gta-6/missions/bad-driver.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/bad-driver",
    "credit": "GTABase"
  },
  "a-veteran-hunted": {
    "image": "https://www.gtabase.com/images/gta-6/missions/side-missions/veteran-hunted.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/veteran-hunted",
    "credit": "GTABase"
  },
  "a-free-call": {
    "image": "https://www.gtabase.com/images/gta-6/missions/pick-up-shayna.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/this-is-a-free-call-from",
    "credit": "GTABase"
  },
  "a-avery-pawn": {
    "image": "https://www.gtabase.com/images/gta-6/missions/hit-avery-pawn.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/hit-avery-pawn",
    "credit": "GTABase"
  },
  "a-kingpin": {
    "image": "https://www.gtabase.com/images/gta-6/missions/hit-kingpin-bowling.jpg",
    "page": "https://www.gtabase.com/gta-6/missions/hit-kingpin-bowling",
    "credit": "GTABase"
  },
  "a-moses-cars": {
    "image": "https://www.gtabase.com/images/gta-6/missions/side-missions/steal-vehicles-for-moses.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/steal-vehicles-for-moses",
    "credit": "GTABase"
  },
  "a-money-is": {
    "image": "https://www.gtabase.com/images/gta-6/missions/thats-where-the-money-is.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/thats-where-the-money-is",
    "credit": "GTABase"
  },
  "a-missing-persons": {
    "image": "https://www.gtabase.com/images/gta-6/missions/side-missions/missing-person.jpg",
    "page": "https://www.gtabase.com/gta-6/strangers/missing-person",
    "credit": "GTABase"
  },
  "a-c1-cash": {
    "image": "https://gta6legit.com/img/gta-6-missables-what-happens-to-your-money-at-the-end-of-chapter-1.jpg",
    "page": "https://gta6legit.com/gta-6-missables/",
    "credit": "GTA 6 Legit"
  },
  "a-wyman-dominator": {
    "image": "https://static.beebom.com/wp-content/uploads/2026/11/Wyman-Dominator-Quest-Rev-the-Engine-in-GTA-6-chapter-2.jpg?w=1024",
    "page": "https://beebom.com/gta-6-chapter-2-missables-items/",
    "credit": "Beebom"
  },
  "a-necklace": {
    "image": "https://static.beebom.com/wp-content/uploads/2026/11/Pay-Rent-Early-in-GTA-6-Chapter-2.jpg?w=1024",
    "page": "https://beebom.com/gta-6-chapter-2-missables-items/",
    "credit": "Beebom"
  },
  "a-motel-cards": {
    "image": "https://static.beebom.com/wp-content/uploads/2026/11/Victor-Maravilla-Collectible-Missable-Card-GTA-6-Chapter-2.jpg?w=1024",
    "page": "https://beebom.com/gta-6-chapter-2-missables-items/",
    "credit": "Beebom"
  },
  "g-mitchell": {
    "image": "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/discover-garages-mitchell-auto-center.jpg",
    "page": "https://www.gta-xtreme.com/gta-6/locations/garages",
    "credit": "GTA Xtreme"
  },
  "g-pg-station": {
    "image": "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-garages-port-gellhorn-station-garage-map.jpg",
    "page": "https://www.gta-xtreme.com/gta-6/locations/garages",
    "credit": "GTA Xtreme"
  },
  "g-thompson": {
    "image": "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-garages-thompson-court-garage-map.jpg",
    "page": "https://www.gta-xtreme.com/gta-6/locations/garages",
    "credit": "GTA Xtreme"
  },
  "g-ne15": {
    "image": "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-garages-ne-15th-street-garage-map.jpg",
    "page": "https://www.gta-xtreme.com/gta-6/locations/garages",
    "credit": "GTA Xtreme"
  },
  "a-motel-books": {
    "image": "https://static.beebom.com/wp-content/uploads/2026/11/GTA-6-Chapter-2-missable-Help-Me-Help-You-Help-Me-Magazine.jpg?w=1024",
    "page": "https://beebom.com/gta-6-chapter-2-missables-items/",
    "credit": "Beebom"
  },
  "a-bret-decks": {
    "image": "https://howtovideogame.com/wp-content/uploads/2026/11/gta-6-bret-target-decks-capture-1.webp",
    "page": "https://howtovideogame.com/gta-6-bret-target-decks/",
    "credit": "How To Video Game"
  },
  "a-minigolf": {
    "image": "https://static.allthings.how/wp-content/uploads/2026/11/02-help-mini-golf.webp",
    "page": "https://allthings.how/gta-6-golf-course-locations-mini-golf/",
    "credit": "All Things How"
  },
  "v-yhotel": {
    "page": "https://allthings.how/gta-6-y-hotel-guide/",
    "credit": "All Things How"
  },
  "g-paradise": {
    "page": "https://askgtavi.com/discoveries/paradise-garage",
    "credit": "Ask GTA VI"
  },
  "a-cowboy-hat": {
    "image": "https://static.beebom.com/wp-content/uploads/2026/11/GTA-6-Arthurs-Hat.jpg?w=1024",
    "page": "https://beebom.com/gta-6-arthur-morgans-hat/",
    "credit": "Beebom"
  },
  "v-ganado-retro": {
    "page": "https://sixcentral.co.uk/guides/gta6-ganado-retro-build",
    "credit": "SixCentral"
  },
  "g-shore-court": {
    "page": "https://gta6guider.com/properties/shore-court-garage",
    "credit": "GTA6Guider"
  },
  "v-ue-enduro": {
    "page": "https://gta6-japan.com/en/guides/ultimate-edition-vehicles-unlock/?lang=en",
    "credit": "GTA6 Japan"
  },
  "v-containers": {
    "page": "https://www.pcgamer.com/games/grand-theft-auto/gta-6-kit-car-locations/",
    "credit": "PC Gamer"
  },
  "v-hustler": {
    "page": "https://www.videogameschronicle.com/guide/gta-6-dubious-provenance-walkthrough-should-you-trust-halifax/",
    "credit": "VGC"
  },
  "w-gullet-vf5": {
    "page": "https://gtafieldguide.com/discoveries/giant-crab-pelican-valley-outpost/",
    "credit": "GTA VI Field Guide"
  },
  "a-balcony": {
    "page": "https://askgtavi.com/discoveries/meditate-with-lucia",
    "credit": "Ask GTA VI"
  },
  "a-how-do-i-look": {
    "page": "https://leonidadaily.com/walkthroughs/how-do-i-look/",
    "credit": "Leonida Daily"
  },
  "a-kolt-ops": {
    "page": "https://www.pcgamer.com/games/grand-theft-auto/gta-6-unique-weapons/",
    "credit": "PC Gamer"
  },
  "a-weed-front": {
    "page": "https://thebasedotaku.com/guides/gta-6-backroom-weed-front-walkthrough/",
    "credit": "The Based Otaku"
  },
  "a-pg-safe-codes": {
    "page": "https://www.pcgamer.com/games/grand-theft-auto/gta-6-brooks-boatworks-safe-code/",
    "credit": "PC Gamer"
  },
  "a-ufo": {
    "page": "https://www.pcgamer.com/games/grand-theft-auto-6/gta-6-alien-ufo-location/",
    "credit": "PC Gamer"
  },
  "a-bayside-mags": {
    "page": "https://www.gta6zoom.com/en/maps/gta-6-magazines-books-comics-map-locations/",
    "credit": "GTA6Zoom"
  },
  "a-gang-ops": {
    "page": "https://www.powerpyx.com/gta-6-all-illegal-gang-operations-locations/",
    "credit": "PowerPyx"
  },
  "a-bank-jobs": {
    "page": "https://www.pcgamer.com/games/grand-theft-auto/gta-6-vault-how-to-open/",
    "credit": "PC Gamer"
  },
  "a-card-sets": {
    "page": "https://gtatown.com/map/cards",
    "credit": "GTA Town"
  },
  "a-mags": {
    "page": "https://www.gta6zoom.com/en/maps/gta-6-magazines-books-comics-map-locations/",
    "credit": "GTA6Zoom"
  },
  "a-underwater": {
    "page": "https://maps.tildrix.dev/en/gta-6/underwater-discoveries",
    "credit": "Tildrix"
  },
  "a-meditation": {
    "page": "https://www.gtabase.com/gta-6/map/?feature=meditation",
    "credit": "GTABase"
  },
  "a-flamingos": {
    "page": "https://gtadb.net/gta-6-map/interactive/?category=collectibles&type=cocaine-flamingos",
    "credit": "GTADB"
  },
  "a-hoops": {
    "page": "https://meowdb.com/gta6/collectibles/basketball-hoops",
    "credit": "NiaMeowDB"
  }
};
  /* ---------- pictures ----------
     Three sources, all shown only when verified:
       1. Picture packs built by tools/leonida_images.py (private, imported per device)
       2. Your own PS5 screenshots (imported per device)
       3. js/media.js: images cleared for redistribution, deployed with the site
     Device pictures live in IndexedDB as Blobs, so they work offline and are never uploaded.
     Web thumbnails that haven't passed review (images/audit-*.json) are not displayed. */
  var SHOW_STATUS = { VERIFIED_EXACT: 1, VERIFIED_CONTEXT: 1, OFFICIAL_ARTWORK: 1 };
  var MEDIA = {}, MEDIA_COUNT = 0, mediaReady = false, idbFail = false;
  function idbOpen() {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error("IndexedDB unavailable")); return; }
      var r = indexedDB.open("leonida-media", 1);
      r.onupgradeneeded = function () { var s = r.result.createObjectStore("img", { keyPath: "id" }); s.createIndex("entry", "entry"); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function idbDo(mode, fn) {
    return idbOpen().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction("img", mode), req = fn(t.objectStore("img"));
        t.oncomplete = function () { res(req && "result" in req ? req.result : undefined); d.close(); };
        t.onerror = t.onabort = function () { rej(t.error || new Error("Storage error")); d.close(); };
      });
    });
  }
  function addRec(r) {
    if (!SHOW_STATUS[r.status] || !BY[r.entry]) return;
    if (r.blob && !r.url) r.url = URL.createObjectURL(r.blob);
    (MEDIA[r.entry] = MEDIA[r.entry] || []).push(r); MEDIA_COUNT += (r.origin === "site" || r.origin === "web") ? 0 : 1;
  }
  /* Checked 2026-12-04 by viewing each image: real GTA VI, subject matches (see images/audit-2026-12-04.json).
     The other 52 come from GTABase, which blocks other sites from showing its images. */
  var WEB_DEFAULT = {"a-wyman-dominator": "exact", "a-necklace": "exact", "a-cowboy-hat": "exact", "a-c1-cash": "context", "a-motel-cards": "context", "a-motel-books": "context", "g-mitchell": "context", "g-pg-station": "context", "g-thompson": "context", "g-ne15": "context", "a-bret-decks": "context", "a-minigolf": "context"};
  var WEB_KEY = "leonida-companion:webpics", WEB = {};
  try { WEB = JSON.parse(localStorage.getItem(WEB_KEY) || "{}") || {}; } catch (e) { WEB = {}; }
  Object.keys(WEB_DEFAULT).forEach(function (k) { if (!WEB[k]) WEB[k] = WEB_DEFAULT[k]; });
  function saveWeb() { try { localStorage.setItem(WEB_KEY, JSON.stringify(WEB)); } catch (e) {} }
  var WEB_IDS = [];
  var HIDE_KEY = "leonida-companion:hiddenpics", HIDDEN = {};
  try { HIDDEN = JSON.parse(localStorage.getItem(HIDE_KEY) || "{}") || {}; } catch (e) { HIDDEN = {}; }
  function saveHidden() { try { localStorage.setItem(HIDE_KEY, JSON.stringify(HIDDEN)); } catch (e) {} }
  function addWebRecs() {
    var have = {};
    Object.keys(MEDIA).forEach(function (k) { MEDIA[k].forEach(function (r) { if (r.url) have[k + "|" + r.url] = 1; if (r.source) have[k + "|" + r.source] = 1; }); });
    (window.LC_WEBPICS || []).forEach(function (m) {
      var id = "wp-" + m.entry + "-" + m.src.slice(-60);
      if (HIDDEN[id] || have[m.entry + "|" + m.src]) return;
      have[m.entry + "|" + m.src] = 1;
      addRec({ id: id, entry: m.entry, status: m.status, label: m.label, credit: m.credit, page: m.page, url: m.src, origin: "web" });
    });
    WEB_IDS.forEach(function (k) {
      var v = WEB[k], p = ITEM_PHOTOS[k]; if (v !== "exact" && v !== "context") return;
      if (HIDDEN["web-" + k] || (MEDIA[k] || []).some(function (r) { return r.url === p.image || r.source === p.image; })) return;
      addRec({ id: "web-" + k, entry: k, status: v === "exact" ? "VERIFIED_EXACT" : "VERIFIED_CONTEXT", label: "", credit: p.credit || "Web", page: p.page || "", url: p.image, origin: "web" });
    });
  }
  function loadMedia() {
    Object.keys(MEDIA).forEach(function (k) { MEDIA[k].forEach(function (r) { if (r.blob && r.url) URL.revokeObjectURL(r.url); }); });
    MEDIA = {}; MEDIA_COUNT = 0;
    (window.LC_MEDIA || []).forEach(function (m, i) { addRec({ id: "site-" + i, entry: m.entry, status: m.status, label: m.label, credit: m.credit, page: m.page, url: m.src, origin: "site" }); });
    return idbDo("readonly", function (s) { return s.getAll(); }).then(function (all) {
      (all || []).forEach(addRec);
    }).catch(function () { idbFail = true; }).then(function () {
      addWebRecs();
      mediaReady = true;
    });
  }
  function rank(r) { return (r.status === "VERIFIED_EXACT" ? 0 : 3) + (r.origin === "own" ? 1 : 0); }
  function mainPic(id) {
    var list = (MEDIA[id] || []).filter(function (r) { return r.status === "VERIFIED_EXACT"; });
    list.sort(function (a, b) { return rank(a) - rank(b); });
    return list[0];
  }
  function itemPhoto(x) {
    var p = mainPic(x.id);
    if (!p) return "";
    return '<span class="item-photo"><img src="' + esc(p.url) + '" alt="' + esc(x.name) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>';
  }
  function gallery(x) {
    var list = (MEDIA[x.id] || []).slice().sort(function (a, b) { return rank(a) - rank(b); });
    var h = '<div class="pics">';
    if (list.length) {
      h += '<div class="pic-row">' + list.map(function (r) {
        var tag = r.origin === "own" ? "Your screenshot" : r.status === "VERIFIED_EXACT" ? "Exact match" : r.status === "OFFICIAL_ARTWORK" ? "Official artwork" : "Context";
        return '<figure class="pic"><button type="button" class="pic-view" aria-label="View full image: ' + esc(r.label || x.name) + '"><img src="' + esc(r.url) + '" alt="' + esc((r.label || x.name)) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer"></button><figcaption><b>' + tag + "</b>" +
          (r.label && r.origin !== "own" ? "<span>" + esc(r.label) + "</span>" : "") +
          (r.credit ? "<span>" + (r.page && /^https:\/\//.test(r.page) ? '<a href="' + esc(r.page) + '" target="_blank" rel="noopener">' + esc(r.credit) + "</a>" : esc(r.credit)) + "</span>" : "") +
          (r.origin === "web" ? '<button class="textbtn sm" data-act="unweb" data-pid="' + esc(r.id) + '">Hide this picture</button>' : r.origin !== "site" ? '<button class="textbtn sm" data-act="rmpic" data-pid="' + esc(r.id) + '">Remove</button>' : "") + "</figcaption></figure>";
      }).join("") + "</div>";
    }
    h += '<label class="btn ghost addpic">Add your screenshot<input type="file" accept="image/*" multiple hidden data-addpic="' + esc(x.id) + '"></label></div>';
    return h;
  }
  function itemPhotoLink(x) {
    var p = ITEM_PHOTOS[x.id];
    if (!p || !p.page) return "";
    return '<div class="photo-credit"><a href="' + esc(p.page) + '" target="_blank" rel="noopener noreferrer">Reference page</a><small>' + esc(p.credit) + "</small></div>";
  }
  function fileToBlob(file, edge) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var s = Math.min(1, edge / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
        c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        c.toBlob(function (b) { b ? res(b) : rej(new Error("Could not read that image")); }, "image/jpeg", 0.85);
      };
      im.onerror = function () { URL.revokeObjectURL(u); rej(new Error("That file isn't an image this phone can open")); };
      im.src = u;
    });
  }
  function dataUrlToBlob(d) {
    var m = typeof d === "string" && /^data:([^;,]+);base64,(.*)$/.exec(d); if (!m || !/^image\//.test(m[1])) return null;
    var bin;
    try { bin = atob(m[2]); } catch (e) { return null; }
    if (!bin.length) return null;
    var a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return new Blob([a], { type: m[1] });
  }
  function blobToDataUrl(b) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsDataURL(b); }); }
  function newId() { return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function persistStorage() { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} }
  function saveOwn(entry, files, kind) {
    persistStorage();
    var list = Array.prototype.slice.call(files || []);
    return list.reduce(function (p, f) {
      return p.then(function () { return fileToBlob(f, 1600); }).then(function (b) {
        return idbDo("readwrite", function (s) { return s.put({ id: newId(), entry: entry, status: kind === "context" ? "VERIFIED_CONTEXT" : "VERIFIED_EXACT", origin: "own", label: "", credit: "Your PS5 screenshot", page: "", blob: b, added: Date.now() }); });
      });
    }, Promise.resolve()).then(function () { return loadMedia(); }).then(function () { return list.length; });
  }
  function importPack(text) {
    var d; try { d = JSON.parse(text); } catch (e) { return Promise.reject(new Error("That file isn't a picture pack")); }
    if (!d || d.app !== "leonida-image-pack" || !Array.isArray(d.images)) return Promise.reject(new Error("That file isn't a Leonida picture pack"));
    persistStorage();
    var ok = 0, skipped = 0, recs = [];
    d.images.forEach(function (im) {
      if (!im || typeof im !== "object") { skipped++; return; }
      var entry = String(im.entry || ""), status = String(im.status || "");
      if (!Object.prototype.hasOwnProperty.call(BY, entry) || !Object.prototype.hasOwnProperty.call(SHOW_STATUS, status)) { skipped++; return; }
      var b = dataUrlToBlob(im.data);
      if (!b) { skipped++; return; }
      recs.push({ id: newId(), entry: entry, status: status, origin: im.own ? "own" : "pack", label: String(im.label || ""), credit: String(im.credit || ""),
        page: /^https:\/\//.test(im.page || "") ? String(im.page) : "", source: String(im.source || ""), permission: String(im.permission || ""), sha: String(im.sha || ""), blob: b, added: Date.now() });
    });
    function pictureKey(r) { return r.entry + "|" + r.sha + "|" + r.status; }
    return idbDo("readwrite", function (s) {
      var saved = s.getAll();
      saved.onsuccess = function () {
        var have = new Set(saved.result.filter(function (r) { return r.sha; }).map(pictureKey));
        recs.forEach(function (r) {
          var key = pictureKey(r);
          if (r.sha && have.has(key)) { skipped++; return; }
          if (r.sha) have.add(key);
          s.put(r);
          ok++;
        });
      };
      return saved;
    }).then(function () { return loadMedia(); }).then(function () { return { ok: ok, skipped: skipped }; });
  }

  function exportPack() {
    return idbDo("readonly", function (s) { return s.getAll(); }).then(function (all) {
      return Promise.all((all || []).map(function (r) {
        return blobToDataUrl(r.blob).then(function (data) { return { entry: r.entry, shot: r.origin === "own" ? "ps5" : "pack", status: r.status, label: r.label, credit: r.credit, page: r.page, source: r.source, permission: r.permission, own: r.origin === "own", sha: r.sha || r.id, data: data }; });
      }));
    }).then(function (images) { return JSON.stringify({ app: "leonida-image-pack", v: 1, created: new Date().toISOString().slice(0, 10), images: images }); });
  }
  function picCoverage() {
    var groups = [["Story", MISSIONS], ["Garage", VEH], ["Weapons", WEP], ["Activities", ACT]];
    var rows = groups.map(function (g) { var n = g[1].filter(function (x) { return mainPic(x.id); }).length; return [g[0], n, g[1].length]; });
    var chs = CHS.map(function (c) { var l = ALL.filter(function (x) { return x.ch === c.n; }); return ["Chapter " + c.n, l.filter(function (x) { return mainPic(x.id); }).length, l.length]; });
    return rows.concat(chs);
  }
  // A picture that fails to load (removed file, storage cleared) never breaks the card.
  document.addEventListener("error", function (e) { if (e.target.classList && e.target.classList.contains("pc-art")) e.target.remove(); }, true);
  view.addEventListener("error", function (e) {
    if (e.target.matches && e.target.matches(".webrev .assign-img")) {
      if (!navigator.onLine) { var n = document.createElement("p"); n.className = "panel alert"; n.textContent = "You're offline. Web pictures need a connection."; e.target.replaceWith(n); return; }
      WEB[e.target.dataset.entry] = "broken"; saveWeb(); rerender(); return;
    }
    if (e.target.matches && e.target.matches(".item-photo img, .pic img")) (e.target.closest(".pic") || e.target.parentElement).hidden = true;
  }, true);

  /* ---------- storage (per device, per browser) ---------- */
  var mem = null;
  function blank() { return { done: {}, fav: {}, set: { spoiler: false, chapter: "auto", welcomed: false, sp2: true }, ui: {} }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === "object") {
        var b = blank();
        b.done = s.done || {}; b.fav = s.fav || {}; b.ui = s.ui || {};
        // v1.8: spoilers shown for everyone by default; earlier saves are switched off once.
        b.set.spoiler = s.set && s.set.sp2 && typeof s.set.spoiler === "boolean" ? s.set.spoiler : false;
        b.set.chapter = s.set && s.set.chapter ? String(s.set.chapter) : "auto";
        b.set.welcomed = !!(s.set && s.set.welcomed);
        return b;
      }
    } catch (e) {}
    return mem || blank();
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { mem = S; } }

  /* ---------- data model ---------- */
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var MISSIONS = D.missions.map(function (m, i) {
    return { id: m[0], ch: m[1], name: m[2], how: m[3], kind: "mission", cat: "main", status: "verified", src: ["keen_walk"], idx: i };
  });
  var VEH = D.vehicles.map(function (v) { v.kind = "garage"; return v; });
  var WEP = D.weapons.map(function (w) { w.kind = "weapons"; w.cat = "weapon"; return w; });
  var ACT = D.activities.map(function (a) { a.kind = "activities"; return a; });
  var ALL = MISSIONS.concat(VEH, WEP, ACT);
  var BY = {}; ALL.forEach(function (x) { BY[x.id] = x; });
  WEB_IDS = Object.keys(ITEM_PHOTOS).filter(function (k) { return ITEM_PHOTOS[k].image && BY[k]; });
  var CHS = D.chapters;
  var HELP = D.help || [];
  function helpCard(hp, open) {
    return '<details class="help" id="h-' + esc(hp.id) + '"' + (open ? " open" : "") + '><summary><span>' + esc(hp.q) + "</span>" + (hp.status === "reported" ? '<span class="b unv">Unverified</span>' : "") + (hp.ch ? '<span class="b ch">Ch ' + hp.ch + "</span>" : "") + "</summary><ol>" +
      hp.steps.map(function (st) { return "<li>" + esc(st) + "</li>"; }).join("") + "</ol>" + sources(hp.src) + "</details>";
  }
  function helpMatches(term) {
    var words = norm(term).split(/\s+/).filter(Boolean);
    if (!words.length) return HELP.slice();
    return HELP.map(function (hp) {
      var hay = norm(hp.q + " " + hp.k + " " + hp.steps.join(" ")), q = norm(hp.q + " " + hp.k), score = 0;
      words.forEach(function (w) { if (q.indexOf(w) >= 0) score += 3; else if (hay.indexOf(w) >= 0) score += 1; else if (w.length > 3 && hay.indexOf(w.slice(0, -1)) >= 0) score += 1; });
      return { hp: hp, score: score };
    }).filter(function (r) { return r.score >= Math.max(1, words.length); }).sort(function (a, b) { return b.score - a.score; }).map(function (r) { return r.hp; });
  }

  function pct(list) { if (!list.length) return 0; var d = list.filter(function (x) { return S.done[x.id]; }).length; return Math.round(d / list.length * 100); }
  function count(list) { return list.filter(function (x) { return S.done[x.id]; }).length + "/" + list.length; }
  function autoChapter() {
    for (var i = 0; i < CHS.length; i++) {
      var n = CHS[i].n;
      if (MISSIONS.some(function (m) { return m.ch === n && !S.done[m.id]; })) return n;
    }
    return 5;
  }
  function curCh() { return S.set.chapter === "auto" ? autoChapter() : Number(S.set.chapter); }
  function isSpoiler(x) { return S.set.spoiler && x.ch > curCh() && !revealed[x.id] && !revealed["ch" + x.ch]; }
  var revealed = {};

  /* ---------- small helpers ---------- */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>';
  function chLabel(n) { return n ? "Ch " + n : "Any time"; }
  function badges(x, inStory) {
    var b = inStory ? "" : '<span class="b ch">' + chLabel(x.ch) + "</span>";
    if (x.miss === "hard") b += '<span class="b miss">Missable</span>';
    if (x.miss === "soft") b += '<span class="b soft">May close</span>';
    if (x.status === "reported") b += '<span class="b unv">Unverified</span>';
    if (x.cat === "garage") b += '<span class="b opt">Garage</span>';
    return b;
  }
  function sources(keys) {
    if (!keys || !keys.length) return "";
    return '<div class="src">Sources: ' + keys.map(function (k) {
      var s = D.SOURCES[k]; return s ? '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a>" : "";
    }).filter(Boolean).join(" · ") + "</div>";
  }
  function card(x, opts) {
    opts = opts || {};
    var done = !!S.done[x.id], fav = !!S.fav[x.id], sp = isSpoiler(x);
    var details = "";
    if (x.where) details += "<dt>Where</dt><dd>" + esc(x.where) + "</dd>";
    if (x.how && x.kind !== "mission") details += "<dt>How</dt><dd>" + esc(x.how) + "</dd>";
    if (x.kind === "mission") details += "<dt>Chapter</dt><dd>Chapter " + x.ch + ": " + esc(CHS[x.ch - 1].title) + "</dd>";
    if (x.keep) details += "<dt>Keep it</dt><dd>" + esc(x.keep) + "</dd>";
    if (x.status === "reported") details += '<dt>Status</dt><dd>Unverified: from a single guide, or guides disagree. Check it in your game.</dd>';
    var num = opts.num ? '<span class="num">' + opts.num + "</span>" : "";
    var CHEV = '<span class="chev" aria-hidden="true"></span>';
    var sideB = opts.side ? '<span class="b side">' + ({ during: "During this mission", after: "Unlocks here", before: "Optional" })[opts.side] + "</span>" : "";
    var note = (x.kind === "mission" || opts.side) && x.how ? '<span class="note">' + esc(x.how) + "</span>" : "";
    var nextB = opts.next ? '<span class="b next">Next up</span>' : "";
    var metaIn = nextB + sideB + badges(x, !!(opts.num || opts.side));
    if (!note) note = '<span class="note"></span>';
    var qn = String(x.name).replace(/\s*\((Ultimate Edition|bicycle|boat)\)/g, "").replace(/[“”"]/g, "");
    var qx = x.kind === "mission" ? "GTA 6 " + qn + " mission walkthrough" : "GTA 6 " + qn + (x.cat === "garage" ? " garage" : x.kind === "weapons" ? " weapon location" : " location");
    var look = '<div class="look"><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(qx) + '">Photos</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(qx) + '">Video</a></div>';
    var upto = x.kind === "mission" && x.idx > 0 ? '<button class="btn ghost sm" data-act="upto">I\'m up to here: tick all earlier missions</button>' : "";
    return '<article class="card' + (opts.num ? " numbered" : "") + (opts.side ? " side" : "") + (done ? " done" : "") + (sp ? " spoil" : "") + '" id="i-' + esc(x.id) + '" data-id="' + esc(x.id) + '">' +
      '<button class="tick" role="checkbox" aria-checked="' + done + '" aria-label="Mark ' + esc(sp ? "item" : x.name) + ' done" data-act="tick"></button>' +
      '<div><button class="head' + (mainPic(x.id) ? " has-pic" : "") + '" aria-expanded="false" data-act="open"><span class="name">' + num + "<span>" + esc(x.name) + "</span></span>" + (metaIn ? note + '<span class="meta">' + metaIn + CHEV + "</span>" : note.replace(/<\/span>$/, CHEV + "</span>")) + '<span class="reveal">Spoiler hidden, tap to show</span>' + itemPhoto(x) + "</button>" +
      '<div class="more" hidden><dl>' + details + "</dl>" + gallery(x) + look + upto + itemPhotoLink(x) + sources(x.src) + "</div></div>" +
      '<button class="fav" aria-pressed="' + fav + '" aria-label="Favorite" data-act="fav">' + STAR + "</button></article>";
  }
  function chips(name, opts, val, cls) {
    return '<div class="chips" role="group" aria-label="' + esc(name) + '">' + opts.map(function (o) {
      return '<button class="chip ' + (cls || "") + '" aria-pressed="' + (String(o[0]) === String(val)) + '" data-f="' + esc(name) + '" data-v="' + esc(o[0]) + '">' + esc(o[1]) + "</button>";
    }).join("") + "</div>";
  }
  function ui(page) { S.ui[page] = S.ui[page] || { ch: "all", st: "all", cat: "all", miss: "0" }; return S.ui[page]; }
  var CH_OPTS = [["all", "All"], [1, "Ch 1"], [2, "Ch 2"], [3, "Ch 3"], [4, "Ch 4"], [5, "Ch 5"], [0, "Any time"]];
  var ST_OPTS = [["all", "All"], ["todo", "Not yet"], ["done", "Collected"], ["fav", "Favorites"]];
  function applyFilters(list, f) {
    return list.filter(function (x) {
      if (f.ch !== "all" && String(x.ch) !== String(f.ch)) return false;
      if (f.cat !== "all" && x.cat !== f.cat) return false;
      if (f.miss === "1" && !x.miss) return false;
      if (f.st === "todo" && S.done[x.id]) return false;
      if (f.st === "done" && !S.done[x.id]) return false;
      if (f.st === "fav" && !S.fav[x.id]) return false;
      return true;
    });
  }
  function listPage(page, title, lede, list, cats) {
    var f = ui(page);
    var shown = applyFilters(list, f);
    var h = "<h1>" + title + "</h1><p class=\"lede\">" + lede + ". " + count(list) + " collected.</p>";
    var missChip = '<button class="chip warn" aria-pressed="' + (f.miss === "1") + '" data-f="miss" data-v="' + (f.miss === "1" ? "0" : "1") + '">Missable only</button>';
    h += '<div class="filters">' + chips("ch", CH_OPTS, f.ch) + chips("st", ST_OPTS, f.st).replace(/<\/div>$/, missChip + "</div>");
    if (cats) h += chips("cat", [["all", "All types"]].concat(cats), f.cat);
    h += "</div>";
    h += '<div class="list">' + (shown.length ? shown.map(function (x) { return card(x); }).join("") : '<p class="empty">Nothing matches these filters.</p>') + "</div>";
    return h;
  }

  /* ---------- pages ---------- */
  /* ---------- postcard scenes ---------- */
  var SKIES = {
    1: { sky: ["#36b6c4", "#ffd29d", "#ff8a65"], sun: "#fff1c9", sea: ["#1f7f93", "#16506a"], city: false },
    2: { sky: ["#5d4480", "#ff9a5a", "#ffd07a"], sun: "#fff0c2", sea: ["#563767", "#2c1a3c"], city: false },
    3: { sky: ["#3b1f6b", "#ff4f9a", "#ffb547"], sun: "#ffe7a6", sea: ["#2d1d63", "#170f3a"], city: true },
    4: { sky: ["#10143f", "#5a2a8a", "#ff5c7a"], sun: "#ff9fb4", sea: ["#1b1450", "#0c0a26"], city: true },
    5: { sky: ["#2a0f2e", "#b8325a", "#ff8a3d"], sun: "#ffd9a0", sea: ["#3a1430", "#1a0a1c"], city: false }
  };
  function palm(x, s, flip) {
    var f = flip ? -1 : 1;
    return '<g transform="translate(' + x + ' 220) scale(' + (s * f) + " " + s + ')" fill="#140b1f"><path d="M-3 0 C-2 -40 2 -80 10 -118 L15 -117 C8 -80 4 -40 4 0Z"/>' +
      '<path d="M12 -118 C-10 -128 -34 -118 -46 -98 C-30 -112 -12 -116 10 -112Z"/><path d="M12 -118 C34 -132 58 -124 70 -104 C52 -116 34 -118 14 -112Z"/>' +
      '<path d="M12 -118 C0 -142 -24 -146 -40 -138 C-22 -136 -6 -130 10 -116Z"/><path d="M12 -118 C26 -146 52 -150 64 -140 C46 -138 30 -132 14 -116Z"/>' +
      '<path d="M12 -118 C18 -136 14 -150 6 -158 C10 -146 10 -132 10 -118Z"/></g>';
  }
  function scene(n) {
    var k = SKIES[n] || SKIES[1], id = "g" + n;
    var stripes = [118, 128, 137, 145].map(function (y, i) { return '<rect x="250" y="' + y + '" width="100" height="' + (3 + i) + '" fill="url(#' + id + 's)"/>'; }).join("");
    var city = k.city ? '<g fill="#140b1f" opacity=".9">' + [[150, 112, 14], [166, 98, 12], [180, 120, 10], [192, 90, 16], [210, 108, 12], [224, 84, 14], [240, 116, 10], [252, 100, 12]].map(function (b) { return '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (152 - b[1]) + '"/>'; }).join("") + "</g>" : "";
    return '<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k.sky[0] + '"/><stop offset=".55" stop-color="' + k.sky[1] + '"/><stop offset="1" stop-color="' + k.sky[2] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k.sea[0] + '"/><stop offset="1" stop-color="' + k.sea[1] + '"/></linearGradient></defs>' +
      '<rect width="400" height="220" fill="url(#' + id + 's)"/><circle cx="300" cy="118" r="44" fill="' + k.sun + '"/>' + stripes + city +
      '<rect y="152" width="400" height="68" fill="url(#' + id + 'w)"/>' +
      [160, 170, 182, 196].map(function (y, i) { return '<rect x="' + (270 - i * 6) + '" y="' + y + '" width="' + (60 + i * 12) + '" height="2" rx="1" fill="' + k.sun + '" opacity="' + (0.55 - i * 0.1) + '"/>'; }).join("") +
      palm(22, 1.05, false) + palm(396, 0.7, true) +
      '<rect width="400" height="220" fill="#140b1f" opacity=".12"/></svg>';
  }
  /* Chapter banners load from their source sites (credited in the README); offline, the drawn scene shows instead. */
  var BANNERS = {
    1: "https://media.gtaboom.com/variants/1920/media/images/a3/fd/State_of_Leonida_-_Leonida_Keys_Image_1.jpg",
    2: "https://www.powerpyx.com/wp-content/uploads/gta-6-walkthrough-coffee-break-4.jpg",
    3: "https://www.powerpyx.com/wp-content/uploads/gta6-walkthrough-the-cartel-heist-2.jpg",
    4: "https://cdn.mos.cms.futurecdn.net/MS7yyZ764EiVuA3ByziuDn.jpg",
    5: "https://media.altchar.com/prod/images/gm_featured_image/06332c0dcc1e-gta-6-vice-city.jpg"
  };
  function postcard(ch, list, href, locked) {
    var tag = href ? "a" : "div", titleTag = href ? "span" : "h2";
    var title = locked ? "Hidden until you get here" : esc(ch.title);
    return "<" + tag + ' class="postcard postcard-' + ch.n + (locked ? " locked" : "") + '"' +
      (href ? ' href="' + href + '"' : "") + ">" + scene(ch.n) +
      (locked || !BANNERS[ch.n] ? "" : '<img class="pc-art" src="' + BANNERS[ch.n] + '" alt="" decoding="async" referrerpolicy="no-referrer">') +
      '<div class="pc-in"><div class="pc-meta"><span>Chapter ' + ch.n + '</span>' +
      (locked ? "" : '<span class="place">' + esc(ch.area) + "</span>") + "</div>" +
      "<" + titleTag + ' class="pc-title' + (href ? "" : " ct") + '">' + title + "</" + titleTag + ">" +
      '<span class="stamp"><b>' + pct(list) + '%</b><span>done</span></span></div></' + tag + ">";
  }
  function road(p) { return '<div class="road" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>'; }

  /* ---------- pages ---------- */
  function home() {
    var c = curCh(), ch = CHS[c - 1];
    var chItems = ALL.filter(function (x) { return x.ch === c; });
    var missables = ALL.filter(function (x) { return x.ch === c && x.miss && !S.done[x.id]; });
    var nextMain = MISSIONS.filter(function (m) { return m.ch === c && !S.done[m.id]; })[0];
    var rank = function (x) { return (x.miss === "hard" ? 0 : 2) + (x.status === "reported" ? 1 : 0) + (/Ultimate Edition/.test(x.name) ? 4 : 0); };
    var todo = missables.slice().sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 3); if (nextMain) todo.push(nextMain);
    var h = "";
    if (!S.set.welcomed) {
      h += '<section class="panel welcome"><h2>Where are you in the story?</h2><p class="small" style="margin:0 0 12px">Pick your chapter so tips, warnings and spoiler protection match your game.</p><div class="pick">' +
        CHS.map(function (x) { return '<button class="btn" data-act="pickch" data-ch="' + x.n + '"><b>Chapter ' + x.n + "</b><small>" + esc(x.area) + "</small></button>"; }).join("") +
        '<button class="btn ghost" data-act="welcomed"><b>Skip</b><small>Start at Chapter 1</small></button></div></section>';
    }
    h += postcard(ch, chItems, "#/story/" + c);
    h += '<button class="askbar" data-act="ask"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><span>Stuck? Search what to do</span></button>';
    if (todo.length) {
      h += '<section class="panel"><h2>Do next</h2><div class="todo">' + todo.map(function (x) {
        var href = "#/" + (x.kind === "mission" ? "story/" + c : x.kind) + "?focus=" + esc(x.id);
        var cls = x.kind === "mission" ? "" : (x.miss === "hard" ? " m-hard" : " m-soft");
        var why = x.kind === "mission" ? "Next main mission" : (x.miss === "hard" ? "Missable" : "May close") + " before " + esc(ch.ponr);
        return '<a class="todoi' + cls + '" href="' + href + '"><span class="ti"><b>' + esc(x.name) + "</b><span>" + why + (x.status === "reported" ? ", unverified" : "") + "</span></span></a>";
      }).join("") + "</div>" + (missables.length > 3 ? '<a class="textbtn" style="padding:0" href="#/story/' + c + '">See all ' + missables.length + " before " + esc(ch.ponr) + "</a>" : "") + "</section>";
    }
    h += '<h2>Common problems</h2><div class="qchips">' + ["h-next-mission", "h-stalled", "h-save", "h-car-gone", "h-register", "h-money-gone"].map(function (id) {
      var hp = HELP.filter(function (x) { return x.id === id; })[0];
      return hp ? '<a class="qchip" href="#/help?focus=' + id + '">' + esc(hp.q) + "</a>" : "";
    }).join("") + '<a class="qchip" href="#/help">All ' + HELP.length + " answers</a></div>";
    if (ch.tips && ch.tips.length) {
      h += '<section class="panel tipbox" style="margin-top:14px"><h2>Tip for Chapter ' + c + '</h2><p>' + esc(ch.tips[tipIndex(ch)][0]) + '</p><a class="textbtn" style="padding:0" href="#/story/' + c + '">All ' + ch.tips.length + " tips</a></section>";
    }
    h += '<h2>Your collection</h2><div class="stats">' +
      stat("Story", MISSIONS, "#/story") + stat("Cars & garages", VEH, "#/garage") + stat("Weapons", WEP, "#/weapons") + stat("Activities", ACT, "#/activities") + "</div>";
    h += '<h2>Playing chapter</h2>' + chips("chapter", [["auto", "Auto"]].concat(CHS.map(function (x) { return [String(x.n), "Ch " + x.n]; })), S.set.chapter) +
      '<p class="small">Auto follows your story ticks. <span class="b miss">Missable</span> is lost at chapter end, <span class="b soft">May close</span> is timed or hedged, <span class="b unv">Unverified</span> means double-check in game.</p>';
    return h;
  }
  function tipIndex(ch) { var d = new Date(); return (d.getDate() + ch.n) % ch.tips.length; }
  function stat(label, list, href) { return '<a class="stat" href="' + href + '"><b>' + pct(list) + "%</b><span>" + label + ", " + count(list) + "</span>" + road(pct(list)) + "</a>"; }

  function story(openCh) {
    var c = curCh(), n = Number(openCh) || c, ch = CHS[n - 1] || CHS[0];
    var h = '<h1>Story</h1><nav class="chtabs" aria-label="Chapters">' + CHS.map(function (x) {
      var ms = MISSIONS.filter(function (m) { return m.ch === x.n; }), p = pct(ms);
      return '<a class="chtab' + (p === 100 ? " full" : "") + '" href="#/story/' + x.n + '" aria-current="' + (x.n === ch.n) + '"><b>' + x.n + "</b><span>" + (p === 100 ? "Done" : p + "%") + "</span></a>";
    }).join("") + "</nav>";
    var ms = MISSIONS.filter(function (m) { return m.ch === ch.n; });
    var PL = D.placement || {};
    var sideOf = function (mid) { return ALL.filter(function (x) { return PL[x.id] && PL[x.id][0] === mid; }); };
    var ponrM = ms.filter(function (m) { return m.name === ch.ponr; })[0] || ms[ms.length - 1];
    var before = ALL.filter(function (x) { return x.ch === ch.n && x.kind !== "mission" && !PL[x.id] && (x.miss || x.cat === "side" || x.cat === "robbery"); });
    var hidden = isSpoiler({ ch: ch.n, id: "_" });
    var nextUp = ms.filter(function (m) { return !S.done[m.id]; })[0];
    h += '<section class="chapter" id="ch' + ch.n + '">';
    h += '<div class="pc-swipe" data-ch="' + ch.n + '">' + postcard(ch, ms, "", hidden) + '<div class="pc-row">' +
      (ch.n > 1 ? '<a class="pc-nav prev" href="#/story/' + (ch.n - 1) + '" aria-label="Chapter ' + (ch.n - 1) + '"></a>' : '<span class="pc-nav off"></span>') +
      '<div class="pc-dots" aria-hidden="true">' + CHS.map(function (x) { return "<i" + (x.n === ch.n ? ' class="on"' : "") + "></i>"; }).join("") + "</div>" +
      (ch.n < CHS.length ? '<a class="pc-nav next" href="#/story/' + (ch.n + 1) + '" aria-label="Chapter ' + (ch.n + 1) + '"></a>' : '<span class="pc-nav off"></span>') +
      "</div></div>";
    if (hidden) {
      h += '<section class="panel"><h2>No spoilers yet</h2><p class="small" style="margin-top:0">You haven\'t reached Chapter ' + ch.n + ' yet, so its missions are hidden.</p><button class="btn ghost" data-act="revealch" data-ch="' + ch.n + '">Show Chapter ' + ch.n + "</button></section>";
    }
    h += '<details class="ponr"><summary><b>Point of no return: ' + (hidden ? "hidden" : esc(ch.ponr)) + "</b></summary>" + (hidden ? "Show the chapter to read it." : esc(ch.ponrNote) + sources(ch.src)) + "</details>";
    if (!hidden && ch.tips) h += '<details class="tips"' + (ch.n === c ? " open" : "") + "><summary>" + ch.tips.length + " tips for this chapter</summary><ul>" + ch.tips.map(function (t) { return "<li>" + esc(t[0]) + "</li>"; }).join("") + "</ul>" + sources([].concat.apply([], ch.tips.map(function (t) { return t[1]; })).filter(function (k, i, a) { return a.indexOf(k) === i; })) + "</details>";
    h += '<p class="legend"><span class="lg-main">Main mission</span><span class="lg-side">Side job or pickup</span></p>';
    h += '<div class="sub">Walkthrough, ' + count(ms) + ' main missions done</div><div class="list">' + ms.map(function (m, i) {
      var out = "";
      if (m === ponrM && before.length) {
        out += '<div class="gate"><b>Before you start ' + esc(ch.ponr) + "</b><span>" + count(before) + " done. Red ones are lost after this point.</span></div>" + before.map(function (x) { return card(x, { side: "before" }); }).join("");
      }
      out += card(m, { num: (i + 1) + ".", next: m === nextUp });
      out += sideOf(m.id).map(function (x) { return card(x, { side: PL[x.id][1] }); }).join("");
      return out;
    }).join("") + "</div>";
    var nx = CHS[ch.n];
    if (nx) h += '<p style="text-align:center;margin-top:18px"><a class="btn ghost" href="#/story/' + nx.n + '">Chapter ' + nx.n + "</a></p>";
    return h + "</section>";
  }

  function helpPage(focus) {
    return '<h1>Stuck? Find what to do</h1><p class="lede">Type what\'s wrong in plain words, like “car gone” or “no mission”.</p>' +
      '<input type="search" id="helpq" class="bigsearch" placeholder="What\'s the problem?" aria-label="Search help" autocomplete="off" enterkeyhint="search">' +
      '<div id="helplist" class="helplist">' + HELP.map(function (hp) { return helpCard(hp, hp.id === focus); }).join("") + "</div>" +
      '<p class="small">Still stuck? Report it to Rockstar at <a href="https://support.rockstargames.com/" target="_blank" rel="noopener">support.rockstargames.com</a>.</p>';
  }
  var picQueue = [], picKind = "exact", picUrl = "", webReview = false;
  function webNext() { for (var i = 0; i < WEB_IDS.length; i++) if (!WEB[WEB_IDS[i]]) return WEB_IDS[i]; return null; }
  function webCounts() { var c = { exact: 0, context: 0, wrong: 0, broken: 0, left: 0 }; WEB_IDS.forEach(function (k) { c[WEB[k] || "left"]++; }); return c; }
  function webReviewPanel() {
    var k = webNext(), c = webCounts();
    if (!k) { webReview = false; return ""; }
    var x = BY[k], p = ITEM_PHOTOS[k];
    return '<section class="panel assign webrev"><h2>Does this picture match? <span class="small">(' + c.left + " left)</span></h2>" +
      '<p class="wr-name"><b>' + esc(x.name) + "</b><span>" + esc(chLabel(x.ch)) + (x.where ? ", " + esc(x.where) : "") + "</span></p>" +
      '<img class="assign-img" src="' + esc(p.image) + '" alt="Web picture for ' + esc(x.name) + '" data-entry="' + esc(k) + '" referrerpolicy="no-referrer">' +
      '<p class="small">From <a href="' + esc(p.page) + '" target="_blank" rel="noopener noreferrer">' + esc(p.credit || "source page") + "</a></p>" +
      '<div class="wr-btns"><button class="btn" data-act="webmark" data-v="exact" data-entry="' + esc(k) + '">Shows exactly this</button>' +
      '<button class="btn ghost" data-act="webmark" data-v="context" data-entry="' + esc(k) + '">Only the area</button>' +
      '<button class="btn danger" data-act="webmark" data-v="wrong" data-entry="' + esc(k) + '">Wrong picture</button></div>' +
      '<div class="row end"><button class="textbtn" data-act="webstop">Stop for now</button></div></section>';
  }
  function picturesPage(back) {
    var h = back + '<h1>Pictures</h1><p class="lede">Most entries already show pictures from guide sites (they need a connection). Add your own PS5 screenshots to any entry; those stay on this phone, work offline and are never uploaded.</p>';
    if (idbFail) h += '<p class="panel alert">This browser won\'t let the app store pictures (private browsing can do this). Open it normally or from the home-screen icon.</p>';
    if (picQueue.length) {
      if (!picUrl) picUrl = URL.createObjectURL(picQueue[0]);
      h += '<section class="panel assign"><h2>Which entry is this? <span class="small">(' + picQueue.length + " left)</span></h2>" +
        '<img class="assign-img" src="' + esc(picUrl) + '" alt="Screenshot to assign">' +
        chips("pickind", [["exact", "Shows the exact item"], ["context", "Shows the area"]], picKind) +
        '<input type="search" id="picq" class="bigsearch" placeholder="Type a mission, car, weapon…" autocomplete="off" aria-label="Find the entry for this picture">' +
        '<div id="picres" class="picres"></div><div class="row end"><button class="btn ghost" data-act="skippic">Skip this one</button><button class="textbtn" data-act="cancelpics">Stop</button></div></section>';
    }
    if (webReview) h += webReviewPanel();
    var nh = Object.keys(HIDDEN).length;
    if (nh) h += '<section class="panel"><h2>Hidden pictures</h2><p class="small" style="margin-top:0">' + nh + ' picture' + (nh > 1 ? "s" : "") + ' hidden on this phone.</p><button class="btn ghost" data-act="unhideall">Show them again</button></section>';
    h += '<section class="panel"><h2>Add your PS5 screenshots</h2><p class="small" style="margin-top:0">Get them onto this phone with the PS App (or the PS5 share menu), then pick several at once. You\'ll match each one to an entry.</p><label class="btn">Choose screenshots<input type="file" id="picbulk" accept="image/*" multiple hidden></label></section>';
    h += '<section class="panel"><h2>Import a picture pack</h2><p class="small" style="margin-top:0">A pack is a .json file made by the image tool on a computer, or exported from another phone. Only verified pictures are imported.</p><label class="btn ghost">Choose pack file<input type="file" id="picpack" accept=".json,application/json" hidden></label></section>';
    var cov = picCoverage();
    h += '<section class="panel"><h2>Coverage</h2><p class="small" style="margin-top:0">Entries with a main picture on this phone. ' + MEDIA_COUNT + ' pictures stored.</p><table>' +
      cov.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + r[1] + "/" + r[2] + " (" + (r[2] ? Math.round(r[1] / r[2] * 100) : 0) + "%)</td></tr>"; }).join("") + "</table></section>";
    h += '<section class="panel"><h2>Move or clear</h2><div class="row"><button class="btn ghost" data-act="exportpics"' + (MEDIA_COUNT ? "" : " disabled") + '>Export pictures as a pack</button><button class="btn danger" data-act="clearpics"' + (MEDIA_COUNT ? "" : " disabled") + '>Delete all pictures</button></div><p class="small">Your progress backup doesn\'t include pictures; export them separately.</p></section>';
    return h;
  }
  function picResults() {
    var box = document.getElementById("picres"), q = document.getElementById("picq"); if (!box || !q) return;
    var t = norm(q.value.trim()), words = t.split(/\s+/).filter(Boolean);
    var hits = words.length ? ALL.filter(function (x) { var n = norm(x.name + " " + (x.where || "")); return words.every(function (w) { return n.indexOf(w) >= 0; }); }).slice(0, 8) : [];
    box.innerHTML = hits.map(function (x) { return '<button class="res" data-act="assignpic" data-entry="' + esc(x.id) + '"><b>' + esc(x.name) + "</b><span>" + ({ mission: "Story", garage: "Garage", weapons: "Weapons", activities: "Activities" })[x.kind] + ", " + chLabel(x.ch) + "</span></button>"; }).join("") || (words.length ? '<p class="small">No match. Try one word.</p>' : "");
  }
  function nextPic() { if (picUrl) URL.revokeObjectURL(picUrl); picUrl = ""; picQueue.shift(); }
  var GUIDE_LINKS = [["help", "Stuck? Find what to do"], ["pictures", "Pictures"], ["howto", "How to use this app"], ["protips", "Pro tips"], ["beginner", "Beginner's guide"], ["controls", "PS5 controls"], ["money", "Money management"], ["inventory", "Inventory & keeping things"], ["saving", "Saving & recovery"], ["settings", "Settings"], ["backup", "Backup & restore progress"], ["install", "Install on your phone"], ["sources", "Sources & credits"]];
  function more(sub) {
    if (!sub) {
      return '<h1>More</h1><p class="lede">Guides, settings and your progress backup.</p><nav class="menu">' + GUIDE_LINKS.map(function (g) { return '<a href="#/' + (g[0] === "help" ? "" : "more/") + g[0] + '">' + g[1] + "</a>"; }).join("") + '</nav><p class="small" style="margin-top:20px">Unofficial fan-made guide, not affiliated with Rockstar Games or Take-Two. Data last updated ' + esc(D.updated) + ". Information marked Unverified comes from a single guide or from guides that disagree.</p>";
    }
    var back = '<a class="back" href="#/more">‹ More</a>';
    var g = D.guides[sub];
    if (g) {
      var h = back + "<h1>" + esc(g.title) + "</h1>";
      if (g.rows) h += (g.note ? '<p class="lede">' + esc(g.note) + "</p>" : "") + '<div class="panel"><table>' + g.rows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table></div>";
      if (g.blocks) h += g.blocks.map(function (b) { return '<section class="panel"><h3 style="margin-top:0">' + esc(b[0]) + "</h3>" + b[1].map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</section>"; }).join("");
      return h + sources(g.src);
    }
    if (sub === "settings") {
      var opts = '<option value="auto"' + (S.set.chapter === "auto" ? " selected" : "") + ">Automatic</option>" + CHS.map(function (c) { return '<option value="' + c.n + '"' + (S.set.chapter === String(c.n) ? " selected" : "") + ">Chapter " + c.n + "</option>"; }).join("");
      return back + '<h1>Settings</h1><div class="panel"><div class="setting"><div><b>Spoiler-free mode</b><div class="small">Blurs missions and items from chapters you haven\'t reached.</div></div><button class="switch" role="switch" aria-checked="' + S.set.spoiler + '" aria-label="Spoiler-free mode" data-act="spoiler"></button></div>' +
        '<div class="setting"><div><b>Current chapter</b><div class="small">Automatic uses your story ticks.</div></div><select id="chSel" aria-label="Current chapter">' + opts + "</select></div></div>" +
        '<div class="panel"><h3 style="margin-top:0">Reset</h3><p class="small">Clears every tick and favorite on this device. Export a backup first if you might want it back.</p><button class="btn danger" data-act="reset">Reset all progress</button></div>';
    }
    if (sub === "backup") {
      return back + '<h1>Backup & restore</h1><p class="lede">Progress lives only in this browser on this device. Nothing is uploaded and no account is needed. Use a backup to move to a new phone.</p>' +
        '<section class="panel"><h3 style="margin-top:0">Export</h3><div class="row"><button class="btn" data-act="export">Download backup file</button><button class="btn ghost" data-act="copy">Copy backup code</button></div></section>' +
        '<section class="panel"><h3 style="margin-top:0">Import</h3><p class="small">Pick a backup file, or paste a backup code below. This replaces the progress on this device.</p><div class="row"><label class="btn ghost" for="impFile">Choose file</label><input type="file" id="impFile" accept=".json,application/json,text/plain" hidden></div><textarea id="impText" aria-label="Paste backup code" placeholder="Paste backup code here"></textarea><div class="row" style="margin-top:10px"><button class="btn" data-act="import">Import pasted code</button></div></section>';
    }
    if (sub === "install") {
      return back + '<h1>Install on your phone</h1><section class="panel"><h3 style="margin-top:0">iPhone (Safari)</h3><ol class="steps"><li>Open this page in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (square with an arrow).</li><li>Scroll and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Open it from the new Leonida icon.</li></ol></section>' +
        '<section class="panel"><h3 style="margin-top:0">Android (Chrome)</h3><ol class="steps"><li>Open this page in <b>Chrome</b>.</li><li>Tap <b>Install app</b> below, or the ⋮ menu › <b>Add to Home screen</b> / <b>Install app</b>.</li></ol><button class="btn" data-act="install" id="installBtn"' + (deferred ? "" : " hidden") + '>Install app</button></section>' +
        '<p class="small">After the first visit it works offline. Your ticks stay on that phone; the home-screen app and the browser tab on iPhone keep separate progress, so pick one and stick with it (or move progress with a backup).</p>';
    }
    if (sub === "pictures") return picturesPage(back);
    if (sub === "sources") {
      var keys = Object.keys(D.SOURCES);
      return back + '<h1>Sources & credits</h1><p class="lede">Every entry links its sources. Built from launch-period guides; patches can move spawns. Unverified means single source or conflicting sources.</p><div class="panel"><ul style="padding-left:18px;margin:0">' +
        keys.map(function (k) { var s = D.SOURCES[k]; return '<li style="margin:6px 0"><a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a></li>"; }).join("") + '</ul></div><p class="small">Grand Theft Auto VI is a trademark of Take-Two Interactive. This is an unofficial fan guide. External reference images remain on their original hosts and are credited on each card.</p>';
    }
    return back + '<p class="empty">Page not found.</p>';
  }

  /* ---------- router ---------- */
  var TABS = ["home", "story", "garage", "weapons", "activities", "more", "help"];
  function parse() {
    var raw = (location.hash || "#/home").slice(1);
    var q = raw.split("?"), parts = q[0].replace(/^\//, "").split("/");
    var focus = (q[1] || "").replace(/^focus=/, "");
    return { tab: TABS.indexOf(parts[0]) >= 0 ? parts[0] : "home", sub: parts[1] || "", focus: decodeURIComponent(focus) };
  }
  var lastTab = "";
  function render() {
    var r = parse(), h = "";
    if (r.focus && BY[r.focus]) {
      var it = BY[r.focus], pg = ui(r.tab === "story" ? "story" : r.tab);
      revealed[it.id] = true;
      if (r.tab !== "story") { pg.ch = "all"; pg.st = "all"; pg.cat = "all"; pg.miss = "0"; }
    }
    if (r.tab === "help") h = helpPage(r.focus);
    else if (r.tab === "home") h = home();
    else if (r.tab === "story") h = story(r.sub || (r.focus && BY[r.focus] ? BY[r.focus].ch : ""));
    else if (r.tab === "garage") h = listPage("garage", "Garage", "Unique cars, garages and how to keep them", VEH, [["vehicle", "Vehicles"], ["garage", "Garages"]]);
    else if (r.tab === "weapons") h = listPage("weapons", "Weapons", "Unique and named weapons", WEP);
    else if (r.tab === "activities") h = listPage("activities", "Activities", "Robberies, side missions, encounters and collectibles", ACT, [["robbery", "Robberies"], ["side", "Side missions"], ["encounter", "Encounters"], ["collectible", "Collectibles"], ["secret", "Secrets"]]);
    else h = more(r.sub);
    view.innerHTML = h;
    if (swipeDir) { var pc = view.querySelector(".pc-swipe .postcard"); if (pc) pc.classList.add(swipeDir > 0 ? "in-next" : "in-prev"); swipeDir = 0; }
    document.querySelectorAll(".tabbar a").forEach(function (a) { if (a.dataset.tab === (r.tab === "help" ? "more" : r.tab)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.getElementById("topSub").textContent = "Chapter " + curCh() + ": " + CHS[curCh() - 1].area;
    if (r.tab === "help" && r.focus) {
      var hel = document.getElementById("h-" + r.focus);
      if (hel) setTimeout(function () { hel.scrollIntoView({ block: "start" }); }, 30);
    } else if (r.focus) {
      var el = document.getElementById("i-" + r.focus);
      if (el) { openCard(el, true); el.classList.add("flash"); setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 30); }
    } else if (r.tab !== lastTab) { window.scrollTo(0, 0); }
    if (r.tab !== lastTab || r.sub !== lastSub) { view.classList.remove("enter"); void view.offsetWidth; view.classList.add("enter"); }
    lastTab = r.tab; lastSub = r.sub;
  }
  var lastSub;
  /* Pictures fade in once loaded instead of popping in. */
  document.addEventListener("load", function (e) { var t = e.target; if (t.tagName === "IMG") t.classList.add("ok"); }, true);
  function rerender() { var y = window.scrollY; render(); window.scrollTo(0, y); }
  window.addEventListener("hashchange", render);
  /* Swipe the chapter banner left/right to change chapter. Vertical scrolling is left alone. */
  var sw = null, swipeDir = 0;
  view.addEventListener("touchstart", function (e) {
    var box = e.target.closest && e.target.closest(".pc-swipe");
    if (!box || e.touches.length !== 1) { sw = null; return; }
    sw = { box: box, card: box.querySelector(".postcard"), x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, lock: 0 };
  }, { passive: true });
  view.addEventListener("touchmove", function (e) {
    if (!sw) return;
    var dx = e.touches[0].clientX - sw.x, dy = e.touches[0].clientY - sw.y;
    if (!sw.lock) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; sw.lock = Math.abs(dx) > Math.abs(dy) ? 1 : -1; }
    if (sw.lock < 0) return;
    var n = +sw.box.dataset.ch, edge = (dx > 0 && n === 1) || (dx < 0 && n === CHS.length);
    sw.dx = dx; sw.card.style.transition = "none";
    sw.card.style.transform = "translateX(" + (edge ? dx / 4 : dx) + "px)";
  }, { passive: true });
  view.addEventListener("touchend", function () {
    if (!sw) return;
    var s0 = sw; sw = null;
    var n = +s0.box.dataset.ch, to = s0.dx < -60 ? n + 1 : s0.dx > 60 ? n - 1 : n;
    if (s0.lock > 0 && to !== n && to >= 1 && to <= CHS.length) {
      swipeDir = to > n ? 1 : -1;
      if (navigator.vibrate) try { navigator.vibrate(8); } catch (e2) {}
      location.hash = "#/story/" + to;
    } else { s0.card.style.transition = ""; s0.card.style.transform = ""; }
  });
  view.addEventListener("touchcancel", function () { if (sw) { sw.card.style.transform = ""; sw = null; } });
  document.querySelector(".brand").addEventListener("click", function (e) {
    if (location.hash === "#/home" || location.hash === "") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });

  function openCard(cardEl, force) {
    var head = cardEl.querySelector(".head"), more = cardEl.querySelector(".more");
    var id = cardEl.dataset.id;
    if (cardEl.classList.contains("spoil")) { revealed[id] = true; cardEl.classList.remove("spoil"); if (!force) return; }
    var open = force ? true : head.getAttribute("aria-expanded") !== "true";
    head.setAttribute("aria-expanded", String(open)); more.hidden = !open;
  }

  /* ---------- events ---------- */
  view.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act],[data-f]");
    if (!t) return;
    if (t.dataset.f === "pickind") { picKind = t.dataset.v; rerender(); return; }
    if (t.dataset.f === "chapter") { S.set.chapter = t.dataset.v; S.set.welcomed = true; save(); rerender(); return; }
    if (t.dataset.f) {
      var page = parse().tab, f = ui(page);
      f[t.dataset.f] = t.dataset.v; save(); rerender(); return;
    }
    var act = t.dataset.act, cardEl = t.closest(".card"), id = cardEl && cardEl.dataset.id;
    if (act === "tick") {
      if (S.done[id]) delete S.done[id]; else S.done[id] = 1;
      save(); rerender();
      var nowDone = !!S.done[id];
      toast(nowDone ? "Ticked off" : "Unticked", function () { if (nowDone) delete S.done[id]; else S.done[id] = 1; save(); rerender(); });
    } else if (act === "fav") {
      if (S.fav[id]) delete S.fav[id]; else S.fav[id] = 1;
      save(); t.setAttribute("aria-pressed", String(!!S.fav[id]));
    } else if (act === "open") { openCard(cardEl); }
    else if (act === "pickch") {
      var pn = Number(t.dataset.ch), earlier = MISSIONS.filter(function (x) { return x.ch < pn && !S.done[x.id]; });
      S.set.chapter = String(pn); S.set.welcomed = true; save(); render(); toast("Set to Chapter " + pn);
      if (earlier.length) confirmBox("Tick Chapter" + (pn > 2 ? "s 1–" + (pn - 1) : " 1") + " missions too?", "Marks the " + earlier.length + " main missions before Chapter " + pn + " as done so your progress is right. Optional items stay unticked.", "Tick them", function () {
        earlier.forEach(function (x) { S.done[x.id] = 1; }); save(); render();
        toast(earlier.length + " missions ticked", function () { earlier.forEach(function (x) { delete S.done[x.id]; }); save(); render(); });
      });
    }
    else if (act === "ask") { openSearch(); }
    else if (act === "welcomed") { S.set.welcomed = true; save(); rerender(); }
    else if (act === "upto") {
      var m = BY[id], prev = MISSIONS.filter(function (x) { return x.idx < m.idx && !S.done[x.id]; });
      if (!prev.length) { toast("Everything before this is already ticked"); return; }
      confirmBox("Tick " + prev.length + " earlier missions?", "Marks every main mission before " + m.name + " as done. Optional items stay as they are.", "Tick them", function () {
        prev.forEach(function (x) { S.done[x.id] = 1; }); S.set.chapter = "auto"; S.set.welcomed = true; save(); rerender();
        toast(prev.length + " missions ticked", function () { prev.forEach(function (x) { delete S.done[x.id]; }); save(); rerender(); });
      });
    }
    else if (act === "webstart") { webReview = true; rerender(); var wr = document.querySelector(".webrev"); if (wr) wr.scrollIntoView({ block: "start" }); }
    else if (act === "webstop") { webReview = false; rerender(); }
    else if (act === "webmark") {
      WEB[t.dataset.entry] = t.dataset.v; saveWeb(); loadMedia().then(function () { rerender(); if (!webNext()) toast("All web pictures checked"); });
    }
    else if (act === "webreset") {
      confirmBox("Check web pictures again?", "Your choices are cleared and the web pictures are hidden until you check them.", "Start over", function () { WEB = {}; Object.keys(WEB_DEFAULT).forEach(function (k) { WEB[k] = WEB_DEFAULT[k]; }); saveWeb(); loadMedia().then(rerender); });
    }
    else if (act === "unhideall") { HIDDEN = {}; saveHidden(); loadMedia().then(function () { rerender(); toast("Hidden pictures are back"); }); }
    else if (act === "unweb") { var hid = t.dataset.pid; HIDDEN[hid] = 1; saveHidden(); loadMedia().then(function () { rerender(); toast("Picture hidden", function () { delete HIDDEN[hid]; saveHidden(); loadMedia().then(rerender); }); }); }
    else if (act === "rmpic") {
      var pid = t.dataset.pid;
      confirmBox("Remove this picture?", "It's deleted from this phone.", "Remove", function () {
        idbDo("readwrite", function (st) { return st.delete(pid); }).then(loadMedia).then(function () { rerender(); toast("Picture removed"); });
      });
    }
    else if (act === "assignpic") {
      var f = picQueue[0], ent = t.dataset.entry; if (!f) return;
      saveOwn(ent, [f], picKind).then(function () { nextPic(); rerender(); toast("Added to " + BY[ent].name); var q2 = document.getElementById("picq"); if (q2) q2.focus(); })
        .catch(function (err) { toast(err.message || "Couldn't save that picture"); });
    }
    else if (act === "skippic") { nextPic(); rerender(); }
    else if (act === "cancelpics") { while (picQueue.length) nextPic(); rerender(); }
    else if (act === "exportpics") {
      exportPack().then(function (txt) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" })); a.download = "leonida-pictures.json";
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); toast("Picture pack saved");
      }).catch(function () { toast("Couldn't export pictures"); });
    }
    else if (act === "clearpics") {
      confirmBox("Delete all pictures?", "Every picture on this phone is removed. Your ticks stay.", "Delete", function () {
        idbDo("readwrite", function (st) { return st.clear(); }).then(loadMedia).then(function () { rerender(); toast("Pictures deleted"); });
      });
    }
    else if (act === "undo") { if (undoFn) { var u = undoFn; undoFn = null; u(); document.getElementById("toast").hidden = true; } }
    else if (act === "revealch") { revealed["ch" + t.dataset.ch] = true; rerender(); }
    else if (act === "spoiler") { S.set.spoiler = !S.set.spoiler; save(); rerender(); }
    else if (act === "reset") {
      confirmBox("Reset all progress?", "This clears every tick and favorite on this device. It can't be undone unless you have a backup.", "Reset", function () { S = blank(); save(); revealed = {}; render(); toast("Progress reset"); });
    } else if (act === "export") { exportFile(); }
    else if (act === "copy") { copyCode(); }
    else if (act === "import") { importText(document.getElementById("impText").value); }
    else if (act === "install" && deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; render(); }); }
  });
  view.addEventListener("input", function (e) {
    if (e.target.id === "picq") { picResults(); return; }
    if (e.target.id !== "helpq") return;
    var v = e.target.value.trim(), list = helpMatches(v), box = document.getElementById("helplist");
    box.innerHTML = list.length ? list.map(function (hp, i) { return helpCard(hp, v && i === 0); }).join("") : '<p class="empty">No answer for that yet. Try fewer words, or search everything with the search button at the top.</p>';
  });
  view.addEventListener("change", function (e) {
    var tg = e.target;
    if (tg.dataset && tg.dataset.addpic && tg.files && tg.files.length) {
      var ent = tg.dataset.addpic, n = tg.files.length;
      saveOwn(ent, tg.files, "exact").then(function () { rerender(); var c = document.getElementById("i-" + ent); if (c) openCard(c, true); toast(n > 1 ? n + " pictures added" : "Picture added"); })
        .catch(function (err) { toast(err.message || "Couldn't save that picture"); });
      return;
    }
    if (tg.id === "picbulk" && tg.files && tg.files.length) { picQueue = picQueue.concat(Array.prototype.slice.call(tg.files)); rerender(); setTimeout(function () { var q3 = document.getElementById("picq"); if (q3) q3.focus(); }, 50); return; }
    if (tg.id === "picpack" && tg.files && tg.files[0]) {
      toast("Importing pictures…");
      tg.files[0].text().then(importPack).then(function (r) { rerender(); toast(r.ok + " pictures imported" + (r.skipped ? ", " + r.skipped + " skipped" : "")); })
        .catch(function (err) { toast(err.message || "Import failed"); });
      return;
    }
    if (e.target.id === "chSel") { S.set.chapter = e.target.value; save(); rerender(); toast("Current chapter updated"); }
    if (e.target.id === "impFile" && e.target.files[0]) {
      var r = new FileReader(); r.onload = function () { importText(String(r.result)); }; r.readAsText(e.target.files[0]);
    }
  });

  /* ---------- backup ---------- */
  function backupJSON() { return JSON.stringify({ app: "leonida-companion", v: 1, exported: new Date().toISOString(), done: S.done, fav: S.fav, set: S.set }); }
  function exportFile() {
    try {
      var blob = new Blob([backupJSON()], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "leonida-companion-backup.json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      toast("Backup file saved");
    } catch (e) { copyCode(); }
  }
  function copyCode() {
    var txt = backupJSON();
    var done = function () { toast("Backup code copied"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    function fallback() { var ta = document.getElementById("impText"); if (ta) { ta.value = txt; ta.select(); } toast("Code placed in the box: copy it from there"); }
  }
  function importText(txt) {
    var d;
    try { d = JSON.parse(String(txt).trim()); } catch (e) { toast("That isn't a valid backup"); return; }
    if (!d || d.app !== "leonida-companion" || typeof d.done !== "object") { toast("That isn't a Leonida Companion backup"); return; }
    confirmBox("Replace progress?", "Importing replaces the ticks and favorites on this device.", "Import", function () {
      var clean = function (o) { var r = {}; Object.keys(o || {}).forEach(function (k) { if (BY[k]) r[k] = 1; }); return r; };
      S.done = clean(d.done); S.fav = clean(d.fav);
      if (d.set) { S.set.spoiler = d.set.spoiler === true && !!d.set.sp2; S.set.chapter = d.set.chapter ? String(d.set.chapter) : "auto"; }
      save(); render(); toast("Progress imported");
    });
  }

  var viewer = document.getElementById("picture-viewer");
  var viewerImage = viewer.querySelector("img");
  document.addEventListener("click", function (e) {
    var button = e.target.closest(".pic-view");
    if (!button) return;
    var img = button.querySelector("img");
    if (!img.naturalWidth) return;
    viewerImage.alt = img.alt;
    viewerImage.src = img.currentSrc || img.src;
    viewer.showModal();
  });
  viewer.addEventListener("click", function (e) {
    if (e.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", function () {
    viewerImage.removeAttribute("src");
  });

  /* ---------- modal + toast ---------- */
  var modal = document.getElementById("modal"), okFn = null, lastFocus = null;
  function confirmBox(title, text, ok, fn) {
    document.getElementById("mTitle").textContent = title; document.getElementById("mText").textContent = text;
    document.getElementById("mYes").textContent = ok; okFn = fn; lastFocus = document.activeElement;
    modal.hidden = false; document.getElementById("mNo").focus();
  }
  function closeModal() { modal.hidden = true; okFn = null; if (lastFocus) lastFocus.focus(); }
  document.getElementById("mNo").addEventListener("click", closeModal);
  document.getElementById("mYes").addEventListener("click", function () { var f = okFn; closeModal(); if (f) f(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  var tt, undoFn = null, toastEl = document.getElementById("toast");
  function toast(msg, undo) {
    undoFn = undo || null;
    toastEl.innerHTML = esc(msg) + (undo ? ' <button class="undo" data-act="undo">Undo</button>' : "");
    toastEl.hidden = false; clearTimeout(tt); tt = setTimeout(function () { toastEl.hidden = true; undoFn = null; }, undo ? 4500 : 1800);
  }
  toastEl.addEventListener("click", function (e) { if (e.target.closest(".undo") && undoFn) { var u = undoFn; undoFn = null; u(); toastEl.hidden = true; } });

  /* ---------- search ---------- */
  var sbox = document.getElementById("search"), q = document.getElementById("q"), res = document.getElementById("results");
  var GUIDE_INDEX = [];
  Object.keys(D.guides).forEach(function (k) {
    var g = D.guides[k], txt = g.title + " " + (g.blocks || []).map(function (b) { return b[0] + " " + b[1].join(" "); }).join(" ") + " " + (g.rows || []).map(function (r) { return r.join(" "); }).join(" ");
    GUIDE_INDEX.push({ k: k, title: g.title, txt: txt.toLowerCase() });
  });
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'“”"]/g, ""); }
  function doSearch() {
    var term = norm(q.value.trim());
    if (term.length < 2) {
      res.innerHTML = '<p class="sub">Common problems</p>' + HELP.slice(0, 6).map(function (hp) { return helpCard(hp, false); }).join("") + '<p class="small" style="padding:6px 2px">Or search any mission, car, gun, place or tip.</p>';
      return;
    }
    var words = term.split(/\s+/);
    var hits = ALL.filter(function (x) {
      var hay = norm([x.name, x.where, x.how, x.keep, x.miss ? "missable" : "", x.status === "reported" ? "unverified" : "", "chapter " + x.ch].join(" "));
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    }).slice(0, 60);
    var hh = helpMatches(term).slice(0, 4);
    var tips = [];
    CHS.forEach(function (c) { (c.tips || []).forEach(function (t) { var n = norm(t[0]); if (words.every(function (w) { return n.indexOf(w) >= 0; })) tips.push({ c: c, t: t[0] }); }); });
    var gh = GUIDE_INDEX.filter(function (g) { return words.every(function (w) { return norm(g.txt).indexOf(w) >= 0; }); });
    var label = { mission: "Story", garage: "Garage", weapons: "Weapons", activities: "Activities" };
    var out = hits.map(function (x) {
      var sp = isSpoiler(x);
      var href = x.kind === "mission" ? "#/story/" + x.ch + "?focus=" + x.id : "#/" + x.kind + "?focus=" + x.id;
      return '<a class="res" href="' + href + '"><b>' + (sp ? "Hidden (Chapter " + x.ch + " spoiler)" : esc(x.name)) + "</b><span>" + label[x.kind] + " · " + chLabel(x.ch) + (x.miss === "hard" ? " · Missable" : "") + "</span></a>";
    }).join("") + gh.map(function (g) { return '<a class="res" href="#/more/' + g.k + '"><b>' + esc(g.title) + "</b><span>Guide</span></a>"; }).join("");
    var helpOut = hh.length ? '<p class="sub">What to do</p>' + hh.map(function (hp, i) { return helpCard(hp, i === 0); }).join("") : "";
    var tipOut = tips.length ? '<p class="sub">Tips</p>' + tips.slice(0, 6).map(function (t) { var sp = S.set.spoiler && t.c.n > curCh() && !revealed["ch" + t.c.n]; return '<a class="res" href="#/story/' + t.c.n + '"><b>' + (sp ? "Hidden (Chapter " + t.c.n + " tip)" : esc(t.t)) + "</b><span>Chapter " + t.c.n + " tip</span></a>"; }).join("") : "";
    var itemOut = out ? '<p class="sub">Missions, cars, guns and more</p>' + out : "";
    res.innerHTML = (helpOut + tipOut + itemOut) || '<p class="empty">No matches. Try fewer words, or open <a href="#/help">Stuck? Find what to do</a>.</p>';
  }
  function openSearch() { sbox.hidden = false; q.value = ""; doSearch(); setTimeout(function () { q.focus(); }, 30); }
  function closeSearch() { sbox.hidden = true; document.getElementById("openSearch").focus(); }
  document.getElementById("openSearch").addEventListener("click", openSearch);
  document.getElementById("closeSearch").addEventListener("click", closeSearch);
  q.addEventListener("input", doSearch);
  res.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a && !a.closest(".src")) { sbox.hidden = true; } });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !viewer.open) { if (!modal.hidden) closeModal(); else if (!sbox.hidden) closeSearch(); }
    if (e.key === "/" && sbox.hidden && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ---------- PWA ---------- */
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; var b = document.getElementById("installBtn"); if (b) b.hidden = false; });
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  render();
  loadMedia().then(function () { if (Object.keys(MEDIA).length) rerender(); });
})();

