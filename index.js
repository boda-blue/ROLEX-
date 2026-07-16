/* ═══════════════════════════════════════════════
   CHRONOS — script.js
   Native scroll · GSAP · AOS · Swiper
   Zero lag, perfectly balanced
   ═══════════════════════════════════════════════ */

'use strict';

gsap.registerPlugin(ScrollTrigger);

/* ── 1. LOADER ──────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    gsap.to(loader, {
      opacity: 0, duration: 0.6, ease: 'power2.out',
      onComplete: () => { loader.style.display = 'none'; heroIn(); }
    });
  }, 1900);
});

/* ── 2. AOS ─────────────────────────────────── */
AOS.init({ duration: 700, easing: 'ease-out-quad', once: true, offset: 50 });

/* ── 3. HERO ENTRANCE — richer cinematic reveal ── */
function heroIn() {
  // Split hero title lines into individual chars for a premium cascade
  document.querySelectorAll('.ht-line').forEach(line => {
    const text = line.textContent;
    line.innerHTML = text.split('').map(ch =>
      `<span class="ch" style="display:inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`
    ).join('');
  });

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  tl.from('.hero-tag',  { y: -22, opacity: 0, duration: 0.6 })
    .from('.ht-line .ch', {
      y: 110, opacity: 0, rotateX: -40, duration: 1.1,
      stagger: { each: 0.022, from: 'start' },
      transformOrigin: '0% 100%',
    }, '-=0.3')
    .from('.hero-sub',  { y: 26, opacity: 0, duration: 0.7 }, '-=0.5')
    .from('.hero-btns > *', { y: 26, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
    .from('.scroll-hint', { opacity: 0, duration: 0.5 }, '-=0.2')
    .add(() => gsap.to('.hero-bg img', { scale: 1.0, duration: 2.4, ease: 'power2.out' }), 0);

  // Subtle continuous hero image breathing (very slow scale)
  gsap.set('.hero-bg img', { scale: 1.08 });
}

/* ── 4. SINGLE PASSIVE SCROLL HANDLER ─────────
   Everything scroll-related in ONE RAF-throttled
   listener — never blocks the main thread.
   ────────────────────────────────────────────── */
const navbar  = document.getElementById('navbar');
const backTop = document.getElementById('backTop');
const pBar    = document.getElementById('progressBar');
const navLinks= document.querySelectorAll('.nav-link');
const sections= document.querySelectorAll('section[id]');
const heroBg  = document.getElementById('heroBgWrap');
const vidBg   = document.getElementById('vidParallax');
const vidSec  = document.querySelector('.video-sec');

let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(tick); ticking = true; }
}, { passive: true });

function tick() {
  const sy   = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct  = sy / docH;

  /* navbar */
  navbar.classList.toggle('scrolled', sy > 60);

  /* back to top */
  backTop.classList.toggle('visible', sy > 600);

  /* progress */
  if (pBar) pBar.style.width = (pct * 100) + '%';

  /* hero parallax — only while hero is on screen */
  if (heroBg && sy < window.innerHeight * 1.2) {
    heroBg.style.transform = `translateY(${sy * 0.22}px)`;
  }

  /* video parallax */
  if (vidBg && vidSec) {
    const vTop = vidSec.getBoundingClientRect().top + sy;
    const rel  = sy - vTop;
    if (Math.abs(rel) < window.innerHeight * 1.5) {
      vidBg.style.transform = `translateY(calc(-7% + ${rel * 0.12}px))`;
    }
  }

  /* active nav */
  let cur = '';
  sections.forEach(s => { if (sy >= s.offsetTop - 140) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));

  ticking = false;
}

