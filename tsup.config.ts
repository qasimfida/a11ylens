import { defineConfig } from 'tsup';
const shared = {
  target: 'es2019',
  platform: 'browser' as const,
  minify: true,
  sourcemap: true,
  clean: false,
};
export default defineConfig([
  {
    ...shared,
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    dts: true,
    outExtension: ({ format }) => ({ js: format === 'cjs' ? '.cjs' : '.mjs' }),
  },
  {
    ...shared,
    entry: { react: 'src/react/index.ts' },
    format: ['esm', 'cjs'],
    external: ['react', 'react-dom', '@widgets/a11ylens'],
    banner: { js: '"use client";' },
    dts: true,
    outExtension: ({ format }) => ({ js: format === 'cjs' ? '.cjs' : '.mjs' }),
  },
  {
    ...shared,
    entry: { a11ylens: 'src/index.ts' },
    format: ['iife'],
    globalName: 'A11yLens',
    // A repeated classic script must release its earlier private module graph.
    banner: {
      js: 'try{if(typeof A11yLens!=="undefined"&&typeof A11yLens.destroy==="function")A11yLens.destroy()}catch{}',
    },
    outExtension: () => ({ js: '.min.js' }),
  },
]);
