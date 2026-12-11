"""Photograph Domain // Picker for the README: stills for the tiles, one continuous recording, and the page's own
exports and counts for the drawn tiles.

  py -3.13 capture_screens.py [--stills-only | --demo-only] [--only name,name]

Writes screen-<name>.png (960 x 600 at 2x: the stills tiles.html frames) to the system's temporary folder, ../../docs/media/demo.webp
(a name typed in, its saved sheet coming back, two rows marked and one priced by hand, the text filter, the
available endings sorted by price, the switch to all 1,435 root TLDs, the internationalised ones, a click that copies
a domain, and back) and data/facts.json, data/sample.csv, data/sample-root.csv, data/sample-backup.json (the counts
read from the page, and the files its CSV and Export buttons really write).

The page is the repo's own ../../index.html, handed to headless Chromium through Playwright request routing: no local
server, and every address other than the page itself is refused and counted (the count is printed; it should be 0).
The check links to the registrar are never clicked.

SAMPLE DATA. The name "quillmoth" is made up, and so is its sheet (SHEET below): the marks and prices were typed for
the pictures. They are not lookups and say nothing about any real domain or any registrar's prices.
"""
import argparse
import io
import json
import mimetypes
import tempfile
import time
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
OUT = REPO / "docs" / "media"
STILLS = Path(tempfile.gettempdir()) / "domain-picker-readme" / "screens"     # only finished pictures go into the repository
DATA = HERE / "data"
ORIGIN = "https://domain-picker.invalid"
NAME = "quillmoth"

AVAIL_PRICED = {
    "academy": "28.00", "agency": "9.50", "ai": "70.00", "app": "14.00", "blog": "6.00", "cafe": "12.00",
    "cloud": "11.00", "club": "4.00", "co": "24.00", "co.nz": "22.00", "codes": "11.00", "com.ai": "70.00",
    "com.co": "12.00", "dev": "12.00", "digital": "5.00", "email": "7.00", "fm": "80.00", "fyi": "6.00",
    "guide": "9.00", "ink": "3.00", "io": "34.00", "link": "9.00", "live": "4.00", "me": "9.00", "me.uk": "7.00",
    "media": "11.00", "network": "6.00", "ninja": "8.00", "on.ca": "13.00", "org.uk": "7.00", "page": "10.00",
    "press": "48.00", "pro": "4.00", "rocks": "5.00", "run": "6.00", "sh": "38.00", "site": "2.00", "space": "2.00",
    "studio": "12.00", "tech": "9.00", "tools": "9.00", "tv": "30.00", "wiki": "5.00", "works": "9.00",
    "world": "4.00", "wtf": "6.00", "xyz": "2.00", "zone": "9.00", "bc.ca": "13.00", "org.nz": "22.00",
    # marked in the "All TLDs (IANA root)" view (root rows are saved under the A-label)
    "xn--p1ai": "6.00", "xn--fiqs8s": "18.00", "xn--h2brj9c": "9.00", "xn--qxam": "15.00", "eu": "7.00", "ch": "11.00",
    "fr": "9.00", "xn--mgberp4a5d4ar": "40.00", "xn--j6w193g": "31.00",
}
AVAIL = ["band", "bike", "coffee", "design", "farm", "garden", "house"]
TAKEN = ["com", "net", "org", "us", "uk", "ca", "co.uk", "com.mx", "info", "biz", "online", "store", "shop", "cc",
         "net.uk", "college", "company", "computer", "de", "jp", "xn--3e0b707e", "xn--90ais", "xn--wgbh1c"]
SHEET = {t: {"s": "a", "p": p} for t, p in AVAIL_PRICED.items()}
SHEET.update({t: {"s": "a", "p": ""} for t in AVAIL})
SHEET.update({t: {"s": "t", "p": ""} for t in TAKEN})


def new_context(b, w, h, scale, last):
    """A fresh browser profile holding only the sample sheet; `last` = the name the page opens on ('' = blank)."""
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=scale, color_scheme="light",
                        accept_downloads=True)
    refused = []

    def serve(route):
        rel = route.request.url[len(ORIGIN):].split("?")[0].lstrip("/") or "index.html"
        f = (REPO / rel).resolve()
        if rel not in ("index.html", "favicon.svg") or not f.is_file():
            return route.fulfill(status=404, body="")
        route.fulfill(status=200, body=f.read_bytes(),
                      headers={"content-type": mimetypes.guess_type(f.name)[0] or "application/octet-stream"})

    def refuse(route):
        refused.append(route.request.url)
        route.abort()

    ctx.route("**/*", refuse)                           # anything else: refused (registered first, tried last)
    ctx.route(ORIGIN + "/**", serve)
    store = json.dumps({"names": {NAME: SHEET}, "last": last})
    ctx.add_init_script("if (!localStorage.getItem('domainPicker.v1')) localStorage.setItem('domainPicker.v1', %s);" % json.dumps(store))
    return ctx, refused


