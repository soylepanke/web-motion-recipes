# Horizontal scroll

Scroll down, move sideways: a tall section pins a track and slides it left as you scroll, with a slight counter-drift inside each picture.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/horizontal-scroll/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<section class="hs">
  <div class="hs__sticky">
    <ol class="hs__track">
      <li class="hs__panel">…</li>
    </ol>
  </div>
</section>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Galleries, timelines and frame-by-frame stories.

## When not to

- Essential navigation or long text: sideways scrolling hijacks a familiar gesture.
- When people need to jump to a panel (use the native row instead).

## Browser support

CSS scroll-driven animations (`animation-timeline`): Chrome and Edge 115+, Firefox 159+, Safari 26+. Baseline since October 2026.

**Fallback:** A native horizontal row with scroll snap (swipe or shift + wheel).

## Reduced motion

The same native row: no pinning, no driven movement.

## Tokens

None: scroll-linked.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
