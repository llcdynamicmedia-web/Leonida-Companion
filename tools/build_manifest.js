#!/usr/bin/env node
/* Builds images/manifest.json and images/manifest.csv: one row per image the walkthrough needs.
   Run: node tools/build_manifest.js
   Re-running keeps anything you've already filled in (image_url, local_file, status, permission...). */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
global.window = {};
require(path.join(ROOT, "js/data.js"));
const D = window.LC_DATA;
const subjects = JSON.parse(fs.readFileSync(path.join(ROOT, "images/subjects.json"), "utf8"));
const auditPath = path.join(ROOT, "images/audit-2026-12-04.json");
const audit = fs.existsSync(auditPath) ? JSON.parse(fs.readFileSync(auditPath, "utf8")) : [];
const AUD = {}; audit.forEach(a => { AUD[a.id] = a; });
const outJson = path.join(ROOT, "images/manifest.json"), outCsv = path.join(ROOT, "images/manifest.csv");

/* What each kind of entry needs. Priority follows the project brief:
   1 missable, 2 rare vehicles, 3 weapons/collectibles, 4 chapter rewards, 5 main story, 6 side, 7 characters, 8 locations */
const SHOTS = {
  mission: [["start", "Mission start: map blip or the place it begins"], ["objective", "Key objective on screen"]],
  vehicle: [["exact", "Exact vehicle and livery, side view"], ["location", "Where it spawns"]],
  garage: [["exact", "Garage exterior"], ["location", "Map location"]],
  weapon: [["exact", "Exact weapon variant (weapon wheel or close-up)"], ["location", "Pickup or store location"]],
  robbery: [["exact", "Target building exterior"], ["location", "Key valuable or safe"]],
  side: [["start", "Where it starts / who gives it"], ["objective", "Key objective or reward"]],
  encounter: [["exact", "The encounter on screen"], ["location", "Where it happens"]],
  collectible: [["exact", "The collectible itself"], ["location", "Exact spot"]],
  secret: [["exact", "The secret item or clue"], ["location", "Exact spot"]],
  character: [["exact", "Character in story context"]],
  location: [["exact", "Recognisable exterior or interior"]]
};
function prio(x, kind) {
  if (x.miss === "hard") return 1;
  if (kind === "vehicle") return 2;
  if (kind === "weapon" || kind === "collectible" || kind === "secret") return 3;
  if (x.miss === "soft" || kind === "garage") return 4;
  if (kind === "mission") return 5;
  if (kind === "character") return 7;
  if (kind === "location") return 8;
  return 6;
}
const entries = [];
D.missions.forEach(m => entries.push({ id: m[0], kind: "mission", name: m[2], ch: m[1], area: "Story" }));
D.vehicles.forEach(v => entries.push({ id: v.id, kind: v.cat === "garage" ? "garage" : "vehicle", name: v.name, ch: v.ch, miss: v.miss, where: v.where, area: "Garage" }));
D.weapons.forEach(w => entries.push({ id: w.id, kind: "weapon", name: w.name, ch: w.ch, miss: w.miss, where: w.where, area: "Weapons" }));
D.activities.forEach(a => entries.push({ id: a.id, kind: a.cat, name: a.name, ch: a.ch, miss: a.miss, where: a.where, area: "Activities" }));
subjects.characters.forEach(c => entries.push({ id: c.id, kind: "character", name: c.name, ch: c.ch, supports: c.for, area: "Characters" }));
subjects.locations.forEach(l => entries.push({ id: l.id, kind: "location", name: l.name, ch: l.ch, supports: l.for, area: "Locations" }));

const known = new Set(entries.map(e => e.id).concat((D.help || []).map(h => h.id)));
subjects.characters.concat(subjects.locations).forEach(s => s.for.forEach(id => { if (!known.has(id)) { console.error("subjects.json: unknown entry " + id + " in " + s.id); process.exitCode = 1; } }));

let prev = {};
if (fs.existsSync(outJson)) JSON.parse(fs.readFileSync(outJson, "utf8")).rows.forEach(r => { prev[r.key] = r; });

const KEEP = ["image_url", "source_page", "creator", "video_url", "video_timestamp", "local_file", "status", "reason", "permission", "sha256"];
const rows = [];
entries.forEach(e => {
  (SHOTS[e.kind] || SHOTS.collectible).forEach(([shot, what]) => {
    const key = e.id + ":" + shot;
    const a = shot === "exact" || (e.kind === "mission" && shot === "start") || shot === "start" ? AUD[e.id] : null;
    const r = {
      key, entry_id: e.id, shot, what_to_show: what, kind: e.kind, name: e.name, chapter: e.ch || 0,
      area: e.area, priority: prio(e, e.kind), where_in_game: e.where || "", supports: (e.supports || []).join(" "),
      game: "Grand Theft Auto VI",
      image_url: a ? a.image : "", source_page: a ? a.page : "", creator: a ? a.credit : "",
      video_url: "", video_timestamp: "", local_file: "", sha256: "",
      status: a ? "NEEDS_REVIEW" : "MISSING",
      reason: a ? "Source page checked 2026-12-04 (" + a.subject_match + "): " + a.note + ". Image not yet visually inspected." : "",
      permission: a ? "unknown" : ""
    };
    const p = prev[key];
    if (p) KEEP.forEach(k => { if (p[k] !== undefined && p[k] !== "") r[k] = p[k]; });
    rows.push(r);
  });
});
rows.sort((x, y) => x.priority - y.priority || x.chapter - y.chapter || x.key.localeCompare(y.key));

const statuses = ["VERIFIED_EXACT", "VERIFIED_CONTEXT", "OFFICIAL_ARTWORK", "NEEDS_REVIEW", "REJECTED", "MISSING"];
fs.writeFileSync(outJson, JSON.stringify({
  generated: new Date().toISOString().slice(0, 10),
  statuses, permissions: ["unknown", "personal-use", "redistributable"],
  rules: "Only VERIFIED_EXACT may be an entry's main picture. VERIFIED_CONTEXT shows as a labelled extra. NEEDS_REVIEW and REJECTED are never shown. Only permission=redistributable may be published in the deployed site; everything else stays in media-local/ and travels in a private image pack.",
  rows
}, null, 1));
const cols = Object.keys(rows[0]);
const q = v => { v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
fs.writeFileSync(outCsv, [cols.join(",")].concat(rows.map(r => cols.map(c => q(r[c])).join(","))).join("\n") + "\n");

const by = (f) => rows.reduce((m, r) => { const k = f(r); m[k] = (m[k] || 0) + 1; return m; }, {});
console.log(rows.length + " image slots for " + entries.length + " subjects");
console.log("by status", by(r => r.status));
console.log("by area", by(r => r.area));
