// HINHR Consultancy — shared JS
document.addEventListener('DOMContentLoaded', () => {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav scroll
  const nav = document.querySelector('nav.site-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  // Mobile toggle
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  // Active nav link based on current page
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      if (!a.classList.contains('nav-cta')) a.classList.add('active');
    }
  });

  // GSAP reveals (if GSAP loaded)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Fade up on scroll for elements with data-reveal
    gsap.set('[data-reveal]', { y: 40, opacity: 0 });
    gsap.utils.toArray('[data-reveal]').forEach((el, i) => {
      gsap.to(el, {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
        delay: (parseInt(el.dataset.delay) || 0) * 0.001
      });
    });

    // Stagger children
    gsap.utils.toArray('[data-reveal-stagger]').forEach(parent => {
      const kids = parent.children;
      gsap.set(kids, { y: 50, opacity: 0 });
      gsap.to(kids, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: parent, start: 'top 85%' }
      });
    });

    // Section header reveal
    gsap.utils.toArray('.section-header').forEach(el => {
      gsap.from(el, {
        y: 30, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });
  }
});

// Magnetic button effect (desktop only)
if (window.matchMedia('(hover: hover)').matches && window.innerWidth > 968) {
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  });
}

// Custom cursor
document.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(hover: hover)').matches || window.innerWidth <= 968) return;
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  function loop() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();
  document.querySelectorAll('a, button, [role="button"], .service-option, .date-option, .time-option, .chip, .cat-chip').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
});

// Rotating word swap for [data-rotator]
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-rotator]').forEach(rot => {
    const words = rot.querySelectorAll('span');
    if (words.length < 2) return;
    let idx = 0;
    words[0].classList.add('active');
    setInterval(() => {
      words[idx].classList.remove('active');
      idx = (idx + 1) % words.length;
      words[idx].classList.add('active');
    }, 2400);
  });
});

// Full-card clickability — any card with an internal .svc-cta link becomes fully clickable
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.svc-card').forEach(card => {
    const cta = card.querySelector('.svc-cta');
    if (!cta) return;
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      window.location.href = cta.href;
    });
  });
});

// Form → WhatsApp handler (reusable)
function submitToWhatsApp(e, phone) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  let msg = 'Hello HINHR,\n\n';
  for (const [k, v] of data.entries()) {
    if (v) msg += `${k}: ${v}\n`;
  }
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  return false;
}
