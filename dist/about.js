// Scroll reveals keep content readable if animation libraries are unavailable.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    const educationEntries = document.querySelectorAll('#education .education-entry');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('education-visible', entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    educationEntries.forEach(entry => {
      entry.classList.add('education-reveal');
      observer.observe(entry);
    });
  }
  if (!window.gsap || !window.ScrollTrigger || reducedMotion.matches) return;
  window.gsap.registerPlugin(window.ScrollTrigger);
  document.querySelectorAll('#about .about-heading, #about .about-story, #about .skills-header, #about .skill-card, #education #education-heading').forEach(element => {
    window.gsap.from(element, {
      opacity: 0,
      y: 20,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: { trigger: element, start: 'top 90%', once: true }
    });
  });
})();
