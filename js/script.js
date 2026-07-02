/* =========================================================
   EduNova Academy — Shared Script
   Handles: mobile menu, FAQ accordion, scroll reveal,
   back-to-top button, contact form validation.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile Menu ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mobilePanel = document.querySelector('.mobile-panel');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  function closeMenu(){
    hamburger?.classList.remove('active');
    mobilePanel?.classList.remove('open');
    mobileOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  }
  function toggleMenu(){
    const isOpen = mobilePanel?.classList.contains('open');
    hamburger?.classList.toggle('active', !isOpen);
    mobilePanel?.classList.toggle('open', !isOpen);
    mobileOverlay?.classList.toggle('open', !isOpen);
    document.body.style.overflow = isOpen ? '' : 'hidden';
  }
  hamburger?.addEventListener('click', toggleMenu);
  mobileOverlay?.addEventListener('click', closeMenu);
  document.querySelectorAll('.mobile-panel a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Back to Top ---------- */
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 420) backToTop?.classList.add('show');
    else backToTop?.classList.remove('show');
  });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Smooth Scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.offsetTop - 90, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    question?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Scroll Reveal for Animated Cards ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  /* ---------- Contact Form Validation ---------- */
  const form = document.querySelector('#registrationForm');
  if (form) {
    const successBox = document.querySelector('.form-success');

    const showError = (fieldId, message) => {
      const group = document.querySelector(`#${fieldId}`).closest('.form-group');
      const errorEl = group.querySelector('.error-msg');
      group.classList.add('invalid');
      errorEl.textContent = message;
    };
    const clearError = (fieldId) => {
      const group = document.querySelector(`#${fieldId}`).closest('.form-group');
      const errorEl = group.querySelector('.error-msg');
      group.classList.remove('invalid');
      errorEl.textContent = '';
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const phone = form.querySelector('#phone');
      const course = form.querySelector('#course');
      const message = form.querySelector('#message');

      // Name validation
      if (!name.value.trim()) {
        showError('name', 'Please enter your full name.');
        valid = false;
      } else {
        clearError('name');
      }

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError('email', 'Email address is required.');
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        showError('email', 'Please enter a valid email address.');
        valid = false;
      } else {
        clearError('email');
      }

      // Phone validation — digits only, 10 digits
      const phonePattern = /^[0-9]{10}$/;
      if (!phone.value.trim()) {
        showError('phone', 'Phone number is required.');
        valid = false;
      } else if (!phonePattern.test(phone.value.trim())) {
        showError('phone', 'Phone must contain exactly 10 digits, numbers only.');
        valid = false;
      } else {
        clearError('phone');
      }

      // Course validation
      if (!course.value) {
        showError('course', 'Please select a course.');
        valid = false;
      } else {
        clearError('course');
      }

      // Message validation
      if (!message.value.trim()) {
        showError('message', 'Please tell us a little about your goals.');
        valid = false;
      } else {
        clearError('message');
      }

      if (valid) {
        successBox.classList.add('show');
        successBox.textContent = `Thanks, ${name.value.trim()}! Your registration was received — our team will call you soon.`;
        form.reset();
        setTimeout(() => successBox.classList.remove('show'), 6000);
      } else {
        successBox.classList.remove('show');
      }
    });

    // Live phone-number filter — numbers only
    const phoneInput = form.querySelector('#phone');
    phoneInput?.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '').slice(0, 10);
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) header?.style.setProperty('box-shadow', '0 6px 24px rgba(15,10,31,0.06)');
    else header?.style.setProperty('box-shadow', 'none');
  });

});
