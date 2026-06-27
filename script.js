(function () {
  'use strict';

  // ===== DOM Elements =====
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const yearEl = document.getElementById('year');

  // ===== Footer Year =====
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===== Profile photo (shows initials if image missing) =====
  const profilePhoto = document.querySelector('.about__photo');
  const profileInitials = document.querySelector('.about__initials');

  if (profilePhoto) {
    profilePhoto.addEventListener('load', () => {
      profilePhoto.classList.add('loaded');
      profileInitials?.classList.add('hidden');
    });
    profilePhoto.addEventListener('error', () => {
      profilePhoto.classList.remove('loaded');
      profileInitials?.classList.remove('hidden');
    });
    if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
      profilePhoto.classList.add('loaded');
      profileInitials?.classList.add('hidden');
    }
  }

  // ===== Theme Toggle =====
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    if (next === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });

  // ===== Mobile Navigation =====
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // ===== Scroll: Nav Background & Active Link =====
  const sections = document.querySelectorAll('section[id], header[id]');
  const navAnchors = navLinks?.querySelectorAll('a') ?? [];

  function onScroll() {
    if (window.scrollY > 50) {
      nav?.classList.add('nav--scrolled');
    } else {
      nav?.classList.remove('nav--scrolled');
    }

    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach((anchor) => {
      anchor.classList.toggle('active', anchor.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===== Scroll Reveal Animations =====
  const revealElements = document.querySelectorAll(
    '.section__title, .about, .timeline__item, .skill-category, .skill-bar, .project-card, .education-card, .cert-card, .contact'
  );

  revealElements.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ===== Skill Bar Animation =====
  const skillBars = document.querySelectorAll('.skill-bar');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const level = entry.target.dataset.level;
          const fill = entry.target.querySelector('.skill-bar__fill');
          if (fill && level) {
            fill.style.width = `${level}%`;
          }
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));

  // ===== Contact Form =====
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in all fields.';
      formStatus.className = 'form-status error';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status error';
      return;
    }

    formStatus.textContent = 'Sending...';
    formStatus.className = 'form-status';

    setTimeout(() => {
      formStatus.textContent = `Thanks, ${name}! Your message has been received. I'll get back to you soon.`;
      formStatus.className = 'form-status success';
      contactForm.reset();
    }, 1000);
  });

  // ===== Smooth scroll for anchor links (fallback) =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
