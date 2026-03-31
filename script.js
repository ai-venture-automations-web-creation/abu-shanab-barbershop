/* ===== Abu Shanab Barbershop - Main Script ===== */
(function () {
  'use strict';

  // --- DOM Elements ---
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  let overlay = null;

  // --- Create mobile overlay ---
  function createOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeMenu);
  }

  // --- Mobile Menu Toggle ---
  function openMenu() {
    hamburger.classList.add('active');
    navLinks.classList.add('active');
    if (overlay) overlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (navLinks.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // --- Sticky Navbar on Scroll ---
  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  // --- Scroll Animations (Intersection Observer) ---
  function initScrollAnimations() {
    var animatedElements = document.querySelectorAll('.fade-in, .slide-up');

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements
      animatedElements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    animatedElements.forEach(function (el, index) {
      // Stagger delay for grid items
      var parent = el.parentElement;
      if (
        parent &&
        (parent.classList.contains('services-grid') ||
          parent.classList.contains('gallery-grid') ||
          parent.classList.contains('testimonials-grid'))
      ) {
        var siblings = Array.from(parent.children);
        var i = siblings.indexOf(el);
        el.style.transitionDelay = i * 0.1 + 's';
      }
      observer.observe(el);
    });
  }

  // --- Smooth Scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Active Nav Link Highlight ---
  function highlightNav() {
    var sections = document.querySelectorAll('section[id], header[id]');
    var scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      var link = navLinks.querySelector('a[href="#' + id + '"]');

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.querySelectorAll('a').forEach(function (a) {
            a.style.opacity = '0.7';
          });
          link.style.opacity = '1';
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  // --- Initialize ---
  createOverlay();
  initScrollAnimations();
})();
