// form.js
// Contact form validation and input focus/blur states

import { qs, on, createEl } from './utils.js';

function showFieldError(field, msg) {
  let container = field.closest('.form-group') || field.parentElement;
  let err = container.querySelector('.field-error');
  if (!err) {
    err = createEl('div', { class: 'field-error' });
    err.setAttribute('role', 'alert');
    err.style.color = 'var(--accent)';
    container.appendChild(err);
  }
  err.textContent = msg;
  field.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
  let container = field.closest('.form-group') || field.parentElement;
  let err = container.querySelector('.field-error');
  if (err) err.remove();
  field.removeAttribute('aria-invalid');
}

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

function validatePhone(phone) {
  // simple international-ish phone validation (digits, spaces, +, -)
  if (!phone) return true;
  return /^[+()0-9\s-]{7,20}$/.test(phone.trim());
}

export function bindContactForm() {
  const form = qs('form#contactForm');
  if (!form) return;

  const inputs = Array.from(form.querySelectorAll('input, textarea, select'));

  inputs.forEach(input => {
    on(input, 'focus', () => input.classList.add('focus'));
    on(input, 'blur', () => input.classList.remove('focus'));
    on(input, 'input', () => clearFieldError(input));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = qs('#name');
    const email = qs('#email');
    const message = qs('#message');
  const phone = qs('#phone');
  const subject = qs('#subject');

    if (!name || !email || !message) return form.submit();

  if (!name.value.trim()) { showFieldError(name, 'Name is required'); valid = false; }
  if (!email.value.trim()) { showFieldError(email, 'Email is required'); valid = false; }
  else if (!validateEmail(email.value.trim())) { showFieldError(email, 'Enter a valid email'); valid = false; }
  if (!validatePhone(phone && phone.value)) { showFieldError(phone, 'Enter a valid phone number'); valid = false; }
  if (!message.value.trim()) { showFieldError(message, 'Message cannot be empty'); valid = false; }

    if (!valid) {
      const firstErr = form.querySelector('[aria-invalid="true"]');
      if (firstErr) {
        // smooth scroll to the first invalid field
        firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErr.focus();
      }
      return;
    }

    // Show inline success message (no network request here)
    const success = qs('#formSuccess');
    if (success) {
      success.hidden = false;
      // clear form fields
      inputs.forEach(i => { if (i.type !== 'submit') i.value = ''; });
      // announce and keep the success message visible briefly
      setTimeout(() => { success.hidden = true; }, 5000);
    }
    form.dispatchEvent(new CustomEvent('validated', { bubbles: true }));
  });
}

export default bindContactForm;
