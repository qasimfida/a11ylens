import * as core from '@widgets/a11ylens';
import * as adapter from '@widgets/a11ylens/react';
const options: Parameters<typeof core.init>[0] = {
  position: 'top-left',
  features: ['readingGuide'],
};
core.init(options).destroy();
const component: typeof adapter.A11yLensWidget = adapter.A11yLensWidget;
console.log(component);
// @ts-expect-error The require declaration must preserve the options union too.
core.init({ position: 'middle' });
