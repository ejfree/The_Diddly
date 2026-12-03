---
title: Uncle Alben — Character Sheet
updated: 2026-12-02
tags: ["solo", "uncle-alben", "pf2e", "character-sheet"]
---

# Uncle Alben

> **Source:** reconciled against `assets/foundryvttjson/fvtt-Actor-uncle-alben-9MuIf1CmSuTUk4QX-5.json` (current export, **level 16**). Prior exports: `…QX-4.json` (level 15), `…QX-3.json` (level 13), `…QX-2.json` (level 12), `…QX.json` (level 12), `unclealben11v1.json` (level 11). See "GM Note — Changes from prior export" at the bottom of this file.
>
> **⚙ This campaign uses Automatic Bonus Progression.** Fundamental runes (potency, striking, resilient) don't exist; their equivalents are granted automatically by level. Property runes still work normally. Every derived number on this sheet already includes his ABP bonuses — see [Automatic Bonus Progression](#automatic-bonus-progression) below for the table and what's still unassigned.

**Ancestry/Heritage:** Orc / Rainfall Orc
**Background:** Barkeep
**Class:** Cleric (Warpriest Doctrine) with Gladiator and Provocator archetypes
**Deity:** Cayden Cailean ("The Accidental God", "C Squared")
**Level:** 16 — *level 12 was reached during the Qualifiers, Day 2 (see [qualifiers.md](session-notes.md))*
**Gender:** He/Him
**Age:** 36
**Height:** 6 ft 9 in (2.06 m)
**Weight:** 430 lb (195 kg)
**Size:** Medium
**Alignment/Key Ability:** Wisdom (key ability)

## Ability Scores

| STR | DEX | CON | INT | WIS | CHA |
|-----|-----|-----|-----|-----|-----|
| 20 (+5) | 10 (+0) | 19 (+4) | 10 (+0) | 19 (+4) | 18 (+4) |

**Boost history (from export):**
- **Ancestry (Orc):** Strength, Wisdom
- **Background (Barkeep):** Constitution (forced choice of Con/Cha), Strength (free)
- **Level 1 (4 free boosts):** Strength, Constitution, Wisdom, Charisma
- **Level 5 (4 free boosts):** Strength, Constitution, Wisdom, Charisma
- **Level 10 (4 free boosts):** Constitution, Wisdom, Strength, Charisma
- **Level 15 (4 free boosts, new):** Wisdom, Strength, Constitution, Charisma

Dexterity and Intelligence have never been boosted. **New at 15th:** Str 19 → 20 (**mod +4 → +5**), Con 18 → 19 and Wis 18 → 19 (mods stay +4, since a boost above 18 adds only 1), Cha 16 → 18 (**mod +3 → +4**).

> **GM Note — scores are computed, not exported.** The Foundry export holds no ability scores, only the boost table above. The new values are the level-13 scores plus the 15th-level boosts. The export's **HP of 205** is consistent with Con +4 (10 + 15 × 13), which confirms the Con modifier.

---

## Defenses

**AC** 36 (10 + 0 Dex + 18 trained heavy armor proficiency + 6 Full Plate + **2 ABP Defense Potency**). Raising the **Force Shield** adds its circumstance bonus on top (+2 for a standard shield; check the item). **Divine Defense** (13th) raises *unarmored* defense to expert, which only matters out of armor: unarmored AC is 10 + 0 Dex + 20 expert + 2 = **32**, still under 36 in the plate.
**Hero Points** 0 / 3
**HP** 218 / 218 (Ancestry 10 + Class 8/level × 16 + Con 4/level × 16 + Toughness +1/level × 16)
**Resolve/Recovery:** Toughness reduces recovery check DC by 1 (from Toughness general feat)
**Class DC** 32 (10 + 18 trained + Wis +4) — but Third Doctrine lets him substitute his **Spell DC 34**, which is always higher, so use 34 for anything that says "class DC or spell DC, whichever is higher."
**Speed** 30 ft (Orc 25 + **Fleet** +5); **25 ft in Full Plate** (Str requirement met, so the penalty is −5). Quick Runner's Shirt Strides get +10, so **35 ft each**. *Spell Effect: Tailwind* (+10 ft status) is currently on the sheet and does not stack with the Shirt's *item* bonus, so it adds on top of it.

| Save | Proficiency | Total |
|------|-------------|-------|
| Fortitude | **Master** (via **Fifth Doctrine**) | **+28** (Con +4, master bonus +22, ABP Save Potency +2). **A success is a critical success.** |
| Reflex | Expert (via Reflex Expertise feat) | **+22** (Dex +0, expert bonus +20, ABP Save Potency +2) |
| Will | Master (via Resolute Faith feat) | **+28** (Wis +4, master bonus +22, ABP Save Potency +2). **A success is a critical success.** |

> **GM Note — where the save bonus comes from.** His item bonus to every save is from **ABP Save Potency**, *not* from the resilient rune still recorded on his Full Plate — ABP suppresses that rune entirely. It rose from +1 to **+2 at 14th**, as predicted on the level-13 sheet. These totals hold whether or not he's wearing the plate.

