/* ============================================================
   BAKMI AYAM ALOK — Main JavaScript (main.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── NAVBAR SCROLL EFFECT ─── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ─── HAMBURGER MENU ─── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      hamburger.classList.toggle('active');
      if (hamburger.classList.contains('active')) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  /* ─── SCROLL REVEAL (data-aos) ─── */
  const aosEls = document.querySelectorAll('[data-aos]');
  if (aosEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || 0;
          setTimeout(() => e.target.classList.add('aos-animate'), parseInt(delay));
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    aosEls.forEach(el => observer.observe(el));
  }

  /* ─── STICKY CTA VISIBILITY ─── */
  const stickyCta = document.querySelector('.sticky-cta');
  if (stickyCta) {
    window.addEventListener('scroll', () => {
      stickyCta.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }, { passive: true });
  }

  /* ─── COUNTDOWN TIMER ─── */
  function startCountdown(elementId, totalSeconds) {
    const el = document.getElementById(elementId);
    if (!el) return;
    let s = totalSeconds;
    const tick = () => {
      if (s <= 0) { el.textContent = 'HABIS!'; el.style.color = '#EF4444'; return; }
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
      s--;
      setTimeout(tick, 1000);
    };
    tick();
  }
  startCountdown('countdown1', 10800); // 3 hours
  startCountdown('countdown2', 28800); // 8 hours

  /* ─── MENU FILTER (menu.html only) ─── */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const menuSections = document.querySelectorAll('.menu-section[data-cat]');
  if (filterTabs.length && menuSections.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.filter;
        menuSections.forEach(sec => {
          if (target === 'all' || sec.dataset.cat === target) {
            sec.style.display = '';
            sec.style.animation = 'fadeUp 0.4s ease both';
          } else {
            sec.style.display = 'none';
          }
        });
      });
    });
  }

  /* ─── ACTIVE NAV LINK ─── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ─── SMOOTH NUMBER COUNTER ─── */
  function animateCounter(el, target, duration = 1500) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = el.dataset.suffix ? target + el.dataset.suffix : target; clearInterval(timer); return; }
      el.textContent = Math.floor(start) + (el.dataset.suffix || '');
    }, 16);
  }
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target, parseInt(e.target.dataset.counter));
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => obs.observe(el));
  }

});
