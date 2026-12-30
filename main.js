// ── NAVBAR scroll ────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ── MOBILE nav ───────────────────────────────────────────────────────
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── REVEAL on scroll ─────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = `${(e.target.dataset.delay || 0)}ms`;
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

const revealTargets = [
  '.card-glass', '.role-card', '.plan-step',
  '.clave-item', '.rutina-item', '.rubric-item',
  '.wf-step', '.tl-item', '.timeline-block',
  '.rutina-box', '.requisitos-box', '.contacto-box', '.claves-box'
];
document.querySelectorAll(revealTargets.join(',')).forEach((el, i) => {
  el.classList.add('reveal');
  el.dataset.delay = (i % 6) * 60;
  revealObserver.observe(el);
});

// ── RUBRIC bars ───────────────────────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fill = e.target;
      const target = getComputedStyle(fill).getPropertyValue('--w').trim();
      fill.style.width = target;
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.rubric-fill').forEach(el => {
  el.style.width = '0%';
  barObserver.observe(el);
});

// ── STAT counter animation ────────────────────────────────────────────
function animateCounter(el, target, suffix = '') {
  const isYear = target > 1000;
  const duration = isYear ? 600 : 800;
  const start = isYear ? target - 3 : 0;
  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(start + (target - start) * ease);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const count = parseInt(el.dataset.count || el.textContent);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, count, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => {
  el.dataset.count = parseInt(el.textContent);
  counterObserver.observe(el);
});

// ── ACTIVE nav link on scroll ─────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchs = document.querySelectorAll('.nav-links a[href^="#"]');
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchs.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => activeObserver.observe(s));
