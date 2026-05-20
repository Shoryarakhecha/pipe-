/* ============================================================
   SUPREME PIPES — Main JavaScript (v2 — All Fixes Applied)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. CUSTOM CURSOR
  ---------------------------------------------------------- */
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  if (dot && ring && window.innerWidth > 768) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
    });

    function animateCursor() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      dot.style.transform  = `translate(${mx - 4}px,  ${my - 4}px)`;
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverTargets =
      'a, button, .why-card, .product-card, .gallery-card, .team-card, .flip-card, .catalog-card, .testi-card';

    document.querySelectorAll(hoverTargets).forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
  }

  /* ----------------------------------------------------------
     2. NAVBAR + SCROLL PROGRESS + BACK TO TOP
  ---------------------------------------------------------- */
  const navbar   = document.getElementById('navbar');
  const progress = document.getElementById('scroll-progress');
  const backTop  = document.getElementById('back-top');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.body.scrollHeight - window.innerHeight;

    if (progress && total > 0) {
      progress.style.width = `${(scrolled / total) * 100}%`;
    }
    if (navbar)  navbar.classList.toggle('scrolled', scrolled > 60);
    if (backTop) backTop.classList.toggle('show', scrolled > 300);
  });

  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ----------------------------------------------------------
     3. MOBILE MENU
  ---------------------------------------------------------- */
  window.toggleMenu = function () {
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburger)  hamburger.classList.toggle('open');
    if (mobileMenu) mobileMenu.classList.toggle('open');
  };

  /* ----------------------------------------------------------
     4. CLOSE MOBILE MENU ON LINK CLICK
  ---------------------------------------------------------- */
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('hamburger')?.classList.remove('open');
      document.getElementById('mobile-menu')?.classList.remove('open');
    });
  });

  /* ----------------------------------------------------------
     5. REVEAL ANIMATION
  ---------------------------------------------------------- */
  function initReveal() {
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const observer  = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  }
  initReveal();

  /* ----------------------------------------------------------
     6. COUNTER ANIMATION
  ---------------------------------------------------------- */
  function animateCounter(el) {
    const target    = +el.dataset.target;
    const duration  = 2000;
    const steps     = 60;
    const increment = target / steps;
    let current     = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }
    }, duration / steps);
  }

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) {
    const counterObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.counter').forEach(animateCounter);
        counterObserver.disconnect();
      }
    }, { threshold: 0.3 });
    counterObserver.observe(statsGrid);
  }

  /* ----------------------------------------------------------
     7. WHY CARD 3D EFFECT
  ---------------------------------------------------------- */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.why-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x    = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
        const y    = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
        card.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-8px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ----------------------------------------------------------
     8. PROJECT FILTER
  ---------------------------------------------------------- */
  window.filterGallery = function (cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    document.querySelectorAll('.gallery-card').forEach(card => {
      const match = cat === 'all' || card.dataset.cat === cat;
      if (match) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.opacity   = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => { card.style.display = 'none'; }, 300);
      }
    });
  };

  /* ----------------------------------------------------------
     9. CONTACT FORM
  ---------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn      = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled    = true;

      const formData = new FormData(contactForm);
      formData.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY');

      try {
        const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
        const json = await res.json();
        btn.textContent = json.success ? 'Enquiry Sent Successfully!' : 'Submission Failed';
        if (json.success) contactForm.reset();
      } catch {
        btn.textContent = 'Network Error';
      }

      setTimeout(() => { btn.textContent = 'Send Enquiry'; btn.disabled = false; }, 4000);
    });
  }

  /* ----------------------------------------------------------
     10. QUICK QUOTE FORM
  ---------------------------------------------------------- */
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn      = quoteForm.querySelector('button');
      btn.textContent = 'Request Sent!';
      btn.disabled    = true;
      setTimeout(() => { btn.textContent = 'Send Request'; btn.disabled = false; quoteForm.reset(); }, 4000);
    });
  }

  /* ----------------------------------------------------------
     11. ACTIVE NAV — FIX: per-page detection, no stale class
     --------------------------------------------------------
     Strips all 'active' classes first, then marks only the
     link whose href exactly matches the current page filename.
     Works for: index.html, about.html, projects.html, contact.html
  ---------------------------------------------------------- */
  function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Update both desktop + mobile nav links in one pass
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      }
    });
  }

  setActiveNav();

  // Re-run after any SPA-style pushState (future-proof)
  window.addEventListener('popstate', setActiveNav);

  /* ----------------------------------------------------------
     12. PREVENT EMPTY #
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href="#"]').forEach(a => {
    a.addEventListener('click', e => e.preventDefault());
  });

  /* ----------------------------------------------------------
     13. THEME TOGGLE
  ---------------------------------------------------------- */
  const html      = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');

  const savedTheme = localStorage.getItem('sp-theme');
  if (savedTheme) {
    html.classList.remove('dark', 'light');
    html.classList.add(savedTheme);
  }

  function updateThemeIcon() {
    if (!toggleBtn) return;
    const isDark        = html.classList.contains('dark');
    toggleBtn.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.title     = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
  updateThemeIcon();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = html.classList.contains('dark');
      html.classList.remove('dark', 'light');
      html.classList.add(isDark ? 'light' : 'dark');
      localStorage.setItem('sp-theme', isDark ? 'light' : 'dark');
      updateThemeIcon();
    });
  }

});