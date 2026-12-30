// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Mobile nav toggle
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Animate rubric bars on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.transition = 'width .8s cubic-bezier(.4,0,.2,1)';
      observer.unobserve(e.target);
    }
  });
}, { threshold: .3 });

document.querySelectorAll('.rubric-fill').forEach(el => {
  const w = getComputedStyle(el).getPropertyValue('--w');
  el.style.width = '0%';
  setTimeout(() => observer.observe(el), 100);
  el.dataset.target = w;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) el.style.width = w;
  }, { threshold: .3 }).observe(el);
});

// Fade in on scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: .08 });

document.querySelectorAll('.card, .role-card, .plan-step, .clave-item, .rutina-item, .rubric-item, .wf-step, .tl-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity .5s ease ${i * .05}s, transform .5s ease ${i * .05}s`;
  fadeObserver.observe(el);
});
