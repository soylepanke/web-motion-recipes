// Animated counter: <span class="counter" data-to="98.6" data-decimals="1" data-suffix="%">98.6%</span>
// Write the final value as the text, so it is correct without JavaScript.
// Optional: data-from, data-prefix, data-suffix, data-decimals.

const root = document.documentElement;
const token = (name, fallback) => getComputedStyle(root).getPropertyValue(name).trim() || fallback;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Same curve and duration as the CSS tokens.
const DURATION = parseFloat(token('--duration-cinematic', '1200ms')) * 1.5;
const ease = cubicBezier(...token('--ease-enter', 'cubic-bezier(0.16, 1, 0.3, 1)').match(/-?[\d.]+/g).map(Number));

// Cubic-bezier easing for JavaScript (the same maths the browser uses for CSS).
function cubicBezier(x1, y1, x2, y2) {
  const a = (p1, p2) => 1 - 3 * p2 + 3 * p1;
  const b = (p1, p2) => 3 * p2 - 6 * p1;
  const c = (p1) => 3 * p1;
  const at = (t, p1, p2) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
  const slope = (t, p1, p2) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
  return (x) => {
    if (x <= 0 || x >= 1) return x;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const s = slope(t, x1, x2);
      if (Math.abs(s) < 1e-6) break;
      t -= (at(t, x1, x2) - x) / s;
    }
    // Newton can wander on steep curves: finish with bisection
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 20 && Math.abs(at(t, x1, x2) - x) > 1e-6; i++) {
      if (at(t, x1, x2) < x) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return at(t, y1, y2);
  };
}

function setup(el) {
  const to = parseFloat(el.dataset.to);
  const from = parseFloat(el.dataset.from ?? '0');
  const decimals = parseInt(el.dataset.decimals ?? '0', 10);
  const fmt = new Intl.NumberFormat(root.lang || undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const text = (n) => `${el.dataset.prefix ?? ''}${fmt.format(n)}${el.dataset.suffix ?? ''}`;

  // screen readers read the final value once; the moving digits are hidden from them
  const sr = Object.assign(document.createElement('span'), { className: 'counter__sr', textContent: text(to) });
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  el.replaceChildren(visual, sr);

  // reserve the final width so nothing moves while counting
  visual.textContent = text(to);
  el.style.minWidth = `${visual.getBoundingClientRect().width}px`;

  let raf = 0;
  return {
    play() {
      cancelAnimationFrame(raf);
      if (reduced.matches) {
        visual.textContent = text(to);
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / DURATION, 1);
        visual.textContent = text(from + (to - from) * ease(p));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      visual.textContent = text(from);
      raf = requestAnimationFrame(step);
    },
  };
}

// measure widths with the real font, then start each counter the first time it is mostly visible
document.fonts.ready.then(() => {
  const counters = new Map([...document.querySelectorAll('.counter')].map((el) => [el, setup(el)]));

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      counters.get(entry.target).play();
      io.unobserve(entry.target);
    }
  }, { threshold: 0.6 });
  counters.forEach((_, el) => io.observe(el));

  document.querySelector('.ct-replay')?.addEventListener('click', () => counters.forEach((c) => c.play()));
});
