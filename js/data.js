/*
  Leonida Companion — gameplay data
  ---------------------------------
  Everything the app shows lives in this file. Edit it to add discoveries.
  The app never changes this file; your ticks are stored on your device only.

  Rules for entries
  - id:     unique, lowercase, never rename once published (progress is keyed on it)
  - ch:     chapter number 1-5 (0 = any time / post-game)
  - status: "verified"  = several independent guides agree
            "reported"  = single source, sources disagree, or hedged wording  (shown as UNVERIFIED)
  - miss:   "hard" = confirmed permanently missable
            "soft" = may close / timed / hedged by sources
            omit   = can be done later
  - src:    keys from SOURCES at the bottom of this file
*/
window.LC_DATA = {
  updated: "2026-12-04",

  chapters: [
    { n: 1, title: "Just Like Paradise", area: "Leonida Keys",
      ponr: "Tourist Trap", ponrNote: "Starts a run of linked missions (Tourist Trap → Home Sweet Home → Discharge Time). Jason's house is gone afterwards and the cash you carry is lost. Move money into BuckMe Family Savings first.",
      tips: [
        ["Save to a new slot before Hey Arnold!: it's the first story choice, and there's no mission replay.", ["outputlag_miss"]],
        ["In Coming Home, buy Lucia's necklace if you want the Chapter 2 scene where you get it back.", ["a90"]],
        ["During Don Gone, take Donnie's H&L .38 from his car trunk before the car is destroyed.", ["space4"]],
        ["After Down to Earth, accept Lucia's morning invitation to meditate on the balcony.", ["keen_walk"]],
        ["Start hourglass side missions as soon as they appear; they expire.", ["outputlag_miss"]],
        ["Before Tourist Trap, spend your cash or move it into Family Savings in BuckMe. Pocket cash and the floorboard stash are lost.", ["outputlag_miss","player1_money"]]
      ],
      src: ["keen_walk", "outputlag_miss"] },
    { n: 2, title: "Paradise Lost", area: "Port Gellhorn",
      ponr: "Checking Out", ponrNote: "Needs every Chapter 2 main mission and at least $15,000. Starting it ends the chapter and removes the Starlet Motel as your home for good.",
      tips: [
        ["Your Chapter 1 guns are free at the green weapon locker in Gellhorn Outfitters, but their mods are gone.", ["retrobroker_c2"]],
        ["Before stealing a car, scan it with the WAiNK phone app. Moses only registers cars with no tracker, and your first registration with him is free.", ["gtasix_reg","outputlag_reg"]],
        ["At Moses' garage, respray first, then choose Register. Each registered car needs a free garage space.", ["outputlag_reg","gta_guide_reg"]],
        ["Rob Brooks Boatworks first: the wall map upstairs gives the safe codes for La Cascara and Kingpin Bowling too.", ["theclick_codes"]],
        ["Start and finish the Missing Persons case in this chapter.", ["outputlag_miss"]],
        ["Bank at least $15,000 before Checking Out, and collect any impounded cars first.", ["keen_walk","outputlag_miss"]]
      ],
      src: ["keen_walk", "gtabase_checkout"] },
    { n: 3, title: "Tits Ass Drug Money", area: "Vice City",
      ponr: "The Cartel Heist", ponrNote: "Closes Chapter 3. Vanessa's car and garage, two unique pistols and some magazines are lost once the chapter moves on.",
      tips: [
        ["Race Against Yago is timed: do it the moment its hourglass appears.", ["keen_walk","outputlag_miss"]],
        ["In The Missing Link, pick up Monty's 1922 from the photo room floor. Missed it? GTABase says it's later by the backyard pool stairs.", ["gtabase_monty","ofzen_ch3"]],
        ["In Safe Word, take the optional safecracking practice for Gil's Kalinga .50.", ["ofzen_ch3"]],
        ["In Bricked Up, grab the red bag at the end of the table in the first room ($3,500).", ["ofzen_ch3"]],
        ["Pay 'n' Spray registers standard-tracker cars from this chapter; Randy takes advanced trackers after the Zorrusso job.", ["gtasix_reg","alcast_sv"]],
        ["Check the Y Hotel driveway in Vice Beach for expensive cars before Chapter 4.", ["ofzen_ch3"]]
      ],
      src: ["keen_walk", "ofzen_ch3"] },
    { n: 4, title: "Vice City, Baby", area: "Vice City",
      ponr: "VCIA Takedown", ponrNote: "Finish the preparation missions first. Two timed side missions in this chapter can close early.",
      tips: [
        ["When Andrea calls about Felipe, go to the Milport bars before Power Play.", ["outputlag_miss"]],
        ["After Child's Play, drive to pick up Shayna right away; the call is likely timed.", ["keen_walk","outputlag_miss"]],
        ["Company Cars gives you the free Thompson Court Garage with two spaces.", ["games_garages"]],
        ["Finish every preparation mission before starting VCIA Takedown.", ["keen_walk"]]
      ],
      src: ["keen_walk", "outputlag_miss"] },
    { n: 5, title: "Top of the World, Ma", area: "Leonida",
      ponr: "The End of the Road", ponrNote: "The final story mission. Make a manual save before it. Free roam continues after the credits.",
      tips: [
        ["Operation Savage Glory unlocks the free NE 15th Street Garage (two spaces).", ["games_garages"]],
        ["Make a manual save before The End of the Road.", ["keen_walk"]],
        ["After the credits, free roam keeps collectibles, robberies, challenges and Strangers & Freaks open.", ["keen_walk"]]
      ],
      src: ["keen_walk"] }
  ],

  /* Where optional items sit in the Story order.
     [missionId, "during"]  = grab it inside that mission
     [missionId, "after"]   = unlocks after that mission
     Optional items with no entry here are listed just before the chapter's point of no return. */
  placement: {
    "a-balcony": ["c1-down-to-earth","after"],
    "w-donnie-38": ["c1-don-gone","during"],
    "a-new-look": ["c2-girls-trip","after"],
    "a-how-do-i-look": ["c2-girls-trip","after"],
    "a-pick-up-gun": ["c2-girls-trip","after"],
    "a-moses-cars": ["c2-moses","after"],
    "v-moses-sultan": ["c2-moses","after"],
    "g-pg-station": ["c2-daily-driver","after"],
    "a-avery-pawn": ["c2-coffee-break","after"],
    "a-kingpin": ["c2-coffee-break","after"],
    "a-halifax": ["c3-dubious-provenance","after"],
    "v-hustler": ["c3-dubious-provenance","after"],
    "a-club-scenes": ["c3-top-billing","during"],
    "w-monty-1992": ["c3-missing-link","during"],
    "w-gil-kalinga": ["c3-safe-word","during"],
    "a-boobie-bricks": ["c3-bricked-up","during"],
    "g-thompson": ["c4-company-cars","after"],
    "a-find-felipe": ["c4-lawyer-up","after"],
    "a-free-call": ["c4-childs-play","after"],
    "g-ne15": ["c5-savage-glory","after"]
  },

  /* Main story in order. type: main | optional | timed */
  missions: [
    // Chapter 1
    ["c1-prologue",1,"Prologue","Opening mission focused on Lucia. Autosave only until it ends."],
    ["c1-gone-fishing",1,"Gone Fishing","An early delivery and rescue job in the Keys."],
    ["c1-gear-up",1,"Gear Up","Buy a longarm to prepare for tougher jobs."],
    ["c1-just-a-scratch",1,"Just a Scratch","Get Jason's vehicle repaired."],
    ["c1-lab-fees",1,"Lab Fees","Collect overdue rent from a tenant."],
    ["c1-unwanted-attention",1,"Unwanted Attention","Meet Cal and head toward Hamlet."],
    ["c1-pipework",1,"Pipework","A plumbing and rent-collection job."],
    ["c1-hey-arnold",1,"Hey Arnold!","Track down a broker with Brian and Cal. First story choice: save before choosing."],
    ["c1-island-dreams",1,"Island Dreams","An introductory diving assignment."],
    ["c1-feng-shui",1,"Feng Shui","Help Cal move furniture."],
    ["c1-coming-home",1,"Coming Home","Reunite with Lucia. Buying the necklace here matters in Chapter 2."],
    ["c1-buck-me",1,"Buck Me","Set up banking. Unlocks the BuckMe app."],
    ["c1-clean-up",1,"Clean Up After Donnie","Retrieve a package from a drop."],
    ["c1-down-to-earth",1,"Down to Earth","A smuggling flight with Lucia."],
    ["c1-clear-skies",1,"Clear Skies","Join Donnie on a job."],
    ["c1-day-release",1,"Day Release","A night out with Mattia and Kat."],
    ["c1-swamped",1,"Swamped","A meeting with Brian and Lorrie."],
    ["c1-don-gone",1,"Don Gone","Investigate a disappearance. Grab Donnie's pistol from his car trunk before the car is destroyed."],
    ["c1-recalibration",1,"Recalibration","Meet Cal and prepare for the next job."],
    ["c1-tourist-trap",1,"Tourist Trap","Point of no return for Chapter 1."],
    ["c1-home-sweet-home",1,"Home Sweet Home","Follow-up after Tourist Trap."],
    ["c1-discharge-time",1,"Discharge Time","Leads into Chapter 2."],
    // Chapter 2
    ["c2-whats-in-the-bag",2,"What's in the Bag?","Opening objectives in Port Gellhorn as Lucia."],
    ["c2-ambulance-chaser",2,"Ambulance Chaser","Move an ambulance and complete a disposal task. Do it before Slam Dunk."],
    ["c2-just-moved-in",2,"Just Moved In","Settle in and run errands."],
    ["c2-girls-trip",2,"Girls' Trip","Lucia meets a new acquaintance. Unlocks Lucia's errands."],
    ["c2-moses",2,"Moses","Meet Moses. Unlocks the Slim Jim and car registration."],
    ["c2-daily-driver",2,"Daily Driver","Steal and deliver a requested car. Unlocks the Port Gellhorn Station Garage."],
    ["c2-slam-dunk",2,"Slam Dunk","Get painkillers through Dunk."],
    ["c2-breakfast-run",2,"Breakfast Run","A breakfast outing with the couple."],
    ["c2-coffee-break",2,"Coffee Break","Sets up the next stage and marks optional robbery jobs."],
    ["c2-afternoon-delight",2,"Afternoon Delight","A strip club robbery."],
    ["c2-checking-out",2,"Checking Out","Point of no return for Chapter 2. Needs $15,000."],
    // Chapter 3
    ["c3-welcome",3,"Welcome to Vice City","Arrive in Vice City."],
    ["c3-dealers-choice",3,"Dealer's Choice","A deal as Jason."],
    ["c3-meet-the-heders",3,"Meet the Heders","An outing with Brian and Lorrie."],
    ["c3-dubious-provenance",3,"Dubious Provenance","A job at an antique store. Accepting Halifax's offer gets you his watch."],
    ["c3-mami-knows-best",3,"Mami Knows Best","Lucia meets Mia."],
    ["c3-south-leonida-re",3,"South Leonida Real Estate","Lucia's work with Mia and M7."],
    ["c3-tyrone",3,"Tyrone","Meet Tyrone and look for new work."],
    ["c3-here-kitty",3,"Here, Kitty Kitty","Search for a missing person."],
    ["c3-car-service",3,"Car Service","Lucia steals a vehicle."],
    ["c3-top-billing",3,"Top Billing","Attend a performance. Optional club scenes are missable."],
    ["c3-boobie-time",3,"Boobie Time","Drive Boobie to his destinations."],
    ["c3-first-impressions",3,"First Impressions","Meet a new crew."],
    ["c3-caught-slipping",3,"Caught Slipping","Defend against a burglary."],
    ["c3-crosstown-traffic",3,"Crosstown Traffic","Surveillance and gang-related tasks."],
    ["c3-credit-check",3,"Credit Check","Visit a new base."],
    ["c3-zorrusso",3,"Steal the Zorrusso for Randy","Steal a high-end car. Unlocks Advanced Tracker registration."],
    ["c3-sinfrontera",3,"Sinfrontera National Bank","Scout the bank."],
    ["c3-security-expert",3,"Security Expert","Security preparations."],
    ["c3-ride-or-die",3,"Ride or Die","Help Dre'Quan with his latest assignment."],
    ["c3-company-property",3,"Company Property","A weapons shipment job."],
    ["c3-missing-link",3,"The Missing Link","Lucia's assignment. Pick up Monty's pistol in the photo room."],
    ["c3-safe-word",3,"Safe Word","Learn a required technique. Take the optional safe practice for a unique pistol."],
    ["c3-cooties",3,"Cooties","Help with a music video shoot."],
    ["c3-bricked-up",3,"Bricked Up","Work for Boobie. Grab the red bag in the first room for a $3,500 bonus."],
    ["c3-hidden-charges",3,"Hidden Charges","Prepare explosives for the heist."],
    ["c3-cartel-heist",3,"The Cartel Heist","Closes Chapter 3."],
    // Chapter 4
    ["c4-ocean-beach",4,"Ocean Beach","A new life in Vice City."],
    ["c4-another-life",4,"Another Life","Lucia's personal opening events."],
    ["c4-company-cars",4,"Company Cars","Meet the concierge. Unlocks Thompson Court Garage."],
    ["c4-lawyer-up",4,"Lawyer Up","Legal matters."],
    ["c4-party-hard",4,"Party Hard","Security at a celebrity event."],
    ["c4-heavy-lifting",4,"Heavy Lifting","A delivery job."],
    ["c4-photo-shoot",4,"Photo/Shoot","A promotional photoshoot."],
    ["c4-making-gainz",4,"Making Gainz","A fitness assignment as Lucia."],
    ["c4-watch-it",4,"Watch It","A job involving a nightclub owner."],
    ["c4-cash-injections",4,"Cash Injections","Lucia's job with Nate."],
    ["c4-amateur-hour",4,"Amateur Hour","Confront a director."],
    ["c4-dirty-work",4,"Dirty Work","A job and airport prep."],
    ["c4-too-much-baggage",4,"Too Much Baggage","Scout the airport as Jason."],
    ["c4-babysitting",4,"Adventures in Babysitting","Nightclub security."],
    ["c4-fresh-evidence",4,"Fresh Evidence","Steal material for Dre'Quan."],
    ["c4-power-play",4,"Power Play","Gather intelligence. May close the Find Felipe side job."],
    ["c4-childs-play",4,"Child's Play","A rescue."],
    ["c4-headliners",4,"Headliners","A launch party and performance."],
    ["c4-close-surveillance",4,"Close Surveillance","Spy-drone work as Jason."],
    ["c4-delivery-method",4,"Delivery Method","An undercover assignment."],
    ["c4-team-building",4,"Team Building","A crew job as Lucia."],
    ["c4-fully-catered",4,"Fully Catered","Steal a catering vehicle."],
    ["c4-vcia-takedown",4,"VCIA Takedown","The airport heist."],
    ["c4-sunset",4,"Sunset","Investigate the aftermath."],
    ["c4-starting-from-zero",4,"Starting From Zero","Leads into Chapter 5."],
    // Chapter 5
    ["c5-bird-in-hand",5,"Bird in the Hand","Steal a vehicle for the next operation."],
    ["c5-taking-liberties",5,"Taking Liberties","Prepare the next plan."],
    ["c5-vc-baby",5,"VC Baby","Respond to a request for help."],
    ["c5-doggie-bag",5,"Doggie Bag","Locate required contraband."],
    ["c5-savage-glory",5,"Operation Savage Glory","Recover a shipment. Unlocks NE 15th Street Garage."],
    ["c5-protective-custody",5,"Protective Custody","The final sequence before the ending."],
    ["c5-end-of-the-road",5,"The End of the Road","The final story mission."]
  ],

  /* Garage: vehicles and garages */
  vehicles: [
    { id:"v-ue-enduro", ch:1, cat:"vehicle", name:"Dinka Enduro & Crest Kayak (Ultimate Edition)", where:"Enduro under Jason's house; kayak by the water.", how:"Ultimate Edition bonus. Use them during Chapter 1.", keep:"In-game text says they are for Chapter 1 only.", miss:"hard", status:"verified", src:["outputlag_miss"] },
    { id:"v-ganado-retro", ch:1, cat:"vehicle", name:"Ganado Retro Build (Ultimate Edition)", where:"Coastal Auto Care, Key Lento, under Pro Builds.", how:"Apply it free during Chapter 1.", keep:"The Ganado and its upgrades can't be kept past Chapter 1.", miss:"hard", status:"verified", src:["outputlag_miss"] },
    { id:"v-moses-sultan", ch:2, cat:"vehicle", name:"Moses' Sultan", where:"Moses' auto shop, Port Gellhorn.", how:"Deliver every car in Steal Vehicles for Moses, then do Collect Moses' Gift.", keep:"Reward vehicle. Moses' jobs continue after Chapter 2.", status:"verified", src:["ppyx_moses_gift","showgamer_ch2"] },
    { id:"v-firebug", ch:2, cat:"vehicle", name:"Vapid Firebug Dominator", where:"Outside La Cascara Motel on the beach, west Port Gellhorn (Kolt & Associates site), east side.", how:"Locked: use the Slim Jim. Supercharger and built-in nitrous.", keep:"Register for $2,950.", status:"verified", src:["metaforge_sv","redbull_cars"] },
    { id:"v-tj-caracara", ch:2, cat:"vehicle", name:"Vapid Truth & Justice Caracara", where:"East side of June Warehouse, off US-9 and Glenwood Ave, Port Gellhorn.", how:"Kolt & Associates illegal operation.", keep:"Register for $5,550.", status:"verified", src:["metaforge_sv"] },
    { id:"v-smuggler-caracara", ch:2, cat:"vehicle", name:"Vapid Smuggler Caracara", where:"East side of Brooks Boatworks fishery, north Port Gellhorn.", how:"Kolt & Associates illegal operation.", keep:"Register for $5,550.", status:"verified", src:["metaforge_sv","theclick_ops"] },
    { id:"v-cheater-rebel", ch:2, cat:"vehicle", name:"Karin Busted Cheater Rebel", where:"Front yard of a mobile home off Ignatius Rd, west Port Gellhorn.", how:"Appears only after several visits. Locked.", keep:"Register for $6,750.", status:"verified", src:["metaforge_sv"] },
    { id:"v-circles-youga", ch:2, cat:"vehicle", name:"Bravado Circles of Hell Youga", where:"Outside the Circles of Hell house on Gellhorn Ave, north Port Gellhorn.", how:"Unlocked; just take it.", keep:"Register for $3,200.", status:"verified", src:["metaforge_sv"] },
    { id:"v-ghost-cruiser", ch:2, cat:"vehicle", name:"Walter Ghost Cruiser (bicycle)", where:"Roadside memorial on I-404, south Port Gellhorn.", how:"Painted white as part of a memorial.", keep:"", status:"verified", src:["metaforge_sv","gtabase_sv"] },
    { id:"v-love-buggy", ch:2, cat:"vehicle", name:"Mer-Can Love Buggy Outlaw", where:"Inside a garage in Port Gellhorn (exact garage not confirmed).", how:"Custom livery.", keep:"", status:"reported", src:["gtabase_sv"] },
    { id:"v-squalo", ch:2, cat:"vehicle", name:"Shitzu Shining Sea Squalo (boat)", where:"A Kolt & Associates dock in Port Gellhorn.", how:"Patriotic livery Squalo variant.", keep:"", status:"verified", src:["gtabase_squalo","gtabase_sv"] },
    { id:"v-dominator-buggy", ch:2, cat:"vehicle", name:"'67 Dominator Buggy + Paradise Garage (Ultimate Edition)", where:"Paradise Garage, Watson Bay.", how:"Visit the Thrillbilly Mud Club with Wyman, then take the Exploration task to Paradise Garage.", keep:"Start the chain in Chapter 2; the task may vanish from the map afterwards.", miss:"soft", status:"reported", src:["outputlag_miss","screenrant_ch2"] },
    { id:"v-impound", ch:2, cat:"vehicle", name:"Collect impounded cars", where:"Port Gellhorn impound.", how:"Pick them up before Checking Out.", keep:"Port Gellhorn is a police search area early in Chapter 3.", miss:"soft", status:"verified", src:["outputlag_miss","screenrant_ch2"] },
    { id:"v-containers", ch:2, cat:"vehicle", name:"Container cars: Blue Drake Penumbra & Wyman Kit Car", where:"Penumbra: container at Gellhorn Raceway. Kit Car: west edge of Wild Hog Point near the seahorse pools.", how:"Open with the Cut-Off Tool. When the tool unlocks is not confirmed.", keep:"", status:"reported", src:["sportskeeda_cont"] },
    { id:"v-growler", ch:3, cat:"vehicle", name:"Vanessa's Pink Pfister Growler + free garage", where:"Guides disagree: a Rockridge lockup (GTABase), near Aline's Thrift Store in La Perle, or Del Rio Boulevard Garage.", how:"Solve the Bayside apartment laptop puzzle, then enter the code from the Unknown contact's messages at the garage.", keep:"Register it free. Lost when Chapter 3 ends.", miss:"hard", status:"reported", src:["gtabase_growler","ofzen_ch3","playday_ch3"] },
    { id:"v-hustler", ch:3, cat:"vehicle", name:"'32 Hustler (Dubious Provenance)", where:"Storage container in Dubious Provenance Part 3.", how:"Accept Halifax's offer and trust him at the motel in Part 2.", keep:"Before Chapter 3 ends.", miss:"hard", status:"reported", src:["ofzen_ch3"] },
    { id:"v-yhotel", ch:3, cat:"vehicle", name:"Y Hotel driveway cars", where:"Y Hotel, Vice Beach.", how:"Several cars worth over $10,000; some are on Randy's Wish List.", keep:"Before the Chapter 4 move-in.", miss:"hard", status:"verified", src:["ofzen_ch3","beatcop_ch3"] },
    { id:"v-lovefist", ch:0, cat:"vehicle", name:"Love Fist Youga", where:"A hangar at Vice City International Airport.", how:"'74 Bravado Youga with a nod to GTA Vice City's band.", keep:"", status:"reported", src:["allthings_lovefist"] },
    // Garages
    { id:"g-pg-station", ch:2, cat:"garage", name:"Port Gellhorn Station Garage (1 car)", where:"North of Moses' auto shop, west of Delights.", how:"Free after Daily Driver.", keep:"", status:"verified", src:["games_garages","beebom_garages"] },
    { id:"g-mitchell", ch:2, cat:"garage", name:"Mitchell Auto Center", where:"Central Kelly County, east of Port Gellhorn.", how:"Buy in the Vice City Real Estate app. Sources list $4,000 or $5,000.", keep:"", status:"reported", src:["beebom_garages","meowdb_garages"] },
    { id:"g-paradise", ch:2, cat:"garage", name:"Paradise Garage (Ultimate Edition)", where:"Watson Bay.", how:"From Wyman's Mud Club chain, with the Dominator Buggy inside.", keep:"", status:"reported", src:["meowdb_garages"] },
    { id:"g-shore-court", ch:3, cat:"garage", name:"Shore Court Garage (pre-order bonus)", where:"Shore Drive, Ocean Beach.", how:"Vintage Vice City Pack; comes with the '55 Vapid Stanier. Holds 1 car.", keep:"", status:"verified", src:["gtabase_shore","beebom_garages"] },
    { id:"g-thompson", ch:4, cat:"garage", name:"Thompson Court Garage (2 cars)", where:"Ocean Beach, Vice Beach.", how:"Free after Company Cars.", keep:"", status:"verified", src:["games_garages","beebom_garages"] },
    { id:"g-ne15", ch:5, cat:"garage", name:"NE 15th Street Garage (2 cars)", where:"Stockyard, Vice City.", how:"Free after Operation Savage Glory.", keep:"", status:"verified", src:["games_garages"] }
  ],

  weapons: [
    { id:"w-donnie-38", ch:1, name:"Donnie's H&L .38", where:"Trunk of Donnie's red car.", how:"Take it during Don Gone before the car is destroyed.", miss:"hard", status:"verified", src:["space4"] },
    { id:"w-marabunta", ch:1, name:"Hobo “Marabunta Grande”", where:"Hamlet Storage, Hamlet.", how:"Open gun case.", status:"verified", src:["space4"] },
    { id:"w-gutterball", ch:2, name:"Gutterball Moreland 850", where:"Kingpin Bowling, south Port Gellhorn: gun case on the lit pool table.", how:"Hit Kingpin Bowling. Can't be modified.", status:"verified", src:["space4","a90"] },
    { id:"w-scrapper", ch:2, name:"Scrapper VF5C", where:"La Cascara Motel, west Port Gellhorn: guarded top-floor room.", how:"Kolt & Associates operation.", status:"verified", src:["space4","redbull_cars"] },
    { id:"w-vatra-kolt", ch:2, name:"Vatra “Kolt & Associates”", where:"June Warehouse, west of Delights: gun case on the workbench.", how:"Kolt & Associates operation.", status:"verified", src:["space4"] },
    { id:"w-kolt-556", ch:2, name:"Kolt & Associates 556", where:"Kolt Stash House, north Port Gellhorn east of Brooks Boatworks.", how:"Key valuable. Vicki gives the lead.", status:"reported", src:["theclick_ops"] },
    { id:"w-clunker-556", ch:2, name:"Clunker 556", where:"Brooks Boatworks, north Port Gellhorn.", how:"Key valuable alongside two safes.", status:"reported", src:["theclick_ops"] },
    { id:"w-nachtdurst", ch:2, name:"Darknite Drifter", where:"Gellhorn Outfitters, Port Gellhorn (sold only there).", how:"Store purchase, $2,420. Some guides list it as Drifter “Nachtdurst”.", status:"verified", src:["gtabase_darknite","space4"] },
    { id:"w-bronto", ch:2, name:"Buntosaurus Bat", where:"Dino Golf off SR-32, Frogswater: batting cages on the right.", how:"Free-roam pickup. Can't be modified. Some guides spell it Brontasaurus.", status:"verified", src:["gtabase_bronto","space4"] },
    { id:"w-final-chapter", ch:2, name:"KVGA-12 “Final Chapter”", where:"Ambrosia, inside the search area of Moses' Western Nightblade job.", how:"Pick it up during that job.", status:"reported", src:["space4"] },
    { id:"w-monty-1992", ch:3, name:"Monty's 1922", where:"Photo room floor during The Missing Link.", how:"Pick it up during the mission. If you miss it, GTABase says it's later in the backyard by the pool stairs.", status:"verified", src:["gtabase_monty","ofzen_ch3"] },
    { id:"w-gil-kalinga", ch:3, name:"Gil's Kalinga .50", where:"Safe at Raul's compound (Safe Word).", how:"Take the optional safecracking practice.", miss:"hard", status:"reported", src:["ofzen_ch3"] },
    { id:"w-sm69-bret", ch:3, name:"Killtelligence SM-69 (Bret's hunting rifle)", where:"Lummox County.", how:"Do Bret's short mission as Jason. Unlocks hunting.", miss:"soft", status:"reported", src:["ofzen_ch3"] },
    { id:"w-gullet-vf5", ch:3, name:"VF5 SMG, Akulus revolver & SM-69 (Gullet Marsh)", where:"Crab lab boathouse and the wooden hut east of it, Gullet Marsh, Pelican Valley.", how:"Free roam: three unique variants close together.", status:"verified", src:["space4"] },
    { id:"w-akulus-kingfishers", ch:3, name:"Akulus “Kingfishers”", where:"Kingfishers' Sunrise RV Park trailer.", how:"During the raid on the illegal operation.", status:"verified", src:["space4"] },
    { id:"w-lowpoint-nipper", ch:3, name:"Low Point Nipper .38", where:"Flat roof by the payday loan shop, Little Cuba.", how:"On a round metal vent; play as Lucia.", status:"verified", src:["space4"] },
    { id:"w-pete-kz59", ch:4, name:"Pete's KZ-59", where:"Pilot Pete's hangar, Sundown Private Airfield, Leonard County.", how:"Table behind the red door, next to a safe.", status:"verified", src:["space4"] },
    { id:"w-furry-dw9", ch:0, name:"Furry DW-9", where:"Furverts' garage, northern Starfish Island.", how:"Gun case on the workbench after rescuing Chase.", status:"verified", src:["space4"] },
    { id:"w-iron-oak", ch:0, name:"Iron & Oak WCR-1 and DW-9 “Blende”", where:"Iron & Oak store, Stockyard, Vice City.", how:"Store purchases. Can't be modified.", status:"verified", src:["space4"] },
    { id:"w-little-cuba-hind", ch:0, name:"Little Cuba Hind", where:"Martez Empeños, Little Cuba.", how:"Store purchase.", status:"verified", src:["space4"] },
    { id:"w-cockroach", ch:0, name:"Cockroach Xtreme 556", where:"Garage in the Sunrise Motel courtyard, Tequesta.", how:"Behind a stack of toilet paper.", status:"verified", src:["space4"] },
    { id:"w-black-eagle", ch:0, name:"Black Eagle Import M306 TMR", where:"Black Eagle warehouse next to Ammu-Nation, Balsero.", how:"Behind the crates inside.", status:"verified", src:["space4"] }
  ],

  /* Activities. cat: robbery | side | encounter | collectible | secret */
  activities: [
    // Chapter 1
    { id:"a-balcony", ch:1, cat:"encounter", name:"Lucia's balcony meditation", where:"Jason's house.", how:"After Down to Earth, accept Lucia's invitation in the morning.", miss:"hard", status:"verified", src:["keen_walk","outputlag_miss"] },
    { id:"a-shirley-rum", ch:1, cat:"side", name:"Get Shirley's Rum", where:"Neighbour Shirley; parrot cages behind the liquor store.", how:"About $1,300 in loot.", miss:"hard", status:"verified", src:["keen_walk","outputlag_miss"] },
    { id:"a-shirley-scooter", ch:1, cat:"side", name:"Steal the Scooter", where:"Shirley's second errand.", how:"Do it before Tourist Trap.", miss:"hard", status:"verified", src:["keen_walk","outputlag_miss"] },
    { id:"a-c1-cash", ch:1, cat:"encounter", name:"Spend or bank your Chapter 1 cash", where:"Includes Jason's floorboard stash.", how:"Pocket cash and checking are lost; Family Savings survives.", miss:"hard", status:"verified", src:["outputlag_miss","player1_money"] },
    // Chapter 2
    { id:"a-wyman-dominator", ch:2, cat:"encounter", name:"Help Wyman with his Dominator", where:"Starlet Motel parking lot.", how:"As Jason, rev the engine while Wyman pours racing fuel.", miss:"hard", status:"verified", src:["a90","screenrant_ch2"] },
    { id:"a-necklace", ch:2, cat:"encounter", name:"Get Lucia's necklace back", where:"Starlet Motel reception (Linda).", how:"Behind on Payments: $900 base plus fees. Only if Jason bought it in Chapter 1.", miss:"hard", status:"verified", src:["a90","screenrant_ch2"] },
    { id:"a-new-look", ch:2, cat:"encounter", name:"New Look", where:"Pearl House Hair Salon, south Port Gellhorn.", how:"Change Lucia's hair, hair colour or makeup.", miss:"hard", status:"verified", src:["a90"] },
    { id:"a-how-do-i-look", ch:2, cat:"encounter", name:"How Do I Look?", where:"Bargain World, Port Gellhorn.", how:"Buy a top and bottoms, then show Jason.", miss:"hard", status:"verified", src:["a90"] },
    { id:"a-pick-up-gun", ch:2, cat:"encounter", name:"Pick Up a Gun", where:"Gellhorn Outfitters.", how:"Buy a gun or take one free from the green weapon locker.", miss:"hard", status:"verified", src:["a90","screenrant_ch2"] },
    { id:"a-missing-persons", ch:2, cat:"side", name:"Missing Persons case", where:"Posters at Starlet Motel, then the warehouse opposite Moses' garage.", how:"Finish it in Chapter 2. Starting it in Chapter 3 is reported to soft-lock the game.", miss:"soft", status:"verified", src:["outputlag_miss","keen_side"] },
    { id:"a-kyle", ch:2, cat:"side", name:"Check Out McKittrick Farm (Kyle)", where:"Pilot Wanted flyer by the motel office.", how:"Keep a spare save: if Kyle dies or the plane crashes, follow-ups can stall.", status:"reported", src:["a90","keen_side"] },
    { id:"a-thrillbillies", ch:2, cat:"side", name:"Thrillbillies (Billy, Mud Club)", where:"Thrillbilly Mud Club.", how:"Optional Chapter 2 mission; Billy's follow-up is Twist Wrist, Smash, Grab.", status:"verified", src:["keen_walk"] },
    { id:"a-veteran-hunted", ch:2, cat:"side", name:"Veteran Hunted (Bret)", where:"Meet Bret as Jason.", how:"Optional Chapter 2 mission.", status:"verified", src:["keen_walk"] },
    { id:"a-moses-cars", ch:2, cat:"side", name:"Steal Vehicles for Moses", where:"Moses' garage, Port Gellhorn.", how:"Deliver every requested car to unlock Collect Moses' Gift.", status:"verified", src:["ppyx_moses_gift"] },
    { id:"a-avery-pawn", ch:2, cat:"robbery", name:"Hit Avery Pawn", where:"Port Gellhorn.", how:"Optional robbery marked after Coffee Break.", status:"verified", src:["screenrant_ch2","ppyx_kingpin"] },
    { id:"a-kingpin", ch:2, cat:"robbery", name:"Hit Kingpin Bowling", where:"South Port Gellhorn.", how:"Strangers & Freaks robbery. Safe code reported as 0300.", status:"verified", src:["gtabase_kingpin","theclick_codes"] },
    { id:"a-kolt-ops", ch:2, cat:"robbery", name:"Kolt & Associates operations (5 sites)", where:"Kingpin Bowling, June Warehouse, La Cascara Motel, Brooks Boatworks, Stash House.", how:"Unique guns and cars inside. Cash and drugs reset; the sites stay on the map later.", status:"verified", src:["thegameswiki_ops","theclick_ops"] },
    { id:"a-weed-front", ch:2, cat:"robbery", name:"Backroom Weed Front", where:"Back room of Pearl House Hair Salon.", how:"Low-security operation: cash and weed.", status:"verified", src:["thegameswiki_ops"] },
    { id:"a-pg-safe-codes", ch:2, cat:"secret", name:"Port Gellhorn safe codes", where:"Wall map upstairs in the building east of the Brooks Boatworks warehouse.", how:"Brooks Boatworks 6823 · La Cascara 6969 · Kingpin 0300.", status:"reported", src:["theclick_codes","thegameswiki_codes"] },
    { id:"a-cowboy-hat", ch:2, cat:"secret", name:"Genuine Cowboy Hat", where:"Yard sale, south Port Gellhorn: on the sofa on a guitar case.", how:"$35. A nod to Arthur Morgan. Reported to appear only in Chapter 2 as Lucia.", miss:"soft", status:"reported", src:["ayther_hat","gameover_hat"] },
    { id:"a-ufo", ch:2, cat:"secret", name:"Alien Dreams (UFO)", where:"Abandoned car with flashing lights on quiet roads near Port Gellhorn at night.", how:"Chapter 2 or later. Sources disagree on which side of town.", status:"reported", src:["keen_side"] },
    { id:"a-motel-cards", ch:2, cat:"collectible", name:"Starlet Motel cards (Vicki, Victor Maravilla, Bryson Powers)", where:"Office bathroom floor, kitchen fridge, laundry washer.", how:"Other spawns exist elsewhere, but the motel copies don't return.", miss:"soft", status:"verified", src:["a90","screenrant_ch2"] },
    { id:"a-motel-books", ch:2, cat:"collectible", name:"Starlet Motel books (2)", where:"Help Me Help You Help Me at reception; Children of Wizard Wang in the cafeteria.", how:"Alternate spawns reported elsewhere.", miss:"soft", status:"verified", src:["a90","screenrant_ch2"] },
    // Chapter 3
    { id:"a-yago-race", ch:3, cat:"side", name:"Race Against Yago (timed)", where:"Hourglass marker on the map.", how:"Do it as soon as it appears. Reward $3,800 and Brother to Brother.", miss:"hard", status:"verified", src:["keen_walk","outputlag_miss","ofzen_ch3"] },
    { id:"a-halifax", ch:3, cat:"side", name:"Dubious Provenance Parts 2 & 3", where:"Evelyn Andrews Antiques, Capri.", how:"Accept Halifax's offer (his watch) and trust him. Part 3 container holds cash, jewelry and a car.", miss:"hard", status:"reported", src:["ofzen_ch3"] },
    { id:"a-boobie-bricks", ch:3, cat:"encounter", name:"Boobie's Bricks bonus", where:"Bricked Up, first room.", how:"Pick up the red bag near the end of the table: $3,500.", miss:"hard", status:"reported", src:["ofzen_ch3"] },
    { id:"a-club-scenes", ch:3, cat:"encounter", name:"Club performance + VIP conversation", where:"The club in Top Billing.", how:"Turn up the bass dial, then listen in from the ground-floor VIP booth.", miss:"hard", status:"reported", src:["ofzen_ch3"] },
    { id:"a-bayside-mags", ch:3, cat:"collectible", name:"Bayside apartment magazines (2)", where:"Passion B.C. by the bathtub; Two Pricks in the Bush on the living-room table.", how:"Before Chapter 3 ends.", miss:"hard", status:"verified", src:["ofzen_ch3","beatcop_ch3"] },
    // Chapter 4
    { id:"a-find-felipe", ch:4, cat:"side", name:"Bad Driver! (Find Felipe)", where:"Milport bars.", how:"Answer Andrea's tip before Party Hard; ask around the bars.", miss:"soft", status:"reported", src:["outputlag_miss"] },
    { id:"a-free-call", ch:4, cat:"side", name:"This Is a Free Call From… (Pick Up Shayna)", where:"Lucia's call after Child's Play.", how:"Drive over right away; likely timed. GTABase lists it as a missable that can appear in Chapter 3 or 4.", miss:"soft", status:"verified", src:["gtabase_shayna","keen_walk","outputlag_miss"] },
    { id:"a-money-is", ch:4, cat:"robbery", name:"That's Where The Money Is…", where:"Chapter 4.", how:"Unlocks larger bank vault robberies.", status:"verified", src:["keen_walk"] },
    // Any time
    { id:"a-gang-ops", ch:0, cat:"robbery", name:"Gang Operations (39 for 100%)", where:"Across Leonida.", how:"Each holds key valuables: safes, unique guns, standout cars or watches.", status:"verified", src:["powerpyx100","thegameswiki_ops"] },
    { id:"a-bank-jobs", ch:0, cat:"robbery", name:"Bank Jobs (22) & Vaults (8)", where:"Across Leonida.", how:"Needed for 100% completion.", status:"verified", src:["powerpyx100"] },
    { id:"a-card-sets", ch:0, cat:"collectible", name:"Collectible card sets (15 of 18 for 100%)", where:"Across Leonida.", how:"", status:"verified", src:["powerpyx100"] },
    { id:"a-mags", ch:0, cat:"collectible", name:"Magazines, books & comics (30 of 34)", where:"Across Leonida.", how:"27 magazines plus 7 book swaps.", status:"verified", src:["powerpyx100"] },
    { id:"a-underwater", ch:0, cat:"collectible", name:"Underwater discoveries (33)", where:"Across Leonida.", how:"", status:"verified", src:["powerpyx100"] },
    { id:"a-meditation", ch:0, cat:"collectible", name:"Meditation spots (15 of 18)", where:"Across Leonida.", how:"", status:"verified", src:["powerpyx100"] },
    { id:"a-flamingos", ch:0, cat:"collectible", name:"Cocaine Flamingos (100 of 125)", where:"Across Leonida.", how:"Destroy them.", status:"verified", src:["powerpyx100"] },
    { id:"a-hoops", ch:0, cat:"collectible", name:"Basketball hoops (90 of 100)", where:"Across Leonida.", how:"", status:"verified", src:["powerpyx100"] },
    { id:"a-bret-decks", ch:0, cat:"side", name:"Bret's Target Decks (15)", where:"Bret's questline.", how:"", status:"verified", src:["powerpyx100"] },
    { id:"a-minigolf", ch:0, cat:"side", name:"Mini golf (2 of 3 courses)", where:"King Gator, Frontier and Dino Golf.", how:"", status:"verified", src:["powerpyx100","ppyx_golf"] }
  ],

  /* "Stuck?" help. Plain answers people search for. steps = what to do, in order. */
  help: [
    { id:"h-next-mission", q:"I can't find my next mission", k:"no missions map marker where go next explore leonida story index objective", steps:[
      "Open the map (touch pad), press D-pad right for the Index, then open the pink Story book. It lists every mission you can start.",
      "Pick one and press X to set a waypoint.",
      "The map may use a different name: “Fix Your Car” is Just a Scratch, “Go See Cal” is Unwanted Attention, “Lucia's Release” is Coming Home, “Talk to Lucia” is Recalibration.",
      "“Explore Leonida” means nothing is ready yet. Check your phone for calls and texts, switch character, or let some in-game time pass.",
      "Some missions only start for the right character, in the right place, or once you have enough money."
    ], status:"verified", src:["dtgre_ch1"] },
    { id:"h-stalled", q:"A mission won't start or the story is stuck", k:"stuck bug softlock broken won't progress glitch frozen not starting", steps:[
      "Update the game first. The November 30 update (PS5 01.003.000) fixed story blockers in every chapter.",
      "Fully close and relaunch the game.",
      "Save to a NEW slot before trying anything else, so you can't make it worse.",
      "Still stuck? Report it at support.rockstargames.com. Don't delete saves or reset the console unless your saves are backed up."
    ], status:"verified", src:["keengamer_tu","dtgre_ch1","droidguy_stuck"] },
    { id:"h-checking-out", q:"Checking Out won't start (Chapter 2)", k:"chapter 2 can't leave port gellhorn 15000 15k vice city move", steps:[
      "Finish every Chapter 2 main mission.",
      "Have at least $15,000. Robberies and gang operations around Port Gellhorn are the quickest way.",
      "Before starting it, save to a new slot and do the Chapter 2 missables."
    ], ch:2, status:"verified", src:["gtabase_checkout","a90"] },
    { id:"h-jason-grey", q:"Jason is greyed out after Missing Persons", k:"can't switch jason lucia stuck grey gray missing persons soft lock", steps:[
      "This is a known bug when the Missing Persons case is done in Chapter 3.",
      "If you have a manual save from before you started it, load that.",
      "Install the latest update and relaunch.",
      "There's no confirmed fix yet for saves already stuck. Report it to Rockstar Support.",
      "To avoid it, finish Missing Persons during Chapter 2."
    ], ch:3, status:"verified", src:["dtgre_mp","outputlag_miss"] },
    { id:"h-raul", q:"Stuck on Raul's Plan (Chapter 4)", k:"raul plan no call softlock valentina lawyer chapter 4", steps:[
      "Finish Yasmani's quest, including paying him for robbery tips.",
      "Clear all of Lucia's phone notifications, and make sure Jason and Lucia aren't hanging out.",
      "As Lucia, save manually in the Vice City hotel room.",
      "Fully restart the console, load that save, and leave the room as Lucia alone.",
      "If it works, Valentina calls. Do her mission and pay the lawyer's fee; Raul should call after."
    ], ch:4, status:"reported", src:["beebom_raul"] },
    { id:"h-twice", q:"A mission shows up twice (Catering Truck)", k:"duplicate double twice catering truck", steps:["Restart the game. Rockstar's patch notes list this as the workaround."], ch:4, status:"verified", src:["tweaktown_tu"] },
    { id:"h-save", q:"How do I save?", k:"save game slot autosave load lost progress", steps:[
      "Pause (Options) › Game › Save Game, then pick a slot. There are 15 manual slots.",
      "You can't save during a mission.",
      "Loading an older save can overwrite your autosave, so save your current game first."
    ], status:"verified", src:["mobal_save","gamerfuzion_save"] },
    { id:"h-car-gone", q:"My car disappeared", k:"car gone vanished lost vehicle missing garage impound", steps:[
      "A car you haven't registered can vanish, even from a garage. Register the ones you want to keep.",
      "Each registered car needs a free garage space.",
      "Check the impound. After Chapter 2, Port Gellhorn is a police search area for a while."
    ], status:"verified", src:["outputlag_reg","outputlag_miss"] },
    { id:"h-register", q:"I can't register a car", k:"register keep car tracker moses pay n spray randy wainK", steps:[
      "Scan the car with the WAiNK phone app to see its tracker.",
      "No tracker: Moses (from Chapter 2). Standard tracker: Pay 'n' Spray (from Chapter 3). Advanced tracker: Randy (after his Chapter 3 Zorrusso job).",
      "You need a free garage space first."
    ], status:"verified", src:["gtasix_reg","outputlag_reg"] },
    { id:"h-money-gone", q:"My money disappeared", k:"lost money cash died busted arrested bank buckme family savings", steps:[
      "Pocket cash is lost when you die or get arrested. Deposit it at ATMs into BuckMe.",
      "Chapter 1 cash and checking don't carry into Chapter 2; only Family Savings does.",
      "Family Savings is safe but can't be withdrawn."
    ], status:"verified", src:["player1_money","gamerblurb_buck"] },
    { id:"h-old-guns", q:"Where did my guns go? (Chapter 2)", k:"weapons gone guns missing locker gellhorn outfitters", steps:[
      "Go to Gellhorn Outfitters in Port Gellhorn and open the green weapon locker: your Chapter 1 guns are free there.",
      "Chapter 1 attachments and mods are gone."
    ], ch:2, status:"verified", src:["retrobroker_c2","a90"] },
    { id:"h-unique-gun", q:"How do I get a unique weapon back?", k:"unique weapon lost re-equip locker", steps:["Once collected, unique weapons can be taken out again at any weapon locker."], status:"verified", src:["space4"] },
    { id:"h-timed", q:"A side mission disappeared", k:"timed hourglass expired gone side mission vanished", steps:[
      "Missions with an hourglass icon are timed. Once they expire, they're gone.",
      "Start them as soon as they appear (for example Race Against Yago in Chapter 3)."
    ], status:"verified", src:["outputlag_miss","keen_walk"] },
    { id:"h-safe", q:"How do I open a safe?", k:"safe code combination crack open vault", steps:[
      "Look around the building first: codes are often on notes, maps or screens.",
      "Port Gellhorn codes are in the Activities tab under “Port Gellhorn safe codes”."
    ], status:"verified", src:["theclick_codes","thegameswiki_ops"] },
    { id:"h-switch", q:"How do I switch between Jason and Lucia?", k:"switch character jason lucia swap", steps:["Hold D-pad right and press R1 when the story allows it. Some story moments lock you to one character."], status:"reported", src:["thegameswiki_controls"] },
    { id:"h-money-fast", q:"I need money fast", k:"money cash earn rich quick", steps:[
      "Rob gang operations: they hold cash, safes and valuables.",
      "Do the optional robberies your contacts mark on the map.",
      "Avoid dying with cash on you: bank it first."
    ], status:"verified", src:["thegameswiki_ops","keen_walk"] },
    { id:"h-kyle", q:"Kyle's farm missions stopped", k:"kyle mckittrick farm pilot plane crash died", steps:["Reported: if Kyle dies or the plane crashes, follow-ups can stall. Load a save from before it."], ch:2, status:"reported", src:["a90"] },
    { id:"h-app", q:"How do I use this app?", k:"app help chapter tick progress backup spoiler", steps:[
      "Home › Playing chapter: set where you are.",
      "Story: tick missions; “I'm up to here” ticks everything before one.",
      "Red “Missable” items must be done before the chapter ends.",
      "Progress stays on this phone. More › Backup moves it."
    ], status:"verified", src:[] }
  ],

  /* Reference pages in More. Each block: [heading, [paragraphs or bullet strings]] */
  guides: {
    howto: { title:"How to use this app", src:[], blocks:[
      ["1. Tell it where you are", ["Home › “Where are you in the story?” picks your chapter. In Story, open any mission and tap “I'm up to here” to tick everything before it in one go."]],
      ["2. Follow the Story tab", ["Missions are in order. The orange “Next up” badge marks your next one. Each chapter starts with its tips and its point of no return."]],
      ["3. Clear the red badges before a finale", ["“Missable” is confirmed lost when the chapter ends. “May close” is timed, or sources hedge. “Unverified” means one guide only or guides disagree, so double-check in game."]],
      ["4. Tick and star", ["Tap the box to tick something off (Undo appears for a few seconds). Tap the star to keep a short list under Favorites."]],
      ["5. Your progress stays on this phone", ["No account. Use More › Backup to move it to a new phone."]]
    ]},
    protips: { title:"Pro tips", src:["gtasix_reg","outputlag_reg","egamers_buck","gamerblurb_buck","metaforge_save","space4","thegameswiki_ops","pcgamer_slimjim","keen_walk","outputlag_miss"], blocks:[
      ["Saving", ["Keep one manual save per chapter right before its point of no return. There are 15 manual slots.", "Loading an older save can overwrite your autosave, so save your current game to a new slot first.", "You can't save during a mission."]],
      ["Money", ["Deposit pocket cash at ATMs before risky jobs; death costs you everything in your pocket.", "Family Savings can't be withdrawn or lost; use it for money you're protecting, not spending money."]],
      ["Cars", ["Scan with WAiNK before stealing: it shows tracker type, value and registration cost.", "A Slim Jim opens locked cars quietly and pops the trunk without the alarm; trunks can hold guns, drugs or cash.", "An unregistered car can vanish even from a garage."]],
      ["Robberies", ["Gang operations hold key valuables: safes, unique guns, standout cars or watches.", "Look for notes, maps and screens for safe codes before reaching for explosives.", "Cash and drugs reset after a while; the unique items don't come back."]],
      ["Weapons", ["Once collected, unique weapons can be taken out again from any weapon locker."]],
      ["Side missions", ["An hourglass icon means timed: start it before it disappears."]]
    ]},
    beginner: { title:"Beginner's guide", src:["keen_walk","mobal_save","gtasix_reg"], blocks:[
      ["Save often, by hand", ["There is no mission replay. Keep a manual save before every point of no return and before story choices.", "You can't save during a mission or the prologue."]],
      ["Bank your money", ["Cash in your pocket is lost when you die or get busted. Deposit at ATMs into BuckMe.", "Family Savings can never be withdrawn, but it can never be lost either."]],
      ["Keep the cars you like", ["Stolen cars aren't yours until you register them. That starts with Moses in Chapter 2.", "Scan a car with the WAiNK phone app to see its tracker and registration price."]],
      ["Check this app before each finale", ["Every chapter page lists what you lose when the chapter ends. Red “Missable” badges mean confirmed lost."]]
    ]},
    controls: { title:"PS5 controls (Default layout)", src:["gtabase_controls","gamerfuzion_controls","thegameswiki_controls","insider_controls"], note:"Layouts can change with patches and there are Classic and Left-Handed schemes. Check Settings › Controls in game.", rows:[
      ["Move / look","Left stick / right stick"],["Run (Default)","Click L3"],["Jump / climb","Square"],["Aim / shoot on foot","L2 / R2"],["Holster & loadout","Hold L1"],["Melee: punch / block","Square / Cross"],["Accelerate / brake","R2 / L2"],["Phone","D-pad up"],["Map","Touch pad"],["Pause","Options"],["Switch Jason / Lucia","Hold D-pad right + R1 (when the story allows)"]
    ]},
    money: { title:"Money management", src:["player1_money","gamerblurb_buck","bloxodes_buck","keen_buck"], blocks:[
      ["Three pots of money", ["Pocket cash: lost in full when you die or are arrested.", "BuckMe checking: safe, though a small fee is reported on death. The Standard account caps at $15,000.", "Family Savings: shared by Jason and Lucia, can't be withdrawn or lost."]],
      ["Chapter money gates", ["Before Tourist Trap (Ch 1): move cash into Family Savings, since cash and checking don't carry over.", "Before Checking Out (Ch 2): you need at least $15,000."]],
      ["Ways to earn", ["Gang operations, robberies and fencing stolen goods. Car registration and garages are your main costs."]]
    ]},
    inventory: { title:"Inventory & keeping things", src:["space4","a90","retrobroker_c2","games_garages","gtasix_reg"], blocks:[
      ["Weapons", ["Unique weapons can be re-equipped at any weapon locker once collected.", "Entering Chapter 2, take your old weapons from the green locker at Gellhorn Outfitters for free. Chapter 1 modifications are lost."]],
      ["Vehicles", ["Each registered car needs a free garage space. Moses registers cars with no tracker; Pay 'n' Spray takes standard trackers from Chapter 3; Randy takes advanced trackers after his Chapter 3 job.", "Ultimate Edition Chapter 1 vehicles can't be kept."]],
      ["What carries over after Chapter 2", ["Cash, BuckMe balance, owned weapons and ammo, and registered vehicles."]]
    ]},
    saving: { title:"Saving & recovery", src:["mobal_save","metaforge_save","gamerfuzion_save"], blocks:[
      ["How to save", ["Pause (Options) › Game › Save Game, then pick a slot. 15 manual slots plus one autosave."]],
      ["The autosave trap", ["Loading an older manual save can overwrite your autosave. Save your current progress to a new slot before loading an old one."]],
      ["A slot plan that works", ["Keep one slot per chapter right before its point of no return, plus a rolling slot for today's play."]]
    ]}
  },

  SOURCES: {
    keen_walk:{t:"KeenGamer — all chapters and missions in order",u:"https://www.keengamer.com/articles/guides/gta-6-walkthrough-all-chapters-and-story-missions-in-order/"},
    keen_side:{t:"KeenGamer — all side missions and questlines",u:"https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/"},
    outputlag_miss:{t:"OutputLag — GTA 6 missables",u:"https://outputlag.com/guides/gta-6-missables/"},
    a90:{t:"a90skid — Chapter 2 missables",u:"https://www.a90skid.com/gta-6-all-missables-in-chapter-2-guide/"},
    screenrant_ch2:{t:"ScreenRant — all missables in Chapter 2",u:"https://screenrant.com/gta-6-missable-collectibles-quests-items-chapter-2/"},
    showgamer_ch2:{t:"ShowGamer — Chapter 2 missables",u:"https://showgamer.com/en/guides/8436-chto-nuzhno-sdelat-vo-vtoroy-glave-gta-6-vse-propuskaemye-zadaniya-i-sekrety"},
    gtabase_checkout:{t:"GTABase — Checking Out",u:"https://www.gtabase.com/gta-6/missions/checking-out"},
    gtabase_kingpin:{t:"GTABase — Hit Kingpin Bowling",u:"https://www.gtabase.com/gta-6/strangers/hit-kingpin-bowling"},
    ppyx_kingpin:{t:"PowerPyx — Hit Kingpin Bowling",u:"https://www.powerpyx.com/?p=369776"},
    ppyx_moses_gift:{t:"PowerPyx — Collect Moses' Gift",u:"https://www.powerpyx.com/?p=373056"},
    ppyx_golf:{t:"PowerPyx — golf course locations",u:"https://www.powerpyx.com/?p=374021"},
    powerpyx100:{t:"PowerPyx — 100% completion checklist",u:"https://www.powerpyx.com/gta-6-100-completion-checklist-guide/"},
    ofzen_ch3:{t:"Of Zen and Computing — Chapter 3 missables",u:"https://www.ofzenandcomputing.com/gta-6-chapter-3-missables-and-items-to-get-before-it-ends/"},
    playday_ch3:{t:"DayOne — Chapter 3 things not to miss",u:"https://playday.one/2026/11/26/gta-6-chapter-3-things-not-to-miss/"},
    beatcop_ch3:{t:"BeatCop — Chapter 3 missables",u:"https://beatcopgame.com/?p=77745"},
    space4:{t:"Space4Games — unique weapon locations",u:"https://space4games.com/en/games-en/gta-6-unique-weapons-locations-stats/"},
    gtabase_bronto:{t:"GTABase — Buntosaurus Bat",u:"https://www.gtabase.com/gta-6/weapons/brontasaurus-bat"},
    metaforge_sv:{t:"MetaForge — standout vehicle locations",u:"https://metaforge.app/gta-6/gta-6-standout-vehicles-locations"},
    gtabase_sv:{t:"GTABase — standout vehicle map",u:"https://www.gtabase.com/gta-6/map/?feature=standout-vehicle"},
    redbull_cars:{t:"Red Bull — best early-game cars",u:"https://www.redbull.com/int-en/gta-6-best-early-game-cars-locations"},
    sportskeeda_cont:{t:"Sportskeeda — hidden cars in shipping containers",u:"https://www.sportskeeda.com/gta/all-hidden-cars-shipping-containers-gta-6-find"},
    allthings_lovefist:{t:"AllThings.How — Love Fist Youga",u:"https://allthings.how/?p=370783"},
    theclick_ops:{t:"TheClick — all illegal gang operations",u:"https://www.theclick.gg/gta-6-all-illegal-gang-operations-locations/"},
    theclick_codes:{t:"TheClick — Port Gellhorn safe codes",u:"https://www.theclick.gg/?p=118536"},
    thegameswiki_ops:{t:"TheGamesWiki — illegal operations",u:"https://thegameswiki.com/gta6/wiki/illegal-operations"},
    thegameswiki_codes:{t:"TheGamesWiki — safe codes",u:"https://thegameswiki.com/gta6/wiki/safe-codes"},
    ayther_hat:{t:"Ayther — Arthur Morgan's hat",u:"https://ayther.fr/gta-6-ou-trouver-le-chapeau-darthur-morgan/"},
    gameover_hat:{t:"GameOverdrive — Arthur Morgan's hat",u:"https://gameoverdrive.com.br/gta-6-chapeu-arthur-morgan-onde-encontrar/"},
    games_garages:{t:"GAMES.GG — all garage locations",u:"https://games.gg/grand-theft-auto-vi/guides/gta-6-all-garage-locations/"},
    beebom_garages:{t:"Beebom — garage locations and prices",u:"https://beebom.com/gta-6-garage-locations/"},
    meowdb_garages:{t:"MeowDB — garages",u:"https://meowdb.com/gta6/garages"},
    gtabase_shore:{t:"GTABase — Shore Court Garage",u:"https://www.gtabase.com/properties/gta-6/shore-court-garage"},
    gtasix_reg:{t:"GTASix — register a car and lose the tracker",u:"https://gtasix.org/en/walkthrough/register-car-remove-tracker/"},
    mobal_save:{t:"Mobalytics — how to save",u:"https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-how-to-save"},
    metaforge_save:{t:"MetaForge — how to save",u:"https://metaforge.app/gta-6/how-to-save-gta-6"},
    gamerfuzion_save:{t:"GamerFuzion — 15 slots and the autosave trap",u:"https://www.gamerfuzion.com/gta-6-how-to-save-manual-save-slots-mission-replay/"},
    player1_money:{t:"Player.One — Chapter 1 money warning",u:"https://www.player.one/gta-6-money-warning-your-cash-bank-balance-can-disappear-after-chapter-1-family-savings-survives-164634"},
    gamerblurb_buck:{t:"GamerBlurb — bank and Family Savings",u:"https://gamerblurb.com/articles/gta-6-how-to-put-money-in-bank-family-savings"},
    bloxodes_buck:{t:"Bloxodes — bank account",u:"https://bloxodes.com/articles/gta-6-how-to-get-a-bank-account"},
    keen_buck:{t:"KeenGamer — BuckMe tiers",u:"https://www.keengamer.com/articles/guides/gta-6-buckme-guide-all-tiers-and-how-to-raise-your-limit/"},
    outputlag_reg:{t:"OutputLag — keep and register cars",u:"https://outputlag.com/guides/gta-6-keep-register-cars/"},
    gta_guide_reg:{t:"gta.guide — registration and garages",u:"https://gta.guide/gta-6/guides/register-and-keep-cars"},
    alcast_sv:{t:"AlcastHQ — standout vehicles",u:"https://alcasthq.com/?p=87929"},
    egamers_buck:{t:"eGamers — BuckMe guide",u:"https://egamers.io/gta-6-buckme-guide-how-family-savings-checking-limits-and-perks-work/"},
    pcgamer_slimjim:{t:"PC Gamer — how to get a slim jim",u:"https://www.pcgamer.com/games/grand-theft-auto/gta-6-slim-jim/"},
    dtgre_ch1:{t:"DTGRE — no missions showing, story fixes",u:"https://www.dtgre.com/2026/11/gta-6-no-missions-showing-chapter-1-story-progression-fix.html"},
    dtgre_mp:{t:"DTGRE — stuck as Lucia after Missing Persons",u:"https://www.dtgre.com/2026/11/gta-6-missing-persons-stuck-lucia-jason-greyed-out-fix.html"},
    keengamer_tu:{t:"KeenGamer — update fixes progress blockers",u:"https://www.keengamer.com/articles/news/gta-6-title-update-930-087-001-fixes-progress-blockers-and-missing-story-missions/"},
    tweaktown_tu:{t:"TweakTown — update fixes mission-breaking bugs",u:"https://www.tweaktown.com/news/114992/new-gta-6-update-fixes-tons-of-mission-breaking-bugs-and-glitches/index.html"},
    droidguy_stuck:{t:"The Droid Guy — mission stuck or won't progress",u:"https://thedroidguy.com/gta-6-mission-stuck-wont-progress-1293008"},
    beebom_raul:{t:"Beebom — Raul's Plan softlock workaround",u:"https://beebom.com/gta-6-story-softlock-bug-how-to-fix/"},
    gtabase_darknite:{t:"GTABase — Darknite Drifter",u:"https://www.gtabase.com/gta-6/weapons/darknite-drifter"},
    gtabase_monty:{t:"GTABase — Monty's 1922",u:"https://www.gtabase.com/gta-6/weapons/montys-1992"},
    gtabase_squalo:{t:"GTABase — Shining Sea Squalo",u:"https://www.gtabase.com/gta-6/vehicles/shining-sea-squalo"},
    gtabase_growler:{t:"GTABase — Vanessa's Growler",u:"https://www.gtabase.com/gta-6/vehicles/vanessas-growler"},
    gtabase_shayna:{t:"GTABase — Pick Up Shayna",u:"https://www.gtabase.com/gta-6/strangers/this-is-a-free-call-from"},
    retrobroker_c2:{t:"RetroBroker — Chapter 2 survival guide",u:"https://retrobroker.com/en-US/us/blog/gta-6-chapter-2-survival-guide"},
    gtabase_controls:{t:"GTABase — controls guide",u:"https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout"},
    gamerfuzion_controls:{t:"GamerFuzion — Default, Classic, Left-Handed",u:"https://www.gamerfuzion.com/gta-6-controls-ps5-xbox-default-classic-left-handed/"},
    thegameswiki_controls:{t:"TheGamesWiki — controls",u:"https://thegameswiki.com/gta6/wiki/controls"},
    insider_controls:{t:"Insider Gaming — control settings",u:"https://insider-gaming.com/gta-6-control-settings/"}
  }
};
