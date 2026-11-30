# Page transition

A card that grows into its detail page and back, with the View Transitions API. The URL hash is the page, so links, reload and the back button work.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/page-transition/)** · [All recipes](../../README.md)

## Use it

Copy `style.css` and `script.js`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<a class="pt-card" href="#dune" data-id="dune">…</a>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Moving from a list to a detail view in a single-page app.
- Keeping people oriented: the thing they tapped becomes the page.

## When not to

- Every navigation in a content site: a morph per click gets slow.
- Changes where nothing on screen is the same object before and after (just crossfade).

## Browser support

Same-document View Transitions: Chrome and Edge 111+, Firefox 144+, Safari 18+. The multi-page version (`@view-transition { navigation: auto; }`) works in Chrome and Edge 126+ and Safari 18.2+, but not in Firefox yet.

**Fallback:** Without the API the page simply changes.

## Reduced motion

No morph: only a quick crossfade of the whole page.

## Tokens

`--ease-move`, `--ease-enter`, `--ease-exit`, `--duration-slower`, `--duration-slow`, `--duration-base`, `--duration-fast`.

## Why JavaScript

The DOM change has to happen inside `document.startViewTransition()`, and only the moving card can carry the shared names.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