- **Resolute Faith:** Will proficiency is master; a success on a Will save becomes a critical success.
- **Fifth Doctrine (Warpriest):** Fortitude proficiency is master; a success on a Fortitude save becomes a critical success.
- **Reflex Expertise:** Reflex proficiency raised to expert.
- **Sanguine Tenacity:** Enfeebled and Drained (and their HP loss) affect Alben as if the condition value were 1 lower; resistance 5 to persistent bleed damage; recovery DC from persistent bleed reduced to 11 (6 with effective aid).
- **Orc Ferocity** (once per day): if reduced to 0 HP but not killed outright, Alben remains at 1 HP instead, and his Wounded condition increases by 1.
- **Undying Ferocity:** whenever Orc Ferocity triggers, Alben also gains temporary HP equal to his level (**16**).
- **Charm of Fire Resistance (Major)** (worn, invested): **resistance 15 to fire**.

> **GM Note — Living for the Applause is gone.** The level-13 sheet had a second "stay at 1 HP" effect from the Gladiator archetype. The level-15 export replaced that archetype feat with **Call Your Shot**. Orc Ferocity is now the only drop-to-1-HP effect, so the priority note in [actionplans.md](plans/actionplans.md) no longer applies.

---

## Perception & Senses

**Perception** Expert, total **+26** (Wis +4, expert bonus +20, **ABP Perception Potency +2**) — proficiency improved via the **Perception Expertise** class feature. Perception Potency rises to +3 at 19th.
**Senses:** Darkvision

---

## Skills

Totals below are computed from the export's proficiency ranks, the new ability modifiers (Str +5, Cha +4) and the four recorded ABP modifiers. At 16th: trained **+18**, expert **+20**, master **+22**, legendary **+24** (level plus rank bonus).

| Skill | Rank | Total | Notes |
|-------|------|-------|-------|
| Acrobatics | Untrained | +0 | — |
| Arcana | Untrained | +0 | — |
| Athletics | Expert | **+25** | Str +5; +2 circumstance on Climb/Swim (Rainfall Orc) |
| Crafting | Untrained | +0 | — |
| Deception | Untrained | +4 | Cha +4 |
| Diplomacy | Expert | **+24** | Cha +4; trained from Barkeep background |
| Intimidation | Trained | **+25** | 18 + Cha 4 + **ABP +3** |
| Medicine | Trained | **+22** | **+23** with the Healer's Toolkit (Expanded) — see [inventory.md](inventory.md) |
| Nature | Trained | **+22** | Trained via Beast Trainer feat |
| Occultism | **Expert** (new) | **+22** | 20 + Int 0 + **ABP +2**. Untrained at 13th. |
| Performance | **Legendary** (new) | **+30** | 24 + Cha 4 + **ABP +2**. **+32** for the specialty in **Virtuosic Performer** (the Rambui ceremony). |
| Religion | **Legendary** (new) | **+30** | 24 + Wis 4 + **ABP +2**. Also the check used for **Trick Magic Item** on divine items. |
| Society | Untrained | +0 | — |
| Stealth | Untrained | +0 | — |
| Survival | Untrained | +4 | Wis +4 |
| Thievery | Untrained | +0 | — |
| **Lore: Alcohol** | **Expert** (was trained) | **+20** | From Barkeep background; **Assurance (Lore: Alcohol/Rambui)** fixes it at **30** |
| **Lore: Theater** (new) | Trained | +18 | From Operatic Adventurer |
| **Lore: Gladiators** (new) | Legendary | +24 | From Gladiator Dedication's free Lore |

> **GM Note — where the new ranks come from.** **Performance** went trained → legendary: **Provocator Dedication** made him expert, **Operatic Adventurer** made him master "and at 15th level legendary", and the skill increases fill the rest. **Religion** reached legendary at 15th through a skill increase. **Occultism** is expert and carries a +2 Skill Potency pick (confirmed).
>
> **Lore ranks confirmed.** The player confirmed against Pathbuilder that **Theater Lore is trained (+18 now)** and **Gladiators Lore is legendary (+24 now)**. Use the table values. *(Operatic Adventurer's "expert in Theater Lore" text and a normally trained Gladiators Lore don't match, but Pathbuilder is the source of truth here.)*
>
> **Intimidation is still only trained.** The Gladiator's Roar prerequisite no longer matters, since the feat is gone.

**Notable skill feats** (level-15 export):
- **Hobnobber** — Gather Information takes half the normal time (typically 1 hour instead of 2).
- **Impressive Performance** — Make an Impression using **Performance** instead of Diplomacy. Perform for 10 minutes and he can Make an Impression on up to **10** audience members who stayed the whole time, with no penalty; **20** at 1 hour, **50** at 2 hours.
- **Fascinating Performance** — When he Performs, compare the result to one observer's Will DC; on a success the target is **fascinated** for 1 round (in a combat-like situation he must critically succeed, and Perform gains the incapacitation trait). At **legendary** Performance, he can fascinate **any number** of observers at once. The chosen target is immune for 1 hour.
- **Virtuosic Performer (Rambui Ceremony)** — +2 circumstance bonus (master or better) to Performance checks of one specialty. Chosen for the Rambui ceremony, see [rambui-ceremony.js](assets/scripts/rambui-ceremony.js).
- **Operatic Adventurer** — Master in Performance, legendary at 15th; expert in Theater Lore. When he is the focus of a crowd (stage, arena), he gets a **+3 circumstance bonus to initiative** rolled with Acrobatics, Intimidation, or Performance.
- **Legendary Performer** (**new — 16th-level skill feat slot**; requires legendary Performance and Virtuosic Performer): Creatures with any Society skill have heard of him and start **one step better** in attitude, shaped by his reputation. When he earns income with Performance, he **attracts higher-level audiences** than the location allows — typically up to his level or two levels above, whichever is higher — so rulers and angels travel to hear him.
- **Assurance (Lore: Alcohol/Rambui)** — Can forgo rolling Lore: Alcohol and take 10 + his proficiency bonus (**29**).
- **Train Animal** — Can teach an animal new Command-able actions over time.
- **Thorough Search** — Can Search more thoroughly at up to 1/4 Speed for a Perception bonus (and upgrade success to critical success) when Seeking.
- **Trick Magic Item** — Can attempt to activate a magic item he couldn't normally use, provided he knows what activating it does. Roll the skill matching the item's tradition: **Religion +30** for divine, Arcana/Nature/Occultism for the others (**Nature +22, Occultism +22, Arcana +0**). Success lets him activate the item for the rest of the turn; critical failure locks him out of that item until his next daily preparations. With Religion legendary this is now a strong option for divine items, and Nature and Occultism are no longer dead ends.

