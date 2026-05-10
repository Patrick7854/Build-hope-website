/* ══════════════════════════════════════
   BUILD HOPE — script.js
   ══════════════════════════════════════ */

// ── 1. NAVBAR: scroll shadow + active link ──
(function () {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
})();

// ── 2. HAMBURGER MOBILE MENU ──
(function () {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const links = document.querySelectorAll('.mob-link');

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('show');
    btn.classList.toggle('open', open);
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('show');
      btn.classList.remove('open');
    });
  });
})();

// ── 3. SCROLL REVEAL ANIMATION ──
(function () {
  const targets = document.querySelectorAll(
    'section, .prog-card, .obj-item, .team-card, .gallery-item, .vm-card, .stat-item'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger delay for grids
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach(el => observer.observe(el));
})();

// ── 4. TEAM AVATAR INITIALS ──
(function () {
  document.querySelectorAll('.team-avatar').forEach(avatar => {
    const initials = avatar.getAttribute('data-initials');
    if (initials) {
      avatar.textContent = initials;
    }
  });
})();

// ── 5. CONTACT FORM HANDLER ──
(function () {
  const form    = document.getElementById('contactForm');
  const formMsg = document.getElementById('form-msg');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formMsg.textContent = 'Please fill in all required fields.';
      formMsg.style.color = '#ff6b6b';
      return;
    }

    // Build mailto link as fallback (no backend needed)
    const subject  = document.getElementById('subject').value.trim() || 'Message from website';
    const body     = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailTo   = `mailto:buildhope422@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      window.location.href = mailTo;
      formMsg.textContent = '✓ Your email client has opened. Thank you for reaching out!';
      formMsg.style.color = '#f0a500';
      form.reset();
      btn.textContent = 'Send Message →';
      btn.disabled = false;
    }, 600);
  });
})();

// ── 6. SMOOTH ACTIVE NAV HIGHLIGHT ──
(function () {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => observer.observe(s));
})();

// ── 7. GALLERY LIGHTBOX (simple fullscreen view) ──
(function () {
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed; inset:0; z-index:9999;
        background:rgba(0,0,0,.92);
        display:flex; align-items:center; justify-content:center;
        cursor:zoom-out; animation: fadeIn .2s ease;
      `;

      const style = document.createElement('style');
      style.textContent = `@keyframes fadeIn { from{opacity:0} to{opacity:1} }`;
      document.head.appendChild(style);

      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.style.cssText = `
        max-width:92vw; max-height:90vh;
        border-radius:10px;
        box-shadow: 0 20px 60px rgba(0,0,0,.6);
        object-fit:contain;
      `;

      overlay.appendChild(bigImg);
      document.body.appendChild(overlay);

      overlay.addEventListener('click', () => {
        document.body.removeChild(overlay);
        document.head.removeChild(style);
      });
    });
  });
})();

// ── 8. COUNTER ANIMATION on stats ──
(function () {
  const counters = document.querySelectorAll('.stat-num');

  const animateCounter = (el) => {
    const text = el.textContent;
    const num  = parseInt(text.replace(/\D/g, ''), 10);
    if (isNaN(num)) return;

    const suffix = text.replace(/[\d]/g, '');
    let start = 0;
    const duration = 1400;
    const step = Math.ceil(num / (duration / 16));

    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      el.textContent = start + suffix;
      if (start >= num) clearInterval(timer);
    }, 16);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();
