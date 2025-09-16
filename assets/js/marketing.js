// Fade-in hero on load and scroll-triggered animation for cards/cta
document.addEventListener('DOMContentLoaded', function () {
  // Hero fade-in
  var hero = document.querySelector('.marketing-hero');
  if (hero) setTimeout(() => hero.classList.add('visible'), 100);

  // IntersectionObserver for feature cards and cta
  var cards = document.querySelectorAll('.marketing-feature-card');
  var cta = document.querySelector('.cta');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    cards.forEach(function (card) { observer.observe(card); });
    if (cta) observer.observe(cta);
  } else {
    // Fallback: show all
    cards.forEach(function (card) { card.classList.add('visible'); });
    if (cta) cta.classList.add('visible');
  }
});