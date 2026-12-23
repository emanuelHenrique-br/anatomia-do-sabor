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
width, height = 1280, 800
steps = 90

with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge', headless=True)
    page = browser.new_page(viewport={'width': width, 'height': height}, device_scale_factor=1)
    page.goto(args.url, wait_until='networkidle')
    page.evaluate('document.fonts.ready')
    page.wait_for_function('Array.from(document.images).every(i => i.complete && i.naturalWidth > 0)')
    page.add_style_tag(content='* { cursor: none !important; } .scroll-cue { visibility: hidden !important; }')
    page.mouse.move(0, 0)
    page.wait_for_timeout(1200)
    frames = []
    for index in range(steps + 1):
        t = index / steps
        # Quíntica: velocidade e aceleração nulas nas duas pontas.
        eased = t*t*t*(t*(6*t-15)+10)
        page.evaluate('(p) => scrollTo(0, (document.querySelector(".story").clientHeight-innerHeight)*p)', eased)
        page.wait_for_timeout(80 if index < steps else 900)
        frames.append(Image.open(BytesIO(page.screenshot())).convert('RGB'))
        if index == steps // 2:
            frames[-1].save(root.parent / 'animation-source-review.png')
        if index % 30 == 0:
            print(f'Captura: {index}/{steps}', flush=True)
    browser.close()

# A volta usa exatamente os mesmos quadros, eliminando o salto do corte do vídeo.
sequence = frames + frames[-2::-1]
durations = [33 if i % 3 else 34 for i in range(len(sequence))]
durations[0] = durations[steps] = 600
output = root / 'docs/demo-layers.webp'
sequence[0].save(output, save_all=True, append_images=sequence[1:],
    duration=durations, loop=0, quality=95, method=4, kmin=1, kmax=1)
check = Image.open(output)
assert check.size == (width, height) and check.n_frames >= steps * 1.8
check.seek(0)
decoded = check.convert('RGB')
error = ImageStat.Stat(ImageChops.difference(frames[0], decoded)).mean
assert max(error) < 5, error
frames[steps // 2].save(root.parent / 'animation-hq-review.png')
print(f'{output.name}: {output.stat().st_size / 1024 / 1024:.2f} MB, {check.n_frames} quadros; erro médio RGB: {error}')
mobile = [frame.resize((768, 480), Image.Resampling.LANCZOS) for frame in sequence]
mobile[0].save(root / 'docs/demo-layers-mobile.webp', save_all=True,
    append_images=mobile[1:], duration=durations, loop=0, quality=90,
    method=4, kmin=1, kmax=1)