> **Retrained away:** **Skill Training (Performance)**, **Glad-Hand**, **Eyes of the City**, and **Titan Wrestler** are no longer on the sheet. Titan Wrestler's loss matters for the maul's shove trait: **Shoves and Trips now only work on creatures up to one size larger.**

---

## Class Features & Feats (by category)

### Ancestry (Orc / Rainfall Orc)
- **Rainfall Orc heritage:** +2 circumstance bonus to Athletics checks to Climb or Swim; +1 circumstance bonus to saving throws against disease.
- **Beast Trainer** (ancestry feat, 1st): Trained in Nature; grants the choice of the Pet general feat or Train Animal skill feat (Alben took both — see below and Skills).
- **Orc Ferocity** (ancestry feat, 5th): see Defenses above.
- **Undying Ferocity** (ancestry feat, 9th): see Defenses above.
- **Ferocious Beasts** (**new — ancestry feat, 13th**): All of his animal companions, pets, familiars, and bonded animals gain the **Orc Ferocity** feat, plus one reaction per round usable only for Orc Ferocity. Because he has **Undying Ferocity**, they also get its benefits when they use it. In practice this makes **Solomon** harder to kill: the duck gets his own Orc Ferocity, and Undying Ferocity's temporary HP with it.

### Background (Barkeep)
- Trained in Diplomacy and Lore: Alcohol.
- Grants the Hobnobber skill feat.

### Class (Cleric — Warpriest Doctrine)
- **Deity (Cleric):** Trained in one skill (Diplomacy, via background) and with the deity's favored weapon (rapier); sanctified holy (Cayden Cailean allows holy sanctification).
- **Cleric Spellcasting:** Prepared divine spellcaster; key ability Wisdom.
- **Doctrine — Warpriest:**
  - *First Doctrine:* Trained in light and medium armor; expert Fortitude saves; gains the **Shield Block** general feat; gains **Deadly Simplicity** (if favored weapon is simple/unarmed — see GM Note below).
  - *Second Doctrine (3rd):* Trained in martial weapons.
  - *Third Doctrine (7th):* Expert proficiency with deity's favored weapon, martial weapons, simple weapons, and unarmed attacks; critical hits with the favored weapon apply its critical specialization effect; can use spell DC in place of class DC.
  - *Fourth Doctrine (11th):* Spell attack modifier and spell DC proficiency increase to expert.
  - *Fifth Doctrine (15th)* (**new**): Fortitude proficiency rises to **master**, and a **success on a Fortitude save becomes a critical success**. Fortitude is now +28, with Will doing the same through Resolute Faith.
  - *Final Doctrine at 19th not yet reached.*
- **Divine Defense** (**new — class feature, 13th**): Unarmored proficiency rises to expert. Only matters out of armor (see Defenses).
- **Weapon Specialization** (**new — class feature, 13th**): **+2 damage** with weapons and unarmed attacks in which he's an expert (+3 at master, +4 at legendary). He is expert with martial and simple weapons through Third Doctrine, so it applies to the maul, the tankard, and the spiral rapier.
- **Divine Font (Healing):** Prepares additional *Heal* spells each day in dedicated "font" slots (see [spells.md](spells.md)).
- **Warpriest's Armor** (class feat, 2nd): Trained in heavy armor; whenever a class feature grants expert or greater proficiency in medium armor, he also gains that proficiency in heavy armor; treats armor of 2 Bulk or higher as 1 Bulk lighter. This is what makes his **Full Plate** (see [inventory.md](inventory.md)) usable at full proficiency, and with ABP Defense Potency +2 it produces his **AC 35** at 15th. **Updated from prior export** (`unclealben11v1.json`): this feat now occupies the 2nd-level class feat slot, having replaced **Domain Initiate (Might)** — see GM Note below.
- **Restorative Strike** (class feat, 4th): Cast a 1-action *harm* or *heal* spell (losing its manipulate trait) to heal himself, then make a melee Strike; +1 status bonus to the attack roll if using the deity's favored weapon; on a hit, a second willing creature adjacent to the target can be healed the same amount.
- **Channel Smite** (class feat, 6th; two-action activity): Expend a prepared *harm* or *heal* spell. Make a melee Strike; on a hit, the expended spell's 1-action version is cast on the target as additional damage (losing the manipulate trait), and the target automatically takes a failure (or critical failure, if the Strike crit) on its save. If the Strike misses, or the target isn't damaged by that energy type, the spell is expended with no effect. **New in this export**, replacing **Divine Rebuttal** at this feat slot.
- **Cast Down** (class feat, 8th; requires harmful or healing font): If the next action is casting *harm* or *heal* to damage a creature, that target is knocked prone if it takes any damage from the spell; on a critical failure against the spell, it also takes a −10-foot status penalty to Speed for 1 minute. **New in this export**, replacing **Advanced Domain** at this feat slot.
- **Zealous Rush** (**10th-level class feat slot**): Reaction — after casting a 1+ action divine spell affecting only himself/his equipment, Stride up to 10 feet (or full Speed if the spell took 2+ actions). *(Corrected: prior revisions of this sheet listed this in the 8th-level slot. The export has always had it at `class-10`; Cast Down holds `class-8`.)*
- **Replenishment of War** (**new — 12th-level class feat slot**): Whenever he damages a creature with a Strike using his deity's favored weapon, he gains temporary HP equal to **half his level (8)**, or **equal to his level (16)** if the Strike was a critical hit. The temporary HP lasts until the start of his next turn.
  > **GM Note — ruling: the Spiral Rapier counts as Cayden's favored weapon.** Confirmed by the player. With the rapier in hand, **Replenishment of War** (**8 temp HP**, **16** on a crit), **Restorative Strike's** +1 status bonus, **Third Doctrine's** critical specialization and **Deadly Simplicity**'s damage-die rule (if it applies to an advanced weapon, GM check) all work. None of them work with the maul or tankard, so don't grant the temp HP off those Strikes.
