// scroll.js
// Smooth scrolling, scroll-to-top button, and section reveal on scroll

import { qs, qsa, throttle, inViewport } from './utils.js';

export function smoothScroll() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', href);
  });
}

export function scrollTopButton() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top visually-hidden';
  btn.setAttribute('aria-label', 'Scroll to top');
  btn.innerHTML = '↑';
  document.body.appendChild(btn);

  function check() {
    if (window.scrollY > 360) btn.classList.remove('visually-hidden');
    else btn.classList.add('visually-hidden');
  }

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', throttle(check, 120));
  check();
}

export function revealOnScroll() {
  const els = qsa('.reveal');
  if (!els.length) return;

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
  } else {
    const handler = () => els.forEach(el => { if (inViewport(el, 100)) el.classList.add('active'); });
    window.addEventListener('scroll', throttle(handler, 150));
    handler();
  }
}

export default function initScroll() {
  smoothScroll();
  scrollTopButton();
  revealOnScroll();
}
