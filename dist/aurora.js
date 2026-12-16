// A restrained pointer glow, disabled for touch devices and reduced motion.
(() => {
  const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  let x = 0;
  let y = 0;
  document.addEventListener('pointermove', event => {
    if (!enabled.matches || event.pointerType === 'touch') return;
    x = event.clientX;
    y = event.clientY;
    document.body.classList.add('aurora-pointer');
    if (frame) return;
    frame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--pointer-x', `${x}px`);
      document.documentElement.style.setProperty('--pointer-y', `${y}px`);
      frame = 0;
    });
  }, { passive: true });
  document.addEventListener('pointerout', event => {
    if (!event.relatedTarget) document.body.classList.remove('aurora-pointer');
  });
  enabled.addEventListener('change', () => {
    if (!enabled.matches) document.body.classList.remove('aurora-pointer');
  });
})();
