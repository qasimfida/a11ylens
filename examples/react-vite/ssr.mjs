import assert from 'node:assert/strict';
Object.defineProperty(globalThis, 'window', {
  configurable: true,
  get() {
    throw new Error('React import touched window');
  },
});
const React = await import('react');
const { renderToString } = await import('react-dom/server');
const { A11yLensWidget, useA11yLens } = await import('@widgets/a11ylens/react');
assert.equal(renderToString(React.createElement(A11yLensWidget, {})), '');
function HookConsumer() {
  assert.equal(useA11yLens().current, null);
  return null;
}
assert.equal(renderToString(React.createElement(HookConsumer)), '');
delete globalThis.window;
console.log('Packed React ESM import and server render avoid browser globals.');
