// Mobile nav
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileClose = document.querySelector('.mobile-nav__close');

hamburger?.addEventListener('click', () => mobileNav.classList.add('open'));
mobileClose?.addEventListener('click', () => mobileNav.classList.remove('open'));

// Active nav
const currentPath = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__link, .mobile-nav__link').forEach(link => {
  if (link.getAttribute('href') === currentPath) link.classList.add('active');
});

// Scroll reveal
const observer = new IntersectionObserver(
  entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.1 }
);
document.querySelectorAll('[data-reveal]').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
document.addEventListener('animationend', () => {});

// Add visible style
const style = document.createElement('style');
style.textContent = '[data-reveal].visible { opacity: 1 !important; transform: none !important; }';
document.head.appendChild(style);
