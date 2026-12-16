#!/usr/bin/env python3
"""Render Paper Moon Theatre in headless Chromium and take the four entry
screenshots. Each picture is a genuine game state staged by the game
itself via ?shot= (finds go through the real marking code). JPEG
quality 84 keeps every shot well under the kit's 256 KiB cap, and the
1280x720 viewport satisfies the long/short side limits."""
import json
import pathlib
import subprocess
import time
import urllib.request

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent
DEST = ROOT / "screenshots"
DEST.mkdir(exist_ok=True)
PORT = 8163
BASE = f"http://localhost:{PORT}"

server = subprocess.Popen(
    ["node", "serve.ts", str(PORT)],
    cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
try:
    for _ in range(60):
        try:
            urllib.request.urlopen(BASE + "/", timeout=1)
            break
        except Exception:
            time.sleep(0.2)

    shots = json.loads((ROOT / "shots.json").read_text())
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--no-sandbox"])
        for shot in shots:
            page = browser.new_page(viewport={"width": 1280, "height": 720})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(BASE + "/" + shot["query"])
            page.wait_for_timeout(1100)
            png = DEST / (shot["name"].replace(".jpg", ".png"))
            page.screenshot(path=str(png))
            page.close()
            jpg = DEST / shot["name"]
            Image.open(png).convert("RGB").save(jpg, quality=84)
            png.unlink()
            print(jpg.name, jpg.stat().st_size, "errors:", errors if errors else "none")
        browser.close()
finally:
    server.terminate()
