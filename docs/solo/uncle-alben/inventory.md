---
title: Uncle Alben — Inventory
updated: 2026-12-02
tags: ["solo", "uncle-alben", "pf2e", "inventory"]
---

# Uncle Alben — Inventory

> **Source:** reconciled against `assets/foundryvttjson/fvtt-Actor-uncle-alben-9MuIf1CmSuTUk4QX-5.json` (current export, **level 16**). Prior exports: `…QX-4.json` (level 15), `…QX-3.json` (level 13), `…QX-2.json` (level 12), `…QX.json` (level 12), `unclealben11v1.json` (level 11).

> ### ⚙ This game uses Automatic Bonus Progression
>
> **ABP replaces every fundamental rune with an automatic, level-based bonus.** Potency, striking, and resilient runes do not exist in this campaign — the character gets their equivalents for free at fixed levels, and they can't be bought, etched, or lost. **Property runes (flaming, etc.) still work normally, and no longer need a potency rune to sit in.**
>
> This explains the export cleanly: the maul reads `potency: 0, striking: 0, property: ["flaming"]` because that is **exactly correct** under ABP. It was not a data glitch. (An earlier revision of this file flagged it as one — that note was wrong and has been removed.)
>
> **What Alben gets at level 16:**
>
> | ABP benefit | Value at 16 | Gained at | Next upgrade |
> |---|---|---|---|
> | Attack Potency | **+3** item bonus to weapon/unarmed attack rolls | L10, **+3 at L16 (new)** | — |
> | Devastating Attacks | **3 weapon damage dice** | L12 | 4 dice at L18 |
> | Defense Potency | **+2** item bonus to AC | L11 | +3 at L17 |
> | Save Potency | **+2** item bonus to all saves | L8, +2 at L14 | +3 at L20 |
> | Perception Potency | **+2** item bonus to Perception | L7, +2 at L13 | +3 at L19 |
> | Skill Potency | recorded in Foundry as custom modifiers: Intimidation +3, Occultism +2, Performance +2, Religion +2 | L3 / L6 / L9 / L13 / L15 | — |
>
> With **Weapon Specialization** (+2 damage, 13th) and **Str +5** (new at 15th), the maul is now 3d12+9 and the tankard 3d6+7.

## Weapons & Attacks

| Weapon | Attack Bonus | Damage | Notes |
|--------|-------------|--------|-------|
| **Greater Flaming Maul** | **+28** (expert martial +20, Str +5, **ABP Attack Potency +3**) | **3d12+9** bludgeoning (3 dice from ABP Devastating Attacks; two-handed, 1.5× Str = +7; **+2 Weapon Specialization**) plus fire from the **greater flaming** property rune | Two-handed, shove trait; martial hammer group; magical. **No potency or striking rune — correct under ABP.** The flaming rune was **upgraded to greater flaming** since the level-12 export. Check the rune's current text for its exact fire and persistent damage, which isn't recorded in this file. |
| **Tankard** (religious symbol) | **+28** (expert simple +20, Str +5, **ABP Attack Potency +3**) | **3d6+7** bludgeoning (club stats, one-handed; includes **+2 Weapon Specialization**) | A plain tankard, not a real weapon — no runes, no magic. Doubles as his **religious symbol**. See below. |
| **Spiral Rapier** ⭑ **new** | **+28** (proficiency set to expert in Foundry, Str +5 via finesse, **ABP Attack Potency +3**) | **3d6+7** piercing (3 dice from Devastating Attacks; includes Weapon Specialization) plus **corrosive** property rune damage | Advanced Taldan sword; **disarm, finesse, parry**; uncommon; 1 Bulk, one-handed, 5 gp. **Corrosive** property rune. Trained through **Provocator Dedication**; the export sets a custom *expert* rank on it. Held in hand at the moment. **Parry** gives +1 circumstance AC while he holds it ready. See the GM Note below. |

