/* ===================================================
   DIGITAL PORTFOLIO — script.js
   Interactive behaviors & animations
   Author: Vũ Thành Đạt
   =================================================== */

// ==========================================
// NAVBAR — Scroll behavior & mobile toggle
// ==========================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  // Scroll: add 'scrolled' class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Active link based on scroll position
  function updateActiveLink() {
    const sections = ['home', 'about', 'projects', 'summary', 'contact'];
    let current = 'home';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 140) current = id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
})();

// ==========================================
// PARTICLES — Floating dots in hero bg
// ==========================================
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 40;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      opacity: 0;
    `;

    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 8 + 6;
    const delay = Math.random() * 8;
    const tx = (Math.random() - 0.5) * 200;
    const ty = -(Math.random() * 300 + 100);
    const hues = [270, 190, 45, 150];
    const hue = hues[Math.floor(Math.random() * hues.length)];

    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${x}%`;
    dot.style.top = `${y}%`;
    dot.style.background = `hsl(${hue}, 80%, 65%)`;
    dot.style.boxShadow = `0 0 ${size * 2}px hsl(${hue}, 80%, 65%)`;
    dot.style.setProperty('--tx', `${tx}px`);
    dot.style.setProperty('--ty', `${ty}px`);
    dot.style.animation = `particleFloat ${duration}s ${delay}s ease-in infinite`;

    container.appendChild(dot);
  }
})();

// ==========================================
// SCROLL REVEAL — Animate elements on scroll
// ==========================================
(function initReveal() {
  const targets = document.querySelectorAll(
    '.section-header, .about-grid, .about-achievements, .achievement-card, .exercise-card, .reflection-card, .challenges-card, .experience-card, .grade-card, .self-eval-card, .submit-card, .contact-card, .info-card, .projects-overview'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
})();

// ==========================================
// STAGGERED REVEAL — Exercise cards appear in sequence
// ==========================================
(function initStaggeredReveal() {
  const cards = document.querySelectorAll('.exercise-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  cards.forEach(card => observer.observe(card));
})();

// ==========================================
// EVAL BARS — Trigger animation when visible
// ==========================================
(function initEvalBars() {
  const bars = document.querySelectorAll('.eval-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const width = el.style.width;
        el.style.setProperty('--w', width);
        el.style.width = '0';
        setTimeout(() => { el.style.width = width; }, 100);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();

// ==========================================
// SCORE CIRCLE — SVG stroke animation
// ==========================================
(function initScoreCircle() {
  const circle = document.getElementById('scoreCircle');
  if (!circle) return;

  // 9.0/10 = 90% of circumference (283)
  const score = 9.0;
  const dashTarget = 283 - (score / 10) * 283;

  const svg = circle.closest('svg');
  if (!svg) return;

  // Add gradient def
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7c3aed"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  `;
  svg.prepend(defs);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        circle.style.setProperty('--dash', `${dashTarget}`);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(circle);
})();

// ==========================================
// SMOOTH SCROLL — Intercept anchor clicks
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ==========================================
// PROFILE IMAGE — Fallback if missing
// ==========================================
(function initProfileFallback() {
  const img = document.getElementById('profilePhoto');
  if (!img) return;
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const parent = img.closest('.photo-frame');
    if (parent) {
      parent.style.background = 'linear-gradient(135deg, #7c3aed, #06b6d4)';
      parent.innerHTML = `<div style="font-size:5rem;display:flex;align-items:center;justify-content:center;width:100%;height:100%;">🎓</div>`;
    }
  });
})();

// ==========================================
// COUNTER ANIMATION — Hero stats numbers
// ==========================================
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();
        const num = parseFloat(text);
        if (isNaN(num)) return;

        let start = 0;
        const duration = 1200;
        const startTime = performance.now();
        const isInt = Number.isInteger(num);

        function animate(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * num;
          el.textContent = isInt ? Math.round(current) : current.toFixed(1);
          if (progress < 1) requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// ==========================================
// CURSOR GLOW — Subtle mouse tracking
// ==========================================
(function initCursorGlow() {
  if (window.matchMedia('(hover: none)').matches) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
    opacity: 0;
  `;
  document.body.appendChild(glow);

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.style.opacity = '1';
  });

  window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });

  function animate() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();

// ==========================================
// CARD TILT — 3D hover effect on cards
// ==========================================
(function initCardTilt() {
  const cards = document.querySelectorAll('.contact-card, .collab-card-mini, .ct-mini, .ethics-mini, .achievement-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(600px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ==========================================
// EXERCISE CARD HOVER GLOW — Dynamic border glow
// ==========================================
(function initExerciseCardGlow() {
  const cards = document.querySelectorAll('.exercise-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
})();

// ==========================================
// TYPING EFFECT — Hero badge text
// ==========================================
(function initTypingEffect() {
  const badge = document.querySelector('.hero-badge span:last-child');
  if (!badge) return;

  const texts = [
    'Portfolio Kỹ thuật số · 2025',
    'Digital Portfolio · Học kỳ 2025',
    'AI & Công nghệ số · 2025',
    'Nhập môn CNTS & Ứng dụng TTNT'
  ];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let paused = false;

  function type() {
    if (paused) return;
    const current = texts[textIndex];

    if (!isDeleting) {
      charIndex++;
      badge.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        paused = true;
        setTimeout(() => { paused = false; isDeleting = true; setTimeout(type, 50); }, 2500);
        return;
      }
    } else {
      charIndex--;
      badge.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    setTimeout(type, isDeleting ? 40 : 80);
  }

  // Start after hero animation
  setTimeout(type, 1500);
})();

// ==========================================
// DOWNLOAD BUTTON RIPPLE EFFECT
// ==========================================
(function initDownloadRipple() {
  const btns = document.querySelectorAll('.ex-download-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Add brief scale animation on click
      this.style.transform = 'translateY(-3px) scale(0.97)';
      setTimeout(() => {
        this.style.transform = '';
      }, 200);
    });
  });
})();

// ==========================================
// OVERVIEW STATS — Animate numbers on scroll
// ==========================================
(function initOverviewAnimation() {
  const overview = document.querySelector('.projects-overview');
  if (!overview) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.ov-num');
        nums.forEach((el, i) => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(20px)';
          setTimeout(() => {
            el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, i * 150);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(overview);
})();

// ==========================================
// CONSOLE EASTER EGG
// ==========================================
console.log('%c✨ Digital Portfolio', 'font-size:20px;font-weight:bold;background:linear-gradient(135deg,#7c3aed,#06b6d4);-webkit-background-clip:text;color:transparent');
console.log('%cXây dựng với ❤️ và sự hỗ trợ của AI · Vũ Thành Đạt · 2025', 'color:#94a3b8');
