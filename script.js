/* ============================================================
   RAHUL KUMAR SHARMA — PORTFOLIO JAVASCRIPT
   Particles | Typed text | Scroll animations | Form
   ============================================================ */

'use strict';

// ─── CURSOR GLOW ────────────────────────────────────────────
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});
document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursorGlow.style.opacity = '1'; });
document.querySelectorAll('a, button, .skill-tag, .project-card, .cert-card, .achievement-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorGlow.style.width  = '40px';
    cursorGlow.style.height = '40px';
  });
  el.addEventListener('mouseleave', () => {
    cursorGlow.style.width  = '20px';
    cursorGlow.style.height = '20px';
  });
});

// ─── GALAXY CANVAS ───────────────────────────────────────
(function initGalaxy() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let stars = [];
  const COUNT = window.innerWidth < 768 ? 100 : 250; // less stars on mobile

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Star {
    constructor() { this.reset(true); }
    reset(randomZ = false) {
      this.x = (Math.random() - 0.5) * canvas.width * 2;
      this.y = (Math.random() - 0.5) * canvas.height * 2;
      this.z = randomZ ? Math.random() * canvas.width : canvas.width;
      this.radius = Math.random() * 1.5 + 0.5;
      
      const colors = ['#ffffff', '#e0f7fa', '#f3e5f5', '#bbdefb', '#d1c4e9', '#06b6d4', '#7c3aed'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.z -= 0.6; // travel speed towards viewer
      if (this.z <= 0) {
        this.reset();
      }
    }
    draw() {
      let x = (this.x / this.z) * canvas.width + canvas.width / 2;
      let y = (this.y / this.z) * canvas.height + canvas.height / 2;
      let r = this.radius * (canvas.width / this.z);

      if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) return;

      let alpha = 1 - (this.z / canvas.width);
      
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fill();
      ctx.globalAlpha = 1.0;
    }
  }

  for (let i = 0; i < COUNT; i++) stars.push(new Star());

  let time = 0;
  function drawGalaxyBackground() {
    time += 0.005;
    const grad = ctx.createRadialGradient(
      canvas.width/2 + Math.sin(time) * 50, 
      canvas.height/2 + Math.cos(time) * 50, 
      0, 
      canvas.width/2, 
      canvas.height/2, 
      canvas.width
    );
    grad.addColorStop(0, 'rgba(124, 58, 237, 0.08)');
    grad.addColorStop(0.5, 'rgba(6, 182, 212, 0.03)');
    grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGalaxyBackground();
    stars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── TYPED TEXT ──────────────────────────────────────────────
(function initTyped() {
  const el     = document.getElementById('typed-text');
  const strings = ['DATA SCIENTIST', 'CSE STUDENT', 'PYTHON DEVELOPER', 'AI ENTHUSIAST', 'PROBLEM SOLVER'];
  let   si = 0, ci = 0, deleting = false;

  function type() {
    const current = strings[si];
    if (!deleting) {
      el.textContent = current.slice(0, ci + 1);
      ci++;
      if (ci === current.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = current.slice(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; si = (si + 1) % strings.length; }
    }
    setTimeout(type, deleting ? 50 : 90);
  }
  setTimeout(type, 600);
})();

// ─── NAVBAR ──────────────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
const sections  = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // Sticky style
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else                      navbar.classList.remove('scrolled');

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinkEls.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ─── SCROLL REVEAL ───────────────────────────────────────────
(function initReveal() {
  const targets = [
    '.skill-category', '.project-card', '.cert-card',
    '.achievement-card', '.info-card', '.contact-card',
    '.edu-card', '.stat-card', '.lang-card'
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (i * 0.05) + 's';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(targets.join(',')).forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Section headers
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        headerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.section-header, .about-text, .about-info-cards').forEach(el => {
    el.classList.add('reveal');
    headerObserver.observe(el);
  });
})();

// ─── LANGUAGE BARS ───────────────────────────────────────────
(function initLangBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.lang-bar').forEach(bar => {
          bar.classList.add('animated');
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.lang-card').forEach(card => observer.observe(card));
})();

// ─── ORBIT DOTS ANIMATION ────────────────────────────────────
(function initOrbit() {
  const dots = [
    document.getElementById('orbit-dot-1'),
    document.getElementById('orbit-dot-2'),
    document.getElementById('orbit-dot-3')
  ];
  const cx = 140, cy = 140, r = 140;
  const offsets = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

  let angle = 0;
  function animate() {
    dots.forEach((dot, i) => {
      if (!dot) return;
      const a = angle + offsets[i];
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      dot.style.position = 'absolute';
      dot.style.left = (x - 22) + 'px';
      dot.style.top  = (y - 22) + 'px';
    });
    angle += 0.008;
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── COUNTER ANIMATION ──────────────────────────────────────
(function initCounters() {
  const counters = [
    { el: document.querySelector('#stat-cgpa .stat-number'), target: 7.2, suffix: '', decimals: 1 },
    { el: document.querySelector('#stat-projects .stat-number'), target: 3, suffix: '+', decimals: 0 },
    { el: document.querySelector('#stat-certs .stat-number'), target: 5, suffix: '+', decimals: 0 }
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(({ el, target, suffix, decimals }) => {
          if (!el) return;
          let start = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { start = target; clearInterval(timer); }
            el.textContent = start.toFixed(decimals) + suffix;
          }, 16);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) observer.observe(heroVisual);
})();

// ─── CONTACT FORM ────────────────────────────────────────────
(function initForm() {
  const form     = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('form-submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      feedback.textContent = '⚠️ Please fill in all required fields.';
      feedback.className   = 'form-note error';
      return;
    }

    // Simulate send
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled    = true;

    setTimeout(() => {
      feedback.textContent = '🎉 Message sent! I\'ll get back to you soon.';
      feedback.className   = 'form-note success';
      form.reset();
      submitBtn.textContent = 'Send Message 🚀';
      submitBtn.disabled    = false;
      setTimeout(() => { feedback.textContent = ''; }, 5000);
    }, 1400);
  });
})();

// ─── SKILL TAG TOOLTIPS ──────────────────────────────────────
document.querySelectorAll('.skill-tag').forEach(tag => {
  const levelMap = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  const level    = tag.dataset.level;
  if (level) tag.setAttribute('title', levelMap[level] || level);
});

// ─── SMOOTH ACTIVE NAV ON LOAD ───────────────────────────────
window.dispatchEvent(new Event('scroll'));

// ─── PAGE LOAD ANIMATION ─────────────────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
