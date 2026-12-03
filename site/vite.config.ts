import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root,
  plugins: [
    {
      name: 'shared-editorial-footer',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(
            '<!-- shared-footer -->',
            readFileSync(
              new URL('./partials/footer.html', import.meta.url),
              'utf8',
            ),
          );
        },
      },
    },
  ],
  // PAGES_URL is a project site, so assets must work beneath the repository path.
  base: '/a11ylens/',
  appType: 'mpa',
  build: {
    target: 'es2019',
    // JavaScript's ES2019 target must not expand modern CSS into legacy browser shims.
    // These CSS baselines predate the last two supported browser versions.
    cssTarget: ['chrome120', 'firefox120', 'safari17.4'],
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        [
          'index.html',
          'install/index.html',
          'options/index.html',
          'faq/index.html',
          'about/index.html',
          'contact/index.html',
          'toolkit/index.html',
          '404.html',
        ].map((path) => [path, fileURLToPath(new URL(path, import.meta.url))]),
      ),
    },
  },
});
