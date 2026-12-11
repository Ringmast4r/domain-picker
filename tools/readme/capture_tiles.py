"""Makes the README's tiles and the strip at its foot: docs/media/tile-*.webp, docs/media/foot.webp.

  py -3.13 -B capture_tiles.py      run capture_screens.py first: the tiles show its pictures, counts and exported files

Every tile in tiles.html is photographed at 2x on a transparent page, so the rounded corners stay rounded on GitHub's light theme.
The page is handed over through Playwright's request routing (no local server): this folder, plus the stills capture_screens.py
left in the system's temporary folder, under media/. Every other address is refused. The little scene at the foot is one moment of the moving picture (hero.js), drawn in software.
"""
import base64
import io
import mimetypes
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

from render_hero import HERE, MEDIA, ORIGIN, WORK, serve_from

STILLS = WORK / "screens"

FONTS = ['700 35px "Cinzel Decorative"', '400 11px "DM Mono"', '500 13px "DM Mono"']


def scene(browser, phase):
    """Hat and ring at one moment, cut out and cropped to what is there."""
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.set_default_timeout(300_000)
    serve_from(page)
    page.goto(f"{ORIGIN}/hero.html?w=1200&h=630")
    page.wait_for_function("document.body.dataset.ready === '1' || !!document.body.dataset.error")
    if err := page.evaluate("document.body.dataset.error || ''"):
        sys.exit("the scene says: " + err)
    url = page.evaluate(f"renderFrame({phase}, 'solid')")
    page.close()
    cut = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGBA")
    cut = cut.crop(cut.getchannel("A").getbbox())
    out = io.BytesIO()
    cut.save(out, "PNG")
    return "data:image/png;base64," + base64.b64encode(out.getvalue()).decode()


def serve_tiles(page):
    def serve(route):
        rel = route.request.url[len(ORIGIN):].split("?")[0].lstrip("/") or "tiles.html"
        root = STILLS if rel.startswith("media/") else HERE           # media/... = the stills of the page
        f = (root / rel.removeprefix("media/")).resolve()
        if root not in f.parents or not f.is_file():
            return route.fulfill(status=404, body="")
        kind = "text/javascript" if f.suffix == ".js" else mimetypes.guess_type(f.name)[0] or "application/octet-stream"
        if f.suffix in (".csv", ".json", ".html", ".js"):
            kind += "; charset=utf-8"
        route.fulfill(status=200, body=f.read_bytes(), headers={"content-type": kind})
    page.route("**/*", lambda route: serve(route) if route.request.url.startswith(ORIGIN) else route.abort())


def main():
    if not (HERE / "data" / "facts.json").exists() or not list(STILLS.glob("screen-*.png")):
        sys.exit("run capture_screens.py first: the tiles show what it saved")
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        page = browser.new_page(viewport={"width": 1240, "height": 900}, device_scale_factor=2)
        page.set_default_timeout(120_000)
        serve_tiles(page)
        page.goto(f"{ORIGIN}/tiles.html")
        page.add_style_tag(content="body { background: transparent !important }")
        page.wait_for_function("document.body.dataset.ready === '1' || !!document.body.dataset.error")
        if err := page.evaluate("document.body.dataset.error || ''"):
            sys.exit("the tiles say: " + err)
        page.evaluate("b => { document.getElementById('cut').src = b; }", scene(browser, 0.06))
        page.wait_for_function("[...document.images].every(i => i.complete && i.naturalWidth)")
        page.evaluate("document.fonts.ready")
        if not page.evaluate("fonts => fonts.every(f => document.fonts.check(f))", FONTS):
            sys.exit("a font is missing")
        if cut := page.evaluate("tooBig()"):
            sys.exit("the text does not fit in: " + "; ".join(cut))
        MEDIA.mkdir(parents=True, exist_ok=True)
        names = page.evaluate("[...document.querySelectorAll('.tile, .foot')].map(t => t.id)")
        for name in names:
            png = page.locator("#" + name).screenshot(omit_background=True)
            file = MEDIA / f"{name}.webp"
            Image.open(io.BytesIO(png)).save(file, quality=86, method=6)
            print(f"{file.name}: {file.stat().st_size // 1024} KB", flush=True)
        for f in MEDIA.glob("tile-*.webp"):
            if f.stem not in names:
                f.unlink()
        browser.close()
    print("DONE", flush=True)


if __name__ == "__main__":
    main()
