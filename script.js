const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#primary-nav');
const mobileQuery = window.matchMedia('(max-width: 760px)');

function closeMenu(returnFocus = false) {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  if (returnFocus) toggle.focus();
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
mobileQuery.addEventListener('change', () => closeMenu());

// Decorative perspective interaction is disabled for touch and reduced motion.
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.hero-art, .project-visual').forEach(surface => {
  let frame;
  const reset = () => {
    cancelAnimationFrame(frame);
    surface.style.setProperty('--pointer-x', '0deg');
    surface.style.setProperty('--pointer-y', '0deg');
  };
  surface.addEventListener('pointermove', event => {
    if (motionQuery.matches || !pointerQuery.matches) return;
    const rect = surface.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      surface.style.setProperty('--pointer-x', x.toFixed(2) + 'deg');
      surface.style.setProperty('--pointer-y', y.toFixed(2) + 'deg');
    });
  });
  surface.addEventListener('pointerleave', reset);
  motionQuery.addEventListener('change', reset);
});

if ('IntersectionObserver' in window) {
  const navLinks = [...nav.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const current = link.hash === '#' + entry.target.id;
        link.classList.toggle('is-active', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}
document.querySelector('#year').textContent = new Date().getFullYear();
