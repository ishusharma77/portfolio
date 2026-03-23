/* =============================================
   PORTFOLIO JS — Ishu Sharma
   ============================================= */

// ── NAV SCROLL STATE ─────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ── TYPED HERO ROLE ──────────────────────────
const roles = [
  'CS Engineer',
  'ML Enthusiast',
  'Problem Solver',
  'Web Developer',
  'Patent Holder',
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.querySelector('.typed-text');

function typeEffect() {
  const current = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
    setTimeout(typeEffect, 80);
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
    setTimeout(typeEffect, 45);
  }
}
setTimeout(typeEffect, 800);

// ── COUNTER ANIMATION ────────────────────────
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1400;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

// ── INTERSECTION OBSERVER ────────────────────
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;

    // Reveal
    if (el.classList.contains('reveal')) {
      el.classList.add('in-view');
    }

    // Counter
    if (el.classList.contains('stat-num')) {
      animateCounter(el);
    }

    // Project bars
    if (el.classList.contains('project-card')) {
      const fill = el.querySelector('.project-bar-fill');
      if (fill) {
        setTimeout(() => {
          fill.style.width = fill.dataset.width;
        }, 300);
      }
    }

    io.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelectorAll('.stat-num').forEach(el => io.observe(el));
document.querySelectorAll('.project-card').forEach(el => io.observe(el));

// ── STAGGER REVEAL CHILDREN ─────────────────
document.querySelectorAll('.skill-group').forEach((group, i) => {
  group.style.transitionDelay = `${i * 80}ms`;
});
document.querySelectorAll('.cert-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 70}ms`;
});
document.querySelectorAll('.edu-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});
document.querySelectorAll('.timeline-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 100}ms`;
});

// ── SMOOTH ACTIVE NAV HIGHLIGHT ──────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--accent)';
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── SUBTLE PARALLAX ON HERO PHOTO ────────────
const heroRight = document.querySelector('.hero-right');
window.addEventListener('mousemove', e => {
  if (!heroRight) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  heroRight.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
});

// ── CONSOLE EASTER EGG ───────────────────────
console.log(
  '%c Hey there! 👋 \n%c This portfolio was built by Ishu Sharma.\n%c github.com/ishusharma77',
  'font-size:1.4rem;font-weight:bold;color:#0f4c81;',
  'font-size:0.9rem;color:#555;',
  'font-size:0.9rem;color:#e84b1a;'
);
