#!/usr/bin/env python3
"""
Leonida Companion image tool. Run on your own computer, not on the website.

  pip install pillow
  python tools/leonida_images.py status                 # coverage summary
  python tools/leonida_images.py fetch                  # download image_url for each manifest row
  python tools/leonida_images.py ps5 "D:/PS5/Screenshots"   # copy your own screenshots in for assigning
  python tools/leonida_images.py ps5 --apply            # apply media-local/ps5-assign.csv
  python tools/leonida_images.py set KEY STATUS [--reason "..."] [--permission personal-use]
  python tools/leonida_images.py audit                  # validate, dedupe, gallery + contact sheets + report
  python tools/leonida_images.py pack                   # private image pack to import on a phone
  python tools/leonida_images.py publish                # copy ONLY permission=redistributable images into the site

Rules (from images/manifest.json):
  - Only VERIFIED_EXACT can be an entry's main picture; VERIFIED_CONTEXT is a labelled extra.
  - NEEDS_REVIEW, REJECTED and MISSING are never packed or published.
  - Downloads and packs live in media-local/ (git-ignored). Nothing there is ever deployed.
  - `publish` copies only rows whose permission is "redistributable".
This tool only downloads URLs you (or the manifest) list. It does not search, scrape or
download video. For videos, record video_url + video_timestamp and take your own screenshot.
"""
import argparse, base64, csv, hashlib, html, io, json, os, shutil, sys, time, urllib.request, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_JSON = ROOT / "images" / "manifest.json"
MANIFEST_CSV = ROOT / "images" / "manifest.csv"
LOCAL = ROOT / "media-local"
ORIG, PS5, AUDIT = LOCAL / "originals", LOCAL / "ps5", LOCAL / "audit"
ASSIGN = LOCAL / "ps5-assign.csv"
SHOWABLE = {"VERIFIED_EXACT", "VERIFIED_CONTEXT", "OFFICIAL_ARTWORK"}
STATUSES = {"VERIFIED_EXACT", "VERIFIED_CONTEXT", "OFFICIAL_ARTWORK", "NEEDS_REVIEW", "REJECTED", "MISSING"}
PERMS = {"unknown", "personal-use", "redistributable"}
IMG_EXT = {".jpg", ".jpeg", ".png", ".webp"}
UA = "LeonidaCompanion-ImageTool/1.0 (personal walkthrough; contact: repository owner)"


def need_pillow():
    try:
        from PIL import Image  # noqa
        return Image
    except ImportError:
        sys.exit("Pillow is required: pip install pillow")


# ---------- manifest io (CSV is the editable copy; whichever is newer wins) ----------
def load():
    meta = json.loads(MANIFEST_JSON.read_text(encoding="utf-8"))
    if MANIFEST_CSV.exists() and MANIFEST_CSV.stat().st_mtime > MANIFEST_JSON.stat().st_mtime + 1:
        with MANIFEST_CSV.open(newline="", encoding="utf-8") as f:
            rows = list(csv.DictReader(f))
        for r in rows:
            for k in ("chapter", "priority"):
                try: r[k] = int(r[k])
                except (ValueError, TypeError): r[k] = 0
        meta["rows"] = rows
    for r in meta["rows"]:
        if r.get("status") and r["status"] not in STATUSES:
            print(f"! {r['key']}: unknown status {r['status']!r}, treating as NEEDS_REVIEW"); r["status"] = "NEEDS_REVIEW"
        if r.get("permission") and r["permission"] not in PERMS:
            print(f"! {r['key']}: unknown permission {r['permission']!r}, treating as unknown"); r["permission"] = "unknown"
    return meta


def save(meta):
    rows = meta["rows"]
    MANIFEST_JSON.write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")
    cols = list(rows[0].keys())
    with MANIFEST_CSV.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore"); w.writeheader(); w.writerows(rows)
    os.utime(MANIFEST_JSON, None)


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 16), b""): h.update(b)
    return h.hexdigest()


# ---------- commands ----------
def cmd_status(a):
    meta = load(); rows = meta["rows"]
    print_coverage(rows)


def coverage(rows):
    """Per area and chapter: subjects that have a VERIFIED_EXACT picture."""
    subj = {}
    for r in rows:
        s = subj.setdefault(r["entry_id"], {"area": r["area"], "ch": int(r["chapter"] or 0), "exact": False})
        if r["status"] == "VERIFIED_EXACT" and r.get("local_file"): s["exact"] = True
    table = {}
    for s in subj.values():
        for key in (("area", s["area"]), ("chapter", s["ch"])):
            t = table.setdefault(key, [0, 0]); t[1] += 1; t[0] += s["exact"]
    return table, subj


