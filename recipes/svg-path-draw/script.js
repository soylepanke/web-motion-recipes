// Demo only: the Replay button restarts the CSS animations of the drawing.
document.querySelector('.pd-replay').addEventListener('click', () => {
  document.querySelector('.draw').getAnimations({ subtree: true }).forEach((a) => {
    a.cancel();
    a.play();
  });
});
