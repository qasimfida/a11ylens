import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

/** Compile the displayed recipes and framework lifecycle code, never placeholder declarations. */
export function writePropRecipes(folder) {
  const dom = new JSDOM(
    readFileSync(
      new URL('../../site/install/index.html', import.meta.url),
      'utf8',
    ),
  );
  try {
    const doc = dom.window.document;
    const recipes = [...doc.querySelectorAll('code[data-prop-recipe]')];
    assert.equal(recipes.length, 17);
    writeFileSync(
      join(folder, 'prop-recipes.ts'),
      "import type { A11yLensOptions } from '@widgets/a11ylens';\n" +
        recipes
          .map(
            (recipe, i) =>
              `const recipe${i}: A11yLensOptions = ${recipe.textContent};\nvoid recipe${i};`,
          )
          .join('\n'),
    );
    const vue = doc.querySelector('[data-integration=vue]').textContent;
    const setup = vue.match(/<script setup lang="ts">([\s\S]*?)<\/script>/)[1];
    writeFileSync(join(folder, 'vue-props.ts'), setup);
    writeFileSync(
      join(folder, 'angular-props.ts'),
      doc.querySelector('[data-integration=angular]').textContent,
    );
    return { count: recipes.length, vue };
  } finally {
    dom.window.close();
  }
}
