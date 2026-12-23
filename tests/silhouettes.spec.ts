import { test, expect } from '@playwright/test';

for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
  test(`sandwich closes in contact and ingredients separate cleanly at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const failures = await page.evaluate(async () => {
      const images = [...document.querySelectorAll<HTMLImageElement>('.ingredient-visual img')];
      await Promise.all(images.map(image => image.decode()));
      const bounds = images.map(image => {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d')!;
        context.drawImage(image, 0, 0);
        const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let top = canvas.height, bottom = 0;
        for (let y = 0; y < canvas.height; y++) {
          for (let x = 0; x < canvas.width; x++) {
            if (data[(y * canvas.width + x) * 4 + 3]! >= 16) {
              top = Math.min(top, y);
              bottom = Math.max(bottom, y + 1);
            }
          }
        }
        return { top: top / canvas.height, bottom: bottom / canvas.height };
      });
      const errors: string[] = [];
      for (const fraction of [0.15, 0.55, 1, 0.3, 0.9, 0]) {
        scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * fraction);
        for (let frame = 0; frame < 30; frame++) {
          await new Promise(requestAnimationFrame);
          const actual = images.map((image, i) => {
            const rect = image.getBoundingClientRect();
            return { top: rect.top + bounds[i]!.top * rect.height, bottom: rect.top + bounds[i]!.bottom * rect.height };
          });
          actual.slice(1).forEach((box, i) => {
            if (fraction >= .55 && frame >= 20 && box.top < actual[i]!.bottom - 1) {
              errors.push(`opened layers ${i}/${i+1}, overlap ${actual[i]!.bottom-box.top}px`);
            }
            if (fraction === 0 && frame >= 25 && box.top > actual[i]!.bottom + 2) {
              errors.push(`closed sandwich has air gap at ${i}/${i+1}: ${box.top-actual[i]!.bottom}px`);
            }
          });
        }
      }
      return errors;
    });
    expect(failures).toEqual([]);
  });
}
