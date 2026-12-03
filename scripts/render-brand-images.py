"""
Capture the share card and icons from /styleguide/brand-images (dev server
running on :3000) into static files. Needs Python Playwright and Pillow; uses
Microsoft Edge. Run from the repo root:

    python scripts/render-brand-images.py
"""
import io, os
from PIL import Image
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
    small = Image.open(io.BytesIO(pg.locator("#icon-small").screenshot())).convert("RGBA")  # Next requires RGBA in .ico
    b.close()

og.save(out("public", "og", "kashas-events.jpg"), "JPEG", quality=86, optimize=True, progressive=True)
icon.save(out("src", "app", "icon.png"), optimize=True)
icon.resize((180, 180), Image.LANCZOS).save(out("src", "app", "apple-icon.png"), optimize=True)
icon.resize((192, 192), Image.LANCZOS).save(out("public", "icon-192.png"), optimize=True)
icon.save(out("public", "icon-512.png"), optimize=True)
small.save(out("src", "app", "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
for f in ("public/og/kashas-events.jpg", "src/app/icon.png", "src/app/apple-icon.png", "src/app/favicon.ico"):
    print(f, os.path.getsize(out(*f.split("/"))) // 1024, "KB")
