import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = new URL('../', import.meta.url);
const source = await readFile(new URL('src/ui/brand.ts', root), 'utf8');
const value = (name) => {
  const data = source.match(
    new RegExp(`${name}\\s*=\\s*['"]([^'"]+)['"]`),
  )?.[1];
  if (!data) throw new Error(`Missing brand value: ${name}`);
  return data;
};
const name = value('BRAND_NAME');
const markData = value('BRAND_PATH_DATA');
const wordData = value('BRAND_WORDMARK_PATH_DATA');
const box = value('BRAND_WORDMARK_VIEWBOX');
if (
  !/^[a-z0-9]+$/.test(name) ||
  !/^[0-9. ]+$/.test(box) ||
  ![markData, wordData].every((data) => /^[a-zA-Z0-9., |-]+$/.test(data))
)
  throw new Error('Invalid editable brand data');
const paths = (data, accent = 'currentColor', stroke = '1.1') => {
  const list = data.split('|');
  return list
    .map((d, index) =>
      index === list.length - 1
        ? `<path d="${d}" fill="none" stroke="${accent}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<path d="${d}" fill="${data === wordData && index === 4 ? accent : 'currentColor'}"/>`,
    )
    .join('');
};
const art = paths(wordData, 'var(--a11ylens-accent,currentColor)');
const word = `<svg class="a11ylens-wordmark" width="148" height="36" viewBox="${box}" aria-hidden="true" focusable="false">${art}</svg>`;
for (const file of [
  'index.html',
  '404.html',
  'partials/footer.html',
  ...['about', 'contact', 'faq', 'install', 'options', 'toolkit'].map(
    (s) => `${s}/index.html`,
  ),
]) {
  const url = new URL(`site/${file}`, root);
  const html = await readFile(url, 'utf8');
  await writeFile(
    url,
    html.replace(
      /(<a\b[^>]*class="brand"[^>]*>)[\s\S]*?(<\/a\s*>)/g,
      (_, open, close) =>
        open
          .replace(/\saria-label="[^"]*"/g, '')
          .replace(/>$/, ` aria-label="${name}">`) +
        word +
        `<span class="brand-name">${name}</span>` +
        close,
    ),
  );
}
await writeFile(
  new URL('site/public/logo.svg', root),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="198" height="48" role="img" aria-label="${name}" color="#17342d"><title>${name}</title>${paths(wordData, '#236d60')}</svg>\n`,
);
await writeFile(
  new URL('site/public/monogram.svg', root),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" role="img" aria-label="${name} l monogram" color="#236d60"><title>${name} l monogram</title>${paths(markData, 'currentColor', '1.6')}</svg>\n`,
);
await writeFile(
  new URL('site/public/favicon.svg', root),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><title>${name}</title><rect width="32" height="32" rx="8" fill="#f8faf7"/><g transform="translate(4 4)" color="#236d60">${paths(markData, 'currentColor', '2.2')}</g></svg>\n`,
);
const font = (
  await readFile(
    new URL('site/public/fonts/plus-jakarta-sans-latin.woff2', root),
  )
).toString('base64');
const ogUrl = new URL('site/public/og.svg', root);
await writeFile(
  ogUrl,
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><title>${name}: more ways to read</title><style>@font-face{font-family:'Plus Jakarta Sans';font-weight:400 800;src:url(data:font/woff2;base64,${font}) format('woff2')}text{font-family:'Plus Jakarta Sans',Arial,sans-serif}</style><rect width="1200" height="630" fill="#f8faf7"/><rect x="64" y="64" width="12" height="502" rx="6" fill="#236d60"/><g transform="translate(116 88) scale(6.5)" color="#17342d">${paths(wordData, '#236d60')}</g><g fill="#17342d"><text x="120" y="328" font-size="48" font-weight="500">More ways to read.</text><text x="120" y="396" font-size="32">Text. Colour. Navigation.</text><text x="120" y="540" font-size="27">18 controls · Zero runtime dependencies</text></g><g transform="translate(1030 72) scale(4)" color="#236d60">${paths(markData, 'currentColor', '1.6')}</g></svg>\n`,
);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.goto(ogUrl.href);
  await page.evaluate(() => globalThis.document.fonts.ready);
  await page.screenshot({
    path: fileURLToPath(new URL('site/public/og.png', root)),
  });
} finally {
  await browser.close();
}
