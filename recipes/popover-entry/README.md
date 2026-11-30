# Popover entry and exit

A native HTML popover that animates in and out: `@starting-style` for the entry, `transition-behavior: allow-discrete` to keep it visible while it leaves. It enters soft and leaves fast.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/popover-entry/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<button popovertarget="share">Share</button>
<div class="po" id="share" popover>…</div>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Menus, share sheets, small dialogs and tooltips.

## When not to

- Large dialogs that need a focus trap and a modal role (use `<dialog>` with the same CSS idea).

## Browser support

Popover: Chrome and Edge 116+, Firefox 125+, Safari 17+. `@starting-style`: Chrome and Edge 117+, Firefox 129+, Safari 17.5+. `transition-behavior`: Chrome and Edge 117+, Firefox 129+, Safari 17.4+. The `overlay` transition is Chromium-only; how the exit looks in Firefox and Safari is still to check by hand.

**Fallback:** Without `@starting-style` the popover appears and disappears instantly; it still works.

## Reduced motion

No movement, only a short fade.

## Tokens

`--ease-enter`, `--ease-exit`, `--ease-standard`, `--duration-slow`, `--duration-base`, `--duration-fast`.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
