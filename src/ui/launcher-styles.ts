/** Shared launcher foundation and system appearance are sufficient before the panel opens. */
export const LAUNCHER_CSS = `
.accessiblit-surface {
  all:initial; --ui-bg:light-dark(#ffffff,#142925); --ui-ink:light-dark(#17342d,#eff6f1); --ui-muted:light-dark(#536860,#b8cfc6); --ui-border:light-dark(#71867e,#6e998b);
  --ui-quiet:light-dark(#eaf2eb,#223e35); --ui-body:light-dark(#f8faf7,#10221e); --ui-accent:light-dark(#236d60,#a6d7c4); --ui-accent-ink:light-dark(#ffffff,#142925); --ui-focus:light-dark(#236d60,#a6d7c4);
  position:fixed; display:block; box-sizing:border-box; margin:0; padding:0;
  color:var(--ui-ink); background:var(--ui-bg); font:16px/1.5 var(--accessiblit-font-family,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif);
  color-scheme:var(--accessiblit-color-scheme,light dark); text-align:start; letter-spacing:normal; word-spacing:normal; text-transform:none; text-indent:0;
  pointer-events:auto; overflow-wrap:anywhere; animation:none; transition:none; scroll-behavior:auto;
}
.accessiblit-surface[hidden] { display:none!important; }
.accessiblit-surface *, .accessiblit-surface *::before, .accessiblit-surface *::after { box-sizing:border-box; letter-spacing:inherit; word-spacing:inherit; }
.accessiblit-surface button {
  appearance:none; font:inherit; color:var(--ui-ink); background:var(--ui-bg); border:1px solid var(--ui-border);
  border-radius:12px; min-inline-size:44px; min-block-size:44px; padding:8px 12px; cursor:pointer; text-align:center; overflow-wrap:anywhere;
}
.accessiblit-surface:focus, .accessiblit-surface :focus {
  outline:none; box-shadow:inset 0 0 0 3px var(--ui-ring,var(--ui-focus));
}
.accessiblit-surface button[aria-disabled=true] { color:var(--ui-muted); background:var(--ui-quiet); cursor:default; }
.accessiblit-launcher {
  --ui-ring:var(--ui-accent-ink); display:flex; align-items:center; justify-content:center; inline-size:48px; block-size:48px; padding:0; border:2px solid transparent;
  border-radius:50%; color:var(--ui-accent-ink); background:var(--ui-accent); box-shadow:0 4px 16px #1d2a2433; cursor:pointer;
}
.accessiblit-react-fallback[hidden] { display:none!important; }
.accessiblit-react-icon { display:inline-flex; align-items:center; justify-content:center; inline-size:24px; block-size:24px; flex:none; }
.accessiblit-react-icon svg { inline-size:100%; block-size:100%; max-inline-size:100%; }
.accessiblit-launcher svg { display:block; flex:none; }
@media (prefers-reduced-motion:reduce) {
  .accessiblit-surface, .accessiblit-surface * { animation:none!important; transition:none!important; scroll-behavior:auto!important; }
}

@media (forced-colors:active) {
  .accessiblit-surface { --ui-bg:Canvas; --ui-ink:CanvasText; --ui-muted:CanvasText; --ui-border:CanvasText; --ui-quiet:Canvas; --ui-body:Canvas; --ui-accent:CanvasText; --ui-accent-ink:Canvas; --ui-focus:CanvasText; color-scheme:light dark; forced-color-adjust:auto; box-shadow:none; }
  .accessiblit-surface:focus,.accessiblit-surface button:not(.accessiblit-close):focus,.accessiblit-launcher:focus { border:3px solid Highlight; box-shadow:none; }
  .accessiblit-surface button, .accessiblit-launcher { background:Canvas; color:CanvasText; border-color:CanvasText; }
}

.accessiblit-surface::backdrop { background:transparent; pointer-events:none; }
`;