- **Purifying Breeze** (**new — 14th-level class feat slot**; requirement: his last action was casting a non-cantrip healing spell): Counteract each airborne disease or poison effect in a **15-foot emanation**, and every creature in it gets a **+1 status bonus to Fortitude saves** until the start of his next turn. A natural follow-up to a Font *Heal*.
- **Eternal Blessing** (**new — 16th-level class feat slot**; requires a holy deity): He is continuously surrounded by a **Bless** at a rank equal to half his level rounded up (**8th rank**), radius **15 feet** and fixed. He can Dismiss it, and it returns by itself after 1 minute. In practice **allies and Alben within 15 feet always have the Bless status bonus (+1 to attack rolls)**, which is why Bless is no longer a prepared spell.

### Archetype (Gladiator)

- **Gladiator Dedication** (archetype feat, 2nd): Grants the Additional Lore general feat for Gladiatorial Lore. At the start of a combat encounter with spectators, gain temporary HP equal to his character level (**16**) for 1 minute, and he can roll Performance for initiative instead of Perception.
  > **GM Note.** The export carries only one Lore item — **Lore: Alcohol**. **Gladiatorial Lore** from this dedication is not present on the sheet. Treat it as trained (+14, Int +0) unless the player intended to drop it.
- **Play to the Crowd** (archetype feat, 4th): Trigger — reduce an enemy to 0 HP during a non-trivial encounter with spectators. Attempt a Performance check (DC set by GM, typically standard level DC or Make an Impression DC, whichever is higher); success grants one benefit, critical success grants two: temporary HP equal to character level (**16**, 1 minute), +1 circumstance bonus to AC until end of next turn, or +1 circumstance bonus to next attack roll before end of next turn.
- **Performative Weapons Training** (archetype feat, 6th): Treats the Bo Staff, Dueling Cape, Spiked Chain, Sword Cane, Trident, War Flail, and Whip as simple weapons for proficiency; critical hits with these weapons apply their critical specialization effect.
- **Call Your Shot** (**new — archetype feat, 8th slot**; replaces *Living for the Applause*): When he successfully **Plays to the Crowd**, a new option joins the benefits list: choose a creature within 30 feet that can see him to become **Frightened 2** (emotion, fear, mental, visual).
- **Big Debut** (archetype feat, 10th): Once per day, trigger before rolling initiative — Alben voluntarily goes last in the initiative order instead of rolling. Enemies who can see him must succeed at a Will save against his class DC or spell DC (whichever is higher) or become Stunned 1 (Stunned 2 on a critical failure). As his first action on his first turn, he can Interact to draw/stow a light-Bulk item as a free action; if it's a small garment or accessory (fan, gloves, wine glass, etc.), he gains a +1 circumstance bonus to Charisma-based skill checks until the end of his turn.
- **Provocator Dedication** (**new — archetype feat, 12th slot**; replaces *Gladiator's Roar*; prerequisites Str +2, Cha +2; Access: defeat the eberarks in the Irorium): Trained in simple and martial weapons and **one advanced weapon** (the **Spiral Rapier**, see [inventory.md](inventory.md)); a critical success with that weapon also applies its critical specialization. Becomes **expert in Performance** and in Athletics or Acrobatics (he was already expert in Athletics, so the extra rank goes to Performance). It is the prerequisite for **Murderer's Circle**, and with Gladiator Dedication it unlocked **Operatic Adventurer**.
- **Murderer's Circle** (**new — archetype feat, 14th**; requires Provocator Dedication): Strike a target within reach, then **Step** to any other open space adjacent to that target. The target is **off-guard** against his next Strike this turn.
- **Cartwheel Dodge** (**new — archetype feat, 16th**; requires Provocator Dedication; not off-balance or overburdened): **Reaction** when he succeeds or critically succeeds at a **Reflex save** — Step up to 10 feet. With Reflex +22 this triggers often against area effects.

#### Signature Moves — Big Debut

Alben has three of these and rotates between them; which one he opens with is a read on the room, not a fixed routine. All three use the same numbers — **Will DC 34** (his spell DC, usable in place of class DC via Third Doctrine) — and all three lean on the same piece of the feat: **he goes last on purpose.** A barkeep's authority isn't exercised when the night starts. It's exercised when he decides the night is over.

Each move also names the **light-Bulk accessory** he draws as his free Interact, which is what earns the +1 circumstance bonus to Charisma-based checks for that turn.

**1. "Last Call"** — *barkeep's authority as a weapon.*
He lets the entire round happen without him. Then he sets one boot on something solid — a table, a rail, a body — and calls last call the way he'd end any ordinary night: cheerfully, unhurried, and with absolute finality. The save isn't against fear. It's the involuntary flinch of every person in the room who has ever been told the night is over by a man that size.
- **Accessory:** his keg holy symbol rung once against the cask head of his maul.
- **Use it when:** the fight is already loud and going badly, and he needs the room to stop and look at him. This is his default when he's arriving *into* trouble rather than starting it.

**2. "The Toast"** — *Cayden's own move.*
Cup raised first to the god, then tilted to the enemy — a real toast, warmly meant, without a trace of irony in it. He wishes them well. He means it. They save against the dawning understanding that he is not remotely afraid of them and does not need to be. A direct descendant of the way he blesses a batch and toasts his god with the same cup in the Sanctum (see [distillerysanctum.md](church/plans/distillerysanctum.md)).
- **Accessory:** the cup itself, or the keg holy symbol raised in his off hand.
- **Use it when:** the enemy is someone he'd genuinely rather not fight, or someone whose dignity he's about to take apart. This is the most Caydenite of the three and the one to reach for when the fight has a moral shape to it.

**3. "Guaranteed Harsh"** — *the brand, as a delivery system.*
He takes a long pull of his own Rambui. Holds it. Swallows. Exhales. The exhale is the threat. Anyone in the front rank saves against the fumes and everything the fumes imply about the man willing to drink that on purpose (see [rambui.md](rambui/rambui.md#the-brand-uncle-albens-rambui)).
- **Accessory:** the bottle or flask he just drank from.
- **Use it when:** the table needs a laugh, or the opposition has been taking themselves too seriously. Mechanically identical to the others; tonally the cheapest shot he owns, and he knows it.

> **The choreography** that all three moves share (the walk-in, the stamps, the plant, and the closing diagonal-arms pose) is in [arenaroutine.md](plans/arenaroutine.md).

> **GM Note.** These are flavor variants on a single feat, not three separate abilities — Big Debut remains **once per day**, DC 34, Stunned 1 (Stunned 2 on a critical failure), and the accessory bonus is **+1 circumstance to Charisma-based skill checks until the end of that turn** regardless of which move is used. Pick the move at the table for tone; the numbers never change. Note also that the Gladiator Dedication temp HP (equal to level — **13** — with spectators) is already active before he acts, which is what lets him spend his opening beat on a performance instead of a defense.
>
> **GM Note — Gladiator's Roar is gone.** The level-15 export no longer has it (the 12th archetype slot now holds Provocator Dedication). Big Debut's DC is now **34**.

### General Feats
*(General feat slots come at 3rd, 7th, 11th, and 15th; all four are spent. The next is at 19th.)*
- **Toughness** (**3rd-level general feat slot**): Max HP increases by his level; recovery check DC reduced by 1. *(Corrected: prior revisions listed this at 1st, which was the feat's own level requirement, not his slot. The export has it at `general-3`.)*
- **Thorough Search** (7th-level general feat slot): see Skills above.
- **Sanguine Tenacity** (11th-level general feat slot): see Defenses above.
- **Fleet** (**new — 15th-level general feat slot**): Speed +5 feet. Base Speed 25 → **30 ft**; in Full Plate **25 ft**.

### Other Feats
- **Pet** (general feat, granted via Beast Trainer): Grants a Tiny animal companion with the minion trait (this is the crunch behind Alben's duck, Solomon — see `concept.md`/`background.md` for his identity and role; his stat math follows the Pet feat's rules: level equals Alben's, 5 HP/level, uses Alben's saves/AC before circumstance or status bonuses, Speed 25 ft., low-light vision, plus 2 chosen pet abilities). **The Collar of Empathy** (see [inventory.md](inventory.md)) mechanically reinforces this bond — see its entry for details.
- **Shield Block** (granted via First Doctrine): Reaction to reduce incoming physical damage by the shield's Hardness when a shield is raised. **Live again at 15th** — he now owns the **Force Shield** (Hardness 8; see [inventory.md](inventory.md)).
- **Deadly Simplicity** (granted via First Doctrine): Increases the favored weapon's damage die by one step when wielding it.

---

## Languages

As recorded in the export: **none selected** (no additional language details given).

---

## Automatic Bonus Progression

This campaign runs the **Automatic Bonus Progression** variant. Fundamental runes — **potency, striking, and resilient** — do not exist here. Nobody buys them, etches them, or loses them; the character receives their equivalents automatically at fixed levels. **Property runes (flaming, corrosive, ghost touch, etc.) are unaffected and still work normally, and under ABP they no longer require a potency rune to be etched onto.**

### What Alben has at level 16

| ABP benefit | Value at 16 | Gained at | Next upgrade | Where it shows up |
|---|---|---|---|---|
| **Attack Potency** | **+3** item bonus to weapon and unarmed attack rolls | L10, **+3 at L16 (new)** | — | Maul **+28**, tankard **+28**, spiral rapier **+28** |
| **Devastating Attacks** | **3 weapon damage dice** | L12 | 4 dice at **L18** | Maul **3d12+9**, tankard **3d6+7** |
| **Defense Potency** | +2 item bonus to AC | L11 | +3 at **L17** | **AC 36** |
| **Save Potency** | **+2** item bonus to all saves | L8 (+2 at L14) | +3 at **L20** | Fort +28 / Ref +22 / Will +28 |
| **Perception Potency** | +2 item bonus to Perception | L7 (+2 at L13) | +3 at **L19** | **Perception +26** |
| **Skill Potency** | recorded as four custom modifiers (below) | L3 / L6 / L9 / L13 / L15 | — | see Skills |

### Not covered by ABP

ABP grants **nothing to spellcasting**. His **Spell DC 34** and **spell attack +24** come purely from Fourth Doctrine's expert proficiency, and they don't get an item bonus at any level. Same for his **Class DC 31**.

### Skill Potency — now recorded

The level-13 sheet flagged four unassigned Skill Potency picks. The level-15 export answers it in `system.customModifiers`, entered as untyped custom modifiers:

| Skill | Modifier in export | Label in export |
|---|---|---|
| **Intimidation** | **+3** | "APB" |
| **Occultism** | **+2** | "ABO" |
| **Performance** | **+2** | "ABP" |
| **Religion** | **+2** | "ABP" |

All four are included in the Skills table below.

> **GM Note — confirmed.** The player confirmed these four modifiers match Pathbuilder (Intimidation +3, Occultism +2, Performance +2, Religion +2). Treat them as correct. The labels in Foundry are misspelled ("APB", "ABO"), which is cosmetic.
>
> The **item-bonus stacking** rule still holds for the two items he owns: the Flask of Fellowship (Diplomacy) and the Healer's Toolkit (Medicine) don't stack with Skill Potency. Neither skill has a Skill Potency pick, so both items work in full.

---

## Feat Timeline (by character level)

Rebuilt from the `location` field of every feat in the **level-15** export, so each row is the slot the feat actually occupies rather than the feat's own level requirement. Alben takes both a **class feat** and an **archetype feat** at every even level (**Free Archetype**). Several slots hold different feats than in the level-13 export, because a number of earlier picks were retrained (see the change notes below).

| Level | Class feature | Class feat | Archetype feat | Skill feat | General feat | Ancestry feat |
|-------|---------------|-----------|----------------|-----------|--------------|---------------|
| 1 | Deity (Cleric), Cleric Spellcasting, Doctrine, Warpriest, First Doctrine, First Doctrine (Warpriest), Divine Font (Healing), Shield Block, Deadly Simplicity | — | — | Hobnobber *(background)* | Pet *(via Beast Trainer)* | Beast Trainer |
| 2 | — | Warpriest's Armor | Gladiator Dedication | Impressive Performance | — | — |
| 3 | Second Doctrine, Second Doctrine (Warpriest), Perception Expertise, Reflex Expertise | — | — | — | Toughness | — |
| 4 | — | Restorative Strike | Play to the Crowd | Trick Magic Item | — | — |
| 5 | — | — | — | — | — | Orc Ferocity |
| 6 | — | Channel Smite | Performative Weapons Training | Train Animal | — | — |
| 7 | Third Doctrine, Third Doctrine (Warpriest) | — | — | — | Thorough Search | — |
| 8 | — | Cast Down | Call Your Shot | Virtuosic Performer (Rambui Ceremony) | — | — |
| 9 | Resolute Faith | — | — | — | — | Undying Ferocity |
| 10 | — | Zealous Rush | Big Debut | Assurance (Lore: Alcohol/Rambui) | — | — |
| 11 | Fourth Doctrine, Fourth Doctrine (Warpriest) | — | — | — | Sanguine Tenacity | — |
| 12 | — | Replenishment of War | Provocator Dedication | Operatic Adventurer | — | — |
| 13 | Divine Defense, Weapon Specialization | — | — | — | — | Ferocious Beasts |
| 14 | — | Purifying Breeze | Murderer's Circle | Fascinating Performance | — | — |
| 15 | Fifth Doctrine, Fifth Doctrine (Warpriest) | — | — | — | Fleet | — |
| **16** | — | **Eternal Blessing** | **Cartwheel Dodge** | **Legendary Performer** | — | — |

*(Fascinating Performance sits in the `skill-14` slot, Assurance in `skill-10`, and Legendary Performer in `skill-16`, as the export records them.)*

---

## GM Note — Changes from prior export

### Level 15 → 16 (`…QX-5.json` vs. `…QX-4.json`)

Ability scores, skill ranks, the four Skill Potency modifiers and the boost table are **unchanged**; the new numbers come from the level bonus and **ABP Attack Potency +3 at 16th**. Computed by hand, as before.

| Statistic | Was (L15) | Now (L16) | Driver |
|-----------|-----------|-----------|--------|
| HP | 205 | **218** (matches export) | level |
| AC | 35 | **36** | level |
| Perception | +25 | **+26** | level |
| Fortitude / Reflex / Will | +27 / +21 / +27 | **+28 / +22 / +28** | level |
| Spell DC / attack | 33 / +23 | **34 / +24** | level |
| Class DC | 31 | **32** | level |
| Maul / tankard / spiral rapier attack | +26 | **+28** | level +1, **Attack Potency +2 → +3** |
| Maul damage | 3d12+9 plus fire | unchanged (**3d12+9**) | no damage change; the 4th die waits for 18th |
| Tankard | +26 for 3d6+7 | **+28 for 3d6+7** | same |
| Athletics / Diplomacy / Intimidation | +24 / +23 / +24 | **+25 / +24 / +25** | level |
| Performance / Religion | +29 / +29 | **+30 / +30** | level |
| Level-scaled temp HP | 15 | **16** | level |

**New feats:** **Eternal Blessing** (class, 16th), **Cartwheel Dodge** (archetype, 16th), **Legendary Performer** (skill, 16th). **Nothing was removed.**

**Spellcasting.** The **Divine Font moved up to rank 8** — five *Heal* slots at 8th, which resolves the open question from the level-15 sheet. **Bless** left the sheet (Eternal Blessing replaces it) and **Alarm** and **Silence** were added; **Alarm** took Bless's slot in the prepared 1st-rank list. See [spells.md](spells.md).

**Equipment.** Two **Scrolls of Silence (Rank 4)** were acquired and gold rose **63 → 3,257**. See [inventory.md](inventory.md).

**Active effects:** *Spell Effect: Bless* (from Eternal Blessing) and *Tailwind* are on the sheet.

---

### Level 13 → 15 (`…QX-4.json` vs. `…QX-3.json`)

Diff of `fvtt-Actor-uncle-alben-9MuIf1CmSuTUk4QX-4.json` (current, **level 15**) against `…QX-3.json` (level 13). Two levels passed, so the numbers below are the sum of both. **The export stores no ability scores or derived totals**, so every number here is computed by hand from the export's boost table, proficiency ranks and `customModifiers`; check them against Foundry before relying on them.

| Statistic | Was (L13) | Now (L15) | Driver |
|-----------|-----------|-----------|--------|
| Ability scores | Str 19, Con 18, Wis 18, Cha 16 | **Str 20, Con 19, Wis 19, Cha 18** | 15th-level boosts (Wis, Str, Con, Cha). **Str mod +4 → +5; Cha mod +3 → +4.** Con and Wis stay +4 (boosts above 18 give +1). |
| HP | 179 | **205** (matches export) | level (+13 per level × 2) |
| AC | 33 | **35** | level (+2) |
| Perception | +23 | **+25** | level |
| Fortitude | +22 (expert) | **+27** (master) | level, **Fifth Doctrine** (master), **Save Potency +1 → +2 at 14th** |
| Reflex | +18 | **+21** | level, Save Potency +2 |
| Will | +24 | **+27** | level, Save Potency +2 |
| Spell DC | 31 | **33** | level (still expert) |
| Spell attack | +21 | **+23** | level |
| Class DC | 29 | **31** | level (Spell DC 33 is still higher) |
| Maul attack | +23 | **+26** | level +2, **Str +4 → +5** |
| **Maul damage** | 3d12+8 plus fire | **3d12+9** plus fire | Str +5 (1.5× → +7) and Weapon Specialization +2 |
| Tankard | +23 for 3d6+6 | **+26 for 3d6+7** | same |
| Speed | 25 ft (20 in plate) | **30 ft (25 in plate)** | **Fleet** (+5) |
| Level-scaled temp HP | 13 | **15** | level |

**Skill ranks changed a lot.** Performance **trained → legendary**, Religion **master → legendary**, Occultism **untrained → expert**. See [Skills](#skills) for the full table and the reasons.

**Skill Potency is now recorded.** The export carries four `customModifiers` entries: **Intimidation +3, Occultism +2, Performance +2, Religion +2**. This closes the "unassigned Skill Potency" open item from the level-13 sheet. See [Automatic Bonus Progression](#automatic-bonus-progression).

**Feats — a large retraining pass.** The new export has these:
- **Added:** Fifth Doctrine (class feature, 15th), **Purifying Breeze** (class, 14th), **Call Your Shot** (archetype, 8th slot), **Provocator Dedication** (archetype, 12th slot), **Murderer's Circle** (archetype, 14th), **Fascinating Performance**, **Impressive Performance**, **Virtuosic Performer (Rambui Ceremony)**, **Operatic Adventurer**, **Assurance (Lore: Alcohol/Rambui)** (skill feats), **Fleet** (general feat, 15th slot), plus two new Lore skills (**Theater**, **Gladiators**).
- **Gone:** **Gladiator's Roar** (12th archetype slot, replaced by Provocator Dedication), **Living for the Applause** (8th archetype slot, replaced by Call Your Shot), and the skill feats **Skill Training (Performance)**, **Glad-Hand**, **Eyes of the City**, **Titan Wrestler**. Trick Magic Item moved from the 12th skill slot to the 4th.
- Everything else (Hobnobber, Train Animal, Thorough Search, Toughness, Sanguine Tenacity, the ancestry line, Zealous Rush, Replenishment of War, Big Debut and the rest) is unchanged.

**Spellcasting.** 8th-rank slots open (2), 7th rank is now 3 slots. **Breath of Life** is back on the sheet (prepared at 5th), **Divine Armageddon** and **Antimagic Field** are new, and **Spiritual Transport** is gone from the known list. See [spells.md](spells.md).

**Equipment.** **Spiral Rapier** (new weapon), **Force Shield** (new shield), **Charm of Fire Resistance (Major)**, **Elixir of Life (Greater)**; the **Scroll of Banishment (Rank 5)** is gone; gold fell **3,706 → 63**. See [inventory.md](inventory.md).

**Active effect:** *Spell Effect: Tailwind (8 hours)* is on the sheet (+10 ft status bonus to Speed, from the Wand of Tailwind).

**Hero Points** 0 / 3. **Focus Points** 2 / 2 (full).

---

### Level 12 → 13 (`…QX-3.json` vs. `…QX-2.json`)

Diff of `fvtt-Actor-uncle-alben-9MuIf1CmSuTUk4QX-3.json` (current) against `…QX-2.json`, ignoring Foundry's own bookkeeping.

| Statistic | Was (L12) | Now (L13) | Driver |
|-----------|-----------|-----------|--------|
| HP | 166 | **179** | level (+13: class 8, Con 4, Toughness 1) |
| AC | 32 | **33** | level |
| Perception | +21 | **+23** | level, plus Perception Potency +1 → +2 |
| Fortitude / Reflex / Will | +21 / +17 / +23 | **+22 / +18 / +24** | level |
| Spell DC | 30 | **31** | level |
| Spell attack | +20 | **+21** | level |
| Class DC | 28 | **29** | level |
| Maul attack | +22 | **+23** | level |
| **Maul damage** | 3d12+6 plus 1d6 fire | **3d12+8** plus fire from **Greater Flaming** | **Weapon Specialization +2**; the maul's rune was upgraded (see [inventory.md](inventory.md)) |
| Tankard | +22 for 3d6+4 | **+23 for 3d6+6** | same |
| Level-scaled temp HP | 12 | **13** | level |

**New features:** **Divine Defense** and **Weapon Specialization** (class features, 13th), **Ferocious Beasts** (ancestry feat, 13th). There is **no new class, archetype, skill, or general feat**, since none comes at 13th. Every other feat is unchanged.

**Skill increase unspent.** All skill ranks are identical to the level-12 export. A skill increase was available at 13th and isn't recorded, so Gladiator's Roar's Intimidation prerequisite is still unmet.

**ABP at 13th.** Perception Potency rose to +2, and Skill Potency owes a fourth pick (+1 to a third skill). Skill Potency is still unassigned in Foundry.

**Spellcasting.** New 7th-rank slots (2), and the 6th rank gained a slot (2 → 3). The prepared list was **re-prepared and the known list changed**. See [spells.md](spells.md).

**Divine Font.** The Font still shows **five rank-6 slots** and not rank 7. A Healing Font normally heightens to your highest spell rank, so check the Foundry entry. See [spells.md](spells.md).

**Equipment.** Maul **Flaming → Greater Flaming**; Full Plate gained a **Size Changing** property rune; the **Wooden Shield is gone**; six new items; and gold rose from 746 to **3,706**. See [inventory.md](inventory.md).

**Focus Points** are 1 / 2 (a point is spent). **Hero Points** are 0 / 3.

---

### Level 11 → 12 (`…QX.json`, as recorded at the time)

Diff of `fvtt-Actor-uncle-alben-9MuIf1CmSuTUk4QX.json` against `unclealben11v1.json`, ignoring Foundry's own schema/migration bookkeeping. Nothing of mechanical consequence is omitted below.

**Level 11 → 12.** Every derived number moves by +1 proficiency, and ABP Devastating Attacks adds a weapon damage die:

| Statistic | Was (L11) | Now (L12) | Driver |
|-----------|-----------|-----------|--------|
| HP | 153 | **166** | level |
| AC | 31 | **32** | level (Defense Potency was already +2 at 11) |
| Perception | +20 | **+21** | level |
| Fortitude / Reflex / Will | +20 / +16 / +22 | **+21 / +17 / +23** | level |
| Spell DC | 29 | **30** | level — ABP grants casters nothing |
| Spell attack | +19 | **+20** | level |
| Class DC | 27 | **28** | level |
| Maul attack | +21 | **+22** | level |
| **Maul damage** | **2d12+6** plus 1d6 fire | **3d12+6** plus 1d6 fire | **ABP Devastating Attacks — 3rd die at 12th** |
| Tankard | +21 for 2d6+4 | **+22 for 3d6+4** | same |
| Level-scaled temp HP (Gladiator Dedication, Play to the Crowd, Undying Ferocity) | 11 | **12** | level |

**The extra weapon damage die is the biggest single gain at this level** — bigger than any of the three new feats.

**Three new feats** — Replenishment of War (`class-12`), Gladiator's Roar (`archetype-12`), Trick Magic Item (`skill-12`). All documented above, two with prerequisite/usability caveats.

**Nothing else on the character side changed.** Identical between exports: all six ability scores, the boost history, every skill rank, every save proficiency, armor/weapon proficiency ranks, the full known-spell list, and every prepared spell slot.

**Hero Points** dropped 1 → 0. Cosmetic; they reset each session.

**Inventory and money changed substantially** — four new magic items and a large currency windfall. See [inventory.md](inventory.md).

**The maul's potency and striking runes were zeroed out, which is correct** — they don't exist under ABP. The Full Plate still carries stale `potency`/`resilient` entries that ABP suppresses; those should be cleaned off the Foundry item for consistency. See the armour note in [inventory.md](inventory.md).

---

## Cross-References

- [spells.md](spells.md) — Spellcasting stats, prepared combat loadout, and deity details
- [inventory.md](inventory.md) — Weapons, armor, and full inventory/currency
- [concept.md](concept.md) — Character concept and voice
- [background.md](background.md) — Narrative background
- [rambui.md](rambui/rambui.md) — The Rambui brand and brewing process behind the "Guaranteed Harsh" signature move
- [distillerysanctum.md](church/plans/distillerysanctum.md) — The shrine-and-still habit of toasting his god with the brewing cup, behind "The Toast"
- [actionplans.md](plans/actionplans.md) — Combat playbooks; Big Debut's opening beat feeds the first-round sequence there
- [qualifiers.md](session-notes.md) — Session notes recording the level-12 promotion
