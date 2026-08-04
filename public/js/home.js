/* ═══════════════════════════════════════════════════════════
   KisanMitra - Home Page JavaScript
   Product showcase for landing page
   ═══════════════════════════════════════════════════════════ */

// ─── PRODUCT DATA ───
const featuredProducts = [
  {
    name: "Organic Basmati Rice",
    price: "₹120/kg",
    farmer: "Rajesh Kumar",
    location: "Punjab",
    badge: "Organic",
    emoji: "🌾"
  },
  {
    name: "Fresh Alphonso Mangoes",
    price: "₹350/dozen",
    farmer: "Sunita Patil",
    location: "Ratnagiri",
    badge: "Seasonal",
    emoji: "🥭"
  },
  {
    name: "Farm Fresh Tomatoes",
    price: "₹40/kg",
    farmer: "Mohan Yadav",
    location: "Karnataka",
    badge: "Fresh",
    emoji: "🍅"
  },
  {
    name: "A2 Desi Cow Milk",
    price: "₹80/litre",
    farmer: "Lakshmi Devi",
    location: "Gujarat",
    badge: "Premium",
    emoji: "🥛"
  },
  {
    name: "Cold-Pressed Groundnut Oil",
    price: "₹250/litre",
    farmer: "Arun Naik",
    location: "Tamil Nadu",
    badge: "Artisanal",
    emoji: "🫒"
  },
  {
    name: "Organic Turmeric Powder",
    price: "₹180/kg",
    farmer: "Priya Sharma",
    location: "Kerala",
    badge: "Organic",
    emoji: "✨"
  }
];

// ─── RENDER PRODUCTS ───
function renderFeaturedProducts() {
  const productsGrid = document.getElementById('products-grid');
  
  if (!productsGrid) return;

  productsGrid.innerHTML = featuredProducts.map((product, index) => `
    <div class="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden hover-lift shadow-sm hover:shadow-xl transition-all duration-500 reveal-hidden" data-delay="${index * 100}">
      <div class="h-48 bg-gradient-to-br from-kisan-100 to-earth-100 flex items-center justify-center relative overflow-hidden">
        <span class="text-6xl group-hover:scale-110 transition-transform duration-500">${product.emoji}</span>
        <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs font-semibold text-kisan-700 border border-kisan-200">
          ${product.badge}
        </span>
      </div>
      <div class="p-6">
        <h3 class="font-bold text-gray-900 text-lg mb-1">${product.name}</h3>
        <p class="text-sm text-gray-500 mb-3">by ${product.farmer} • ${product.location}</p>
        <div class="flex items-center justify-between">
          <span class="text-2xl font-bold text-kisan-600">${product.price}</span>
          <a href="contact.html" class="px-4 py-2 rounded-xl bg-kisan-50 text-kisan-700 font-semibold text-sm hover:bg-kisan-100 transition-colors">
            Buy Now
          </a>
        </div>
      </div>
    </div>
  `).join('');

  // Re-initialize scroll reveal for new elements
  initProductReveal();
}

// ─── PRODUCT REVEAL ANIMATION ───
function initProductReveal() {
  const products = document.querySelectorAll('#products-grid .reveal-hidden');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('reveal-visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  products.forEach(product => observer.observe(product));
}

// ─── COUNTER ANIMATION ───
function animateCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.counter);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString('en-IN');
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString('en-IN');
      }
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        updateCounter();
        observer.disconnect();
      }
    });

    observer.observe(counter);
  });
}

// ─── INITIALIZE ───
document.addEventListener('DOMContentLoaded', function() {
  renderFeaturedProducts();
  animateCounters();
});
