// Pause button for every marquee on the page.
// Moving content that lasts more than 5 seconds needs a way to stop it (WCAG 2.2.2).
const toggle = document.querySelector('.marquee-toggle');
toggle.addEventListener('click', () => {
  const paused = toggle.getAttribute('aria-pressed') !== 'true';
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Play' : 'Pause';
  document.querySelectorAll('.marquee').forEach((m) => m.classList.toggle('is-paused', paused));
});
