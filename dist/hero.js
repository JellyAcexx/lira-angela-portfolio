// Enhancements are optional: the existing HTML and CSS remain usable offline.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const name = document.querySelector('#hero-name');

  if (window.lucide) window.lucide.createIcons();

  if (name && window.Typed && !reducedMotion) {
    name.classList.add('typed-ready');
    new window.Typed(name, {
      strings: ['LIRA ANGELA<br>R. ATA'],
      typeSpeed: 80,
      startDelay: 450,
      backDelay: 5000,
      backSpeed: 40,
      smartBackspace: false,
      showCursor: true,
      cursorChar: '|',
      loop: true,
      contentType: 'html'
    });
  }

  if (window.gsap && !reducedMotion) {
    window.gsap.from('.hero-copy', { opacity: 0, y: 18, duration: 0.8, ease: 'power2.out', clearProps: 'all' });
    window.gsap.from('.hero-portrait', { opacity: 0, y: 20, duration: 1, delay: 0.15, ease: 'power2.out', clearProps: 'all' });
  }
})();
