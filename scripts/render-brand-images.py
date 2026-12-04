"""
Capture the share card and icons from /styleguide/brand-images (dev server
running on :3000) into static files. Needs Python Playwright and Pillow; uses
Microsoft Edge. Run from the repo root:

    python scripts/render-brand-images.py
"""
import io, os
from PIL import Image, ImageOps
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = lambda *p: os.path.join(ROOT, *p)

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge")
    pg = b.new_page(viewport={"width": 1300, "height": 1400}, device_scale_factor=1)
    pg.goto("http://localhost:3000/styleguide/brand-images", wait_until="networkidle")
    pg.wait_for_function("[...document.images].every(i => i.complete && i.naturalWidth > 0)")
    pg.evaluate("document.fonts.ready")
    pg.wait_for_timeout(500)
    og = Image.open(io.BytesIO(pg.locator("#og").screenshot())).convert("RGB")
    icon = Image.open(io.BytesIO(pg.locator("#icon").screenshot())).convert("RGBA")
    small = Image.open(io.BytesIO(pg.locator("#icon-small").screenshot())).convert("RGBA")
    pg.set_viewport_size({"width": 1700, "height": 1400})
    ornament = Image.open(io.BytesIO(pg.locator("#ornament").screenshot())).convert("L")  # Next requires RGBA in .ico
    b.close()

og.save(out("public", "og", "kashas-events.jpg"), "JPEG", quality=86, optimize=True, progressive=True)
icon.save(out("src", "app", "icon.png"), optimize=True)
icon.resize((180, 180), Image.LANCZOS).save(out("src", "app", "apple-icon.png"), optimize=True)
icon.resize((192, 192), Image.LANCZOS).save(out("public", "icon-192.png"), optimize=True)
icon.save(out("public", "icon-512.png"), optimize=True)
small.save(out("src", "app", "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
# The word field: black-on-white text becomes brand gold on transparent.
# Drop the last (short, centred) line so the tile repeats without a gap.
ink = ImageOps.invert(ornament)
rows = [any(ink.getpixel((x, y)) > 40 for x in range(0, ink.width, 2)) for y in range(ink.height)]
spans, start = [], None
for y, on in enumerate(rows + [False]):
    if on and start is None:
        start = y
    elif not on and start is not None:
        spans.append((start, y))
        start = None
if len(spans) > 2:
    cut = (spans[-2][1] + spans[-1][0]) // 2
    pitch = spans[1][0] - spans[0][0]  # keep the line rhythm across the tile seam
    ornament = ornament.crop((0, 0, ornament.width, min(ornament.height, spans[0][0] + pitch * (len(spans) - 1))))
    # clear anything of the dropped line that pokes into the tile (tall letters)
    ornament.paste(255, (0, spans[-2][1] + 2, ornament.width, ornament.height))
gold = Image.new("RGBA", ornament.size, (200, 155, 60, 255))
gold.putalpha(ImageOps.invert(ornament))  # alpha = darkness of the text
os.makedirs(out("public", "images", "ornament"), exist_ok=True)
gold.save(out("public", "images", "ornament", "word-field.webp"), "WEBP", quality=80, method=6)
for f in ("public/images/ornament/word-field.webp", "public/og/kashas-events.jpg", "src/app/icon.png", "src/app/apple-icon.png", "src/app/favicon.ico"):
    print(f, os.path.getsize(out(*f.split("/"))) // 1024, "KB")
