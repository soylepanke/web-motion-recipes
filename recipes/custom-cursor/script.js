// Custom cursor: the dot follows the pointer exactly, the ring trails behind.
// Links get a bigger ring; elements with data-cursor="View" show a labelled disc.
// Only for a real mouse; touch screens keep their normal behaviour.

const FOLLOW = 0.2; // share of the distance the ring covers per frame at 60 fps

const cursor = document.querySelector('.cursor');
const ring = cursor.querySelector('.cursor__ring');
const dot = cursor.querySelector('.cursor__dot');
const label = cursor.querySelector('.cursor__label');

const mouse = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const target = { x: innerWidth / 2, y: innerHeight / 2 };
const pos = { ...target };
let last = performance.now();
let raf = 0;

function tick(now) {
  // frame-rate independent smoothing: same feel at 60, 120 or 144 Hz
  const dt = Math.min(now - last, 64);
  last = now;
  const k = reduced.matches ? 1 : 1 - Math.pow(1 - FOLLOW, dt / (1000 / 60));
  pos.x += (target.x - pos.x) * k;
  pos.y += (target.y - pos.y) * k;
  ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;

  const settled = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1;
  raf = settled ? 0 : requestAnimationFrame(tick);
}

function onMove(e) {
  target.x = e.clientX;
  target.y = e.clientY;
  dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
  cursor.classList.remove('is-hidden');
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}

function onOver(e) {
  const el = e.target.closest('a, button, [data-cursor]');
  const text = el?.dataset.cursor ?? '';
  cursor.classList.toggle('is-link', !!el && !text);
  cursor.classList.toggle('has-label', !!text);
  if (text) label.textContent = text;
}

const onDown = () => cursor.classList.add('is-down');
const onUp = () => cursor.classList.remove('is-down');
const onLeave = () => cursor.classList.add('is-hidden');

function sync() {
  const on = mouse.matches;
  document.documentElement.classList.toggle('has-cursor', on);
  const method = on ? 'addEventListener' : 'removeEventListener';
  window[method]('pointermove', onMove, { passive: true });
  document[method]('pointerover', onOver);
  window[method]('pointerdown', onDown);
  window[method]('pointerup', onUp);
  document.documentElement[method]('pointerleave', onLeave);
}

cursor.classList.add('is-hidden'); // until the first move
mouse.addEventListener('change', sync);
sync();
