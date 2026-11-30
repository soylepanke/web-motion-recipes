// Staggered cards: <ul data-stagger> … </ul>
// Gives each child --i = row + column (a diagonal wave from the top-left) and
// adds .is-in the first time the grid is in view. CSS does the motion.

function order(list) {
  const items = [...list.children];
  // rows and columns from the real layout, so the wave works with any column count
  const tops = [...new Set(items.map((el) => el.offsetTop))].sort((a, b) => a - b);
  const lefts = [...new Set(items.map((el) => el.offsetLeft))].sort((a, b) => a - b);
  items.forEach((el) => {
    const i = tops.indexOf(el.offsetTop) + lefts.indexOf(el.offsetLeft);
    el.style.setProperty('--i', i);
  });
}

const lists = [...document.querySelectorAll('[data-stagger]')];
lists.forEach(order);
addEventListener('resize', () => lists.forEach(order));

const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('is-in');
    io.unobserve(entry.target);
  }
}, { threshold: 0.15 });
lists.forEach((list) => io.observe(list));

// demo only
document.querySelector('.sc-replay')?.addEventListener('click', () => {
  lists.forEach((list) => {
    list.classList.remove('is-in');
    list.offsetWidth; // let the browser see the hidden state before showing again
    list.classList.add('is-in');
  });
});
