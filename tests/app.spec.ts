import { test, expect } from '@playwright/test';
import { ingredients } from '../src/data/ingredients';

const layerY = (page: import('@playwright/test').Page) => page.locator('[data-layer="top-bun"]').evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).m42);

test('ingredient order is preserved throughout fast scrolling and reversals', async ({ page }) => {
  await page.goto('/');
  const violations = await page.evaluate(async () => {
    const layers = [...document.querySelectorAll('.burger-layer')];
    const range = document.documentElement.scrollHeight - innerHeight;
    const failures: string[] = [];
    for (const target of [1, 0.2, 0.9, 0, 1, 0]) {
      scrollTo(0, range * target);
      for (let frame = 0; frame < 36; frame++) {
        await new Promise(requestAnimationFrame);
        const ys = layers.map(node => new DOMMatrix(getComputedStyle(node).transform).m42);
        ys.slice(1).forEach((y, i) => {
          if (y <= ys[i]!) failures.push(`${layers[i]!.getAttribute('data-layer')} crossed ${layers[i+1]!.getAttribute('data-layer')}`);
        });
      }
    }
    return failures;
  });
  expect(violations).toEqual([]);
});

test('only the burger is visible and native keyboard scrolling reverses the animation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('.burger-layer')).toHaveCount(9);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('uma construção de sabores');
  await expect(page.getByRole('link')).toHaveCount(0);
  await expect(page.getByRole('slider')).toHaveCount(0);
  const initialY = await layerY(page);
  await page.keyboard.press('End');
  await expect.poll(() => layerY(page)).toBeLessThan(initialY - 80);
  await page.keyboard.press('Home');
  await expect.poll(() => layerY(page)).toBeCloseTo(initialY, 0);
  expect(errors).toEqual([]);
});

for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 844, height: 390 }, { width: 1440, height: 900 }]) {
  test(`burger fits assembled and exploded at ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    for (const image of await page.locator('.burger-layer img').all()) {
      await expect.poll(() => image.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    const initialY = await layerY(page);
    await page.screenshot({ path: `test-results/burger-${viewport.width}.png` });
    await page.keyboard.press('End');
    await expect.poll(() => layerY(page)).toBeLessThan(initialY - 20);
    await expect.poll(async () => {
      const width = await page.locator('.burger-rig').evaluate((node) => node.clientWidth);
      return Math.abs((await layerY(page)) - width * ingredients[0]!.explodedY / 420);
    }).toBeLessThan(0.5);
    await expect.poll(async () => {
      const bounds = await page.locator('.burger-layer').evaluateAll((nodes) => nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return rect.top >= 0 && rect.left >= 0 && rect.right <= innerWidth && rect.bottom <= innerHeight;
      }));
      return bounds.every(Boolean);
    }).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/burger-${viewport.width}-exploded.png` });
  });
}

test('wheel input immediately separates every ingredient and reverses midway', async ({ page }) => {
  await page.goto('/');
  const positions = () => page.locator('.burger-layer').evaluateAll((nodes) => nodes.map((node) => new DOMMatrix(getComputedStyle(node).transform).m42));
  const assembled = await positions();
  await page.mouse.wheel(0, 180);
  await expect.poll(async () => {
    const current = await positions();
    return current.slice(1).every((y, i) => y - current[i]! > assembled[i+1]! - assembled[i]! + 0.2);
  }).toBe(true);
  const targetY = await page.evaluate(({ assembledY, explodedY }) => {
    const width = document.querySelector('.burger-rig')!.clientWidth;
    const range = document.querySelector('.story')!.clientHeight - innerHeight;
    const fraction = scrollY / range;
    return width / 420 * (assembledY * (1 - fraction) + explodedY * fraction);
  }, ingredients[0]!);
  await expect.poll(async () => Math.abs((await layerY(page)) - targetY)).toBeLessThan(0.5);
  const separated = await positions();
  await page.mouse.wheel(0, -90);
  await expect.poll(async () => {
    const current = await positions();
    return current.slice(1).every((y, i) => y - current[i]! < separated[i+1]! - separated[i]!);
  }).toBe(true);
  await page.mouse.wheel(0, -400);
  await expect.poll(() => layerY(page)).toBeCloseTo(assembled[0]!, 0);
});

test('reduced motion retains direct scrubbing without activation, inertia, or rotation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button')).toHaveCount(0);
  await expect(page.locator('.scroll-cue')).toBeVisible();
  const initialY = await layerY(page);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => layerY(page)).toBeLessThan(initialY - 5);
  const transform = await page.locator('.burger-layer').first().evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).is2D);
  expect(transform).toBe(true);
  await page.mouse.wheel(0, -300);
  await expect.poll(() => layerY(page)).toBeCloseTo(initialY, 0);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('uma construção de sabores');
});

test('ingredient labels appear after the headline disappears and reverse with scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const title = page.locator('.flavor-title');
  const labels = page.locator('.ingredient-callout');
  const seek = async (fraction: number) => {
    await page.evaluate((value) => window.scrollTo(0, (document.querySelector('.story')!.clientHeight - innerHeight) * value), fraction);
  };
  await expect(labels).toHaveCount(9);
  await expect(labels.first()).toHaveCSS('opacity', '0');
  await seek(0.31);
  await expect(title).toHaveCSS('opacity', '0');
  await expect(labels.first()).toHaveCSS('opacity', '0');
  await seek(0.85);
  for (const label of await labels.all()) await expect(label).toHaveCSS('opacity', '1');
  await seek(0);
  await expect(title).toHaveCSS('opacity', '1');
  await expect(labels.last()).toHaveCSS('opacity', '0');
});

test('mouse adds subtle depth and leaving the scene restores it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const tilt = () => page.locator('.burger-rig').evaluate((node) => Math.abs(new DOMMatrix(getComputedStyle(node).transform).m13));
  await page.mouse.move(1050, 170);
  await expect.poll(tilt).toBeGreaterThan(0.01);
  await page.mouse.move(0, 719);
  await expect.poll(tilt).toBeLessThan(0.001);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.mouse.move(1050, 170);
  await expect.poll(tilt).toBeLessThan(0.001);
});