/* ── 5. SMOOTH ANCHOR SCROLL ────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.offsetTop - 76, behavior: 'smooth' });
  });
});

/* ── 6. BACK TO TOP ─────────────────────────── */
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── 7. MOBILE MENU ─────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const o = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', o);
  document.body.style.overflow = o ? 'hidden' : '';
});
document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ── 8. CURSOR ──────────────────────────────── */
if (window.matchMedia('(pointer:fine)').matches) {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mx=0,my=0,rx=0,ry=0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
  }, { passive: true });

  (function rloop() {
    rx += (mx-rx) * 0.1;
    ry += (my-ry) * 0.1;
    ring.style.transform = `translate(calc(${rx}px - 50%), calc(${ry}px - 50%))`;
    requestAnimationFrame(rloop);
  })();
} else {
  ['cursorDot','cursorRing'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
}

/* ── 9. GSAP SCROLL REVEALS — refined, varied motion ── */

// Watch cards: scale + lift with subtle rotation
gsap.utils.toArray('.wcard').forEach((card, i) => {
  gsap.fromTo(card,
    { y: 60, opacity: 0, scale: 0.94, rotateZ: i % 2 === 0 ? -1.2 : 1.2 },
    {
      y: 0, opacity: 1, scale: 1, rotateZ: 0,
      duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 92%', once: true },
      delay: (i % 3) * 0.07,
    }
  );
});

// Image reveal wipe on watch photos as they scroll in
gsap.utils.toArray('.wphoto').forEach(photo => {
  const img = photo.querySelector('img');
  gsap.fromTo(img,
    { scale: 1.25, filter: 'brightness(0.6)' },
    {
      scale: 1, filter: 'brightness(1)', duration: 1.1, ease: 'power2.out',
      scrollTrigger: { trigger: photo, start: 'top 90%', once: true }
    }
  );
});

// Feature cards: pop with icon bounce
gsap.utils.toArray('.feat-card').forEach((card, i) => {
  const tl = gsap.timeline({
    scrollTrigger: { trigger: card, start: 'top 88%', once: true }
  });
  tl.from(card, { y: 45, opacity: 0, scale: 0.92, duration: 0.65, ease: 'power3.out' })
    .from(card.querySelector('.feat-icon'), {
      scale: 0, rotate: -120, duration: 0.6, ease: 'back.out(2.2)'
    }, '-=0.35');
});

// Stat items: count-up reveal with lift
gsap.from('.stat-item', {
  y: 50, opacity: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out',
  scrollTrigger: { trigger: '.stats-grid', start: 'top 90%', once: true }
});

// Testimonial cards
gsap.from('.tcard', {
  y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
  scrollTrigger: { trigger: '.testimonials', start: 'top 88%', once: true }
});

// Footer columns
gsap.from('.fcol', {
  y: 30, opacity: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out',
  scrollTrigger: { trigger: '.foot-grid', start: 'top 92%', once: true }
});

// About section: image scale-in + text slide
gsap.from('.about-main-img img', {
  scale: 1.2, duration: 1.3, ease: 'power2.out',
  scrollTrigger: { trigger: '.about-imgs', start: 'top 85%', once: true }
});
gsap.from('.about-sm-img', {
  x: 40, y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.2,
  scrollTrigger: { trigger: '.about-imgs', start: 'top 80%', once: true }
});
gsap.from('.about-badge', {
  scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(1.8)', delay: 0.4,
  scrollTrigger: { trigger: '.about-imgs', start: 'top 80%', once: true }
});

gsap.from(['.about-p', '.pillar'], {
  y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
  scrollTrigger: { trigger: '.about-body', start: 'top 84%', once: true }
});
gsap.from('.cform-wrap', {
  x: 30, opacity: 0, duration: 0.75, ease: 'power2.out',
  scrollTrigger: { trigger: '.contact-grid', start: 'top 84%', once: true }
});
gsap.from('.cinfo > *', {
  x: -24, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out',
  scrollTrigger: { trigger: '.contact-grid', start: 'top 84%', once: true }
});

/* Section title reveal — every .sec-head animates as it enters */
gsap.utils.toArray('.sec-head').forEach(head => {
  gsap.from(head.querySelectorAll('.sec-tag, .sec-title, .sec-desc'), {
    y: 28, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: head, start: 'top 88%', once: true }
  });
});

/* Marquee strip fade-in */
gsap.from('.marquee-strip', {
  opacity: 0, duration: 0.8, ease: 'power1.out',
  scrollTrigger: { trigger: '.marquee-strip', start: 'top 95%', once: true }
});

/* Video section: text + play button entrance */
gsap.from('.video-body > *', {
  y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
  scrollTrigger: { trigger: '.video-sec', start: 'top 75%', once: true }
});

/* ── 10. MAGNETIC BUTTONS — gold CTAs pull toward cursor ── */
if (window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.btn-gold, .btn-ghost, .play-ring').forEach(btn => {
    const strength = 0.35;
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      gsap.to(btn, { x, y, duration: 0.4, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    });
  });

  /* Nav links — subtle magnetic pull */
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mousemove', e => {
      const r = link.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      gsap.to(link, { x, duration: 0.3, ease: 'power2.out' });
    });
    link.addEventListener('mouseleave', () => {
      gsap.to(link, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });

  /* Watch cards — subtle 3D tilt following cursor */
  document.querySelectorAll('.wcard').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width  - 0.5;
      const py = (e.clientY - r.top)  / r.height - 0.5;
      gsap.to(card, {
        rotateY: px * 6, rotateX: -py * 6, transformPerspective: 800,
        duration: 0.4, ease: 'power2.out'
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
    });
  });
}

