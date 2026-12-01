import type { ForumPost } from './types';

/** Owner-supplied fictional editorial examples. Conversations are preserved verbatim. */
export const enForumPosts: ForumPost[] = [
  {
    "slug": "resource-esp-nodes-and-containers",
    "category": "ESP & Visuals",
    "categoryTone": "purple",
    "title": "Resource ESP — does it mark nodes, containers, or both?",
    "excerpt": "Editorial example : Resource ESP categories and range.",
    "author": "@gruel_and_grief",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-01",
    "age": "",
    "published": "2026-09-14",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Trying to figure out the actual scope of the Resource module before I commit to anything. The description only says it helps you \"locate crucial items,\" which is vague enough to mean anything from lootable containers to herb spawns to ore nodes. In a game where half the loop is walking in circles praying for a spawn, the difference between those three matters a lot. Does anyone know if it's a general world-item overlay or if it's tuned to specific categories? Also curious whether it's distance-limited or if you can see stuff across a whole map region."
    ],
    "comments": [
      {
        "author": "@tin_plague_84",
        "body": "Far as I can tell it's a world-item overlay, not container-specific. The wording on the page leans toward \"crucial items\" so probably tuned to the stuff that actually gates crafting."
      },
      {
        "author": "@gruel_and_grief",
        "body": "That's my read too but \"probably\" is doing a lot of work there. Would be nice to know if filters exist."
      },
      {
        "author": "@hexed_lantern",
        "body": "The Visuals and World screenshot names suggest display options live somewhere, so filters are plausible. Nothing confirmed though."
      },
      {
        "author": "@tin_plague_84",
        "body": "Fair. Either way it's less about filtering and more about not sprinting past a spawn you needed."
      }
    ],
    "metaTitle": "Resource ESP categories and range | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-resource-esp/",
        "label": "Resource ESP scope"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "enemy-radar-vs-enemy-esp",
    "category": "ESP & Visuals",
    "categoryTone": "purple",
    "title": "Is the enemy radar its own thing or just enemy ESP with extra steps?",
    "excerpt": "Editorial example : Enemy radar versus ESP.",
    "author": "@sable_crow",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-02",
    "age": "",
    "published": "2026-09-22",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "The tagline mentions an enemy radar as a separate selling point, but the feature list only says \"Enemy.\" So is the radar a standalone directional thing, or is it just the ESP visuals described in marketing language? Genuinely can't tell from the page and it bugs me. If it's a directional indicator it's a different tool than a full body outline."
    ],
    "comments": [
      {
        "author": "@vexed_mule",
        "body": "Reading it again, \"never be caught off guard\" sounds like awareness framing, which could be either. Not documented."
      },
      {
        "author": "@sable_crow",
        "body": "Right, which is why I asked. If it's just ESP they're double-selling the same thing."
      },
      {
        "author": "@hexed_lantern",
        "body": "Even if it is the same underlying data, direction matters in a game where getting flanked in a plague village is the usual death. So functionally it's not nothing."
      },
      {
        "author": "@vexed_mule",
        "body": "Agreed it matters. Just don't assume a compass ring exists until someone confirms."
      }
    ],
    "metaTitle": "Enemy radar versus ESP | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-radar-and-player-esp/",
        "label": "Radar and player ESP differences"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "aimbot-settings-questions",
    "category": "Combat",
    "categoryTone": "orange",
    "title": "Aimbot menu exists in the screenshots but there's zero detail — what settings are typical?",
    "excerpt": "Editorial example : Questions about aimbot controls.",
    "author": "@killbox_kasia",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-03",
    "age": "",
    "published": "2026-10-02",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "There's a screenshot literally dedicated to an aimbot menu page, and the page copy still doesn't say a single word about targeting modes, bone selection, FOV, smoothing, or keybinds. That's a weird gap for the one feature they call \"precision.\" Not asking anyone to guess exact defaults, just wondering what people generally expect to be able to tune in a setup like this so I know what questions to ask. Smoothing especially — in a melee-heavy game with ranged mixed in, a hard snap feels awful at close range."
    ],
    "comments": [
      {
        "author": "@tin_plague_84",
        "body": "Bone selection and FOV are the two I'd want most. Melee fights are close and messy so anything that snaps to a head at 3 metres is going to look robotic."
      },
      {
        "author": "@killbox_kasia",
        "body": "Yeah that's the thing. Precision at range is easy to sell, precision in a doorway brawl is the actual test."
      },
      {
        "author": "@vexed_mule",
        "body": "No idea what's exposed. If the menu has an aimbot page at all there's probably something there, but \"probably\" again."
      },
      {
        "author": "@gruel_and_grief",
        "body": "Worth remembering recoil is advertised separately, so the aim side might be tuned assuming you're handling kick yourself. Speculation though."
      }
    ],
    "metaTitle": "Questions about aimbot controls | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Combat module boundaries"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "separate-recoil-layers-meaning",
    "category": "Combat",
    "categoryTone": "orange",
    "title": "\"Separate recoil layers\" — what is that actually describing?",
    "excerpt": "Editorial example : Meaning of separate recoil layers.",
    "author": "@blunt_halberd",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-04",
    "age": "",
    "published": "2026-10-08",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "The tagline says \"separate recoil layers\" and then the feature list doesn't mention recoil at all. That's the single most confusing bit of the whole page for me. Layers of what? Separate handling per weapon class? Stacked control curves? Something the user toggles independently of the aimbot? If it means recoil compensation is its own module you can run without touching aim, that's actually a meaningful design choice and would explain the word \"separate.\""
    ],
    "comments": [
      {
        "author": "@hexed_lantern",
        "body": "\"Separate\" reads like independence to me. Run recoil control, leave aim alone. But it's one word in a tagline, so."
      },
      {
        "author": "@blunt_halberd",
        "body": "That's the reading that makes sense. Could also just be marketing filler."
      },
      {
        "author": "@tin_plague_84",
        "body": "If it is independent, that's the version I'd want. Aimbot on everything gets samey, recoil help alone still leaves you playing."
      },
      {
        "author": "@vexed_mule",
        "body": "Same. And it fits the melee/ranged split — recoil only applies to half your fights anyway."
      }
    ],
    "metaTitle": "Meaning of separate recoil layers | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Combat module boundaries"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "melee-module-scope",
    "category": "Combat",
    "categoryTone": "orange",
    "title": "What would a \"Melee\" module even assist with?",
    "excerpt": "Editorial example : Scope of the Melee module.",
    "author": "@old_iron_pot",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-05",
    "age": "",
    "published": "2026-10-15",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Melee is listed as its own feature, which tracks with the game leaning hard on close combat, but nothing explains it. There are a few plausible things it could do: hit registration help, reach extension, timing assistance on swings, or just a highlight on who's in range. Each of those is a completely different tool. Anyone got a read on which direction it leans?"
    ],
    "comments": [
      {
        "author": "@killbox_kasia",
        "body": "Reach or timing, I'd guess. Those are the two things that actually separate a good melee player from a bad one."
      },
      {
        "author": "@old_iron_pot",
        "body": "Timing is the one I'd want. Whiffing a swing in a group fight is a death sentence."
      },
      {
        "author": "@sable_crow",
        "body": "Could also be range indication rather than assistance. Purely visual. No way to know from the label."
      },
      {
        "author": "@killbox_kasia",
        "body": "True, but they called it a feature next to aimbot and ESP, so it's probably doing something."
      }
    ],
    "metaTitle": "Scope of the Melee module | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Combat module boundaries"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "health-module-display-questions",
    "category": "General Discussion",
    "categoryTone": "purple",
    "title": "Health is in the feature list and nobody's talking about it",
    "excerpt": "Editorial example : Unconfirmed Health display.",
    "author": "@mouldy_rye",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-06",
    "age": "",
    "published": "2026-10-21",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Small thing but it nags at me. \"Health\" is listed alongside Resource, Aimbot, Enemy, Melee, Crafting — and there's no explanation anywhere. Is it a health bar overlay for enemies, a numeric readout for yourself, a warning when you're low, or something else entirely? In a survival game where infections and status effects stack, a health display is a reasonable thing to want, so it's odd that it's the one feature with zero framing."
    ],
    "comments": [
      {
        "author": "@hexed_lantern",
        "body": "My money's on enemy health readout since that pairs with ESP. Self health is already on your HUD."
      },
      {
        "author": "@mouldy_rye",
        "body": "Yeah that's the logical placement. Still a guess."
      },
      {
        "author": "@vexed_mule",
        "body": "Either way it's a display thing, not a combat thing. Low priority compared to the rest of the list."
      },
      {
        "author": "@gruel_and_grief",
        "body": "Depends. Knowing whether the guy you're fighting is one hit from dead changes a lot of decisions."
      }
    ],
    "metaTitle": "Unconfirmed Health display | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-combat-features/",
        "label": "Combat module boundaries"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "crafting-advantages-mechanism",
    "category": "Survival Gameplay",
    "categoryTone": "green",
    "title": "\"Crafting advantages\" — vague enough that I want to know the mechanism",
    "excerpt": "Editorial example : Crafting mechanism questions.",
    "author": "@tallow_dipper",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-07",
    "age": "",
    "published": "2026-10-27",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "The description says crafting advantages are available and then never says what they are. Faster craft times? Recipe visibility? Material requirements reduced? Free crafting? Those are wildly different. Given that Resource ESP already covers the gathering side, crafting would logically cover the making side, but \"advantage\" could mean anything from a recipe list overlay to something that skips the timer."
    ],
    "comments": [
      {
        "author": "@old_iron_pot",
        "body": "Recipe visibility would pair naturally with resource ESP. Find the mats, know what you can build."
      },
      {
        "author": "@tallow_dipper",
        "body": "That's the cleanest reading. Skipping craft time would be a bigger claim and they'd probably have said so."
      },
      {
        "author": "@sable_crow",
        "body": "They also cut off mid-sentence about progression, so the whole crafting paragraph might be missing context we never get."
      },
      {
        "author": "@tallow_dipper",
        "body": "Right, that's part of the frustration. Half the description reads like it was truncated."
      }
    ],
    "metaTitle": "Crafting mechanism questions | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-crafting-and-resource-planning/",
        "label": "Crafting and resource planning"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "auto-avoidance-scope",
    "category": "General Discussion",
    "categoryTone": "purple",
    "title": "Auto-avoidance — avoids what, exactly?",
    "excerpt": "Editorial example : What Auto-avoidance might mean.",
    "author": "@quiet_cart",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-08",
    "age": "",
    "published": "2026-11-03",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Listed as a feature, zero explanation. Two obvious candidates: automatic dodging of attacks, or pathing that steers you around hostile players. Completely different behaviours with the same name. If it's attack dodging, that's a combat tool. If it's routing, that's an exploration tool. Also unclear whether it's always on or toggled."
    ],
    "comments": [
      {
        "author": "@vexed_mule",
        "body": "Attack dodging is my read. \"Avoidance\" in a combat feature list usually means avoiding damage."
      },
      {
        "author": "@quiet_cart",
        "body": "Could be. But in a survival game with a big map, steering around danger is just as plausible."
      },
      {
        "author": "@tin_plague_84",
        "body": "If it's dodging, it'd have to be pretty conservative or it'd fight your own movement inputs. That's the hard part."
      },
      {
        "author": "@quiet_cart",
        "body": "Agreed, which is why I'd want to know before relying on it."
      }
    ],
    "metaTitle": "What Auto-avoidance might mean | Editorial example",
    "resourceLinks": [
      {
        "href": "/cheats/",
        "label": "Auto-avoidance product scope"
      }
    ]
  },
  {
    "slug": "stream-proof-capture-modes",
    "category": "ESP & Visuals",
    "categoryTone": "purple",
    "title": "Does stream-proof actually hold up on OBS, or is it overlay-level only?",
    "excerpt": "Editorial example : Capture methods and stream-proof limits.",
    "author": "@camcorder_kid",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-09",
    "age": "",
    "published": "2026-11-09",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "\"Stream-proof\" is on the list and it's the feature I care most about, because half the point of running anything is being able to record without your viewers seeing a wall of boxes. But how it works isn't documented, and \"stream-proof\" covers a few different implementations — some only hide from specific capture methods, some hide from everything including window capture. Does anyone know what it's actually doing, and whether it's reliable across capture modes?"
    ],
    "comments": [
      {
        "author": "@hexed_lantern",
        "body": "No documentation, so no. And the page is careful not to guarantee it, which is telling."
      },
      {
        "author": "@camcorder_kid",
        "body": "Yeah, \"implies\" is the word the page uses. Not \"guarantees.\""
      },
      {
        "author": "@blunt_halberd",
        "body": "Practically: test your exact setup before going live. Don't assume because it's listed."
      },
      {
        "author": "@hexed_lantern",
        "body": "That's the only honest answer available."
      }
    ],
    "metaTitle": "Capture methods and stream-proof limits | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/stream-proof-overlay-limits/",
        "label": "Stream-proof capture limits"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "screenshot-filenames-menu-layout",
    "category": "Menu & Config",
    "categoryTone": "purple",
    "title": "The four screenshot names suggest a tabbed menu — Visuals, World, Aimbot, Misc",
    "excerpt": "Editorial example : Menu structure inferred from filenames.",
    "author": "@panel_beater",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-10",
    "age": "",
    "published": "2026-11-14",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Noticing the screenshot filenames group into Visuals, World, Aimbot, Misc. That reads like a four-tab menu, with Visuals covering ESP and display, World covering resource and world options, Aimbot covering targeting, and Misc catching everything else. Reasonable structure if so. But the page never names the tabs, so I'm hesitant to treat it as fact. Anyone know if that layout is real or am I pattern-matching filenames too hard?"
    ],
    "comments": [
      {
        "author": "@gruel_and_grief",
        "body": "You're pattern-matching, but it's a decent guess. Four screenshots, four obvious groupings, it lines up."
      },
      {
        "author": "@panel_beater",
        "body": "Lines up is not the same as confirmed. Mostly asking so I don't repeat it as gospel."
      },
      {
        "author": "@vexed_mule",
        "body": "Misc as a catch-all is the giveaway that it's real structure. Nobody names a fake tab Misc."
      },
      {
        "author": "@old_iron_pot",
        "body": "Splitting World from Visuals is sensible either way. World stuff gets cluttered fast."
      }
    ],
    "metaTitle": "Menu structure inferred from filenames | Editorial example",
    "resourceLinks": [
      {
        "href": "/cheats/",
        "label": "Menu and feature scope"
      }
    ]
  },
  {
    "slug": "windows-security-settings-required",
    "category": "Setup & Requirements",
    "categoryTone": "blue",
    "title": "HVCI, Core Isolation, TPM, Secure Boot all need to be on — that's a lot of Windows settings",
    "excerpt": "Editorial example : Required Windows security settings.",
    "author": "@registry_ron",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-11",
    "age": "",
    "published": "2026-11-20",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "The requirements list HVCI on, Core Isolation on, TPM on, Secure Boot on. That's a heavier set of Windows settings than you usually see for this kind of software, and Core Isolation in particular is the one people turn off for performance reasons. So worth flagging: if you've disabled virtualization-based security to squeeze frames out of your rig, you're going to be flipping it back on. Also TPM and Secure Boot mean your BIOS needs to be configured, not just Windows. Check before you buy rather than after."
    ],
    "comments": [
      {
        "author": "@tin_plague_84",
        "body": "Good shout. Half the \"it doesn't work\" posts in any scene are someone with VBS off from a three-year-old optimization video."
      },
      {
        "author": "@registry_ron",
        "body": "Exactly. And TPM/Secure Boot isn't a Windows toggle, it's a reboot and a BIOS trip."
      },
      {
        "author": "@hexed_lantern",
        "body": "Worth saying it's also just how modern anti-cheat-adjacent stuff is going. Not unusual for the category anymore."
      },
      {
        "author": "@registry_ron",
        "body": "Maybe not unusual, but still worth knowing upfront."
      }
    ],
    "metaTitle": "Required Windows security settings | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-windows-requirements/",
        "label": "Windows security checklist"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "cloud-dma-bundle-and-builds",
    "category": "Setup & Requirements",
    "categoryTone": "blue",
    "title": "Cloud DMA marked as needed — is it bundled or a separate purchase?",
    "excerpt": "Editorial example : Separate Cloud DMA and supported builds.",
    "author": "@cold_solder",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-12",
    "age": "",
    "published": "2026-11-24",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Feature list says CLOUD DMA NEEDED, and the requirements say it's required for full functionality on supported builds. What the page doesn't say is whether it comes with the main product or whether you're sourcing it separately. Those are very different shopping situations. Also, \"on supported builds\" is doing work — implies it's not universal, so what counts as supported?"
    ],
    "comments": [
      {
        "author": "@blunt_halberd",
        "body": "Page doesn't say it's bundled, so assume separate. Safer assumption."
      },
      {
        "author": "@cold_solder",
        "body": "Yeah, and \"full functionality\" is the other phrase. Sounds like partial function without it, not zero."
      },
      {
        "author": "@vexed_mule",
        "body": "Which is worth knowing before you plan around it. Don't build a setup that assumes it's included."
      },
      {
        "author": "@cold_solder",
        "body": "Right. And nobody's documented how you even get it set up."
      }
    ],
    "metaTitle": "Separate Cloud DMA and supported builds | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-cloud-dma-dependency/",
        "label": "Cloud DMA dependency guide"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "windows-platform-build-support",
    "category": "Setup & Requirements",
    "categoryTone": "blue",
    "title": "Win 10 and 11 both listed — anything else about platform?",
    "excerpt": "Editorial example : Windows, platform and build compatibility.",
    "author": "@dual_boot_dana",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-13",
    "age": "",
    "published": "2026-11-27",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Windows 10 and 11 are both supported, which is fine, but the page stops there. No word on Steam vs other storefronts, no supported game version, no hardware beyond the security settings. If you're on a non-Steam copy or a build that's a patch behind, you're guessing. Anyone seen anything more concrete?"
    ],
    "comments": [
      {
        "author": "@registry_ron",
        "body": "Nothing concrete. Steam is the safe assumption for a PC multiplayer survival game but it is an assumption."
      },
      {
        "author": "@dual_boot_dana",
        "body": "That's the thing, assumptions are what get people refund requests."
      },
      {
        "author": "@hexed_lantern",
        "body": "Version support is the bigger gap for me. A patch drops and you're blind until someone says otherwise."
      },
      {
        "author": "@dual_boot_dana",
        "body": "Which the update FAQ hand-waves at without giving a schedule."
      }
    ],
    "metaTitle": "Windows, platform and build compatibility | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-update-compatibility-check/",
        "label": "Post-update compatibility checks"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "ban-risk-and-safety-claims",
    "category": "General Discussion",
    "categoryTone": "purple",
    "title": "Realistic expectations on ban risk — the page says no cheat is 100% safe",
    "excerpt": "Editorial example : Unverified safety and ban-risk claims.",
    "author": "@low_stakes_lars",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-14",
    "age": "",
    "published": "2026-11-29",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Worth resetting expectations for anyone new. The page is upfront that no cheat is fully safe and that features are meant to reduce risk rather than eliminate it, and the FAQ claims safety testing without offering evidence. So: not \"undetected,\" not \"safe,\" just risk-reduced. That's a more honest framing than most and it's still worth internalising before you sink hours into a character in a game with long-term progression."
    ],
    "comments": [
      {
        "author": "@quiet_cart",
        "body": "The progression angle is underrated. In a game like this your character is the save file. Losing it costs more than losing a match."
      },
      {
        "author": "@low_stakes_lars",
        "body": "Exactly. Play like you could lose it."
      },
      {
        "author": "@vexed_mule",
        "body": "Also multiplayer means ToS is in play regardless. That's on the user, not the product."
      },
      {
        "author": "@quiet_cart",
        "body": "Yeah. Nobody's promising you anything here."
      }
    ],
    "metaTitle": "Unverified safety and ban-risk claims | Editorial example",
    "resourceLinks": [
      {
        "href": "/faq/",
        "label": "Ban-risk and purchase FAQ"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  },
  {
    "slug": "resource-esp-survival-pacing",
    "category": "Survival Gameplay",
    "categoryTone": "green",
    "title": "Does Resource ESP actually improve the survival loop or just skip it?",
    "excerpt": "Editorial example : Resource finding and survival pacing.",
    "author": "@forage_first",
    "authorship": "imported",
    "provenance": "editorial-example",
    "originalLanguage": "en",
    "sourceId": "owner-example-15",
    "age": "",
    "published": "2026-11-30",
    "commentsCount": 4,
    "flair": "Editorial example",
    "body": [
      "Bit of a design question rather than a spec one. A big chunk of a plague-survival game is the search — walking, scanning, hoping. Resource ESP removes most of that. Is that an improvement or does it gut the pacing? I can see both sides: you spend more time fighting and building, which is the fun part, but you also lose the small dopamine hit of stumbling onto something rare because now it's just on a list."
    ],
    "comments": [
      {
        "author": "@tallow_dipper",
        "body": "It'll gut it for the first few hours and then you'll be grateful. Searching gets old once you know the map."
      },
      {
        "author": "@forage_first",
        "body": "Probably true. Still feels like it changes what the game is."
      },
      {
        "author": "@old_iron_pot",
        "body": "That's a fair trade to make consciously. If you like the search, run it off sometimes."
      },
      {
        "author": "@forage_first",
        "body": "Yeah, toggling it is the answer if toggles exist. Which, again, undocumented."
      }
    ],
    "metaTitle": "Resource finding and survival pacing | Editorial example",
    "resourceLinks": [
      {
        "href": "/blog/hunger-resource-esp/",
        "label": "Resource ESP scope"
      },
      {
        "href": "/cheats/",
        "label": "Product requirements"
      }
    ]
  }
];
