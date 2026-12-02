import { expect, it } from 'vitest';
import { BRAND_NAME, createBrand, createWordmark } from '../../src/ui/brand';

it('uses self-contained Paytone lettering with decorative lens corners', () => {
  const mark = createBrand(document);
  const word = createWordmark(document);
  expect(BRAND_NAME).toBe('a11ylens');
  for (const svg of [mark, word]) {
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('focusable')).toBe('false');
    expect(svg.getAttribute('fill')).toBe('currentColor');
    expect(svg.querySelector('text,image,use,script')).toBeNull();
    expect(svg.lastElementChild?.getAttribute('fill')).toBe('none');
    expect(svg.lastElementChild?.getAttribute('stroke')).toBe('currentColor');
  }
  expect(mark.querySelectorAll('path')).toHaveLength(2);
  expect(word.querySelectorAll('path')).toHaveLength(9);
  expect(word.querySelectorAll('.a11ylens-letter')).toHaveLength(1);
  expect(word.getAttribute('viewBox')).not.toBe(mark.getAttribute('viewBox'));
});
