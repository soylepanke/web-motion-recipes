// Text reveal by lines, words or letters.
// GSAP + SplitText (masks, responsive re-split) + CustomEase (motion-tokens curves).
// Markup: <h1 data-reveal="lines|words|chars">…</h1>

gsap.registerPlugin(SplitText, CustomEase);

const root = document.documentElement;
const css = (name, fallback) => getComputedStyle(root).getPropertyValue(name).trim() || fallback;

// Use the same curve and timing as the CSS tokens.
function tokenEase(name, fallback) {
  const [x1, y1, x2, y2] = css(`--ease-${name}`, fallback).match(/-?[\d.]+/g).map(Number);
  return CustomEase.create(`token-${name}`, `M0,0 C${x1},${y1} ${x2},${y2} 1,1`);
}
const tokenDuration = (name, fallbackMs) => parseFloat(css(`--duration-${name}`, `${fallbackMs}ms`)) / 1000;

const ease = tokenEase('enter', 'cubic-bezier(0.16, 1, 0.3, 1)');

// How each split type moves. Smaller pieces travel faster and closer together.
const settings = {
  lines: { duration: tokenDuration('slower', 800), stagger: 0.09 },
  words: { duration: tokenDuration('slow', 500), stagger: 0.025 },
  chars: { duration: tokenDuration('slower', 800), stagger: 0.035 },
};

const items = [...document.querySelectorAll('[data-reveal]')];
const tweens = new Map(); // latest tween per element (autoSplit makes new ones)

function reveal() {
  let delay = 0;

  items.forEach((el) => {
    const type = el.dataset.reveal;
    const { duration, stagger } = settings[type];
    const start = delay;

    SplitText.create(el, {
      type,
      mask: type, // each piece moves inside its own clipped box
      autoSplit: true, // re-split when the width or the font changes
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        const tween = gsap.from(self[type], { yPercent: 110, duration, stagger, ease, delay: start });
        tweens.set(el, tween);
        return tween; // keeps the progress when the text is split again
      },
    });

    delay += 0.25;
  });
}

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  document.fonts.ready.then(reveal);
  const replay = () => tweens.forEach((t) => t.restart(true));
  document.querySelector('.tr-replay').addEventListener('click', replay);
  return () => document.querySelector('.tr-replay').removeEventListener('click', replay);
});

// Reduced motion: no movement, the text fades in as a whole.
mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.set(items, { visibility: 'visible' });
  gsap.from(items, { autoAlpha: 0, duration: tokenDuration('base', 300), stagger: 0.1 });
});
