// assets/js/navbar.js
import { qs, qsa } from './utils.js';

function closeOtherDropdowns(current) {
  qsa('.nav .dropdown.open').forEach(d => { if (d !== current) d.classList.remove('open'); });
}

// Focusable elements selector for focus-trap
const FOCUSABLE = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export default function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.querySelector('.nav');
  const mobileNav = document.querySelector('.mobile-nav');
  const dropdowns = document.querySelectorAll('.dropdown');
  const ESC = 'Escape';

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    hamburger.classList.toggle('is-open', !expanded);
    mobileNav.classList.toggle('open', !expanded);
    mobileNav.setAttribute('aria-hidden', expanded ? 'true' : 'false');
    document.body.style.overflow = !expanded ? 'hidden' : '';
    if (!expanded) mobileNav.querySelector('a').focus();
  });

  // Mobile dropdown toggle
  mobileNav.addEventListener('click', (e) => {
    const dropdownToggle = e.target.closest('.dropdown > a');
    if (dropdownToggle) {
      e.preventDefault();
      const parent = dropdownToggle.closest('.dropdown');
      // Only one dropdown open at a time
      mobileNav.querySelectorAll('.dropdown').forEach(d => {
        if (d !== parent) {
          d.classList.remove('open');
          const a = d.querySelector('a');
          a && a.setAttribute('aria-expanded', 'false');
          a && a.classList.remove('active');
        }
      });
      parent.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', parent.classList.contains('open'));
      dropdownToggle.classList.toggle('active', parent.classList.contains('open'));
      return;
    }
    // Close mobile nav on normal link click (not dropdown)
    if (e.target.matches('a') && !e.target.closest('.dropdown')) {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('is-open');
      document.body.style.overflow = '';
      // Allow navigation to proceed
    }
  });

  // Desktop dropdowns: hover/focus open, blur/leave close
  dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    dropdown.addEventListener('mouseenter', () => {
      dropdowns.forEach(d => d !== dropdown && d.classList.remove('open'));
      dropdown.classList.add('open');
      link.classList.add('active');
      link.setAttribute('aria-expanded', 'true');
    });
    dropdown.addEventListener('mouseleave', () => {
      dropdown.classList.remove('open');
      link.classList.remove('active');
      link.setAttribute('aria-expanded', 'false');
    });
    link.addEventListener('focus', () => {
      dropdown.classList.add('open');
      link.classList.add('active');
      link.setAttribute('aria-expanded', 'true');
    });
    link.addEventListener('blur', () => {
      dropdown.classList.remove('open');
      link.classList.remove('active');
      link.setAttribute('aria-expanded', 'false');
    });
    // Keyboard accessibility
    link.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle('open');
        link.classList.toggle('active', isOpen);
        link.setAttribute('aria-expanded', isOpen);
      }
    });
  });
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  const overlay = document.getElementById("mobile-nav-overlay");
  const closeBtn = document.getElementById("close-mobile-nav");
  const dropdowns = document.querySelectorAll(".dropdown");

  /* ========= Mobile Nav ========= */
  function openMenu() {
    mobileNav.classList.add("open");
    overlay.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    mobileNav.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    hamburger.classList.add("is-open");
  }

  function closeMenu() {
    mobileNav.classList.remove("open");
    overlay.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    hamburger.classList.remove("is-open");
    // Close all mobile dropdowns
    document.querySelectorAll(".mobile-nav .dropdown").forEach(d => d.classList.remove("open"));
  }

  if (hamburger && mobileNav && overlay && closeBtn) {
    hamburger.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
  }

  /* ========= Mobile Dropdown Toggle ========= */
  document.querySelectorAll(".mobile-nav .dropdown > a").forEach(trigger => {
    trigger.addEventListener("click", e => {
      e.preventDefault();
      const parent = trigger.parentElement;
      const isOpen = parent.classList.contains("open");

      // Close all first
      document.querySelectorAll(".mobile-nav .dropdown").forEach(d => d.classList.remove("open"));

      if (!isOpen) parent.classList.add("open");
    });
  });

  /* ========= Desktop Dropdown Toggle ========= */
  document.querySelectorAll(".nav .dropdown > a").forEach(trigger => {
    trigger.addEventListener("click", e => {
      e.preventDefault();
      const parent = trigger.parentElement;
      const isOpen = parent.classList.contains("open");

      // Close all first
      dropdowns.forEach(d => {
        d.classList.remove("open");
        const link = d.querySelector("a");
        if (link) {
          link.classList.remove("active");
          link.setAttribute("aria-expanded", "false");
        }
      });

      if (!isOpen) {
        parent.classList.add("open");
        trigger.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
      }
    });

    // Keyboard support
    trigger.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger.click();
      }
    });
  });

  /* ========= Desktop: Close dropdown when submenu clicked ========= */
  document.querySelectorAll(".nav .dropdown-menu a").forEach(menuLink => {
    menuLink.addEventListener("click", () => {
      dropdowns.forEach(d => {
        d.classList.remove("open");
        const link = d.querySelector("a");
        if (link) {
          link.classList.remove("active");
          link.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  /* ========= Global Close (outside click + Escape) ========= */
  document.addEventListener("click", e => {
    if (!e.target.closest(".dropdown") && !e.target.closest("#mobile-nav") && !e.target.closest("#hamburger")) {
      dropdowns.forEach(d => {
        d.classList.remove("open");
        const link = d.querySelector("a");
        if (link) {
          link.classList.remove("active");
          link.setAttribute("aria-expanded", "false");
        }
      });
      closeMenu();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      dropdowns.forEach(d => {
        d.classList.remove("open");
        const link = d.querySelector("a");
        if (link) {
          link.classList.remove("active");
          link.setAttribute("aria-expanded", "false");
        }
      });
      closeMenu();
    }
  });

  /* ========= Mobile: Close menu when submenu clicked ========= */
  document.querySelectorAll(".mobile-nav .dropdown-menu a").forEach(menuLink => {
    menuLink.addEventListener("click", closeMenu);
  });
});
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.mobile-nav .dropdown > a').forEach(function(dropLink) {
    dropLink.addEventListener('click', function(e) {
      e.preventDefault();
      const parent = dropLink.parentElement;
      const isOpen = parent.classList.contains('open');
      document.querySelectorAll('.mobile-nav .dropdown').forEach(function(d) {
        d.classList.remove('open');
      });
      if (!isOpen) {
        parent.classList.add('open');
      }
    });
  });
});
}

