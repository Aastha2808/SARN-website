/* ============================================================
   SARN TECHNOLOGIES — Shared Scripts
   ============================================================ */

// ── Mobile Navigation ──
function initNav() {
  const hamburger = document.querySelector('.nav__hamburger');
  const links = document.querySelector('.nav__links');
  const overlay = document.querySelector('.nav__overlay');

  if (!hamburger) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    links.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  });

  overlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    links.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  });

  // Close on link click (mobile)
  links.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      links.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Scroll Reveal Animations ──
function initScrollReveal() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ── Active Nav Link ──
function initActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });
}

// ── Contact Form Handler (Formspree AJAX) ──
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const action = form.getAttribute('action');

    // Simulated fallback if default YOUR_FORM_ID placeholder is still present
    if (!action || action.includes('YOUR_FORM_ID')) {
      setTimeout(() => {
        btn.textContent = '✓ Sent! (Simulated)';
        btn.style.background = '#2e7d32';
        form.reset();
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.disabled = false;
        }, 2500);
      }, 1200);
      return;
    }

    try {
      const response = await fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = '#2e7d32';
        form.reset();
      } else {
        const data = await response.json();
        btn.textContent = '✗ Error Sending';
        btn.style.background = '#d32f2f';
        console.error('Formspree Error:', data);
      }
    } catch (err) {
      btn.textContent = '✗ Connection Error';
      btn.style.background = '#d32f2f';
      console.error('Submission Error:', err);
    } finally {
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }
  });
}

// ── Initialize Everything ──
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initActiveNav();
  initContactForm();
});
