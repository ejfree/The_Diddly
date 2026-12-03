// ============================================================
// UNCLE ALBEN — THE RAMBUI CEREMONY CHECK — FoundryVTT (PF2e) Script Macro
// ============================================================
// The drink-offering ceremony (see liquor.md, "The Ceremony") rolled as a
// Make an Impression made with PERFORMANCE instead of Diplomacy.
//
//   - Target the guest (or guests) first. The DC is each target's Will DC.
//   - Rolls Alben's Performance against it and reports the attitude change:
//       critical success  → attitude improves by two steps
//       success           → attitude improves by one step
//       failure           → no change
//       critical failure  → attitude worsens by one step
//   - Applying the new attitude is left to the GM.
//
// House rule: RAW, Make an Impression uses Diplomacy. Here the ceremony counts
// as a performance, so Performance is used instead. The Flask of Fellowship's
// +1 item bonus is for Diplomacy, so it only applies if FLASK_BONUS is true.
//
// SETUP: Create a new Macro, set Type = "Script", paste this file.
//        Select Alben's token, target the guest, then run it.
// ============================================================

(async () => {

// ── SETTINGS ──────────────────────────────────────────────────────────────────

// The guest followed the whole ceremony without interrupting or refusing the cup.
// liquor.md grants a +1 circumstance bonus for that.
const FOLLOWED_WHOLE_CEREMONY = true;

// The drink was a called drink poured from the Flask of Fellowship. The flask's
// +1 item bonus is for Diplomacy, so this is a GM call. Leave false unless allowed.
const FLASK_BONUS = false;

// A cat knocked the cup over mid-ceremony. firstchurch.md gives the guest a free
// retry on the beat that broke, with no loss of the bonus. This only adds a note.
const CAT_INTERRUPTED = false;

// Post the six steps of the ceremony to chat before the roll.
const SHOW_STEPS = true;

// ── DATA ──────────────────────────────────────────────────────────────────────

const STEPS = [
  "Selection: the guest names the drink, Alben picks the bamboo glass (Rambui goes in a shot glass).",
  "Presentation: the cup is set down and turned so the C² faces the guest.",
  "The Pour: one unbroken pour from a height, and the drink is named aloud.",
  "The Offering: the cup slides across with two fingers, and Alben pours a smaller one for himself.",
  "The Toast: a short blessing to Cayden Cailean. Alben drinks first.",
  "The Quiet Moment: his empty cup goes down mouth-down, and he waits.",
];

const ATTITUDES = ["hostile", "unfriendly", "indifferent", "friendly", "helpful"];

// ── ACTOR AND TARGETS ─────────────────────────────────────────────────────────

const actor = canvas.tokens.controlled[0]?.actor ?? game.user.character;
if (!actor) return ui.notifications.warn("Rambui ceremony: select Alben's token (or assign him as your character).");

const targets = [...game.user.targets];
if (!targets.length) return ui.notifications.warn("Rambui ceremony: target at least one guest first.");

const skill = actor.skills?.performance;
if (!skill) return ui.notifications.warn("Rambui ceremony: Performance not found on this actor.");

// ── MODIFIERS ─────────────────────────────────────────────────────────────────

const modifiers = [];
const Modifier = game.pf2e?.Modifier;
if (Modifier) {
  if (FOLLOWED_WHOLE_CEREMONY) {
    modifiers.push(new Modifier({ slug: "rambui-ceremony", label: "Followed the whole ceremony", modifier: 1, type: "circumstance" }));
  }
  if (FLASK_BONUS) {
    modifiers.push(new Modifier({ slug: "flask-of-fellowship", label: "Flask of Fellowship", modifier: 1, type: "item" }));
  }
} else if (FOLLOWED_WHOLE_CEREMONY || FLASK_BONUS) {
  ui.notifications.warn("Rambui ceremony: game.pf2e.Modifier not found, so the bonuses were not applied.");
}

// ── STEPS CARD ────────────────────────────────────────────────────────────────

const card = (body) => `
<div style="
  border: 1px solid #5a3a1a;
  border-radius: 5px;
  padding: 10px 12px;
  background: #1c130a;
  color: #c8b0a0;
  font-family: serif;
  line-height: 1.6;
">${body}</div>`.trim();

const title = (text) => `
  <div style="font-size: 1.15em; font-weight: bold; color: #e0a050; margin-bottom: 6px; letter-spacing: 0.05em;">${text}</div>`;

if (SHOW_STEPS) {
  await ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor }),
    content: card(`${title("🥃 The Rambui Ceremony")}
  <ol style="margin:0; padding-left:1.2em; font-size:0.95em; color:#e0d0c0;">
    ${STEPS.map((s) => `<li>${s}</li>`).join("")}
  </ol>`),
  });
}

// ── ROLL ──────────────────────────────────────────────────────────────────────

const results = [];

for (const t of targets) {
  const will = t.actor?.saves?.will?.dc?.value;
  if (typeof will !== "number") {
    results.push({ name: t.name, error: "no Will DC found" });
    continue;
  }

  try {
    const roll = await skill.roll({
      dc: { value: will },
      label: `The Rambui Ceremony: Performance (Make an Impression) on ${t.name}`,
      modifiers,
    });
    const degree = roll?.degreeOfSuccess;

    let change;
    if (degree === 3) change = "improves by two steps";
    else if (degree === 2) change = "improves by one step";
    else if (degree === 1) change = "no change";
    else change = "worsens by one step";

    results.push({ name: t.name, total: roll?.total, dc: will, degree, change });
  } catch (err) {
    console.error("Rambui ceremony:", t.name, err);
    results.push({ name: t.name, error: err.message });
  }
}

// ── OUTPUT ────────────────────────────────────────────────────────────────────

const DEGREES = ["critical failure", "failure", "success", "critical success"];

const rows = results.map((r) => {
  if (r.error) {
    return `
    <tr>
      <td style="color:#888; padding-right:8px; white-space:nowrap; vertical-align:top;">${r.name}</td>
      <td style="color:#c47a6a;">${r.error}</td>
    </tr>`;
  }
  const good = r.degree >= 2;
  return `
    <tr>
      <td style="color:#888; padding-right:8px; white-space:nowrap; vertical-align:top;">${r.name}</td>
      <td style="color:${good ? "#e8d8b8" : "#c47a6a"};">${r.total} vs Will DC ${r.dc}: <strong>${DEGREES[r.degree]}</strong>.
        Attitude ${r.change}.</td>
    </tr>`;
}).join("");

const notes = [
  FOLLOWED_WHOLE_CEREMONY ? "+1 circumstance (followed the whole ceremony)" : null,
  FLASK_BONUS ? "+1 item (Flask of Fellowship)" : null,
  CAT_INTERRUPTED ? "A cat interrupted: the guest gets a free retry on the beat that broke, and keeps the bonus." : null,
].filter(Boolean);

const noteLine = notes.length
  ? `<div style="color:#888; margin-top:6px; font-size:0.85em;">${notes.join("<br>")}</div>`
  : "";

await ChatMessage.create({
  speaker: ChatMessage.getSpeaker({ actor }),
  content: card(`${title("🥃 Make an Impression (Performance)")}
  <table style="width:100%; border-collapse: collapse; font-size: 0.95em;">${rows}
  </table>${noteLine}
  <div style="color:#555; margin-top:6px; font-size:0.8em;">Attitude scale: ${ATTITUDES.join(" → ")}. The GM applies the change.</div>`),
});

})();
