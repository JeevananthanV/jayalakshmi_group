/* ================================
   Jayalakshmi Group - script.js
   Modern Interactions & Animations
   ================================ */

// ---------- NAVBAR SCROLL EFFECT ----------
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ---------- MOBILE MENU TOGGLE ----------
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });
}

// ---------- SMOOTH SCROLL ----------
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ---------- SCROLL REVEAL EFFECT ----------
const revealElements = document.querySelectorAll(".reveal");
const revealOnScroll = () => {
  for (let i = 0; i < revealElements.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = revealElements[i].getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      revealElements[i].classList.add("active");
    } else {
      revealElements[i].classList.remove("active");
    }
  }
};
window.addEventListener("scroll", revealOnScroll);

// ---------- COUNTER ANIMATION ----------
const counters = document.querySelectorAll(".counter");
const speed = 200; // lower = faster

counters.forEach(counter => {
  const animate = () => {
    const value = +counter.getAttribute("data-target");
    const data = +counter.innerText;
    const increment = value / speed;

    if (data < value) {
      counter.innerText = Math.ceil(data + increment);
      setTimeout(animate, 20);
    } else {
      counter.innerText = value;
    }
  };
  animate();
});

// document.body.appendChild(scrollBtn);

// ---------- FORM VALIDATION ----------
const contactForm = document.querySelector("form#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let message = document.querySelector("#message").value.trim();
    let error = "";

    if (name === "") error += "Name is required.\n";
    if (email === "") {
      error += "Email is required.\n";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      error += "Enter a valid email.\n";
    }
    if (message === "") error += "Message cannot be empty.\n";

    if (error !== "") {
      alert(error);
    } else {
      alert("Thank you for contacting us, " + name + "!");
      contactForm.reset();
    }
  });
}

// ---------- RIPPLE EFFECT ON BUTTONS ----------
document.querySelectorAll("button, .btn").forEach(btn => {
  btn.addEventListener("click", function (e) {
    let ripple = document.createElement("span");
    ripple.classList.add("ripple");
    this.appendChild(ripple);

    let x = e.clientX - e.target.getBoundingClientRect().left;
    let y = e.clientY - e.target.getBoundingClientRect().top;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ---------- PAGE LOAD FADE-IN ----------
window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});

// ---------- INTERSECTION OBSERVER (Zoom-in Cards) ----------
const zoomElements = document.querySelectorAll(".zoom-in");

if ("IntersectionObserver" in window) {
  let observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  });

  zoomElements.forEach(el => observer.observe(el));
}

// ---------- TYPEWRITER EFFECT ----------
function typeWriter(element, text, speed) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

const typingElement = document.querySelector(".typewriter");
if (typingElement) {
  typeWriter(typingElement, typingElement.getAttribute("data-text"), 100);
}

// document.body.appendChild(darkToggle);

// ---------- PARALLAX EFFECT ----------
window.addEventListener("scroll", function () {
  document.querySelectorAll(".parallax").forEach(el => {
    let speed = el.getAttribute("data-speed");
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
});

// ---------- IMAGE HOVER TILT ----------
document.querySelectorAll(".tilt").forEach(img => {
  img.addEventListener("mousemove", (e) => {
    const { width, height, left, top } = img.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = ((y / height) - 0.5) * 20;
    const rotateY = ((x / width) - 0.5) * -20;
    img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  img.addEventListener("mouseleave", () => {
    img.style.transform = "rotateX(0) rotateY(0)";
  });
});


// ---------- HEADER NAV DROPDOWN FUNCTIONALITY ----------

document.addEventListener('DOMContentLoaded', function () {
  var dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(function(dropdown) {
    var trigger = dropdown.querySelector('a');
    var menu = dropdown.querySelector('.dropdown-menu');
    if (trigger && menu) {
      // Click to toggle
      trigger.addEventListener('click', function(e) {
        e.preventDefault();
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', !expanded);
        menu.classList.toggle('open');
      });
      // Hover to open
      dropdown.addEventListener('mouseenter', function() {
        trigger.setAttribute('aria-expanded', 'true');
        menu.classList.add('open');
      });
      dropdown.addEventListener('mouseleave', function() {
        trigger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('open');
      });
      // Prevent closing when clicking inside menu
      menu.addEventListener('click', function(e) {
        e.stopPropagation();
      });
    }
  });
  // Close all dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    dropdowns.forEach(function(dropdown) {
      var trigger = dropdown.querySelector('a');
      var menu = dropdown.querySelector('.dropdown-menu');
      if (trigger && menu && !dropdown.contains(e.target)) {
        trigger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('open');
      }
    });
  });
});

