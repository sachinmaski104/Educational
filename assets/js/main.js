document.addEventListener('DOMContentLoaded', function() {
  var header = document.querySelector('.site-header');
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navLinks = document.querySelectorAll('.nav-links a');

  if (navToggle && header) {
    navToggle.addEventListener('click', function() {
      var isOpen = header.getAttribute('data-open') === 'true';
      header.setAttribute('data-open', String(!isOpen));
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  var current = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(function(link) {
    var href = link.getAttribute('href');
    if ((href === 'index.html' && (current === '' || current === 'index.html')) || href === current) {
      link.setAttribute('aria-current', 'page');
    }
    link.addEventListener('click', function() {
      if (header) header.setAttribute('data-open', 'false');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      var formData = new FormData(form);
      var name = String(formData.get('name') || '').trim();
      var email = String(formData.get('email') || '').trim();
      var message = String(formData.get('message') || '').trim();

      var errors = [];
      if (!name) errors.push('Please enter your full name.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
      if (!message) errors.push('Please enter your message.');

      if (errors.length) {
        if (status) { status.textContent = errors[0]; status.className = 'status error'; status.setAttribute('role', 'alert'); }
        return;
      }

      if (status) { status.textContent = 'Sending...'; status.className = 'status'; status.removeAttribute('role'); }

      setTimeout(function() {
        if (status) { status.textContent = 'Thank you! We have received your message and will respond within 1-2 business days.'; status.className = 'status success'; status.setAttribute('role', 'status'); }
        form.reset();
      }, 1000);
    });
  }
});