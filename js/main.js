/* ===== BLACK PEARL DIGITAL — MAIN JS ===== */

// Dark mode toggle (in-memory only — no localStorage)
(function () {
  const r = document.documentElement;
  let d = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  r.setAttribute('data-theme', d);

  function updateToggle(theme) {
    const t = document.querySelector('[data-theme-toggle]');
    if (!t) return;
    t.innerHTML = theme === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    t.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateToggle(d);

    const t = document.querySelector('[data-theme-toggle]');
    if (t) {
      t.addEventListener('click', function () {
        d = d === 'dark' ? 'light' : 'dark';
        r.setAttribute('data-theme', d);
        updateToggle(d);
      });
    }
  });
})();

document.addEventListener('DOMContentLoaded', function () {

  // Init Lucide icons
  if (window.lucide) lucide.createIcons();

  // Header scroll behavior
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('site-header--scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // Mobile nav toggle
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileNav.style.display === 'flex';
      mobileNav.style.display = isOpen ? 'none' : 'flex';
      hamburger.setAttribute('aria-expanded', !isOpen);
    });
  }

  // Set active nav link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === 'index.html') ||
        (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Intersection observer for animate-in
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

  // Tabs functionality
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const tabGroup = this.closest('[data-tabs]');
      if (!tabGroup) return;
      const target = this.dataset.tab;
      tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabGroup.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const targetEl = tabGroup.querySelector(`[data-tab-content="${target}"]`);
      if (targetEl) targetEl.classList.add('active');
    });
  });

  // Form validation + success state
  const forms = document.querySelectorAll('.contact-form');
  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (!btn) return;
      const origText = btn.textContent;
      btn.textContent = 'Enviando…';
      btn.disabled = true;

      setTimeout(() => {
        const formWrapper = document.getElementById('form-wrapper');
        const formSuccess = document.getElementById('form-success');
        if (formWrapper && formSuccess) {
          formWrapper.style.display = 'none';
          formSuccess.style.display = 'block';
          if (window.lucide) lucide.createIcons();
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          btn.textContent = '✓ Mensaje Enviado';
          btn.style.background = 'var(--color-success)';
          setTimeout(() => {
            btn.textContent = origText;
            btn.disabled = false;
            btn.style.background = '';
            form.reset();
          }, 3000);
        }
      }, 1200);
    });
  });

  // Counter animation
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const start = performance.now();
    function step(ts) {
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = prefix + current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // FAQ icon rotation
  document.querySelectorAll('details').forEach(det => {
    det.addEventListener('toggle', function () {
      const icon = this.querySelector('summary i[data-lucide="chevron-down"]');
      if (icon) icon.style.transform = this.open ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  });

});