def print_coverage(rows):
    table, subj = coverage(rows)
    st = {}
    for r in rows: st[r["status"]] = st.get(r["status"], 0) + 1
    print(f"{len(rows)} image slots, {len(subj)} subjects. Slots by status: {st}")
    for (kind, k), (have, tot) in sorted(table.items(), key=lambda x: (x[0][0], str(x[0][1]))):
        label = f"Chapter {k}" if kind == "chapter" and k else ("Any time" if kind == "chapter" else k)
        print(f"  {label:<14} {have:>3}/{tot:<3} {round(100 * have / tot) if tot else 0:>3}% have an exact picture")


def cmd_fetch(a):
    meta = load(); ORIG.mkdir(parents=True, exist_ok=True)
    todo = [r for r in meta["rows"] if r.get("image_url") and r["status"] != "REJECTED" and (a.force or not r.get("local_file"))]
    if a.only: todo = [r for r in todo if r["key"].startswith(a.only) or r["entry_id"] == a.only]
    print(f"{len(todo)} images to download (delay {a.delay}s between requests)")
    ok = fail = 0
    for i, r in enumerate(todo, 1):
        url = r["image_url"]
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": r.get("source_page") or ""})
            with urllib.request.urlopen(req, timeout=30) as resp:
                ctype = resp.headers.get("Content-Type", "").split(";")[0].strip()
                if not ctype.startswith("image/"): raise ValueError(f"not an image ({ctype or 'no content type'})")
                data = resp.read(15 * 1024 * 1024 + 1)
                if len(data) > 15 * 1024 * 1024: raise ValueError("larger than 15 MB")
            ext = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}.get(ctype) or Path(urllib.parse.urlparse(url).path).suffix.lower() or ".img"
            dest = ORIG / (r["key"].replace(":", "__") + ext)
            dest.write_bytes(data)
            r["local_file"] = str(dest.relative_to(ROOT)).replace("\\", "/"); r["sha256"] = sha256(dest)
            if r["status"] == "MISSING": r["status"] = "NEEDS_REVIEW"
            ok += 1; print(f"  [{i}/{len(todo)}] ok   {r['key']}")
        except Exception as e:  # keep going; report at the end
            fail += 1; print(f"  [{i}/{len(todo)}] FAIL {r['key']}: {e}")
        save(meta)
        time.sleep(a.delay)
    print(f"done: {ok} downloaded, {fail} failed. Next: python tools/leonida_images.py audit")


def cmd_ps5(a):
    meta = load(); PS5.mkdir(parents=True, exist_ok=True)
    if a.apply:
        if not ASSIGN.exists(): sys.exit(f"{ASSIGN} not found. Run: ps5 <folder> first.")
        rows = {r["key"]: r for r in meta["rows"]}
        base = {}
        for r in meta["rows"]: base.setdefault(r["entry_id"], r)
        n = 0
        with ASSIGN.open(newline="", encoding="utf-8") as f:
            for x in csv.DictReader(f):
                eid = (x.get("entry_id") or "").strip()
                if not eid: continue
                if eid not in base: print(f"  skip {x['file']}: unknown entry_id {eid}"); continue
                kind = (x.get("type") or "exact").strip().lower()
                status = "VERIFIED_EXACT" if kind == "exact" else "VERIFIED_CONTEXT"
                key = f"{eid}:ps5-{x['sha256'][:10]}"
                b = dict(base[eid]); b.update(key=key, shot="ps5", what_to_show="Your PS5 screenshot", image_url="", source_page="",
                                                creator="Own PS5 capture", local_file=x["file"], sha256=x["sha256"], status=status,
                                                reason="Own screenshot, assigned by you", permission="personal-use")
                rows[key] = b; n += 1
        meta["rows"] = list(rows.values()); save(meta)
        print(f"{n} screenshots attached. Next: audit, then pack.")
        return
    src = Path(a.folder).expanduser()
    if not src.is_dir(): sys.exit(f"Not a folder: {src}")
    seen = {}
    if ASSIGN.exists():
        with ASSIGN.open(newline="", encoding="utf-8") as f:
            for x in csv.DictReader(f): seen[x["sha256"]] = x
    added = 0
    for p in sorted(src.rglob("*")):
        if p.suffix.lower() not in IMG_EXT: continue
        h = sha256(p)
        if h in seen: continue
        dest = PS5 / f"{h[:10]}{p.suffix.lower()}"
        shutil.copy2(p, dest)
        seen[h] = {"file": str(dest.relative_to(ROOT)).replace("\\", "/"), "sha256": h, "original_name": p.name, "entry_id": "", "type": "exact"}
        added += 1
    with ASSIGN.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["file", "sha256", "original_name", "entry_id", "type"]); w.writeheader(); w.writerows(seen.values())
    print(f"{added} new screenshots copied to {PS5}.\nOpen {ASSIGN}, fill entry_id (ids are in images/manifest.csv) and type (exact or context), then run: ps5 --apply")


