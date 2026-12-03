/** Cards use native buttons and radios; the icon and selected outline supplement visible words. */
export const CARD_CSS = `
.accessiblit-group { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin:0 0 20px; }
.accessiblit-group h3 { grid-column:1/-1; margin:0 2px 4px; color:var(--ui-muted); font-size:13px; line-height:1.5; font-weight:650; }
.accessiblit-feature { grid-column:1/-1; display:grid; grid-template-columns:28px minmax(0,1fr); gap:0 8px; min-inline-size:0; padding:12px; border:1px solid var(--ui-quiet); border-radius:16px; background:var(--ui-bg); box-shadow:0 2px 6px #35201706; text-align:start; }
.accessiblit-feature h4 { grid-column:2; margin:0; font-size:15px; line-height:1.4; font-weight:500; }
.accessiblit-feature p,.accessiblit-empty { grid-column:2; margin:3px 0 0; color:var(--ui-muted); font-size:13px; line-height:1.5; }
.accessiblit-feature-icon { grid-column:1; grid-row:1/3; display:flex; align-items:center; justify-content:center; inline-size:28px; block-size:28px; border-radius:12px; background:var(--ui-quiet); color:var(--ui-focus); }
.accessiblit-feature-icon svg { display:block; inline-size:20px; block-size:20px; }
.accessiblit-feature .accessiblit-stepper,.accessiblit-feature .accessiblit-options,.accessiblit-feature .accessiblit-toggle { grid-column:2; margin-block-start:8px; }
.accessiblit-value { min-inline-size:0; font-size:16px; font-weight:700; text-align:center; font-variant-numeric:tabular-nums; }
.accessiblit-stepper { inline-size:min(100%,220px); display:grid; grid-template-columns:44px minmax(0,1fr) 44px; align-items:center; gap:4px; }
.accessiblit-surface .accessiblit-step { display:flex; align-items:center; justify-content:center; inline-size:44px; block-size:44px; padding:0; border:1px solid var(--ui-accent-ink); border-radius:12px; color:var(--ui-accent-ink); background:var(--ui-accent); font-size:26px; line-height:1; }
.accessiblit-surface .accessiblit-step[aria-disabled=true] { border-color:var(--ui-border); }
.accessiblit-step-text { position:absolute; inline-size:1px; block-size:1px; overflow:hidden; clip-path:inset(50%); }
.accessiblit-options { display:flex; justify-content:flex-start; flex-wrap:wrap; gap:6px; }
.accessiblit-choice { display:flex; gap:6px; align-items:center; padding:8px 10px; min-block-size:44px; border:1px solid var(--ui-border); border-radius:12px; cursor:pointer; background:var(--ui-quiet); }
.accessiblit-choice:has(input:checked) { background:var(--ui-accent); color:var(--ui-accent-ink); border-color:var(--ui-accent-ink); }
.accessiblit-choice input { flex:none; inline-size:24px; block-size:24px; margin:0; accent-color:var(--ui-focus); }
.accessiblit-choice span { min-inline-size:0; font-size:14px; }
.accessiblit-surface .accessiblit-reset { inline-size:100%; border-radius:12px; font-weight:600; background:var(--ui-accent); color:var(--ui-accent-ink); border-color:var(--ui-accent-ink); }
.accessiblit-surface button,.accessiblit-choice input { scroll-margin:12px; touch-action:manipulation; }
@container (max-width:340px) { .accessiblit-feature .accessiblit-stepper,.accessiblit-feature .accessiblit-options,.accessiblit-feature .accessiblit-toggle { grid-column:1/-1; } }
@media (hover:hover) {
 .accessiblit-surface button:hover,.accessiblit-choice:hover { border-color:var(--ui-focus); box-shadow:inset 0 0 0 1px var(--ui-focus); }
}
@media (hover:hover) and (forced-colors:none) {
 .accessiblit-surface .accessiblit-reset:hover,.accessiblit-surface .accessiblit-step:not([aria-disabled=true]):hover { background:light-dark(#ffad63,#ffd3b4); color:var(--ui-accent-ink); }
}
.accessiblit-binary-feature { grid-column:auto; grid-template-columns:28px minmax(0,1fr); gap:6px 8px; grid-template-rows:auto 1fr auto; padding:12px; text-align:start; }
.accessiblit-binary-feature .accessiblit-feature-icon { grid-column:1; grid-row:1; }
.accessiblit-binary-feature h4 { grid-column:2; align-self:center; font-size:14px; }
.accessiblit-binary-feature p { grid-column:1/-1; }
.accessiblit-binary-feature p { font-size:13px; }
.accessiblit-binary-feature .accessiblit-toggle { grid-column:1/-1; margin-block-start:8px; justify-content:center; }
.accessiblit-forced-colours-note,.accessiblit-empty { grid-column:1/-1; }
.accessiblit-surface .accessiblit-close { border-color:transparent; background:transparent; box-shadow:none; }
.accessiblit-surface .accessiblit-close:hover,.accessiblit-surface .accessiblit-close:focus { color:var(--ui-focus); border-color:transparent; }
.accessiblit-surface .accessiblit-binary-feature .accessiblit-toggle { justify-content:space-between; }
.accessiblit-choice input { appearance:none; border:1px solid currentColor; border-radius:50%; background:transparent; }
.accessiblit-choice input:checked::after { content:"✓"; display:block; text-align:center; line-height:22px; font-weight:700; }
.accessiblit-choice { position:relative; }
.accessiblit-choice input { position:absolute; opacity:0; }
.accessiblit-choice-icon { display:inline-flex; align-items:center; justify-content:center; inline-size:24px; block-size:24px; flex:none; }
.accessiblit-choice-icon svg { inline-size:20px; block-size:20px; }
.accessiblit-choice:has(input:checked) .accessiblit-choice-icon svg { display:none; }
.accessiblit-choice:has(input:checked) .accessiblit-choice-icon::after { content:"✓"; font-size:20px; font-weight:700; }
.accessiblit-choice:has(input:focus-visible) { outline:3px solid var(--ui-focus); outline-offset:3px; box-shadow:0 0 0 6px var(--ui-bg); }
.accessiblit-surface .accessiblit-close { border:0 solid var(--ui-focus); outline:0; box-shadow:none; }
.accessiblit-surface .accessiblit-close:hover,.accessiblit-surface .accessiblit-close:focus { outline:0; box-shadow:none; }
.accessiblit-close svg { stroke-width:3px; }
.accessiblit-surface .accessiblit-close:hover,.accessiblit-surface .accessiblit-close:focus { border-color:var(--ui-focus); }

.accessiblit-surface .accessiblit-binary-feature .accessiblit-toggle { position:relative; inline-size:48px; block-size:44px; padding:0; margin-inline:auto; display:flex; align-items:center; justify-content:center; border:0 solid var(--ui-border); background:transparent; color:var(--ui-ink); }
.accessiblit-toggle::after { content:""; display:block; inline-size:40px; block-size:24px; border:1px solid var(--ui-border); border-radius:20px; background:var(--ui-quiet); }
.accessiblit-toggle::before { content:""; position:absolute; inline-size:16px; block-size:16px; inset-inline-start:8px; border-radius:50%; background:var(--ui-ink); box-shadow:0 1px 3px #3520172b; }
.accessiblit-toggle[aria-pressed=true]::after { background:var(--ui-accent); border-color:var(--ui-focus); }
.accessiblit-toggle[aria-pressed=true]::before { inset-inline-start:24px; background:var(--ui-accent-ink); }
@media(forced-colors:active) { .accessiblit-toggle[aria-pressed=true]::after { background:CanvasText; border-color:CanvasText; forced-color-adjust:none; } .accessiblit-toggle[aria-pressed=true]::before { background:Canvas; forced-color-adjust:none; } }

.accessiblit-choice--icon-only { inline-size:44px; justify-content:center; padding:8px; }
.accessiblit-choice--retain-icon:has(input:checked) { background:var(--ui-quiet); color:var(--ui-ink); border-color:var(--ui-focus); }
.accessiblit-choice--retain-icon:has(input:checked) .accessiblit-choice-icon svg { display:block; color:var(--ui-focus); stroke-width:2.5px; }
.accessiblit-choice--retain-icon:has(input:checked) .accessiblit-choice-icon::after { content:none; }
.accessiblit-choice--retain-icon:has(input:checked) span { font-weight:700; }

.accessiblit-quick-actions { grid-column:1/-1; display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-block-start:8px; }
.accessiblit-quick-actions[hidden] { display:none; }
.accessiblit-surface .accessiblit-quick-action { display:flex; align-items:center; justify-content:center; inline-size:44px; block-size:44px; padding:10px; color:var(--ui-ink); background:var(--ui-bg); }
.accessiblit-surface .accessiblit-quick-action[aria-pressed=true] { color:var(--ui-accent-ink); background:var(--ui-accent); border-color:var(--ui-accent-ink); }
.accessiblit-quick-action[aria-pressed=true] svg { stroke-width:3px; }
@media(max-width:340px) { .accessiblit-quick-actions { max-inline-size:148px; margin-inline:auto; } }
@media(forced-colors:active) { .accessiblit-surface .accessiblit-quick-action[aria-pressed=true] { color:CanvasText; background:Canvas; border-color:CanvasText; } }
/* Filled actions are identified by their high-contrast labels/icons, not a dark frame. */
@media(forced-colors:none) {
 .accessiblit-surface .accessiblit-step:not([aria-disabled=true]),.accessiblit-surface .accessiblit-reset,.accessiblit-choice:has(input:checked):not(.accessiblit-choice--retain-icon),.accessiblit-toggle[aria-pressed=true]::after,.accessiblit-surface .accessiblit-quick-action[aria-pressed=true] { border-color:transparent; }
 @media(hover:hover) {
  .accessiblit-surface .accessiblit-step:not([aria-disabled=true]):hover,.accessiblit-surface .accessiblit-reset:hover,.accessiblit-choice:has(input:checked):not(.accessiblit-choice--retain-icon):hover,.accessiblit-surface .accessiblit-quick-action[aria-pressed=true]:hover { border-color:transparent; box-shadow:none; }
 }
}
`;
