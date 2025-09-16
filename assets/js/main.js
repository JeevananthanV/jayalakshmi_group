// About Team Unique slide-up animation
document.addEventListener('DOMContentLoaded', function () {
  var teamMembers = document.querySelectorAll('.about-team-unique .team-member');
  function animateOnScroll(elements, className = 'slide-up', stagger = 0) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry, idx) {
          if (entry.isIntersecting) {
            if (stagger > 0) {
              setTimeout(() => entry.target.classList.add(className), idx * stagger);
            } else {
              entry.target.classList.add(className);
            }
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el, idx) {
        if (stagger > 0) {
          setTimeout(() => el.classList.add(className), idx * stagger);
        } else {
          el.classList.add(className);
        }
      });
    }
  }
  animateOnScroll(teamMembers, 'slide-up', 120);
});
// About Page Unique Sections scroll-triggered animation
document.addEventListener('DOMContentLoaded', function () {
  var sections = document.querySelectorAll('.about-hero-unique, .about-content-unique, .about-mission-unique, .about-vision-unique, .about-values-unique, .about-team-unique, .about-csr-unique, .about-faq-unique');
  var cards = document.querySelectorAll('.about-values-unique .values-list li, .about-team-unique .team-member, .about-faq-unique .faq-item');
  function animateOnScroll(elements, className = 'visible', stagger = 0) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry, idx) {
          if (entry.isIntersecting) {
            if (stagger > 0) {
              setTimeout(() => entry.target.classList.add(className), idx * stagger);
            } else {
              entry.target.classList.add(className);
            }
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el, idx) {
        if (stagger > 0) {
          setTimeout(() => el.classList.add(className), idx * stagger);
        } else {
          el.classList.add(className);
        }
      });
    }
  }
  animateOnScroll(sections);
  animateOnScroll(cards, 'visible', 120);
});
// XML & HTML Services page scroll-triggered animation
document.addEventListener('DOMContentLoaded', function () {
  var hero = document.querySelector('.xmlhtml-hero');
  var featureCards = document.querySelectorAll('.xmlhtml-feature-card');
  function animateOnScroll(elements, className = 'visible', stagger = 0) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry, idx) {
          if (entry.isIntersecting) {
            if (stagger > 0) {
              setTimeout(() => entry.target.classList.add(className), idx * stagger);
            } else {
              entry.target.classList.add(className);
            }
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el, idx) {
        if (stagger > 0) {
          setTimeout(() => el.classList.add(className), idx * stagger);
        } else {
          el.classList.add(className);
        }
      });
    }
  }
  if (hero) animateOnScroll([hero]);
  animateOnScroll(featureCards, 'visible', 120);
});
// Voice Process page scroll-triggered animation
document.addEventListener('DOMContentLoaded', function () {
  var hero = document.querySelector('.voice-hero');
  var sections = document.querySelectorAll('.voice-section');
  var featureCards = document.querySelectorAll('.voice-feature-card');
  function animateOnScroll(elements, className = 'animated', stagger = 0) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry, idx) {
          if (entry.isIntersecting) {
            if (stagger > 0) {
              setTimeout(() => entry.target.classList.add(className), idx * stagger);
            } else {
              entry.target.classList.add(className);
            }
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el, idx) {
        if (stagger > 0) {
          setTimeout(() => el.classList.add(className), idx * stagger);
        } else {
          el.classList.add(className);
        }
      });
    }
  }
  if (hero) animateOnScroll([hero]);
  animateOnScroll(sections);
  animateOnScroll(featureCards);
});
// Non-Voice Process page scroll-triggered animation
document.addEventListener('DOMContentLoaded', function () {
  var hero = document.querySelector('.nonvoice-hero');
  var aboutSections = document.querySelectorAll('.content-section');
  var nonvoiceSection = document.querySelector('.nonvoice-section');
  var featureCards = document.querySelectorAll('.nonvoice-feature-card');
  var checkListItems = document.querySelectorAll('.check-list li');
  function animateOnScroll(elements, className = 'animated', stagger = 0) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry, idx) {
          if (entry.isIntersecting) {
            if (stagger > 0) {
              setTimeout(() => entry.target.classList.add(className), idx * stagger);
            } else {
              entry.target.classList.add(className);
            }
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el, idx) {
        if (stagger > 0) {
          setTimeout(() => el.classList.add(className), idx * stagger);
        } else {
          el.classList.add(className);
        }
      });
    }
  }
  if (hero) animateOnScroll([hero]);
  animateOnScroll(aboutSections);
  if (nonvoiceSection) animateOnScroll([nonvoiceSection]);
  animateOnScroll(featureCards);
  animateOnScroll(checkListItems, 'animated', 120);
});
// Accessibility Services page scroll-triggered animation
document.addEventListener('DOMContentLoaded', function () {
  var accCards = document.querySelectorAll('.accessibility-feature-card');
  var benefits = document.querySelectorAll('.benefit');
  function animateOnScroll(elements) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el) { el.classList.add('visible'); });
    }
  }
  animateOnScroll(accCards);
  animateOnScroll(benefits);
});
// About Team slide-up animation
document.addEventListener('DOMContentLoaded', function () {
  var aboutTeam = document.querySelector('.about__team');
  if (aboutTeam) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            aboutTeam.classList.add('slide-up');
            obs.unobserve(aboutTeam);
          }
        });
      }, { threshold: 0.2 });
      observer.observe(aboutTeam);
    } else {
      aboutTeam.classList.add('slide-up');
    }
  }
});
// Design page scroll-triggered animation
document.addEventListener('DOMContentLoaded', function () {
  var designCards = document.querySelectorAll('.design-feature-card');
  var steps = document.querySelectorAll('.step');
  var cta = document.querySelector('.cta');
  function animateOnScroll(elements) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      elements.forEach(function (el) { observer.observe(el); });
    } else {
      elements.forEach(function (el) { el.classList.add('visible'); });
    }
  }
  animateOnScroll(designCards);
  animateOnScroll(steps);
  if (cta) animateOnScroll([cta]);
});
// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.faq-item__question').forEach(btn => {
    btn.addEventListener('click', function() {
      const item = btn.closest('.faq-item');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // Close all
      document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        faq.querySelector('.faq-item__icon').textContent = '+';
      });
      // Open if not already open
      if (!expanded) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.faq-item__icon').textContent = '–';
      }
    });
  });
});
// Hamburger menu for mobile nav
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
   const mobileNav = document.getElementById('mobile-nav');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  const closeMobileNav = document.getElementById('close-mobile-nav');

  function openMobileNav() {
    mobileNav.classList.add('open');
    mobileNavOverlay.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    mobileNavOverlay.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    closeMobileNav.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    mobileNav.classList.remove('open');
    mobileNavOverlay.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNavOverlay.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMobileNav);
  closeMobileNav.addEventListener('click', closeNav);
  mobileNavOverlay.addEventListener('click', closeNav);

  document.addEventListener('keydown', (e) => {
    if (mobileNav.classList.contains('open') && (e.key === 'Escape' || e.key === 'Esc')) {
      closeNav();
    }
  });

  // Trap focus inside mobile nav when open
  mobileNav.addEventListener('keydown', (e) => {
    if (!mobileNav.classList.contains('open')) return;
    const focusable = mobileNav.querySelectorAll('a, button');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
});
// Reveal animation for .reveal[data-reveal] elements
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal[data-reveal]');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40) {
      el.classList.add('visible');
    }
  });
}
document.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);
});
// main.js
// Entry point: import modules and initialize site interactions

