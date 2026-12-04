import { presentFeature } from './customization';
import { createIdentity } from './identity';
import type { SectionOptions, WidgetUIOptions } from '../core/ui-options';
import { createQuickActions } from './quick-actions';
import { BRAND_NAME, createWordmark } from './brand';
import { createOptionStepper } from './option-stepper';
import { createIcon } from './icon';
import { createReporter } from '../core/diagnostics';
import { createScope } from '../core/scope';
import { createToggle } from './toggle';
import { createStepper } from './stepper';
import { createRadios } from './radios';
import { makeButton } from './presentation';
import type { Feature, FeatureId, Messages } from '../core/types';
import type { ControlContext, RenderedControl } from './control-types';

/** State callbacks keep the panel independent from the concrete store and feature implementations. */
export interface PanelActions {
  getState(): Record<FeatureId, unknown>;
  setFeature(id: FeatureId, value: unknown): void;
  close(): void;
  reset(): void;
}

function render(context: ControlContext): RenderedControl {
  switch (context.feature.control.type) {
    case 'toggle':
      return createToggle(context);
    case 'range':
      return createStepper(context);
    case 'select':
      return context.feature.control.presentation === 'stepper'
        ? createOptionStepper(context)
        : createRadios(context);
    default:
      throw new Error('Unknown control type');
  }
}

/** Registry metadata generates every control while headings preserve the three stable groups. */
export function createPanel(
  doc: Document,
  features: readonly Feature[],
  messages: Messages,
  prefix: string,
  actions: PanelActions,
  deferControls = false,
  ui: WidgetUIOptions = {},
) {
  const report = createReporter();
  const scope = createScope(() => report('panel', 'Panel cleanup failed.'));
  const element = doc.createElement('section');
  element.className = 'accessiblit-surface accessiblit-panel';
  element.id = `${prefix}-panel`;
  element.hidden = true;
  element.setAttribute('role', 'dialog');
  element.setAttribute('aria-modal', 'false');
  // An explicit name avoids Firefox's post-audit crash when resolving a hidden title reference.
  element.setAttribute('aria-label', messages.panelTitle);
  element.setAttribute('aria-describedby', `${prefix}-intro`);
  scope.add(() => element.remove());
  const header = doc.createElement('div');
  header.className = 'accessiblit-header';
  const title = doc.createElement('h2');
  title.id = `${prefix}-title`;
  title.textContent = messages.panelTitle;
  const closeButton = makeButton(doc, messages.close);
  closeButton.className = 'accessiblit-close';
  closeButton.dataset.tooltip = messages.close;
  const closeText = doc.createElement('span');
  closeText.className = 'accessiblit-step-text';
  closeText.textContent = messages.close;
  closeButton.replaceChildren(
    closeText,
    createIcon(doc, ui.closeIcon ?? ['M6 6l12 12M18 6 6 18']),
  );
  const emblem = doc.createElement('span');
  emblem.className = 'accessiblit-emblem';
  emblem.setAttribute('aria-hidden', 'true');
  const brand = doc.createElement('span');
  brand.className = 'accessiblit-brand';
  const brandName = doc.createElement('span');
  brandName.className = 'accessiblit-step-text';
  brandName.textContent = ui.branding?.name ?? BRAND_NAME;
  brand.append(brandName);
  if (ui.branding?.name) brandName.className = 'accessiblit-custom-brand';
  brand.setAttribute('translate', 'no');
  header.append(emblem, closeButton, title, brand);
  const intro = doc.createElement('p');
  intro.id = `${prefix}-intro`;
  intro.className = 'accessiblit-intro';
  intro.textContent = messages.panelDescription;
  header.append(intro);
  const body = doc.createElement('div');
  body.className = 'accessiblit-body';
  // Firefox otherwise inserts a redundant tab stop before the first native control.
  body.tabIndex = -1;
  const footer = doc.createElement('div');
  footer.className = 'accessiblit-footer';
  element.append(header, body, footer);
  scope.listen(closeButton, 'click', actions.close);
  const records = new Map<FeatureId, RenderedControl>();
  const resetButton = makeButton(doc, messages.reset);
  let quick: ReturnType<typeof createQuickActions> | undefined;
  let prepared = false;
  const prepare = () => {
    if (prepared || !scope.active) return;
    prepared = true;
    emblem.append(createIdentity(doc, ui));
    if (!ui.branding?.name) brand.append(createWordmark(doc));
    const presented =
      ui.icons || ui.optionLabels
        ? features.map((feature) => presentFeature(feature, ui))
        : features;
    quick = createQuickActions(doc, presented, messages, actions, ui.shortcuts);
    scope.add(quick.destroy);
    header.append(quick.element);
    quick.update(actions.getState());
    const groups = [
      ['content', 'contentGroup'],
      ['colour', 'colourGroup'],
      ['navigation', 'navigationGroup'],
    ] as const;
    const ordered: SectionOptions[] = [
      ...(ui.sections ?? []),
      ...groups
        .filter(([id]) => !ui.sections?.some((s) => s.id === id))
        .map(([id]) => ({ id })),
    ];
    for (const section of ordered) {
      const { id } = section;
      const key = groups.find((g) => g[0] === id)![1];
      const group = doc.createElement('section');
      group.className = 'accessiblit-group';
      group.dataset.columns = String(section.columns ?? ui.columns ?? 2);
      group.setAttribute('aria-labelledby', `${prefix}-${id}`);
      const heading = doc.createElement('h3');
      heading.id = `${prefix}-${id}`;
      heading.textContent = section.label ?? messages[key];
      group.append(heading);
      if (id === 'colour') {
        const note = doc.createElement('p');
        note.className = 'accessiblit-forced-colours-note';
        note.textContent = messages.forcedColoursNote ?? '';
        group.append(note);
      }
      for (const feature of presented.filter(
        (feature) => feature.group === id,
      )) {
        try {
          if (records.has(feature.id)) continue;
          const labels = ui.optionLabels?.[feature.id];
          if (
            labels &&
            (feature.control.type !== 'select' ||
              labels.length !== feature.control.values.length)
          )
            report(
              `labels:${feature.id}`,
              `Option labels for ${feature.id} must match its registry values; using defaults.`,
            );
          const control = render({
            document: doc,
            feature,
            messages,
            prefix,
            getValue: () => actions.getState()[feature.id],
            setValue: (value) => actions.setFeature(feature.id, value),
          });
          scope.add(control.destroy);
          control.update(actions.getState()[feature.id]);
          records.set(feature.id, control);
          group.append(control.element);
        } catch {
          report(
            `control:${feature.id}`,
            `Control for ${feature.id} could not render; other controls remain available.`,
          );
        }
      }
      if (!features.some((feature) => feature.group === id)) {
        const empty = doc.createElement('p');
        empty.className = 'accessiblit-empty';
        empty.textContent = messages.emptyGroup;
        group.append(empty);
      }
      body.append(group);
    }
    resetButton.className = 'accessiblit-reset';
    footer.append(resetButton);
    scope.listen(resetButton, 'click', actions.reset);
  };
  if (!deferControls) prepare();
  return {
    element,
    body,
    closeButton,
    resetButton,
    prepare,
    update(state: Record<FeatureId, unknown>) {
      if (scope.active) {
        quick?.update(state);
        for (const [id, control] of records) control.update(state[id]);
      }
    },
    destroy: scope.dispose,
  };
}