/* ── 11. LOGO subtle hover pulse ─────────────── */
const logoEl = document.querySelector('.logo');
if (logoEl) {
  logoEl.addEventListener('mouseenter', () => {
    gsap.to(logoEl, { letterSpacing: '0.4em', duration: 0.4, ease: 'power2.out' });
  });
  logoEl.addEventListener('mouseleave', () => {
    gsap.to(logoEl, { letterSpacing: '0.32em', duration: 0.4, ease: 'power2.out' });
  });
}

/* ── 12. COUNTERS ────────────────────────────── */
let cDone = false;
const statsSec = document.querySelector('.stats');
if (statsSec) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !cDone) {
      cDone = true;
      document.querySelectorAll('.counter').forEach(el => {
        const target = +el.dataset.target;
        const dur = 1800, t0 = performance.now();
        const step = now => {
          const p = Math.min((now - t0) / dur, 1);
          el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
          p < 1 ? requestAnimationFrame(step) : (el.textContent = target);
        };
        requestAnimationFrame(step);
      });
    }
  }, { threshold: 0.3 }).observe(statsSec);
}

/* ── 13. SWIPER ──────────────────────────────── */
new Swiper('.testimonialSwiper', {
  loop: true, speed: 650, slidesPerView: 1, spaceBetween: 24,
  autoplay: { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  breakpoints: { 768: { slidesPerView: 2 } },
});

/* ── 14. VIDEO MODAL ─────────────────────────── */
const vModal = document.getElementById('videoModal');
const vFrame = document.getElementById('videoFrame');

document.getElementById('playBtn').addEventListener('click', () => {
  vFrame.src = 'https://www.youtube.com/embed/ZyhrYis509A?autoplay=1&rel=0';
  vModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  gsap.from('.modal-box', { scale: 0.86, opacity: 0, duration: 0.35, ease: 'back.out(1.4)' });
});
function closeV() {
  vFrame.src = '';
  vModal.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeV);
document.getElementById('modalBg').addEventListener('click', closeV);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeV(); });

/* ── 15. EMAILJS + FORM ──────────────────────── */
emailjs.init('YOUR_PUBLIC_KEY');

const showE = (id, m) => {
  const e = document.getElementById(id + 'Error');
  const i = document.getElementById(id);
  if (e) e.textContent = m;
  if (i) i.style.borderColor = '#e74c3c';
};
const clrE = id => {
  const e = document.getElementById(id + 'Error');
  const i = document.getElementById(id);
  if (e) e.textContent = '';
  if (i) i.style.borderColor = '';
};

['firstName','lastName','email','message'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => clrE(id));
});

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  ['firstName','lastName','email','message'].forEach(clrE);

  const fn = document.getElementById('firstName').value.trim();
  const ln = document.getElementById('lastName').value.trim();
  const em = document.getElementById('email').value.trim();
  const mg = document.getElementById('message').value.trim();
  let ok = true;

  if (!fn) { showE('firstName', 'Enter your first name.'); ok = false; }
  if (!ln) { showE('lastName',  'Enter your last name.'); ok = false; }
  if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { showE('email', 'Enter a valid email.'); ok = false; }
  if (!mg || mg.length < 10) { showE('message', 'Min. 10 characters please.'); ok = false; }
  if (!ok) return;

  const btn = document.getElementById('submitBtn');
  const suc = document.getElementById('formSuccess');
  btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled  = true;

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    from_name: `${fn} ${ln}`, from_email: em,
    interest: document.getElementById('interest').value, message: mg,
  }).finally(() => {
    btn.innerHTML = '<span>Sent!</span> <i class="fas fa-check"></i>';
    suc.style.display = 'block';
    document.getElementById('contactForm').reset();
    setTimeout(() => {
      btn.innerHTML = 'Send Your Inquiry <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      suc.style.display = 'none';
    }, 4500);
  });
});

/* ── 16. HEART TOGGLE — bounce + color ──────── */
document.querySelectorAll('.wheart').forEach(btn => {
  btn.addEventListener('click', () => {
    const nowOn = btn.classList.toggle('on');
    gsap.fromTo(btn,
      { scale: 1 },
      { scale: 1.4, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }
    );
    if (nowOn) {
      gsap.fromTo(btn.querySelector('i'),
        { rotate: 0 },
        { rotate: 360, duration: 0.4, ease: 'back.out(2)' }
      );
    }
  });
});

/* ── 17. VISIBILITY — pause heavy ops on hidden tab ── */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) ScrollTrigger.refresh();
});

/* ═══════════════ END ═══════════════ */