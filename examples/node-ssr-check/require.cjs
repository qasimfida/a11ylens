const assert = require('node:assert/strict');
const { init, destroy } = require('@widgets/a11ylens');
const metadata = require('@widgets/a11ylens/package.json');
assert.equal(metadata.name, '@widgets/a11ylens');
assert.equal(typeof document, 'undefined');
init({ position: 'bottom-left' }).destroy();
destroy();
assert.throws(() => require.resolve('react'), { code: 'MODULE_NOT_FOUND' });
console.log('Packed CJS consumer works without the optional React peer.');