def check_sheet(pg):
    """Every sample key must be a real row: an ending on the registrar list or an A-label in the root list."""
    bad = pg.evaluate("ks => ks.filter(k => !TLDS.includes(k) && !ROOT_KEYS.includes(k))", list(SHEET))
    if bad:
        raise SystemExit("sample sheet names endings the page does not have: %s" % bad)


def facts(pg):
    return pg.evaluate("""() => {
      const ty = {g: 0, cc: 0, sld: 0}; for (const t of TLDS) ty[tldType(t)]++;
      const kinds = {}; for (const r of ROOT_TLDS) kinds[r[2]] = (kinds[r[2]] || 0) + 1;
      const idn = ROOT_KEYS.filter(isIdn);
      return { registrar: { total: TLDS.length, ...ty },
               root: { total: ROOT_KEYS.length, country: ROOT_KEYS.filter(isCountry).length,
                       idn: idn.length, idn_country: idn.filter(isCountry).length,
                       retired: ROOT_KEYS.filter(t => ROOT_INFO[t].ret).length,
                       version: ROOT_META.version, updated: ROOT_META.updated, special: ROOT_META.special },
               kinds, filters: KIND_FILTERS.length,
               in_both: TLDS.filter(t => ROOT_KEYS.includes(t)).length };
    }""")


def stills(b):
    def shot(name, steps=None, last=NAME):
        if ONLY and name not in ONLY:
            return
        ctx, refused = new_context(b, 960, 600, 2, last)
        pg = ctx.new_page()
        pg.goto(ORIGIN + "/index.html")
        pg.wait_for_selector("#tbody tr")
        check_sheet(pg)
        if steps:
            steps(pg)
        pg.wait_for_timeout(350)
        pg.screenshot(path=str(STILLS / f"screen-{name}.png"))
        print("still", name, "| refused requests:", len(refused), flush=True)
        ctx.close()

    def row_to_top(pg, tld):
        pg.evaluate("t => { const r = document.querySelector(`tr[data-tld=\"${t}\"]`);"
                    " window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 40); }", tld)

    shot("sheet")
    shot("marks", lambda pg: row_to_top(pg, "cloud"))

    def shortlist(pg):
        pg.click('#statusSeg [data-f="a"]')
        pg.select_option("#sortSel", "price")
    shot("shortlist", shortlist)

    def second(pg):
        pg.click('#typeSeg [data-t="g"]')
        pg.click('#typeSeg [data-t="cc"]')
    shot("second", second)
    shot("root", lambda pg: pg.click('#listSeg [data-l="root"]'))

    def idn(pg):
        pg.click('#listSeg [data-l="root"]')
        pg.select_option("#kindSel", "idn")
        pg.evaluate("window.scrollTo(0, document.querySelector('table').getBoundingClientRect().top + window.scrollY)")
    shot("idn", idn)

    def copy(pg):
        pg.click('tr[data-tld="app"] td.dom')
        pg.wait_for_selector("#toast.show")
    shot("copy", copy)


