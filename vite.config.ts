import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL;
  if (siteUrl && !/^https?:\/\//.test(siteUrl)) throw new Error('VITE_SITE_URL must be an absolute HTTP or HTTPS URL.');

  return {
    cacheDir: `node_modules/.vite/${mode}`,
    plugins: [react(), tailwindcss(), {
      name: 'social-metadata',
      transformIndexHtml(html) {
        if (!siteUrl) return html;
        const canonical = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
        const image = new URL('social-preview.png', canonical).href;
        return {
          html: html.replaceAll('content="./social-preview.png"', `content="${image}"`),
          tags: [
            { tag: 'link', attrs: { rel: 'canonical', href: canonical }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: canonical }, injectTo: 'head' },
          ],
        };
      },
    }],
    base: './',
  };
});