> **GM Note — ABP quietly rehabilitated the tankard.** Under standard runes, swapping the maul for the tankard cost him his potency bonus, his striking rune, *and* his weapon die — the old sheet put it at +19 for 1d6+4 against the maul's +20 for 2d12+6 plus fire, which made it a joke weapon. Under ABP, **attack potency and devastating attacks follow the character, not the weapon**: the tankard hits at the *same* +28 and rolls 3d6+7. It's now roughly half the maul's damage rather than a fifth of it, at no penalty to hit. Every "free hand" turn in [actionplans.md](plans/actionplans.md) got substantially cheaper, and combined with the new Holy Prayer Beads (below) the tankard loadout is now a real tactical option rather than a last resort.

**Flavor (unchanged):** the maul's head is cast/carved in the shape of a squat brandy cask — complete with banding and a bunghole detail — rather than a plain hammer block. A nod to Alben's barkeep past, and it's the cask-shaped ends that ignite when the flaming rune triggers.

> **GM Note — the rapier arrived, as a spiral rapier, and it counts as Cayden's favored weapon.** The level-13 sheet noted that Alben owned no rapier, leaving three abilities dead. The level-15 export adds a **Spiral Rapier**, the advanced weapon his **Provocator Dedication** trains, and the player confirmed it is the favored weapon. So **Replenishment of War** (8 temp HP, 16 on a crit), **Restorative Strike's** +1 status bonus and **Third Doctrine's** critical specialization all work with it. That also explains the custom *expert* rank on it in Foundry: Third Doctrine gives expert with the favored weapon. The rapier is one-handed, which is what the **Holy Prayer Beads** and the **Force Shield** need, so maul versus rapier is a real loadout decision now. See [character.md](character.md).

---

### The Tankard

