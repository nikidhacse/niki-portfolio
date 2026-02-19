/* ========================================================
   NIKIDHA — Ultra-Premium Portfolio | JavaScript
   ======================================================== */

(function () {
  'use strict';

  // ---- Page Loader ----
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      startHeroReveal();
    }, 1400);
  });

  // ---- Hero Reveal Sequence ----
  function startHeroReveal() {
    const heroItems = document.querySelectorAll('.hero .reveal-item');
    heroItems.forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), i * 140);
    });
  }

  // ---- Scroll Progress Bar ----
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }

  // ---- Nav Scroll Effect ----
  const nav = document.getElementById('nav');
  function updateNav() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // Throttled scroll handler
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgress();
        updateNav();
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ---- Mobile Menu Toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ---- Smooth Anchor Scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // ---- IntersectionObserver for Reveals ----
  const revealItems = document.querySelectorAll('.reveal-item:not(.hero .reveal-item)');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealItems.forEach(item => revealObserver.observe(item));

  // ---- Typing Effect ----
  const typingEl = document.getElementById('typingText');
  const phrases = [
    'Python',
    'Cybersecurity',
    'IoT Solutions',
    'Blockchain',
    'AI & Automation',
    'Web Development',
    'Git & GitHub'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimeout;

  function typeEffect() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typingEl.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      typingEl.textContent = current.substring(0, charIndex);
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    typingTimeout = setTimeout(typeEffect, speed);
  }

  // Start typing after loader
  setTimeout(typeEffect, 2200);

  // ---- Magnetic Hover Effect on Buttons ----
  const magneticBtns = document.querySelectorAll('.magnetic');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // ---- Parallax Effect on Hero ----
  function updateParallax() {
    const parallaxEl = document.querySelector('[data-parallax]');
    if (parallaxEl) {
      const scrollY = window.scrollY;
      const speed = 0.3;
      parallaxEl.style.transform = `translateY(${scrollY * speed}px)`;
    }
  }

  // ---- Contact Form ----
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.btn');
    submitBtn.classList.add('sent');

    // Reset after 3 seconds
    setTimeout(() => {
      submitBtn.classList.remove('sent');
      contactForm.reset();
    }, 3000);
  });

})();
