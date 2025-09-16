// animations.js
// Small animation utilities: hero fade-in, service card hover effects, counters

import { qsa } from './utils.js';

export function heroEntrance() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.classList.add('active');
}

export function serviceHover() {
  qsa('.service.card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('hover')); 
    card.addEventListener('mouseleave', () => card.classList.remove('hover'));
    card.addEventListener('focusin', () => card.classList.add('hover'));
    card.addEventListener('focusout', () => card.classList.remove('hover'));
  });
}

export function runCounters() {
  const counters = qsa('.counter');
  if (!counters.length) return;

  counters.forEach(el => {
    const target = parseInt(el.getAttribute('data-target') || '0', 10);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 120));

    function tick() {
      current += step;
      if (current >= target) { el.textContent = target; }
      else { el.textContent = current; requestAnimationFrame(tick); }
    }
    // Lazy-run when visible
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { requestAnimationFrame(tick); io.disconnect(); }
      });
    }, { threshold: 0.5 });
    io.observe(el);
  });
}

export default function initAnimations(){
  heroEntrance();
  serviceHover();
  runCounters();
}
