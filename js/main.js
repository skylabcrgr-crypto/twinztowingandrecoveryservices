/* Twinz Towing & Recovery — minimal vanilla JS */

// Set footer copyright year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle');
const nav    = document.getElementById('site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  // Close nav when a link is clicked (single-page smooth scroll)
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Simple contact form feedback (replace with server-side handling)
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const phone   = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!name || !phone || !message) {
      note.style.color = '#c1121f';
      note.textContent = 'Please fill in all fields.';
      return;
    }

    // Simulate sending (wire up to a real backend / Formspree / etc.)
    form.querySelectorAll('input, textarea, button').forEach(el => el.disabled = true);
    note.style.color = '#2a9d4a';
    note.textContent = 'Message sent! We\'ll be in touch shortly.';
  });
}