A plain tankard. Cayden Cailean's religious symbol is a tankard (see [spells.md](spells.md)), so Alben's is the one he drinks out of — the same cup he offers you when he says *"let's have a drink"* (see [liquor.md](rambui/liquor.md#the-ritual-lets-have-a-drink)), and the one he raises in the Big Debut signature moves (see [character.md](character.md#signature-moves--big-debut)).

Mundane. No runes, no magic, no bonuses of any kind. If he hits someone with it, use **club** stats — it isn't a real weapon and doesn't pretend to be. It does, however, benefit from ABP like anything else he swings: **+28 to hit, 3d6+7**.

**What it's actually for.** The maul is **two-handed**, so wielding it leaves Alben no hand for anything else — no scroll, no potion, and no raised symbol. (The **Force Shield** is the exception: see Armor below. It needs a hand, so it is also a one-handed-weapon item.) Any turn needing a free hand costs an extra Interact to regrip the maul before he can Strike again. Holding the tankard instead costs him about half his damage — but nothing at all on the attack roll — and keeps a hand open:

| Loadout | Turn that becomes possible |
|---|---|
| Tankard + free hand | Activate a scroll (1) + **Restorative Strike** (2) = 3 actions, **no regrip** (see [actionplans.md](plans/actionplans.md)) |
| Tankard + **Holy Prayer Beads** ⭑ **new** | Every divine spell he casts heals him **1d4**, or heals one target of a healing spell instead. Also unlocks the beads' once-per-day 4th-rank *Bless*, *Divine Wrath*, *Heal*, or *Cleanse Affliction*. The beads are held-in-one-hand, so this is a tankard-only loadout. |

**Cost of the swap, level 15:** maul 3d12+9 plus the greater flaming rune's fire → tankard 3d6+7 (avg ≈ 17.5). Both at **+28**. Less than half his damage once the fire is counted, for a free hand or a 1d4 heal on every spell, which is a real decision now.

> **GM Note.** It's a religious symbol, which is a mundane item and needs no ruling. It is **not** a holy weapon and gets **no** favored-weapon benefits — Cayden's favored weapon is a rapier, so **Restorative Strike's +1 status bonus** and Third Doctrine's favored-weapon critical specialization do not apply here (they do apply to the spiral rapier; see the GM Note above).

---

## Armor

| Item | AC Bonus | Notes |
|------|----------|-------|
| **Full Plate** | **+6 item AC** (the armour's own bonus only) | Heavy armor, plate group; Str requirement 4, Dex cap +0, Check Penalty −3, Speed Penalty −10 ft; worn and invested. His **+2 to AC comes from ABP Defense Potency**, not from the armour. **New property rune: Size Changing** (a property slot; ABP Defense Potency +2 allows two). |

### Shield — Force Shield ⭑ **new**

| Item | Level | Price | Hardness / HP | Notes |
|------|-------|-------|---------------|-------|
| **Force Shield** | 9 | 650 gp | **Hardness 8**, **32 HP** | Held in one hand (0.1 Bulk); force, magical. A shield made of force. Brings **Shield Block** (First Doctrine) back into play: raise it, block, and reduce physical damage by 8. |

> **GM Note — Shield Block is live again.** The Wooden Shield disappeared at 13th and left Shield Block inert. The Force Shield fixes that, with Hardness 8 against the Wooden Shield's 3. The cost is a hand: Alben cannot raise it while swinging the two-handed maul, so it pairs with the **spiral rapier** or the tankard. That makes the rapier-and-shield grip the only one that has Shield Block, Replenishment of War (if the rapier counts) and the Holy Prayer Beads' trade-off all in play at once, minus the beads, which also need a hand.

> **GM Note — the plate's runes are dead weight under ABP.** The export still records `potency: 1, resilient: 1` on the Full Plate, left over from before ABP was adopted. Under ABP **both are suppressed and contribute nothing** — his AC bonus comes from **Defense Potency +2** (L11) and his save bonus from **Save Potency +1** (L8). Note that ABP is currently *better* than the runes on both counts, so nothing is being lost; the entries are just stale. Two loose ends for the table:
> - **Clean them off the Foundry item** so the sheet stops implying a bonus it isn't granting. The maul was already cleaned this way; the plate was missed.
> - **Is he owed anything for them?** He paid for a +1 Resilient Full Plate at some point under the old rules. Whether that converts to gold, to a property rune, or to nothing is a GM call — but it should be a decision, not an oversight.
>
> **Correction to an earlier revision of this file:** a prior pass described the resilient rune as applying only against targeted spells, then "fixed" that to say it applies to all saves. Under ABP the rune doesn't apply at all. The **+1 to every save is real** — it just comes from Save Potency. Same number, different source, and it scales to +2 at 14th whatever happens to the armour.

---

## Worn Magic Items

| Item | Level | Price | Notes |
|------|-------|-------|-------|
| **Collar of Empathy** | 9 | 600 gp | Worn/**invested**, companion + invested + primal traits. Paired with a matching bracelet (worn by the companion's owner) — when both are worn and invested, wearer and companion can always sense each other's emotional states and basic physical wants/needs. Activate (1 action, concentrate): perceive through the companion's senses instead of your own (sustainable); you're unaware of your own surroundings while active. |
| **Holy Prayer Beads (Greater)** | 11 | 1,400 gp | Held in one hand; divine, healing, vitality. Attunes to Cayden Cailean the first time he casts a divine spell while holding them, reshaping to carry the tankard iconography. **Whenever he casts a divine spell from his own slots while holding the beads, he recovers 1d4 HP** — and if the spell was a healing spell he can hand that 1d4 to one of its targets instead. **Activate (Cast a Spell):** 4th-rank *Bless*, *Divine Wrath*, *Heal*, or *Cleanse Affliction*, **each once per day**. |
| **Aeon Stone (Pearly White Spindle)** ⭑ **new** | 3 | 60 gp | Worn/**invested**; uncommon, magical. Restores **1 HP per minute**, continuously, out of combat — effectively free between-encounter healing. Resonant power (if slotted into a wayfinder): **resistance 1 to void damage**. |
| **Quick Runner's Shirt** ⭑ **new** | 5 | 150 gp | Worn/**invested**; uncommon, magical. **Activate (2 actions, envision), once per hour:** Stride twice with a **+10-foot item bonus** to Speed during those Strides. Reusable — his standing "get out of here" button (see [escapeplan.md](plans/escapeplan.md)). In Full Plate his Speed is 20 ft (25 base, −10 armor penalty reduced to −5 because he meets the Str +4 requirement), so each Stride is 30 ft: **60 ft total for 2 actions**, against 40 ft for two ordinary Strides. |
| **Decanter of Endless Water** ⭑ **new** | 7 | 320 gp | Worn (0.1 Bulk). Not invested. Command-word activations: pulling the stopper out makes fresh water, rotating it as you pull makes salt water; "stream", "fountain", and "geyser" change how it pours. Pours until plugged. Useful behind a bar, and for putting out fires. |
| **Charm of Fire Resistance (Major)** ⭑ **new** | 14 | 4,400 gp | Worn/**invested**; magical. Grants **resistance 15 to fire** (each charm is crafted against one energy type; this one is keyed to fire). |
| **Flask of Fellowship** | 2 | 25 gp | Activate: Make an Impression. Pours a drink perfectly suited to the target's tastes as part of the action; grants a +1 item bonus to the Diplomacy check. Purely social — doesn't intoxicate or quench serious thirst. GM may disallow if contextually inappropriate. |

**Invested items:** 7 of 10 — Full Plate, Collar of Empathy, Aeon Stone, Quick Runner's Shirt, **Retrieval Belt (Greater)**, **Sleeves of Storage (Greater)**, **Charm of Fire Resistance (Major)**. The Holy Prayer Beads are *held*, not invested, so they cost him a hand rather than an investiture slot.

> **GM Note — the beads and the two-handed maul.** The Holy Prayer Beads are **held in one hand**, which collides head-on with the hand-economy problem documented under The Tankard below. Holding beads + maul is impossible; holding beads + tankard works and turns every divine spell he casts into a free 1d4. This makes the **tankard loadout meaningfully better than it was** — a utility turn now heals him passively — and it is the strongest argument yet for the tankard as his default grip outside of pure damage rounds. Worth revisiting [actionplans.md](plans/actionplans.md) with the player.

---

## Containers

| Item | Level | Price | Capacity | Contents |
|------|-------|-------|----------|----------|
| **Spacious Pouch (Type I)** #1 | 4 | 75 gp | 25 Bulk | **The bar.** Small Flask Liquor (Random) ×100 and Rambui ×150 — nothing else. |
| **Spacious Pouch (Type I)** #2 | 4 | 75 gp | 25 Bulk | **Everything else.** All scrolls, all wands, every potion except the two carried loose (Healing Potion (Moderate), Potion of Quickness), plus Emergency Rambui ×40 and Rambui — The Last Drop ×10. |
| **Spacious Pouch (Type III)** | 11 | 1,200 gp | **100 Bulk** | **Currently empty.** Extradimensional, magical; held in two hands to use. Four times the capacity of either Type I. |
| **Sleeves of Storage (Greater)** ⭑ **new** | 9 | 600 gp | **2 × 20 Bulk** (no item over 1 Bulk) | Worn and **invested**. Currently empty. Each sleeve acts as a Spacious Pouch (Type I); an item goes in or out with one free hand and a single Interact. |
| **Retrieval Belt (Greater)** ⭑ **new** | 9 | 600 gp | **3 items, 1 Bulk or less each** | Worn and **invested**. Holds the **Scroll of Spiritual Transport (Rank 5)**, moved here from pouch #2. Only the wearer can store or retrieve items, and anyone holding it can sense what's inside. |

All five are extradimensional and magical, functioning like a bag of holding — contents don't count toward carried Bulk. **Correction:** earlier revisions said the liquor was spread "across both Spacious Pouches"; the export has the bar cleanly separated into pouch #1, with the backup Rambui and the Last Drop filed with the scrolls in #2.

> **GM Note — what are the Type III and the Sleeves for?** The Sleeves of Storage add another 40 Bulk, also empty, so he now carries 140 Bulk of empty storage on top of the two Type I pouches. The Retrieval Belt is a combat tool, since drawing from it is quicker than reaching into a pouch.
>
> **What is the Type III for?** It's brand new, cost 1,200 gp, and holds nothing. 100 Bulk is far more than his scroll library needs, which points at a logistics purpose rather than an adventuring one — moving kegs, stock, or Church fittings (see [littlechurch.md](church/plans/littlechurch.md) and [bigchurch.md](church/plans/bigchurch.md), and the courier arrangement in [liquor.md](rambui/liquor.md#stocking-the-cabinet-without-a-hundred-kegs)). Ask the player what he bought it to carry; it's a large, deliberate purchase with an obvious in-fiction hook attached.

---

## Tools

| Item | Level | Price | Notes |
|------|-------|-------|-------|
| **Healer's Toolkit (Expanded)** ⭑ **new** | 3 | 50 gp | 1 Bulk, **worn**. Required for Medicine checks to Administer First Aid, Treat Disease, Treat Poison, or Treat Wounds, and grants a **+1 item bonus** to all of them — so Treat Wounds at **+20**. Because it's worn rather than stowed, he draws and replaces the tools as part of the action that uses them, costing no extra Interact. **ABP caveat:** Skill Potency is also an *item* bonus, so if Medicine ends up being one of his Skill Potency picks the two **do not stack** — take the higher. At a +2 Skill Potency the toolkit's bonus would be entirely redundant, though he'd still need to carry it, since Treat Wounds requires the kit regardless. |

---

## Consumables

### Alcohol

| Item | Quantity | Stored in | Price (each) | Notes |
|------|----------|-----------|---------------|-------|
| Small Flask Liquor (Random) | 100 | Pouch #1 | 1 sp | Standard alcohol item; DC 12 Fortitude, onset 10 minutes, escalating stages from minor bonus to unconsciousness to death on repeated failures. |
| Rambui (branded **Uncle Alben's Rambui**, "Guaranteed Harsh") | 150 | Pouch #1 | 1 sp | Alben's signature rambutan brandy — mechanically identical alcohol consumable, distinct in name/flavor per `background.md`/`concept.md`. See [rambui.md](rambui/rambui.md#the-brand-uncle-albens-rambui) for the full brand/label details. |
| Emergency Rambui (branded **Uncle Alben's Emergency Rambui**) | 40 | Pouch #2 | 1 sp | A dedicated backup stash, filed with the scrolls rather than with the bar — which is the point of calling it *emergency*. |
| Rambui - The Last Drop (branded **Uncle Alben's Rambui — The Last Drop**) | 10 | Pouch #2 | 1 sp | The good stuff — reserved, presumably, for special occasions or genuine emergencies. |

All four quantities are **unchanged from the prior export** — nothing was drunk, sold, or restocked on the books.

### Scrolls, Wands, and Potions (stored in Spacious Pouch #2 unless noted)

Items marked ⭑ **new** appeared between the level-12 and level-13 exports (the **Elixir of Life (Greater)** is new at level 15; the **Scroll of Banishment (Rank 5)** is gone at level 15, presumably used). Two lines are **gone**: the **Potion of Quickness** and the **Scroll of Lock (Rank 1)**, presumably used. Every other line has the same quantity as before.

| Item | Level | Price | Quantity |
|------|-------|-------|----------|
| Scroll of Air Bubble (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Cleanse Cuisine (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Create Water (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Putrefy Food and Drink (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Restyle (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Mending (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Heal (Rank 1) | 1 | 4 gp | 2 |
| Scroll of Bless (Rank 1) | 1 | 4 gp | 1 |
| Scroll of Command (Rank 1) | 1 | 4 gp | 2 |
| Scroll of Water Breathing (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Resist Energy (Rank 2) | 3 | 12 gp | 2 |
| Scroll of Darkness (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Dispel Magic (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Restoration (Rank 2) | 3 | 12 gp | 2 |
| Scroll of Translate (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Water Walk (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Gentle Breeze (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Enhance Victuals (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Status (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Faerie Fire (Rank 2) | 3 | 12 gp | 1 |
| Scroll of Ring of Truth (Rank 3) | 5 | 30 gp | 1 |
| Scroll of Locate (Rank 3) | 5 | 30 gp | 1 |
| Scroll of Show the Way (Rank 3) | 5 | 30 gp | 1 |
| Scroll of Harm (Rank 3) | 5 | 30 gp | 4 |
| Scroll of Mind of Menace (Rank 3) | 5 | 30 gp | 1 |
| Scroll of Wall of Virtue (Rank 3) | 5 | 30 gp | 1 |
| Scroll of Speak with Plants (Rank 3) | 5 | 30 gp | 1 |
| Scroll of Unfettered Movement (Rank 4) | 7 | 70 gp | 1 |
| Scroll of Restoration (Rank 4) | 7 | 70 gp | 1 |
| Scroll of Fly (Rank 4) | 7 | 70 gp | 1 |
| Scroll of Discern Lies (Rank 4) | 7 | 70 gp | 1 |
| Scroll of Ghostly Tragedy (Rank 4) | 7 | 70 gp | 1 |
| Scroll of Implement of Destruction (Rank 4) | 7 | 70 gp | 1 |
| Scroll of Silence (Rank 4) ⭑ **new at 16** | 7 | 70 gp | 2 |
| Scroll of Planar Tether (Rank 4) ⭑ **new** | 7 | 70 gp | 1 |
| Scroll of Rewinding Step (Rank 5) ⭑ **new** | 9 | 150 gp | 1 |
| Scroll of Speak with Stones (Rank 5) ⭑ **new** | 9 | 150 gp | 1 |
| Scroll of Spiritual Transport (Rank 5) | 9 | 150 gp | 1 (**in the Retrieval Belt**, not pouch #2) |
| Wand of Heal (Rank 1) | 3 | 60 gp | 1 |
| Wand of Pampered Pet | 4 | 75 gp | 1 |
| Wand of Dispel Magic (Rank 2) ⭑ **new** | 5 | 160 gp | 1 |
| Wand of Marvelous Mount (Rank 2) | 5 | 160 gp | 1 |
| Wand of Haste (Rank 3) ⭑ **new** | 7 | 360 gp | 1 |
| Wand of Invisibility (Rank 2) ⭑ **new** | 5 | 160 gp | 1 |
| Wand of Tailwind (Rank 2) ⭑ **new** | 5 | 160 gp | 1 |
| Invisibility Potion | 4 | 20 gp | 1 |
| Potion of Disguise (Lesser) | 5 | 30 gp | 1 |
| Potion of Disguise (Moderate) ⭑ **new** | 8 | 100 gp | 1 |
| Healing Potion (Moderate) | 6 | 50 gp | 1 (carried loose, not in a pouch) |
| **Elixir of Life (Greater)** ⭑ **new** | 13 | 600 gp | 1 (worn / on hand). Alchemical elixir: **heals 7d6+18** (avg 42.5) and has the usual elixir-of-life bonus against disease and poison. One action, no slot. A much bigger drink than the Healing Potion (Moderate). |

**Note:** The Spacious Pouches double as the storage system behind the Cabinet's hundred-keg stock — kegs are purchased from real regional suppliers and delivered by magical courier, not conjured. See [liquor.md](rambui/liquor.md#stocking-the-cabinet-without-a-hundred-kegs).

---

## Currency

| Denomination | Quantity (L16) | Prior exports (L13 / L12 `…QX-2`) | First L12 export |
|---------------|----------|--------------------|-----------------|
| Platinum Pieces | 0 | 0 | 0 |
| **Gold Pieces** | **3,257** | 63 (L15) / 3,706 (L13) | 1,986 |
| Silver Pieces | 218 | 218 | 0 |
| Copper Pieces | 330 | 329 | 0 |

**Total on hand: ≈ 3,279 gp** (3,257 gp, 218 sp, 330 cp).

> **GM Note — gold recovered (level 15 → 16).** Gold rose **3,194 gp** (63 → 3,257) and the only recorded purchase is two **Scrolls of Silence (Rank 4)** (140 gp at list), so income is roughly **3,330 gp** if the scrolls were bought. Copper rose by 1. Nothing in the folder records the source. With this much gold he can restart [purchase.md](purchase.md).

> **GM Note — the gold is nearly gone (level 13 → 15).** Gold fell **3,643 gp** (3,706 → 63). At list price the new gear costs **5,655 gp**: Charm of Fire Resistance (Major) 4,400, Force Shield 650, Elixir of Life (Greater) 600, Spiral Rapier 5. That means roughly **2,000 gp of income** since the level-13 export, if everything was bought at list, and nothing in this folder records where it came from. The Provocator Dedication's access requirement (the eberarks in the Irorium) hints at an arena source. Silver and copper did not move.

> **GM Note — another large gold increase (level 12 → 13).** Gold rose by **2,960 gp** (746 → 3,706) *and* he acquired **2,200 gp** of new gear at list: Retrieval Belt 600, Sleeves of Storage 600, Decanter of Endless Water 320, Wand of Haste 360, Wand of Invisibility 160, Wand of Tailwind 160. That implies roughly **5,160 gp of income** since the last export, if every purchase was at list. Nothing in this folder records the source. The Greater Flaming and Size Changing runes are also unaccounted for, since nothing records buying them, so the real total may be higher.

> **GM Note — the shopping trip is 90 gp short.** At list price the ten new items cost **1,330 gp**, but gold dropped by only **1,240 gp** (1,986 → 746), and silver and copper didn't move. The gap is exactly the price of the **Potion of Quickness** (90 gp), which is also the only new purchase that isn't filed in pouch #2 — it's carried loose. Likely explanations: the potion came from somewhere else (loot, a gift, a Qualifiers prize), or the ledger missed one purchase. Worth a one-line confirmation. It doesn't change anything mechanically.

> **GM Note — a large unexplained windfall (level-11 → first level-12 export).** Gold went from 135 gp to 1,986 gp *and* he bought 2,710 gp of new gear in the same interval (Holy Prayer Beads 1,400 + Spacious Pouch III 1,200 + Aeon Stone 60 + Healer's Toolkit 50). That implies roughly **4,560 gp of income** since the level-11 export, plus the odd silver and copper. The Qualifiers are the obvious source (see [qualifiers.md](session-notes.md) — "Monte Hall type game," 7 feathers, prize challenges), but nothing in this folder records the actual award. Worth writing down while it's still fresh; it's the largest single change in his finances on record.

---

## GM Note — Changes from prior export

### `…QX-5.json` (level 16) vs. `…QX-4.json` (level 15)

**Acquired:** Scroll of Silence (Rank 4) ×2 (7th-level item, 70 gp each), in pouch #2.

**Changed:** gold 63 → 3,257; copper 329 → 330.

**Active effect:** *Spell Effect: Bless* (from Eternal Blessing) appears alongside *Tailwind*.

**Unchanged:** every other item and quantity, including the Spiral Rapier, Force Shield, Charm of Fire Resistance, Elixir of Life (Greater), the maul, the Full Plate and all four alcohol lines.

---

### `…QX-4.json` (level 15) vs. `…QX-3.json` (level 13)

**Acquired (4 items, 5,655 gp at list):**

| Item | Level | Price | Stored |
|------|-------|-------|--------|
| Charm of Fire Resistance (Major) | 14 | 4,400 gp | worn, invested |
| Force Shield | 9 | 650 gp | held |
| Elixir of Life (Greater) | 13 | 600 gp | worn / on hand |
| Spiral Rapier | 0 | 5 gp | held |

**Gone:** Scroll of Banishment (Rank 5) (presumably used).

**Changed:** gold 3,706 → 63 (silver and copper unchanged).

**Unchanged:** both Type I pouches, the Type III pouch (still empty), Sleeves of Storage, Retrieval Belt, Decanter, Collar of Empathy, Flask of Fellowship, Holy Prayer Beads, Aeon Stone, Quick Runner's Shirt, Healer's Toolkit, the maul (Greater Flaming), the Full Plate (Size Changing), and all four alcohol lines. Every other scroll, wand and potion has the same quantity.

**Active effect on the sheet:** *Spell Effect: Tailwind (8 hours)* (+10 ft status bonus to Speed).

---

### `…QX-3.json` (level 13) vs. `…QX-2.json` (level 12)

**Acquired (6 items, 2,200 gp at list):**

| Item | Level | Price | Stored |
|------|-------|-------|--------|
| Retrieval Belt (Greater) | 9 | 600 gp | worn, invested |
| Sleeves of Storage (Greater) | 9 | 600 gp | worn, invested |
| Decanter of Endless Water | 7 | 320 gp | worn |
| Wand of Haste (Rank 3) | 7 | 360 gp | Pouch #2 |
| Wand of Invisibility (Rank 2) | 5 | 160 gp | Pouch #2 |
| Wand of Tailwind (Rank 2) | 5 | 160 gp | Pouch #2 |

**Gone:** Wooden Shield, Potion of Quickness, Scroll of Lock (Rank 1).

**Moved:** Scroll of Spiritual Transport (Rank 5) from pouch #2 to the Retrieval Belt.

**Upgraded:** Maul rune **flaming → greater flaming**. Full Plate gained a **Size Changing** property rune.

**Changed:** gold 746 → 3,706 (silver and copper unchanged).

**Unchanged:** both Type I pouches and their contents (apart from the items above), the Type III pouch (still empty), Collar of Empathy, Flask of Fellowship, Holy Prayer Beads, Aeon Stone, Quick Runner's Shirt, Healer's Toolkit, and all four alcohol lines at the same quantities.

---

### `…QX-2.json` vs. `…QX.json` (both level 12)

Only the inventory changed. Level, HP, ability scores, skill ranks, save and armor proficiencies, feats, known spells, and every prepared slot are identical, and so is every pre-existing item.

**Acquired (10 items, 1,330 gp at list, 1,240 gp actually spent — see Currency):**

| Item | Level | Price | Stored |
|------|-------|-------|--------|
| Wand of Dispel Magic (Rank 2) | 5 | 160 gp | Pouch #2 |
| Wand of Marvelous Mount (Rank 2) | 5 | 160 gp | Pouch #2 |
| Scroll of Silence (Rank 4) ⭑ **new at 16** | 7 | 70 gp | 2 |
| Scroll of Planar Tether (Rank 4) | 7 | 70 gp | Pouch #2 |
| Scroll of Banishment (Rank 5) | 9 | 150 gp | Pouch #2 |
| Scroll of Rewinding Step (Rank 5) | 9 | 150 gp | Pouch #2 |
| Scroll of Speak with Stones (Rank 5) | 9 | 150 gp | Pouch #2 |
| Scroll of Spiritual Transport (Rank 5) | 9 | 150 gp | Pouch #2 |
| Potion of Disguise (Moderate) | 8 | 100 gp | Pouch #2 |
| Potion of Quickness | 8 | 90 gp | carried loose |
| Quick Runner's Shirt | 5 | 150 gp | worn, invested |

All ten came off [purchase.md](purchase.md), which has been trimmed to the three items still outstanding.

**Still empty:** the Spacious Pouch (Type III). Everything new went into the already-crowded pouch #2.

### `…QX.json` (level 12) vs. `unclealben11v1.json` (level 11)

Only these inventory lines moved:

**Acquired (4 items, 2,710 gp):**

| Item | Level | Price |
|------|-------|-------|
| Holy Prayer Beads (Greater) | 11 | 1,400 gp |
| Spacious Pouch (Type III) | 11 | 1,200 gp |
| Aeon Stone (Pearly White Spindle) | 3 | 60 gp |
| Healer's Toolkit (Expanded) | 3 | 50 gp |

**Changed:** currency (see above); the maul's potency and striking runes zeroed out — **correct under ABP**, and presumably a cleanup pass rather than a loss (see the ABP box at the top of this file). Its damage went **up** this level regardless, from 2 dice to 3, because Devastating Attacks hit at 12th.

**Unchanged:** everything else. All 44 consumables at identical quantities, both Type I pouches and their contents, the Full Plate and its (ABP-suppressed) runes, the Wooden Shield, the Collar of Empathy, and the Flask of Fellowship.

**Note on the purchase list:** none of these four items were on [purchase.md](purchase.md). The wishlist purchases came in the next export (above).

---

## Cross-References

- [character.md](character.md) — Full mechanical character sheet
- [spells.md](spells.md) — Spellcasting stats, prepared combat loadout, and deity details
- [escapeplan.md](plans/escapeplan.md) — Staged escape procedure using the Invisibility Potion, both Potions of Disguise, the Potion of Quickness, the Quick Runner's Shirt, and the Rewinding Step and Spiritual Transport scrolls listed here
- [purchase.md](purchase.md) — What's still on the wishlist
- [concept.md](concept.md) — Character concept and voice
- [background.md](background.md) — Narrative background
