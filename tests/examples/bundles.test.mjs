import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertReactSources } from '../../scripts/examples/bundles.mjs';

const entry = '../src/react/index.ts';
const sources = [
  entry,
  '../src/react/node-slots.ts',
  '../src/react/portal-dom.ts',
  '../src/react/node-boundary.ts',
];

test('accepts the React entry and local adapter modules in either map order', () => {
  assertReactSources(sources, [...sources].reverse());
  assertReactSources([entry], [entry]);
});

for (const source of [
  '../src/core/store.ts',
  '../node_modules/react/index.js',
  '../src/react/../../core/store.ts',
]) {
  test(`rejects bundled code outside the React adapter: ${source}`, () => {
    assert.throws(() => assertReactSources([...sources, source], sources));
    assert.throws(() => assertReactSources(sources, [...sources, source]));
  });
}

test('rejects missing entries, duplicate modules and mismatched formats', () => {
  assert.throws(() => assertReactSources([], []));
  assert.throws(() => assertReactSources([...sources, entry], sources));
  assert.throws(() => assertReactSources(sources, [entry]));
});
