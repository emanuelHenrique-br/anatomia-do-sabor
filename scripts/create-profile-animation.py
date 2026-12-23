"""Capture uma animação nítida e com loop contínuo da aplicação real.

Requer Python, Pillow, Playwright e Edge. Use --url para outro endereço.
python -m pip install pillow playwright
python scripts/create-profile-animation.py
"""
import argparse
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='https://anatomia-do-sabor.vercel.app')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]

with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge', headless=True)
    page = browser.new_page(viewport={'width': 1100, 'height': 688}, device_scale_factor=1)
    page.goto(args.url, wait_until='networkidle')
    page.evaluate('document.fonts.ready')
    page.wait_for_function('Array.from(document.images).every(i => i.complete && i.naturalWidth > 0)')
    page.add_style_tag(content='* { cursor: none !important; } .scroll-cue { visibility: hidden !important; }')
    page.mouse.move(0, 0)
    page.wait_for_timeout(1200)
    frames = []
    for index in range(73):
        t = index / 72
        eased = t*t*(3-2*t)
        page.evaluate('(p) => scrollTo(0, (document.querySelector(".story").clientHeight-innerHeight)*p)', eased)
        page.wait_for_timeout(100 if index < 72 else 900)
        frames.append(Image.open(BytesIO(page.screenshot())).convert('RGB'))
        if index == 36:
            frames[-1].save(root.parent / 'animation-source-review.png')
        if index % 24 == 0:
            print(f'Captura: {index}/72', flush=True)
    browser.close()

# A volta usa exatamente os mesmos quadros, eliminando o salto do corte do vídeo.
sequence = frames + frames[-2::-1]
durations = [42] * len(sequence)
durations[0] = durations[72] = 650
output = root / 'docs/demo-hq.webp'
sequence[0].save(output, save_all=True, append_images=sequence[1:],
    duration=durations, loop=0, quality=92, method=4, kmin=1, kmax=1)
check = Image.open(output)
assert check.size == (1100, 688) and check.n_frames >= 140
check.seek(0)
decoded = check.convert('RGB')
error = ImageStat.Stat(ImageChops.difference(frames[0], decoded)).mean
assert max(error) < 5, error
frames[36].save(root.parent / 'animation-hq-review.png')
print(f'{output.name}: {output.stat().st_size / 1024 / 1024:.2f} MB, {check.n_frames} quadros; erro médio RGB: {error}')
