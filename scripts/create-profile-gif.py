"""Cria um GIF compacto do vídeo real: python scripts/create-profile-gif.py.

Requer FFmpeg no PATH ou `python -m pip install imageio-ffmpeg`.
"""
from pathlib import Path
import shutil
import subprocess

root = Path(__file__).resolve().parents[1]
ffmpeg = shutil.which('ffmpeg')
if not ffmpeg:
    import imageio_ffmpeg
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

subprocess.run([
    ffmpeg, '-hide_banner', '-loglevel', 'error', '-y',
    '-ss', '1', '-t', '10', '-i', str(root / 'docs/demo.webm'),
    '-filter_complex',
    'fps=12,scale=640:-1:flags=lanczos,split[a][b];'
    '[a]palettegen=max_colors=128:stats_mode=diff[p];'
    '[b][p]paletteuse=dither=bayer:bayer_scale=3',
    '-loop', '0', str(root / 'docs/demo.gif'),
], check=True)
output = root / 'docs/demo.gif'
print(f'{output.name}: {output.stat().st_size / 1024 / 1024:.2f} MB')
