/* ===========================
   SAGE HAIR — JAVASCRIPT
   =========================== */

/* ══════════════════════════════
   1. PAGE LOADER
══════════════════════════════ */
const loader = document.getElementById('pageLoader');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('done');
    // Trigger initial reveal after loader hides
    setTimeout(runReveal, 300);
  }, 900);
});

/* ══════════════════════════════
   2. NAVBAR — Scroll + transparent
══════════════════════════════ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ══════════════════════════════
   3. MOBILE MENU
══════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ══════════════════════════════
   4. PARALLAX HERO BACKGROUND
══════════════════════════════ */
const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
  if (!heroBg) return;
  const scrolled = window.scrollY;
  heroBg.style.transform = `translateY(${scrolled * 0.35}px) scale(1.05)`;
}, { passive: true });

/* ══════════════════════════════
   5. FLOATING PARTICLES (Hero)
══════════════════════════════ */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 22;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 5 + 2;
    const left = Math.random() * 100;
    const dur = (Math.random() * 10 + 6).toFixed(1);
    const delay = (Math.random() * 8).toFixed(1);
    const sx = (Math.random() - 0.5) * 60;
    const ex = (Math.random() - 0.5) * 120;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: ${Math.random() * 40}%;
      --dur: ${dur}s;
      --delay: -${delay}s;
      --sx: ${sx}px;
      --ex: ${ex}px;
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ══════════════════════════════
   6. RIPPLE EFFECT ON BUTTONS
══════════════════════════════ */
document.querySelectorAll('.ripple-btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.classList.add('ripple');
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top:  ${e.clientY - rect.top - size / 2}px;
    `;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

/* ══════════════════════════════
   7. SCROLL REVEAL (Intersection Observer)
══════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

function runReveal() {
  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
}

/* ══════════════════════════════
   8. CATEGORY CARD STAGGER REVEAL
══════════════════════════════ */
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Stagger service items inside
      const items = entry.target.querySelectorAll('.service-item');
      items.forEach((item, idx) => {
        setTimeout(() => item.classList.add('visible'), idx * 55 + 120);
      });
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

document.querySelectorAll('.category-block').forEach((block, i) => {
  block.style.transitionDelay = `${(i % 3) * 0.08}s`;
  cardObserver.observe(block);
});

/* ══════════════════════════════
   9. NUMBER COUNTER ANIMATION (Stats)
══════════════════════════════ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.stat-number[data-target]');
      if (numEl) animateCounter(numEl);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stat-card[data-count]').forEach(el => counterObserver.observe(el));

/* ══════════════════════════════
   10. SERVICE FILTER TABS
══════════════════════════════ */
const tabBtns = document.querySelectorAll('.tab-btn');
const categoryBlocks = document.querySelectorAll('.category-block');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let delay = 0;

    categoryBlocks.forEach(block => {
      if (filter === 'all' || block.dataset.category === filter) {
        block.classList.remove('hidden');
        block.style.transitionDelay = `${delay}s`;
        delay += 0.05;

        // Re-animate service items
        const items = block.querySelectorAll('.service-item');
        items.forEach(item => item.classList.remove('visible'));
        setTimeout(() => {
          items.forEach((item, idx) => {
            setTimeout(() => item.classList.add('visible'), idx * 50 + 100);
          });
        }, 80);
      } else {
        block.classList.add('hidden');
        block.style.transitionDelay = '0s';
      }
    });
  });
});

/* ══════════════════════════════
   11. SMOOTH ANCHOR SCROLL
══════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ══════════════════════════════
   12. CONTACT FORM
══════════════════════════════ */
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const original = submitBtn.textContent;
  submitBtn.textContent = 'Sending…';
  submitBtn.style.opacity = '0.72';
  submitBtn.disabled = true;
  setTimeout(() => {
    form.reset();
    submitBtn.textContent = original;
    submitBtn.style.opacity = '1';
    submitBtn.disabled = false;
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});

/* ══════════════════════════════
   13. CURSOR GLOW (Desktop only)
══════════════════════════════ */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9998;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
    left: -999px; top: -999px;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}
