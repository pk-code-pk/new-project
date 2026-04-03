/* ============================================================
   MAIN.JS — Scroll Animations & Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar Scroll Transition ──────────────────────────────
  const nav = document.getElementById('nav');
  const heroSection = document.getElementById('hero');

  const navObserver = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle('scrolled', !entry.isIntersecting);
    },
    { threshold: 0.15 }
  );
  navObserver.observe(heroSection);

  // ── Mobile Menu Toggle ────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close on link click
  navLinks.querySelectorAll('.nav__link, .nav__cta').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // ── Scroll Reveal (IntersectionObserver) ──────────────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve — one-shot reveal
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Smooth Scroll for Anchor Links ────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ── Subtle Parallax on Hero Background ────────────────────
  const heroBg = document.querySelector('.hero__bg img');
  if (heroBg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const heroHeight = heroSection.offsetHeight;
          if (scrolled < heroHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.1)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ── Spec Value Count-Up Animation ─────────────────────────
  const specValues = document.querySelectorAll('.experience__spec-value');
  const specObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent.trim();
          const match = text.match(/^(\d+)(\+?)$/);
          if (match) {
            const target = parseInt(match[1], 10);
            const suffix = match[2] || '';
            let current = 0;
            const duration = 1200;
            const stepTime = duration / target;
            const timer = setInterval(() => {
              current++;
              el.textContent = current + suffix;
              if (current >= target) clearInterval(timer);
            }, Math.max(stepTime, 16));
          }
          specObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  specValues.forEach(el => specObserver.observe(el));

});