def cmd_set(a):
    meta = load()
    if a.status not in STATUSES: sys.exit(f"status must be one of {sorted(STATUSES)}")
    hit = [r for r in meta["rows"] if r["key"] == a.key]
    if not hit: sys.exit(f"No row {a.key}")
    r = hit[0]
    if a.status in SHOWABLE and not r.get("local_file"): sys.exit("Download or attach the image first (local_file is empty).")
    r["status"] = a.status
    if a.reason: r["reason"] = a.reason
    if a.permission:
        if a.permission not in PERMS: sys.exit(f"permission must be one of {sorted(PERMS)}")
        r["permission"] = a.permission
    save(meta); print(f"{a.key} -> {a.status}")


def dhash(img, Image):
    g = img.convert("L").resize((9, 8), Image.LANCZOS); px = list(g.tobytes())
    return sum(1 << i for i in range(64) if px[(i // 8) * 9 + i % 8] > px[(i // 8) * 9 + i % 8 + 1])


def cmd_audit(a):
    Image = need_pillow(); from PIL import ImageDraw
    meta = load(); rows = meta["rows"]
    (AUDIT / "thumbs").mkdir(parents=True, exist_ok=True)
    checks, by_sha, hashes = {}, {}, []
    for r in rows:
        if not r.get("local_file"): continue
        p = ROOT / r["local_file"]; c = checks[r["key"]] = []
        if not p.exists(): c.append("FILE MISSING"); continue
        try:
            with Image.open(p) as im:
                im.verify()
            with Image.open(p) as im:
                fmt, (w, h) = im.format, im.size
                if fmt not in ("JPEG", "PNG", "WEBP"): c.append(f"format {fmt}")
                if w < 480 or h < 270: c.append(f"low resolution {w}x{h}")
                r["_dim"] = f"{w}x{h}"
                t = im.convert("RGB"); t.thumbnail((360, 360)); t.save(AUDIT / "thumbs" / (r["key"].replace(":", "__") + ".jpg"), quality=82)
                hashes.append((r["key"], dhash(im, Image)))
        except Exception as e:
            c.append(f"unreadable image: {e}"); continue
        s = r.get("sha256") or sha256(p); r["sha256"] = s
        by_sha.setdefault(s, []).append(r["key"])
    for s, keys in by_sha.items():
        if len(keys) > 1:
            for k in keys: checks[k].append("exact duplicate of " + ", ".join(x for x in keys if x != k))
    for i in range(len(hashes)):
        for j in range(i + 1, len(hashes)):
            if bin(hashes[i][1] ^ hashes[j][1]).count("1") <= 4 and hashes[i][0] != hashes[j][0]:
                checks[hashes[i][0]].append("looks like " + hashes[j][0]); checks[hashes[j][0]].append("looks like " + hashes[i][0])
    save(meta)

    # contact sheets: 4 x 6 grid, labelled
    have = [r for r in rows if r.get("local_file") and (AUDIT / "thumbs" / (r["key"].replace(":", "__") + ".jpg")).exists()]
    for n in range(0, len(have), 24):
        sheet = Image.new("RGB", (4 * 380, 6 * 300), (20, 11, 31)); d = ImageDraw.Draw(sheet)
        for i, r in enumerate(have[n:n + 24]):
            x, y = (i % 4) * 380, (i // 4) * 300
            with Image.open(AUDIT / "thumbs" / (r["key"].replace(":", "__") + ".jpg")) as t: sheet.paste(t, (x + 10, y + 10))
            d.text((x + 10, y + 262), f"{r['key']}  [{r['status']}]"[:60], fill=(246, 238, 230))
            d.text((x + 10, y + 278), f"{r['name']} - {r['what_to_show']}"[:60], fill=(185, 167, 201))
        sheet.save(AUDIT / f"contact-{n // 24 + 1:02d}.jpg", quality=85)

    # gallery
    table, subj = coverage(rows)
    e = html.escape
    cards = []
    for r in sorted(rows, key=lambda r: (int(r["chapter"] or 0), r["area"], r["key"])):
        if not r.get("local_file") and r["status"] == "MISSING": continue
        thumb = "thumbs/" + r["key"].replace(":", "__") + ".jpg"
        issues = checks.get(r["key"], [])
        cards.append(f'''<figure class="s-{e(r["status"])}"><img src="{e(thumb)}" alt="" loading="lazy">
<figcaption><b>{e(r["name"])}</b><span>{e(r["what_to_show"])} · Ch {e(str(r["chapter"]))} · {e(r["area"])}</span>
<span class="st">{e(r["status"])} · permission: {e(r.get("permission") or "unknown")}</span>
<span>Source: {('<a href="' + e(r["source_page"]) + '">' + e(r.get("creator") or r["source_page"]) + '</a>') if r.get("source_page") else e(r.get("creator") or "-")}</span>
<span>{e(r.get("reason") or "")}</span>{"".join(f'<span class="bad">{e(x)}</span>' for x in issues)}
<code>python tools/leonida_images.py set {e(r["key"])} VERIFIED_EXACT</code></figcaption></figure>''')
    missing = [r for r in rows if r["status"] == "MISSING"]
    rejected = [r for r in rows if r["status"] == "REJECTED"]
    cov = "".join(f"<tr><td>{e(('Chapter ' + str(k)) if kind == 'chapter' and k else ('Any time' if kind == 'chapter' else k))}</td><td>{h}/{t}</td><td>{round(100 * h / t) if t else 0}%</td></tr>"
                  for (kind, k), (h, t) in sorted(table.items(), key=lambda x: (x[0][0], str(x[0][1]))))
    page = f'''<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Leonida image audit</title>
<style>body{{font:15px/1.45 system-ui,sans-serif;background:#140b1f;color:#f6eee6;margin:0;padding:20px}}a{{color:#ffb547}}h1,h2{{margin:.6em 0}}
table{{border-collapse:collapse}}td{{padding:4px 10px;border-bottom:1px solid #3a2750}}.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}}
figure{{margin:0;background:#21132f;border-radius:12px;overflow:hidden;border:2px solid #3a2750}}figure img{{width:100%;aspect-ratio:16/10;object-fit:contain;background:#000}}
figcaption{{padding:10px;display:flex;flex-direction:column;gap:3px}}figcaption span{{font-size:13px;color:#bdacd0}}.st{{font-weight:700}}.bad{{color:#ff5c7a!important;font-weight:700}}
code{{font-size:11px;color:#8a7699;word-break:break-all}}.s-VERIFIED_EXACT{{border-color:#2ec4b6}}.s-VERIFIED_CONTEXT{{border-color:#b69cff}}.s-REJECTED{{border-color:#ff5c7a;opacity:.6}}.s-NEEDS_REVIEW{{border-color:#e9c46a}}</style>
<h1>Image audit gallery</h1><p>Look at every picture. If it shows exactly what the caption says, mark it VERIFIED_EXACT (or VERIFIED_CONTEXT if it only shows the surroundings). Otherwise REJECTED. Edit <code>images/manifest.csv</code> or use the command under each card.</p>
<h2>Coverage (subjects with an exact picture)</h2><table>{cov}</table>
<h2>Downloaded or attached ({len(cards)})</h2><div class="grid">{"".join(cards)}</div>
<h2>Rejected ({len(rejected)})</h2><ul>{"".join(f"<li>{e(r['key'])}: {e(r.get('reason') or '')}</li>" for r in rejected)}</ul>
<h2>Still missing ({len(missing)} slots)</h2><ul>{"".join(f"<li>P{r['priority']} Ch {r['chapter']} · {e(r['name'])}: {e(r['what_to_show'])}</li>" for r in missing)}</ul>'''
    (AUDIT / "index.html").write_text(page, encoding="utf-8")
    report = ["# Image audit report", "", f"Slots: {len(rows)}", ""]
    report += [f"- {r['key']}: {r['status']} {'; '.join(checks.get(r['key'], []))}" for r in rows if r.get("local_file")]
    (AUDIT / "report.md").write_text("\n".join(report), encoding="utf-8")
    bad = sum(1 for v in checks.values() if v)
    print(f"Checked {len(checks)} images, {bad} with problems. Open {AUDIT / 'index.html'} and the contact-*.jpg sheets.")
    print_coverage(rows)


def encode(p, Image, edge=1280):
    with Image.open(p) as im:
        im = im.convert("RGB"); im.thumbnail((edge, edge))
        b = io.BytesIO(); im.save(b, "WEBP", quality=80); return b.getvalue()


def showable(meta):
    subjects = json.loads((ROOT / "images" / "subjects.json").read_text(encoding="utf-8"))
    sup = {s["id"]: (s["name"], s["for"]) for s in subjects["characters"] + subjects["locations"]}
    out = []
    for r in meta["rows"]:
        if r["status"] not in SHOWABLE or not r.get("local_file") or not (ROOT / r["local_file"]).exists(): continue
        if r["entry_id"] in sup:  # characters/locations appear as context on the entries they support
            name, ids = sup[r["entry_id"]]
            for i in ids: out.append((r, i, "VERIFIED_CONTEXT", r["what_to_show"] or name))
        else:
            out.append((r, r["entry_id"], r["status"], ""))
    unique = {}
    for row, entry, status, label in out:
        key = (entry, row.get("sha256") or row["local_file"])
        if key not in unique or status == "VERIFIED_EXACT":
            unique[key] = (row, entry, status, label)
    return list(unique.values())


def cmd_pack(a):
    Image = need_pillow(); meta = load()
    items = []
    encoded = {}
    for r, entry, status, label in showable(meta):
        path = r["local_file"]
        if path not in encoded:
            encoded[path] = base64.b64encode(encode(ROOT / path, Image)).decode()
        items.append({"entry": entry, "shot": r["shot"], "status": status, "label": label or r["what_to_show"],
                      "credit": r.get("creator") or "", "page": r.get("source_page") or "", "source": r.get("image_url") or "", "video": r.get("video_url") or "",
                      "timestamp": r.get("video_timestamp") or "", "permission": r.get("permission") or "unknown",
                      "own": r["shot"] == "ps5", "sha": r.get("sha256") or "",
                      "data": "data:image/webp;base64," + encoded[path]})
    if not items: sys.exit("Nothing verified yet. Review images in media-local/audit/index.html and mark them VERIFIED_EXACT first.")
    out = LOCAL / "leonida-image-pack.json"
    out.write_text(json.dumps({"app": "leonida-image-pack", "v": 1, "created": time.strftime("%Y-%m-%d"), "images": items}), encoding="utf-8")
    print(f"{len(items)} images packed -> {out} ({out.stat().st_size // 1024} KB).")
    print("Send this file to the phone (AirDrop, Files, email to yourself), then in the app: More > Pictures > Import picture pack.")


def cmd_publish(a):
    Image = need_pillow(); meta = load()
    pub = [(r, e, s, l) for r, e, s, l in showable(meta) if r.get("permission") == "redistributable"]
    held = len(showable(meta)) - len(pub)
    media = ROOT / "media"; media.mkdir(exist_ok=True)
    reg = []
    for r, entry, status, label in pub:
        name = r["key"].replace(":", "__") + ".webp"
        (media / name).write_bytes(encode(ROOT / r["local_file"], Image))
        reg.append({"entry": entry, "status": status, "label": label or r["what_to_show"], "credit": r.get("creator") or "", "page": r.get("source_page") or "", "src": "media/" + name})
    (ROOT / "js" / "media.js").write_text("/* Generated by tools/leonida_images.py publish. Only permission=redistributable images. */\nwindow.LC_MEDIA = " + json.dumps(reg, indent=1) + ";\n", encoding="utf-8")
    print(f"{len(pub)} redistributable images published to media/. {held} verified images kept private (use `pack`).")
    if pub: print("Remember to add the new files to sw.js SHELL if they must work offline before first view, then bump VERSION.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    sp.add_parser("status")
    f = sp.add_parser("fetch"); f.add_argument("--delay", type=float, default=1.5); f.add_argument("--force", action="store_true"); f.add_argument("--only")
    p = sp.add_parser("ps5"); p.add_argument("folder", nargs="?"); p.add_argument("--apply", action="store_true")
    s = sp.add_parser("set"); s.add_argument("key"); s.add_argument("status"); s.add_argument("--reason"); s.add_argument("--permission")
    sp.add_parser("audit"); sp.add_parser("pack"); sp.add_parser("publish")
    a = ap.parse_args()
    if a.cmd == "ps5" and not a.apply and not a.folder: ap.error("ps5 needs a folder, or --apply")
    {"status": cmd_status, "fetch": cmd_fetch, "ps5": cmd_ps5, "set": cmd_set, "audit": cmd_audit, "pack": cmd_pack, "publish": cmd_publish}[a.cmd](a)


if __name__ == "__main__":
    main()
