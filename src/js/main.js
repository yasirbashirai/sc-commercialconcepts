/* SC Commercial Concepts — main.js
 * Mobile menu, form handling, and basic UX enhancements.
 */

(function () {
  'use strict';

  // ---------- Set current year in footer ----------
  document.querySelectorAll('#year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---------- Mobile menu toggle ----------
  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu when a nav link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Header shadow on scroll ----------
  var header = document.querySelector('header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 10) {
        header.classList.add('shadow-md');
      } else {
        header.classList.remove('shadow-md');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------- Simple validators ----------
  function showFieldError(input, message) {
    input.classList.add('border-red-500');
    input.classList.remove('border-gray-200');
    var existing = input.parentNode.querySelector('.field-error');
    if (!existing) {
      var err = document.createElement('p');
      err.className = 'field-error text-xs text-red-600 mt-1';
      err.textContent = message;
      input.parentNode.appendChild(err);
    }
  }
  function clearFieldError(input) {
    input.classList.remove('border-red-500');
    var existing = input.parentNode.querySelector('.field-error');
    if (existing) existing.remove();
  }
  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  // ---------- Contact form ----------
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['name', 'business', 'phone', 'email', 'message'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        clearFieldError(el);
        if (!el.value.trim()) {
          showFieldError(el, 'This field is required');
          ok = false;
        } else if (id === 'email' && !isEmail(el.value)) {
          showFieldError(el, 'Please enter a valid email');
          ok = false;
        }
      });
      if (!ok) return;

      // In a real deployment, POST to a backend / Formspree / Netlify forms here.
      var success = document.getElementById('form-success');
      if (success) {
        success.classList.remove('hidden');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      contactForm.reset();
    });
  }

  // ---------- Quote form ----------
  var quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['full-name', 'q-email', 'q-phone', 'company'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        clearFieldError(el);
        if (!el.value.trim()) {
          showFieldError(el, 'This field is required');
          ok = false;
        } else if (id === 'q-email' && !isEmail(el.value)) {
          showFieldError(el, 'Please enter a valid email');
          ok = false;
        }
      });
      var consent = document.getElementById('consent');
      if (consent && !consent.checked) {
        ok = false;
        consent.parentNode.classList.add('ring-2', 'ring-red-400');
        setTimeout(function () {
          consent.parentNode.classList.remove('ring-2', 'ring-red-400');
        }, 2500);
      }
      if (!ok) return;

      var success = document.getElementById('quote-success');
      if (success) {
        success.classList.remove('hidden');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      quoteForm.reset();
    });
  }

  // ---------- Reveal-on-scroll ----------
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-up');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.service-card, section h2').forEach(function (el) {
      io.observe(el);
    });
  }

})();
