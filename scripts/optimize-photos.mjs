import { chromium } from '@playwright/test';
import { readdir, readFile, writeFile, unlink } from 'node:fs/promises';

const directory = 'public/ingredients/photo';
const browser = await chromium.launch();

async function encode(page, file, width) {
  const bytes = await readFile(`${directory}/${file}`);
  const mime = file.endsWith('.png') ? 'image/png' : 'image/webp';
  const encoded = await page.evaluate(async ({ base64, mime, width }) => {
    const image = new Image();
    image.src = `data:${mime};base64,${base64}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = width ? Math.min(width, image.naturalWidth) : image.naturalWidth;
    canvas.height = Math.round(image.naturalHeight * canvas.width / image.naturalWidth);
    const context = canvas.getContext('2d');
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    if (context.getImageData(0, 0, 1, 1).data[3] > 5) throw new Error('Expected a transparent ingredient background.');
    return canvas.toDataURL('image/webp', 0.94).split(',')[1];
  }, { base64: bytes.toString('base64'), mime, width });
  return Buffer.from(encoded, 'base64');
}

try {
  const page = await browser.newPage();
  for (const file of (await readdir(directory)).filter(name => name.endsWith('.png'))) {
    await writeFile(`${directory}/${file.replace('.png', '.webp')}`, await encode(page, file));
    if (process.argv.includes('--remove-source')) await unlink(`${directory}/${file}`);
  }
  for (const file of (await readdir(directory)).filter(name => name.endsWith('.webp') && !name.endsWith('-960.webp'))) {
    const result = await encode(page, file, 960);
    await writeFile(`${directory}/${file.replace('.webp', '-960.webp')}`, result);
    console.log(`${file}: responsive variant ${Math.round(result.length / 1024)} KB`);
  }
} finally {
  await browser.close();
}
