import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, rmdir, unlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const url = 'http://127.0.0.1:4184';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--mode', 'media', '--host', '127.0.0.1', '--port', '4184', '--strictPort'], { stdio: 'ignore', windowsHide: true });
let browser;
const temporary = await mkdtemp(join(tmpdir(), 'atelier-media-'));

async function scrub(page, from, to, duration) {
  await page.evaluate(({ from, to, duration }) => new Promise((resolve) => {
    const range = document.querySelector('.story').clientHeight - innerHeight;
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = t * t * (3 - 2 * t);
      window.scrollTo(0, range * (from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  }), { from, to, duration });
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error('Media server could not start on port 4184.');
    try { ready = (await fetch(url)).ok; } catch { /* Wait for Vite to start. */ }
    if (ready) break;
    await delay(100);
  }
  if (!ready) throw new Error('Media server did not become ready.');
  await mkdir('docs', { recursive: true });
  browser = await chromium.launch();
  const social = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'no-preference' });
  await social.goto(url, { waitUntil: 'networkidle' });
  await social.screenshot({ path: 'public/social-preview.png' });
  await social.close();

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', recordVideo: { dir: temporary, size: { width: 960, height: 600 } } });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await delay(700);
  await page.screenshot({ path: 'docs/assembled.png' });
  await scrub(page, 0, 1, 3000);
  await delay(1000);
  await page.screenshot({ path: 'docs/exploded.png' });
  await page.getByRole('button', { name: 'Explorar Blend Artesanal', exact: true }).click();
  await delay(850);
  await page.screenshot({ path: 'docs/exploring.png' });
  await page.keyboard.press('Escape');
  await page.mouse.move(0, 899);
  await delay(250);
  await page.mouse.move(1000, 250);
  await delay(650);
  await page.mouse.move(0, 899);
  await delay(500);
  await scrub(page, 1, 0, 3000);
  await delay(900);
  const video = page.video();
  await context.close();
  const recording = await video.path();
  await copyFile(recording, 'docs/demo.webm');
  await unlink(recording);

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await mobile.goto(url, { waitUntil: 'networkidle' });
  await mobile.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await delay(200);
  await mobile.screenshot({ path: 'docs/mobile.png' });
  await mobile.getByRole('button', { name: 'Explorar Tomate Caqui', exact: true }).tap();
  await delay(250);
  await mobile.screenshot({ path: 'docs/mobile-exploring.png' });
  await mobile.close();
  console.log('Created docs/demo.webm, docs/*.png, and public/social-preview.png.');
} finally {
  await browser?.close();
  server.kill();
  await rmdir(temporary);
}
