/** Shared launcher foundation and system appearance are sufficient before the panel opens. */
export const LAUNCHER_CSS = `
.accessiblit-surface {
  all:initial; --ui-bg:light-dark(#ffffff,#332118); --ui-ink:light-dark(#352017,#fff6ee); --ui-muted:light-dark(#684b3a,#e4cdbc); --ui-border:light-dark(#95745f,#ba9b85);
  --ui-quiet:light-dark(#fbecdb,#473126); --ui-body:light-dark(#fff5e9,#2a1a12); --ui-accent:light-dark(#ff7f00,#ffb274); --ui-accent-ink:#352017; --ui-focus:light-dark(#783611,#ffb274);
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
  outline:3px solid var(--ui-focus); outline-offset:3px; box-shadow:0 0 0 6px var(--ui-bg);
}
.accessiblit-surface button[aria-disabled=true] { color:var(--ui-muted); background:var(--ui-quiet); cursor:default; }
.accessiblit-launcher {
  display:flex; align-items:center; justify-content:center; inline-size:48px; block-size:48px; padding:0; border:2px solid var(--ui-focus);
  border-radius:50%; color:var(--ui-accent-ink); background:var(--ui-accent); box-shadow:0 4px 16px #30211633; cursor:pointer;
}
.accessiblit-launcher svg { display:block; flex:none; }
@media (prefers-reduced-motion:reduce) {
  .accessiblit-surface, .accessiblit-surface * { animation:none!important; transition:none!important; scroll-behavior:auto!important; }
}
@supports (color: color(display-p3 0.937 0.5254 0.196)) {
  @media (color-gamut:p3) { .accessiblit-surface { --ui-accent:light-dark(color(display-p3 0.937 0.5254 0.196),#ffb274); } }
}
@media (forced-colors:active) {
  .accessiblit-surface { --ui-bg:Canvas; --ui-ink:CanvasText; --ui-muted:CanvasText; --ui-border:CanvasText; --ui-quiet:Canvas; --ui-body:Canvas; --ui-accent:CanvasText; --ui-accent-ink:Canvas; --ui-focus:CanvasText; color-scheme:light dark; forced-color-adjust:auto; box-shadow:none; }
  .accessiblit-surface button, .accessiblit-launcher { background:Canvas; color:CanvasText; border-color:CanvasText; }
}

.accessiblit-surface::backdrop { background:transparent; pointer-events:none; }
`;