def exports(b):
    """The files the page's own buttons write, and the counts it holds, for the drawn tiles and the README."""
    ctx, refused = new_context(b, 960, 600, 1, NAME)
    pg = ctx.new_page()
    pg.goto(ORIGIN + "/index.html")
    pg.wait_for_selector("#tbody tr")
    check_sheet(pg)
    DATA.mkdir(exist_ok=True)
    f = facts(pg)
    f["index_html_bytes"] = (REPO / "index.html").stat().st_size
    (DATA / "facts.json").write_text(json.dumps(f, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    for button, out, before in (("#csvBtn", "sample.csv", None), ("#jsonBtn", "sample-backup.json", None),
                                ("#csvBtn", "sample-root.csv", '#listSeg [data-l="root"]')):
        if before:
            pg.click(before)
        with pg.expect_download() as d:
            pg.click(button)
        d.value.save_as(str(DATA / out))
        print("export", out, d.value.suggested_filename, (DATA / out).stat().st_size, "bytes", flush=True)
    print("facts", json.dumps(f, ensure_ascii=False), "| refused requests:", len(refused), flush=True)
    ctx.close()


def record(b):
    """One session at 1200 x 750 so frames come fast; filmed stretches keep their real timing."""
    ctx, refused = new_context(b, 1200, 750, 1, "")
    rec = ctx.new_page()
    frames, stamps = [], []

    def film(seconds):
        end = time.time() + seconds
        while time.time() < end:
            frames.append(Image.open(io.BytesIO(rec.screenshot(type="jpeg", quality=90))).convert("RGB"))
            stamps.append(time.time())

    def smooth(dy, seconds=0.9):
        rec.evaluate(f"window.scrollBy({{top: {dy}, behavior: 'smooth'}})")
        film(seconds)

    rec.goto(ORIGIN + "/index.html")
    rec.wait_for_selector("#tbody tr")
    film(1.0)                                    # the blank sheet: 422 endings, nothing checked
    rec.click("#nameIn")
    for ch in NAME:
        rec.keyboard.type(ch)
        film(0.13)
    film(1.8)                                    # the name in front of every ending; its saved sheet is back
    rec.click('tr[data-tld="ac"] [data-act="t"]')
    film(0.7)                                    # .ac marked taken: struck through
    rec.click('tr[data-tld="actor"] [data-act="a"]')
    film(0.5)                                    # .actor marked available
    rec.click('tr[data-tld="actor"] input.price')
    for ch in "16.00":
        rec.keyboard.type(ch)
        film(0.11)
    film(0.9)
    rec.click("#searchIn")
    for ch in "co":
        rec.keyboard.type(ch)
        film(0.16)
    film(1.6)                                    # every ending with "co" in it
    rec.keyboard.press("Control+A"); rec.keyboard.press("Delete")
    film(0.5)
    rec.click('#statusSeg [data-f="a"]')
    film(1.0)                                    # only the available ones
    rec.select_option("#sortSel", "price")
    film(1.6)                                    # cheapest first
    smooth(420); smooth(-420, 0.8)
    rec.click('#statusSeg [data-f="all"]')
    rec.select_option("#sortSel", "alpha")
    film(0.5)
    rec.click('#listSeg [data-l="root"]')
    film(1.8)                                    # all 1,435 in the IANA root, and the note
    rec.select_option("#kindSel", "idn")
    film(1.6)                                    # the internationalised ones, in their own script
    smooth(360, 1.1)
    rec.click('tr[data-tld="xn--3e0b707e"] td.dom')
    film(1.5)                                    # copied, says the toast
    smooth(-360, 0.8)
    rec.click('#listSeg [data-l="reg"]')
    film(1.4)                                    # back on the registrar list
    ctx.close()

    # Real timing inside each filmed stretch; a gap over 150 ms is a cut, not a pause.
    gaps = [stamps[i + 1] - stamps[i] for i in range(len(stamps) - 1)]
    durations = [round(min(g, 0.15) * 1000) for g in gaps] + [1200]
    filmed = sum(g for g in gaps if g <= 0.15)
    fps = len(frames) / filmed if filmed else 0
    small = [f.resize((960, 600), Image.LANCZOS) for f in frames]
    small[0].save(OUT / "demo.webp", save_all=True, append_images=small[1:], duration=durations, loop=0,
                  quality=72, method=4)
    kept = Image.open(OUT / "demo.webp").n_frames
    print(f"demo.webp: {len(frames)} frames filmed, {kept} kept after identical ones were merged, {fps:.1f} fps while "
          f"filming, {(OUT / 'demo.webp').stat().st_size // 1024} KB | refused requests: {len(refused)}", flush=True)


ONLY = set()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--stills-only", action="store_true")
    ap.add_argument("--demo-only", action="store_true")
    ap.add_argument("--only", default="", help="comma-separated still names: shoot just these")
    a = ap.parse_args()
    ONLY.update(n for n in a.only.split(",") if n)
    OUT.mkdir(parents=True, exist_ok=True)
    STILLS.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        if not a.demo_only:
            stills(b)
            if not ONLY:
                exports(b)
        if not a.stills_only:
            record(b)
        b.close()
    print("DONE", flush=True)


if __name__ == "__main__":
    main()
