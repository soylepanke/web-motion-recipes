# Pinned section with progress

A tall section whose inner panel stays in place while you scroll through its steps. Each step owns a slice of the scroll; a bar shows progress.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/pinned-progress/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<section class="pin" style="--steps: 3">
  <div class="pin__sticky">
    <div class="pin__bar"><span></span></div>
    <ol class="pin__steps">
      <li class="pin__step" style="--n: 0">…</li>
    </ol>
  </div>
</section>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Explaining a process in a few steps.
- Product storytelling where each step has one idea.

## When not to

- More than four or five steps: people lose patience scrolling in place.
- Content people need to scan or search: it is hidden until its slice.
- Mobile pages where the panel content does not fit one screen.

## Browser support

CSS scroll-driven animations (`animation-timeline`): Chrome and Edge 115+, Firefox 159+, Safari 26+. Baseline since October 2026. `animation-range` is part of the same feature.

**Fallback:** Without support, no pinning: the steps are a normal list.

## Reduced motion

No pinning: the steps are a normal list.

## Tokens

None: scroll-linked.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
