import { createIcon } from './icon';
import { featureText, makeButton } from './presentation';
import { createScope } from '../core/scope';
import type { Feature, FeatureId, Messages } from '../core/types';
import type { PanelActions } from './panel';

/** Registry opt-ins expose six frequent actions without duplicating their state. */
export function createQuickActions(
  doc: Document,
  features: readonly Feature[],
  messages: Messages,
  actions: PanelActions,
  shortcuts?: readonly FeatureId[] | false,
) {
  const scope = createScope(() => {});
  const element = doc.createElement('div');
  element.className = 'accessiblit-quick-actions';
  element.setAttribute('role', 'group');
  const name = messages.quickControls ?? 'Quick controls';
  element.setAttribute('aria-label', name);
  const subtitle = doc.createElement('span');
  subtitle.className = 'accessiblit-quick-label';
  subtitle.textContent = name;
  subtitle.setAttribute('aria-hidden', 'true');
  element.append(subtitle);
  const selected =
    shortcuts === false
      ? []
      : shortcuts
        ? shortcuts
            .map((id) => features.find((f) => f.id === id))
            .filter((f): f is Feature => !!f)
        : features.filter((f) => f.quickAccess);
  const entries = selected
    .filter((feature) => feature.control.type === 'toggle')
    .slice(0, 6)
    .map((feature) => {
      const label = featureText(feature, messages).label;
      const button = makeButton(doc, '');
      button.className = 'accessiblit-quick-action';
      button.dataset.accessiblitIcon = `shortcut:${feature.id}`;
      button.setAttribute('aria-label', `${name}: ${label}`);
      button.dataset.tooltip = label;
      button.append(createIcon(doc, feature.icon ?? ['M6 12h12']));
      scope.listen(button, 'click', () =>
        actions.setFeature(feature.id, actions.getState()[feature.id] !== true),
      );
      element.append(button);
      return { id: feature.id, button };
    });
  element.hidden = entries.length === 0;
  scope.add(() => element.remove());
  return {
    element,
    update(state: Record<FeatureId, unknown>) {
      if (scope.active)
        for (const { id, button } of entries)
          button.setAttribute('aria-pressed', String(state[id] === true));
    },
    destroy: scope.dispose,
  };
}