import initNavbar from './navbar.js';
import initScroll from './scroll.js';
import bindContactForm from './form.js';
import initAnimations from './animations.js';
// modal and utils are exported for on-demand usage
export { createModal } from './modal.js';
export * from './utils.js';

function ready(fn){
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

ready(() => {
  initNavbar();
  initScroll();
  bindContactForm();
  initAnimations();
});

export default {};
// assets/js/main.js
// Removed scroll-to-top logic
// Scroll-triggered animation for career sections
document.addEventListener('DOMContentLoaded', function () {
  // Hero fade-in
  const hero = document.querySelector('.career-hero__container');
  if (hero) {
    hero.style.opacity = 0;
    hero.style.transform = 'translateY(40px)';
    setTimeout(() => {
      hero.style.transition = 'opacity 0.7s, transform 0.7s';
      hero.style.opacity = 1;
      hero.style.transform = 'none';
    }, 200);
  }

  // IntersectionObserver for cards and form
  const observer = new window.IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.career-benefits__card, .career-openings__item, .career-apply').forEach((el) => {
    observer.observe(el);
  });
});
// Fade-in hero on load
document.addEventListener('DOMContentLoaded', function () {
  var hero = document.querySelector('.webdev-hero-modern');
  if (hero) {
    setTimeout(() => hero.classList.add('visible'), 100);
  }

  // IntersectionObserver for feature cards
  var cards = document.querySelectorAll('.webdev-feature-card-modern');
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
  } else {
    // Fallback: show all
    cards.forEach(function (card) { card.classList.add('visible'); });
  }
});
document.addEventListener('DOMContentLoaded', function () {
  // Mobile dropdown toggle
  document.querySelectorAll('.mobile-nav .dropdown > a').forEach(function(dropLink) {
    dropLink.addEventListener('click', function(e) {
      e.preventDefault();
      const parent = dropLink.parentElement;
      parent.classList.toggle('open');
      // Close other dropdowns if needed
      document.querySelectorAll('.mobile-nav .dropdown').forEach(function(other) {
        if (other !== parent) other.classList.remove('open');
      });
    });
  });

  // Ensure dropdown closes when a link is clicked
  document.querySelectorAll('.mobile-nav .dropdown-menu a').forEach(function(menuLink) {
    menuLink.addEventListener('click', function() {
      document.querySelectorAll('.mobile-nav .dropdown').forEach(function(drop) {
        drop.classList.remove('open');
      });
      // Navigation will proceed as normal
    });
  });
});
window.addEventListener('load', function() {
  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.classList.add('hide');
    setTimeout(() => loader.style.display = 'none', 500); // Remove from DOM after fade
  }
});