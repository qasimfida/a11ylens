import type { Page } from '@playwright/test';

/** Inspect rendered values instead of inferring contrast, target size or reflow from source tokens. */
export async function uiEvidence(page: Page) {
  return page.locator('[data-accessiblit-host]').evaluate((host) => {
    const root = host.shadowRoot!;
    const panel = root.querySelector<HTMLElement>('[role=dialog]')!;
    type Color = { r: number; g: number; b: number; a: number; p3?: boolean };
    function color(value: string): Color {
      const p3Prefix = 'color(display-p3 ';
      const p3 = value.startsWith(p3Prefix);
      if (!p3 && !value.startsWith('rgb'))
        throw new Error(`Unexpected computed color: ${value}`);
      const parts = (p3 ? value.slice(p3Prefix.length) : value)
        .match(/[\d.]+/g)!
        .map(Number);
      const scale = p3 ? 255 : 1;
      return {
        r: parts[0]! * scale,
        g: parts[1]! * scale,
        b: parts[2]! * scale,
        a: parts[3] ?? 1,
        p3,
      };
    }
    function background(element: Element): Color {
      for (
        let current: Element | null = element;
        current;
        current = current.parentElement
      ) {
        const fill = color(getComputedStyle(current).backgroundColor);
        if (fill.a >= 0.99) return fill;
      }
      throw new Error('No opaque surface behind UI text');
    }
    function luminance(value: Color): number {
      const channels = [value.r, value.g, value.b].map((channel) => {
        const normalized = channel / 255;
        return normalized <= 0.04045
          ? normalized / 12.92
          : ((normalized + 0.055) / 1.055) ** 2.4;
      });
      const weights = value.p3
        ? [0.228975, 0.691739, 0.079287]
        : [0.2126, 0.7152, 0.0722];
      return channels.reduce(
        (sum, channel, i) => sum + channel * weights[i]!,
        0,
      );
    }
    function contrast(a: Color, b: Color): number {
      const first = luminance(a),
        second = luminance(b);
      return (
        (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05)
      );
    }
    const visible = (element: Element) => {
      const bounds = element.getBoundingClientRect();
      return (
        bounds.width > 0 &&
        bounds.height > 0 &&
        getComputedStyle(element).visibility !== 'hidden'
      );
    };
    const targets = [...root.querySelectorAll<HTMLElement>('button,input')]
      .filter(visible)
      .map((element) => {
        const box = element.getBoundingClientRect();
        return {
          name:
            element.getAttribute('aria-label') ??
            element.textContent ??
            element.tagName,
          width: box.width,
          height: box.height,
        };
      });
    const text = [...root.querySelectorAll<HTMLElement>('.accessiblit-panel *')]
      .filter(
        (element) =>
          visible(element) &&
          [...element.childNodes].some(
            (node) =>
              node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim(),
          ) &&
          element.getAttribute('aria-disabled') !== 'true',
      )
      .map((element) => {
        const style = getComputedStyle(element);
        return {
          text: element.textContent?.trim(),
          foreground: style.color,
          background: getComputedStyle(element).backgroundColor,
          ratio: contrast(color(style.color), background(element)),
        };
      });
    const focused = root.activeElement as HTMLElement | null;
    const boundaries = [
      ...root.querySelectorAll<HTMLElement>(
        '.accessiblit-panel,.accessiblit-panel button,.accessiblit-choice',
      ),
    ].map((element) => {
      const style = getComputedStyle(element);
      const border = color(style.borderTopColor);
      // A transparent/zero-width border paints nothing. Borderless actions are
      // identified by their visible label/icon; measure that actual indicator.
      // The 3:1 control gate and separate 4.5:1 text gate remain unchanged.
      const content =
        border.a === 0 ||
        parseFloat(style.borderTopWidth) === 0 ||
        style.borderTopStyle === 'none';
      return {
        name: element.getAttribute('aria-label') ?? element.className,
        source: content ? 'content' : 'border',
        ratio: contrast(
          content ? color(style.color) : border,
          background(element),
        ),
      };
    });
    // The borderless close uses its solid 3px icon stroke as the focus indicator.
    // Measure that painted stroke, keeping the same width/contrast acceptance gates.
    const indicator = focused?.matches('.accessiblit-close')
      ? focused.querySelector('svg')
      : focused?.matches('input[type=radio]')
        ? focused.closest('.accessiblit-choice')
        : focused;
    const iconIndicator = indicator instanceof SVGElement;
    const focusStyle = indicator ? getComputedStyle(indicator) : null;
    const inset = focusStyle?.boxShadow.match(
      /((?:rgba?|color)\([^)]*\)).*?0px 0px 0px (\d+)px/,
    );
    const focus =
      focused && focusStyle
        ? {
            width: iconIndicator
              ? parseFloat(focusStyle.strokeWidth)
              : inset
                ? Number(inset[2])
                : parseFloat(focusStyle.borderTopWidth),
            style: iconIndicator
              ? focusStyle.strokeDasharray === 'none'
                ? 'solid'
                : 'none'
              : inset
                ? 'solid'
                : focusStyle.borderTopStyle,
            ratio: contrast(
              color(
                iconIndicator
                  ? focusStyle.color
                  : inset
                    ? inset[1]!
                    : focusStyle.borderTopColor,
              ),
              background(focused),
            ),
          }
        : null;
    const launcher = root.querySelector<HTMLElement>('.accessiblit-launcher')!;
    const iconRatio = contrast(
      color(getComputedStyle(launcher).color),
      background(launcher),
    );
    const box = panel.getBoundingClientRect();
    return {
      targets,
      text,
      boundaries,
      focus,
      iconRatio,
      panel: {
        left: box.left,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
        width: box.width,
        height: box.height,
        scrollWidth: panel.scrollWidth,
        clientWidth: panel.clientWidth,
        scrollHeight: panel.scrollHeight,
        clientHeight: panel.clientHeight,
      },
      documentOverflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    };
  });
}
