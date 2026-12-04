/** Body-only tile styling preserves the independently composed popup header. */
export const BODY_CSS = `
.accessiblit-body { padding:14px 12px 0; background:light-dark(#edf3ee,#10221e); }
.accessiblit-body .accessiblit-group { gap:12px; margin-block-end:26px; }
.accessiblit-body .accessiblit-group h3 { margin:4px 4px 2px; color:var(--ui-ink); font-size:17px; font-weight:650; }
.accessiblit-body .accessiblit-feature { grid-column:auto; display:flex; flex-direction:column; align-items:center; gap:0; padding:16px 10px; border-radius:22px; text-align:center; box-shadow:0 3px 8px #17342d08; }
.accessiblit-body .accessiblit-feature--options { grid-column:1/-1; }
.accessiblit-body .accessiblit-feature-icon { flex:none; inline-size:52px; block-size:52px; margin:0 0 10px; border-radius:50%; color:var(--ui-ink); }
.accessiblit-body .accessiblit-feature-icon svg { inline-size:26px; block-size:26px; }
.accessiblit-body .accessiblit-feature .accessiblit-feature-label { margin:0; font-size:15px; line-height:1.4; font-weight:600; }
.accessiblit-body .accessiblit-feature .accessiblit-feature-description { margin:6px 0 0; font-size:12px; line-height:1.5; }
.accessiblit-body .accessiblit-feature .accessiblit-stepper { margin-block-start:auto; padding-block-start:12px; inline-size:100%; max-inline-size:168px; grid-template-columns:44px minmax(0,1fr) 44px; gap:2px; }
.accessiblit-body .accessiblit-step { border-radius:50%; }
.accessiblit-body .accessiblit-value { font-size:15px; }
.accessiblit-body .accessiblit-feature .accessiblit-options { justify-content:center; margin-block-start:12px; }
.accessiblit-body .accessiblit-feature .accessiblit-toggle { flex:none; margin-block-start:auto; padding-block-start:0; }
.accessiblit-body .accessiblit-binary-feature p { margin-block-end:8px; }
.accessiblit-body .accessiblit-binary-feature { position:relative; justify-content:flex-start; cursor:pointer; border:1px solid var(--ui-border); }
.accessiblit-card-check { position:absolute; inset-block-start:10px; inset-inline-end:10px; font-size:15px; font-weight:700; visibility:hidden; }
.accessiblit-body .accessiblit-binary-feature[aria-pressed=true] { background:var(--ui-accent); color:var(--ui-accent-ink); border-color:transparent; }
.accessiblit-body .accessiblit-binary-feature[aria-pressed=true] .accessiblit-feature-description { color:inherit; }
.accessiblit-body .accessiblit-binary-feature[aria-pressed=true] .accessiblit-feature-icon { color:var(--ui-accent-ink); background:transparent; }
.accessiblit-binary-feature[aria-pressed=true] .accessiblit-card-check { visibility:visible; }
@media(forced-colors:active) { .accessiblit-body .accessiblit-binary-feature[aria-pressed=true] { color:HighlightText; background:Highlight; border-color:Highlight; forced-color-adjust:none; } }
.accessiblit-body .accessiblit-group[data-columns="1"] { grid-template-columns:minmax(0,1fr); }
.accessiblit-body .accessiblit-group[data-columns="3"] { grid-template-columns:repeat(3,minmax(0,1fr)); }
.accessiblit-body .accessiblit-group[data-columns="3"] .accessiblit-feature:not(.accessiblit-binary-feature) { grid-column:1/-1; }
@container(max-width:340px) { .accessiblit-body .accessiblit-group[data-columns="3"] { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@container(max-width:240px) { .accessiblit-body .accessiblit-group { grid-template-columns:minmax(0,1fr)!important; } }
@container (max-width:320px) { .accessiblit-body .accessiblit-feature:not(.accessiblit-binary-feature) { grid-column:1/-1; } }
@media(forced-colors:active) { .accessiblit-body { background:Canvas; } .accessiblit-body .accessiblit-feature { box-shadow:none; } }
`;
