"""Draws every picture of the site from the 3D models in world/.

    pip install playwright && playwright install chromium
    python build/draw.py            all of them
    python build/draw.py models     only one group: models, map, valley, covers, banner or portrait
"""
import base64
import functools
import http.server
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

from content import MORE, PROJECTS

ROOT = Path(__file__).resolve().parent.parent
A = ROOT / "assets"
want = set(sys.argv[1:]) or {"models", "map", "valley", "covers", "banner", "portrait"}


class Quiet(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

    def log_message(self, *a):
        pass


def save(path, data):
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(base64.b64decode(data.split(",")[1]))
    print(f"{path.relative_to(ROOT).as_posix():48} {path.stat().st_size // 1024:5} KB")


COVERS = [(x["id"], x["name"][0], x["line"][0], x["stack"], x["bg"], x["ink"]) for x in PROJECTS] + [
    ("weather-image-classifier", "Weather image classifier", "Names the weather in a photo, from rain to rainbow, in 11 classes.", "TensorFlow, MobileNetV2, Flask, React", "#8FBDF2", "dark"),
    ("customer-loyalty-desktop", "Customer loyalty desktop", "Knows which customers come back, and gives them their discount.", "Python, PyQt5, SQLite, openpyxl", "#173A96", "light"),
    ("music-machine-learning-frontend", "Andean instrument recognition: web app", "Upload a recording and see which instrument is playing.", "React", "#A9431F", "light"),
    ("portfolio", "Portfolio", "A low-poly valley drawn with code, with a road that joins eight projects.", "HTML, CSS, Three.js, Python", "#1747D6", "light"),
]

server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
HERE = f"http://127.0.0.1:{server.server_port}"

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    page = browser.new_page()
    page.on("pageerror", lambda err: print("error:", str(err)[:400]))
    page.goto(HERE + "/build/stage.html")
    page.wait_for_function("window.ready", timeout=20000)
    if "models" in want:
        for n in page.evaluate("names"):
            big, small = page.evaluate("n => model(n)", n)
            save(A / f"dioramas/{n}.webp", big)
            save(A / f"dioramas/{n}-480.webp", small)
    if "map" in want:
        for n in page.evaluate("topNames"):
            save(A / f"dioramas/{n}.webp", page.evaluate("n => fromAbove(n)", n))
    if "valley" in want:
        for night in (False, True):
            t = "night" if night else "day"
            save(A / f"img/valley-{t}.webp", page.evaluate("n => valley(1920, 1080, n, 'image/webp', .84)", night))
            save(A / f"img/valley-tall-{t}.webp", page.evaluate("n => valley(860, 1720, n, 'image/webp', .82)", night))
    if "portrait" in want:
        save(A / "avatar.webp", page.evaluate("portrait(720, 'image/webp', .9)"))
        save(A / "avatar.png", page.evaluate("portrait(1000, 'image/png')"))
    if "covers" in want:
        card = browser.new_page(viewport={"width": 1280, "height": 640})
        for pid, name, line, stack, bg, ink in COVERS:
            card.goto(HERE + "/build/cover.html")
            card.evaluate("d => fill(d)", {"id": pid, "name": name, "line": line, "stack": stack, "bg": bg, "ink": ink})
            card.wait_for_function("window.done")
            card.screenshot(path=A / f"covers/{pid}.jpg", type="jpeg", quality=88)
        card.set_viewport_size({"width": 1200, "height": 630})
        card.goto(HERE + "/build/cover.html")
        card.evaluate("d => fill(d)", {"id": "", "name": "Willian David Correa", "line": "Systems engineer working toward AWS cloud engineering. Valle del Cauca, Colombia.", "stack": "", "bg": "#1747D6", "ink": "light"})
        card.wait_for_function("window.done")
        card.screenshot(path=A / "og.jpg", type="jpeg", quality=88)
        print(len(COVERS) + 1, "covers")
    if "banner" in want:
        for night in (False, True):
            t = "night" if night else "day"
            strip = page.evaluate("n => strip(1600, 560, n, 1.12)", night)
            card = browser.new_page(viewport={"width": 1600, "height": 560})
            card.goto(HERE + "/build/cover.html")
            card.evaluate("""s => { document.body.style.cssText = `display:block;padding:70px 80px;color:#F4EFE2;background:url(${s})`;
                document.body.innerHTML = '<h1 style="font-size:70px;white-space:nowrap">Willian David Correa</h1><p style="font-size:30px;margin-top:14px;max-width:none">Systems engineer. AWS cloud, IoT and Python</p>'; }""", strip)
            card.evaluate("document.fonts.load('800 40px Rubik').then(() => document.fonts.ready)")
            card.wait_for_timeout(200)
            card.screenshot(path=A / f"covers/banner-{t}.jpg", type="jpeg", quality=88)
    browser.close()
