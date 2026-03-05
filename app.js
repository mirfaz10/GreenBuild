(function () {
  'use strict';

  // Year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open');
      document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // Smooth scroll for anchor links (respect letterbox)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Scroll reveal
  var observerOptions = { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.1 };
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, observerOptions);

  document.querySelectorAll('.section-head, .about-grid, .about-card, .about-text, .products-grid, .product-card, .projects-grid, .project-card, .contact-grid, .buy-content').forEach(function (el) {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Contact form → send via WhatsApp
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var btn = form.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Opening WhatsApp…';

      var name = (form.elements['name'] && form.elements['name'].value || '').trim();
      var email = (form.elements['email'] && form.elements['email'].value || '').trim();
      var phone = (form.elements['phone'] && form.elements['phone'].value || '').trim();
      var message = (form.elements['message'] && form.elements['message'].value || '').trim();

      var composedMessage =
        'New enquiry from Green Build website:' + '\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + phone + '\n' +
        'Message: ' + message;

      // WhatsApp business number (without + sign)
      var whatsappNumber = '966546586241';
      var waUrl = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(composedMessage);

      // Open WhatsApp (mobile app or WhatsApp Web)
      window.open(waUrl, '_blank');

      form.reset();

      setTimeout(function () {
        btn.disabled = false;
        btn.textContent = originalText;
      }, 2000);
    });
  }

  // Header background on scroll
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.background = window.scrollY > 60
        ? 'rgba(5, 46, 22, 0.95)'
        : 'rgba(5, 46, 22, 0.85)';
    });
  }
})();
