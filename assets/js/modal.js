// modal.js
// Accessible modal popup with basic show/hide and focus trapping

import { createEl, qs, trapFocus } from './utils.js';

export function createModal({ id = 'modal', title = '', content = '' } = {}) {
  const overlay = createEl('div', { class: 'modal-overlay', id: `${id}-overlay` });
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const dialog = createEl('div', { class: 'modal-dialog', id });
  const hdr = createEl('header', { class: 'modal-header' });
  const h = createEl('h2', { text: title });
  const btn = createEl('button', { class: 'modal-close', 'aria-label': 'Close' });
  btn.innerHTML = '✕';
  hdr.appendChild(h);
  hdr.appendChild(btn);

  const body = createEl('div', { class: 'modal-body' });
  if (typeof content === 'string') body.innerHTML = content; else body.appendChild(content);

  dialog.appendChild(hdr);
  dialog.appendChild(body);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  btn.addEventListener('click', close);

  let releaseTrap = () => {};
  function open() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    releaseTrap = trapFocus(dialog);
    dialog.querySelector('button, a, input, textarea, select')?.focus();
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    releaseTrap();
    dialog.remove();
    overlay.remove();
  }

  return { open, close, el: overlay };
}

export default createModal;
