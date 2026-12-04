/** Neutral selection and inset focus keep state distinct from hover without outer frames. */
export const INTERACTION_CSS = `
.accessiblit-surface button,.accessiblit-choice { --ui-ring:var(--ui-focus); }
.accessiblit-surface:focus,.accessiblit-surface :focus { outline:none; box-shadow:inset 0 0 0 3px var(--ui-ring,var(--ui-focus)); }
.accessiblit-launcher,.accessiblit-surface .accessiblit-step:not([aria-disabled=true]),.accessiblit-surface .accessiblit-reset { --ui-ring:var(--ui-accent-ink); }
.accessiblit-choice { background:var(--ui-bg); }
.accessiblit-choice:has(input:checked),.accessiblit-surface .accessiblit-quick-action[aria-pressed=true],.accessiblit-body .accessiblit-binary-feature[aria-pressed=true] { color:var(--ui-accent); background:var(--ui-bg); border-color:transparent; }
.accessiblit-choice:has(input:checked) { font-weight:700; }
.accessiblit-body .accessiblit-binary-feature[aria-pressed=true] .accessiblit-feature-icon { color:inherit; background:var(--ui-quiet); }
.accessiblit-choice:has(input:focus-visible) { outline:none; box-shadow:inset 0 0 0 3px var(--ui-ring); }
.accessiblit-choice input:focus { box-shadow:none; }
.accessiblit-surface button:not([aria-disabled=true]):active { filter:brightness(.94); }
@media(hover:hover) and (forced-colors:none) {
 .accessiblit-surface button:not([aria-disabled=true]):not(.accessiblit-close):hover,.accessiblit-choice:hover { --ui-ring:var(--ui-accent-ink); color:var(--ui-accent-ink); background:var(--ui-accent); border-color:transparent; box-shadow:none; }
 .accessiblit-surface .accessiblit-step:not([aria-disabled=true]):hover,.accessiblit-surface .accessiblit-reset:hover,.accessiblit-launcher:hover { background:light-dark(#19584d,#c8e8da); }
 .accessiblit-body .accessiblit-binary-feature:hover .accessiblit-feature-icon,.accessiblit-body .accessiblit-binary-feature:hover .accessiblit-feature-description { color:inherit; background:transparent; }
 .accessiblit-choice:hover .accessiblit-choice-icon svg { color:inherit; }
 .accessiblit-surface button:not(.accessiblit-close):focus:hover,.accessiblit-choice:has(input:focus-visible):hover { box-shadow:inset 0 0 0 3px var(--ui-ring); }
}
.accessiblit-surface .accessiblit-close:focus { box-shadow:none; }
@media(forced-colors:active) {
 .accessiblit-surface:focus,.accessiblit-surface button:not(.accessiblit-close):focus,.accessiblit-choice:has(input:focus-visible) { border:3px solid Highlight; box-shadow:none; }
 .accessiblit-choice:has(input:checked),.accessiblit-surface .accessiblit-quick-action[aria-pressed=true],.accessiblit-body .accessiblit-binary-feature[aria-pressed=true] { color:CanvasText; background:Canvas; border-color:CanvasText; }
 .accessiblit-surface button:not([aria-disabled=true]):active { filter:none; }
}
`;
