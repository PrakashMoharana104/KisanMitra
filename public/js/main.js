/* ═══════════════════════════════════════════════════════════
   KisanMitra - Main JavaScript
   Farmer-to-Buyer Marketplace | Design Thinking Project CUTM1021
   ═══════════════════════════════════════════════════════════ */

// ─── DOM READY ───
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initFAQ();
});

// ─── NAVBAR SCROLL EFFECT ───
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const logoText = document.getElementById('logo-text');
  const navLinks = document.querySelectorAll('.nav-link');
  const loginBtn = document.getElementById('login-btn');
  const bars = document.querySelectorAll('.hamburger-bar');

  if (!navbar) return;

  function updateNavbar() {
    const isScrolled = window.scrollY > 20;

    if (isScrolled) {
      navbar.classList.add('bg-white/80', 'backdrop-blur-xl', 'shadow-lg', 'shadow-kisan-900/5', 'border-b', 'border-kisan-100');
      navbar.classList.remove('bg-transparent');
      
      if (logoText) {
        logoText.classList.remove('text-white');
        logoText.classList.add('text-kisan-800');
      }

      navLinks.forEach(link => {
        link.classList.remove('text-white/90', 'text-white', 'hover:text-white');
        link.classList.add('text-gray-700', 'hover:text-kisan-700');
      });

      if (loginBtn) {
        loginBtn.classList.remove('text-white', 'hover:bg-white/10');
        loginBtn.classList.add('text-kisan-700', 'hover:bg-kisan-50');
      }

      bars.forEach(bar => {
        bar.classList.remove('bg-white');
        bar.classList.add('bg-gray-800');
      });
    } else {
      navbar.classList.remove('bg-white/80', 'backdrop-blur-xl', 'shadow-lg', 'shadow-kisan-900/5', 'border-b', 'border-kisan-100');
      navbar.classList.add('bg-transparent');
      
      if (logoText) {
        logoText.classList.add('text-white');
        logoText.classList.remove('text-kisan-800');
      }

      navLinks.forEach(link => {
        link.classList.add('text-white/90', 'hover:text-white');
        link.classList.remove('text-gray-700', 'hover:text-kisan-700');
      });

      if (loginBtn) {
        loginBtn.classList.add('text-white', 'hover:bg-white/10');
        loginBtn.classList.remove('text-kisan-700', 'hover:bg-kisan-50');
      }

      bars.forEach(bar => {
        bar.classList.add('bg-white');
        bar.classList.remove('bg-gray-800');
      });
    }
  }

  window.addEventListener('scroll', updateNavbar);
  updateNavbar(); // Initial check
}

// ─── MOBILE MENU TOGGLE ───
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const bars = [
    document.getElementById('bar1'),
    document.getElementById('bar2'),
    document.getElementById('bar3')
  ];

  if (!mobileToggle || !mobileMenu) return;

  let isOpen = false;

  mobileToggle.addEventListener('click', function() {
    isOpen = !isOpen;

    if (isOpen) {
      mobileMenu.classList.remove('max-h-0', 'opacity-0');
      mobileMenu.classList.add('max-h-96', 'opacity-100');
      
      if (bars[0]) bars[0].classList.add('rotate-45', 'translate-y-2');
      if (bars[1]) bars[1].classList.add('opacity-0');
      if (bars[2]) bars[2].classList.add('-rotate-45', '-translate-y-2');
    } else {
      mobileMenu.classList.add('max-h-0', 'opacity-0');
      mobileMenu.classList.remove('max-h-96', 'opacity-100');
      
      if (bars[0]) bars[0].classList.remove('rotate-45', 'translate-y-2');
      if (bars[1]) bars[1].classList.remove('opacity-0');
      if (bars[2]) bars[2].classList.remove('-rotate-45', '-translate-y-2');
    }
  });

  // Close menu when clicking on a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
      isOpen = false;
      mobileMenu.classList.add('max-h-0', 'opacity-0');
      mobileMenu.classList.remove('max-h-96', 'opacity-100');
      
      if (bars[0]) bars[0].classList.remove('rotate-45', 'translate-y-2');
      if (bars[1]) bars[1].classList.remove('opacity-0');
      if (bars[2]) bars[2].classList.remove('-rotate-45', '-translate-y-2');
    });
  });
}

// ─── SCROLL REVEAL ANIMATION ───
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-hidden');

  if (revealElements.length === 0) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add staggered delay based on data attribute or index
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('reveal-visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

// ─── FAQ ACCORDION ───
function initFAQ() {
  const faqItems = document.querySelectorAll('details');

  faqItems.forEach(item => {
    item.addEventListener('toggle', function() {
      if (this.open) {
        // Close other open items
        faqItems.forEach(otherItem => {
          if (otherItem !== this && otherItem.open) {
            otherItem.open = false;
          }
        });
      }
    });
  });
}

// ─── SMOOTH SCROLL TO ANCHOR ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ─── UTILITY FUNCTIONS ───

// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for frequent events
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
  }).format(amount);
}

// Export utilities for use in other files
window.KisanMitra = {
  debounce,
  throttle,
  formatCurrency
};
