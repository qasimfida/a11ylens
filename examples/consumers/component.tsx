import { A11yLensWidget, useA11yLens } from '@widgets/a11ylens/react';
import type { A11yLensOptions } from '@widgets/a11ylens';
const options: A11yLensOptions = { persist: false };
/** Compile the public React types as an actual consumer, with no source aliases. */
export function Consumer() {
  const instance = useA11yLens(options);
  instance.current?.getState();
  return (
    <A11yLensWidget
      position="bottom-left"
      features={['fontSize']}
      ui={{ branding: { name: 'Reader' }, columns: 2, shortcuts: false }}
    />
  );
}
