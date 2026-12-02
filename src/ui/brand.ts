import { createIcon } from './icon';

/** Public-facing identity stays independent of legacy integration identifiers. */
export const BRAND_NAME = 'a11ylens';

/** Paytone One lowercase l outlines and original lens corners, in a 24px grid. */
export const BRAND_PATH_DATA =
  'M12.8 20Q11.22 20 10.23 19.47Q9.24 18.93 8.79 18.02Q8.35 17.1 8.35 15.97V4.69L13.05 4V15.32Q13.05 15.83 13.38 16.11Q13.72 16.39 14.25 16.39Q14.79 16.39 15.32 16.12L15.65 19.22Q15.12 19.6 14.3 19.8Q13.47 20 12.8 20Z|M2 6V2H6M18 2H22V6M22 18V22H18M6 22H2V18';

/** Outlined Paytone One lettering avoids loading a logo font in host pages. */
export const BRAND_WORDMARK_PATH_DATA =
  'M7.66 17.57Q6.22 17.57 5.04 16.87Q3.86 16.17 3.18 14.93Q2.5 13.69 2.5 12.09Q2.5 10.5 3.18 9.3Q3.86 8.11 5.04 7.42Q6.22 6.74 7.66 6.74Q8.69 6.74 9.66 7.31Q10.62 7.87 11.15 9.18V6.89H15.52V17.41H11.11V15.45Q10.6 16.48 9.76 17.03Q8.92 17.57 7.66 17.57ZM9.03 14.26Q9.89 14.26 10.5 13.64Q11.11 13.02 11.11 12.12Q11.11 11.21 10.5 10.64Q9.89 10.06 9.03 10.06Q8.13 10.06 7.52 10.67Q6.91 11.28 6.91 12.16Q6.91 13.04 7.52 13.65Q8.13 14.26 9.03 14.26Z|M17.57 17.41V14.34H19.34V7.08H17.57V4.33Q18.48 4.33 19.55 3.99Q20.62 3.65 21.65 2.96H23.85V14.34H25.61V17.41Z|M26.9 17.41V14.34H28.66V7.08H26.9V4.33Q27.8 4.33 28.87 3.99Q29.94 3.65 30.97 2.96H33.17V14.34H34.94V17.41Z|M41.78 21.5Q40.98 21.5 40.29 21.4Q39.6 21.29 39.2 21.14L39.53 18.1Q39.91 18.18 40.35 18.24Q40.79 18.29 41.21 18.29Q42.62 18.29 43.24 17.7Q43.86 17.11 43.86 15.89V14.7Q43.36 15.98 42.43 16.56Q41.51 17.13 40.25 17.13Q38.3 17.13 37.22 15.72Q36.15 14.3 36.15 11.72V6.89H40.58V11.95Q40.58 13.82 41.91 13.82Q42.73 13.82 43.22 13.14Q43.71 12.47 43.71 11.38V6.89H48.14V14.95Q48.14 18.31 46.48 19.9Q44.82 21.5 41.78 21.5Z|M56.48 17.57Q54.99 17.57 54.05 17.07Q53.12 16.57 52.7 15.71Q52.28 14.84 52.28 13.77V3.15L56.71 2.5V13.17Q56.71 13.65 57.02 13.91Q57.34 14.17 57.84 14.17Q58.35 14.17 58.85 13.92L59.16 16.84Q58.66 17.2 57.88 17.39Q57.11 17.57 56.48 17.57Z|M68.74 14.63Q69.35 14.63 70.03 14.51Q70.71 14.38 71.42 14.05L71.93 16.76Q71.15 17.15 70.24 17.36Q69.33 17.57 68.15 17.57Q66.03 17.57 64.59 16.88Q63.15 16.19 62.42 14.97Q61.68 13.75 61.68 12.16Q61.68 10.52 62.47 9.3Q63.26 8.08 64.58 7.41Q65.9 6.74 67.5 6.74Q69.87 6.74 71.13 8.22Q72.39 9.7 72.39 12.43L66.13 13.23Q66.83 14.63 68.74 14.63ZM65.8 11.3 69.09 10.6Q69.01 9.93 68.63 9.61Q68.25 9.28 67.69 9.28Q66.85 9.28 66.35 9.86Q65.86 10.44 65.8 11.3Z|M73.86 17.41V6.89H78.23V9.18Q78.71 8 79.67 7.37Q80.62 6.74 81.94 6.74Q84 6.74 85.13 8.16Q86.27 9.58 86.27 12.16V17.41H81.84V11.93Q81.84 10.06 80.33 10.06Q79.42 10.06 78.86 10.72Q78.29 11.38 78.29 12.49V17.41Z|M91.64 17.57Q90.7 17.57 89.73 17.39Q88.77 17.2 87.99 16.86L88.6 14.21Q89.08 14.47 89.92 14.65Q90.76 14.82 91.41 14.82Q92.46 14.82 92.46 14.26Q92.46 13.98 92.14 13.86Q91.81 13.73 91.3 13.64Q90.78 13.54 90.19 13.39Q89.61 13.23 89.09 12.9Q88.58 12.58 88.25 11.97Q87.93 11.36 87.93 10.37Q87.93 8.71 89.24 7.73Q90.55 6.74 92.84 6.74Q93.72 6.74 94.49 6.87Q95.25 6.99 95.95 7.39L95.51 9.95Q94.39 9.49 93.18 9.49Q92.4 9.49 92.05 9.62Q91.71 9.74 91.71 10.04Q91.71 10.27 92.04 10.39Q92.38 10.52 92.91 10.64Q93.45 10.75 94.04 10.95Q94.62 11.15 95.16 11.51Q95.69 11.86 96.03 12.46Q96.37 13.06 96.37 14Q96.37 15.68 95.13 16.63Q93.89 17.57 91.64 17.57Z|M50.78 2.8V1H52.58M58.86 1H60.66V2.8M60.66 17.27V19.07H58.86M52.58 19.07H50.78V17.27';

/** Optical bounds include the lens corners without large empty logo margins. */
export const BRAND_WORDMARK_VIEWBOX = '0 0 98.87 24';

function paint(svg: SVGSVGElement): void {
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('stroke', 'none');
  const frame = svg.lastElementChild!;
  frame.setAttribute('fill', 'none');
  frame.setAttribute('stroke', 'currentColor');
}

/** The same filled l serves launchers, favicons and the panel emblem. */
export function createBrand(doc: Document): SVGSVGElement {
  const svg = createIcon(doc, BRAND_PATH_DATA.split('|'));
  svg.classList.add('a11ylens-monogram');
  paint(svg);
  svg.lastElementChild!.setAttribute('stroke-width', '1.6');
  return svg;
}

/** Inline outline artwork keeps the selected typeface exact without font requests. */
export function createWordmark(doc: Document): SVGSVGElement {
  const svg = createIcon(doc, BRAND_WORDMARK_PATH_DATA.split('|'));
  svg.classList.add('a11ylens-wordmark');
  svg.setAttribute('viewBox', BRAND_WORDMARK_VIEWBOX);
  svg.setAttribute('width', BRAND_WORDMARK_VIEWBOX.split(' ')[2]!);
  svg.setAttribute('height', '24');
  paint(svg);
  svg.children[4]!.classList.add('a11ylens-letter');
  svg.lastElementChild!.classList.add('a11ylens-lens');
  svg.lastElementChild!.setAttribute('stroke-width', '1.1');
  return svg;
}
