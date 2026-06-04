'use strict';

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 800);
});

// ===== THEME TOGGLE =====
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const allNavLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
  toggleScrollTop();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.getElementById('scrollTop');
function toggleScrollTop() {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== TYPEWRITER =====
const titles = [
  'Computer Science Engineering Student',
  'Java Developer',
  'Spring Boot Enthusiast',
  'Problem Solver',
  'Full Stack Developer',
  'Machine Learning Enthusiast'
];
let titleIdx = 0, charIdx = 0, isDeleting = false;
const typeEl = document.getElementById('typewriter');

function typewrite() {
  const current = titles[titleIdx];
  if (isDeleting) {
    typeEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typeEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }
  if (!isDeleting && charIdx === current.length) {
    setTimeout(() => { isDeleting = true; typewrite(); }, 2000);
    return;
  }
  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    titleIdx = (titleIdx + 1) % titles.length;
  }
  setTimeout(typewrite, isDeleting ? 60 : 100);
}
setTimeout(typewrite, 600);

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(108, 99, 255, ${this.alpha})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = Array.from({ length: 80 }, () => new Particle());
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(108, 99, 255, ${0.08 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

// ===== HERO IMAGE FALLBACK =====
const heroImg = document.getElementById('heroImg');
if (heroImg) {
  heroImg.addEventListener('error', function () {
    this.style.display = 'none';
    const wrap = this.closest('.hero-image-wrap');
    if (wrap && !wrap.querySelector('.img-fallback')) {
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.textContent = 'TP';
      fallback.style.cssText = 'width:220px;height:220px;border-radius:50%;background:linear-gradient(135deg,#6c63ff,#00d4ff);display:flex;align-items:center;justify-content:center;font-size:4rem;font-weight:800;color:#fff;border:4px solid var(--bg);position:relative;z-index:1;';
      wrap.appendChild(fallback);
    }
  });
}

// ===== ANIMATED COUNTERS =====
function animateCounter(el) {
  const target = +el.getAttribute('data-count');
  const step = target / 60;
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 25);
}

// ===== SKILL BARS =====
function animateSkillBars(container) {
  container.querySelectorAll('.bar-fill').forEach(bar => {
    const w = bar.getAttribute('data-width');
    bar.style.width = w + '%';
  });
}

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    // AOS
    if (el.hasAttribute('data-aos')) el.classList.add('aos-animate');

    // Timeline
    if (el.classList.contains('timeline-item')) el.classList.add('visible');

    // Counters
    if (el.classList.contains('about-stats')) {
      el.querySelectorAll('.stat-num').forEach(animateCounter);
    }

    // Skill bars
    if (el.classList.contains('skills-grid')) animateSkillBars(el);

    // Card entrance (staggered)
    if (el.classList.contains('project-card') ||
        el.classList.contains('cert-card') ||
        el.classList.contains('coding-card') ||
        el.classList.contains('achievement-card')) {
      el.classList.add('visible');
    }

    observer.unobserve(el);
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '[data-aos], .timeline-item, .about-stats, .skills-grid, .project-card, .cert-card, .coding-card, .achievement-card'
).forEach((el, i) => {
  // Stagger delay for grid cards
  if (el.classList.contains('project-card') ||
      el.classList.contains('cert-card') ||
      el.classList.contains('coding-card') ||
      el.classList.contains('achievement-card')) {
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
  }
  observer.observe(el);
});

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const show = filter === 'all' || cat === filter;
      card.style.display = show ? '' : 'none';
      card.style.opacity = show ? '1' : '0';
    });
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');

function validate(id, errorId, check, msg) {
  const val = document.getElementById(id).value.trim();
  const errEl = document.getElementById(errorId);
  if (!check(val)) {
    errEl.textContent = msg;
    document.getElementById(id).style.borderColor = '#ff4757';
    return false;
  }
  errEl.textContent = '';
  document.getElementById(id).style.borderColor = '';
  return true;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameOk = validate('name', 'nameError', v => v.length >= 2, 'Name must be at least 2 characters.');
  const emailOk = validate('email', 'emailError', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.');
  const subjectOk = validate('subject', 'subjectError', v => v.length >= 3, 'Subject must be at least 3 characters.');
  const msgOk = validate('message', 'messageError', v => v.length >= 10, 'Message must be at least 10 characters.');

  if (!(nameOk && emailOk && subjectOk && msgOk)) return;

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    contactForm.reset();
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1500);
});

// Live validation clear
['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', function () {
    document.getElementById(id + 'Error').textContent = '';
    this.style.borderColor = '';
  });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});
