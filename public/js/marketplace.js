/* ═══════════════════════════════════════════════════════════
   KisanMitra - Marketplace JavaScript
   Product listing, filtering, and search functionality
   ═══════════════════════════════════════════════════════════ */

// ─── PRODUCT DATA ───
const products = [
  {
    id: 1,
    name: "Organic Basmati Rice",
    category: "Grains",
    price: 120,
    unit: "kg",
    farmer: "Rajesh Kumar",
    location: "Punjab",
    description: "Premium aged basmati rice, organically grown without pesticides.",
    isOrganic: true,
    emoji: "🌾",
    gradient: "from-amber-100 to-amber-50"
  },
  {
    id: 2,
    name: "Fresh Alphonso Mangoes",
    category: "Fruits",
    price: 350,
    unit: "dozen",
    farmer: "Sunita Patil",
    location: "Ratnagiri",
    description: "Hand-picked, naturally ripened Alphonso mangoes from Konkan.",
    isOrganic: false,
    emoji: "🥭",
    gradient: "from-rose-100 to-orange-50"
  },
  {
    id: 3,
    name: "Farm Fresh Tomatoes",
    category: "Vegetables",
    price: 40,
    unit: "kg",
    farmer: "Mohan Yadav",
    location: "Karnataka",
    description: "Vine-ripened, juicy tomatoes harvested fresh daily.",
    isOrganic: false,
    emoji: "🍅",
    gradient: "from-kisan-100 to-emerald-50"
  },
  {
    id: 4,
    name: "A2 Desi Cow Milk",
    category: "Dairy",
    price: 80,
    unit: "litre",
    farmer: "Lakshmi Devi",
    location: "Gujarat",
    description: "Pure A2 milk from indigenous Gir cows, unprocessed.",
    isOrganic: true,
    emoji: "🥛",
    gradient: "from-blue-100 to-sky-50"
  },
  {
    id: 5,
    name: "Cold-Pressed Groundnut Oil",
    category: "Oils",
    price: 250,
    unit: "litre",
    farmer: "Arun Naik",
    location: "Tamil Nadu",
    description: "Traditional wood-pressed groundnut oil, no chemicals.",
    isOrganic: true,
    emoji: "🫒",
    gradient: "from-lime-100 to-green-50"
  },
  {
    id: 6,
    name: "Organic Turmeric Powder",
    category: "Spices",
    price: 180,
    unit: "kg",
    farmer: "Priya Sharma",
    location: "Kerala",
    description: "High-curcumin turmeric, sun-dried and stone-ground.",
    isOrganic: true,
    emoji: "✨",
    gradient: "from-yellow-100 to-amber-50"
  },
  {
    id: 7,
    name: "Fresh Green Peas",
    category: "Vegetables",
    price: 60,
    unit: "kg",
    farmer: "Dinesh Tiwari",
    location: "Shimla, HP",
    description: "Sweet, tender green peas from the hills.",
    isOrganic: false,
    emoji: "🥬",
    gradient: "from-kisan-100 to-emerald-50"
  },
  {
    id: 8,
    name: "Organic Honey",
    category: "Others",
    price: 450,
    unit: "kg",
    farmer: "Tribal Cooperative",
    location: "Nilgiris, TN",
    description: "Wild forest honey collected by tribal communities.",
    isOrganic: true,
    emoji: "🍯",
    gradient: "from-purple-100 to-pink-50"
  },
  {
    id: 9,
    name: "Pearl Millet (Bajra)",
    category: "Grains",
    price: 55,
    unit: "kg",
    farmer: "Bhagwati Saran",
    location: "Jodhpur",
    description: "Ancient grain superfood, high in iron and fiber.",
    isOrganic: true,
    emoji: "🌾",
    gradient: "from-amber-100 to-amber-50"
  },
  {
    id: 10,
    name: "Fresh Coconuts",
    category: "Fruits",
    price: 30,
    unit: "piece",
    farmer: "Kerala Farmers FPO",
    location: "Thrissur, Kerala",
    description: "Tender and mature coconuts from Kerala's belt.",
    isOrganic: false,
    emoji: "🥥",
    gradient: "from-rose-100 to-orange-50"
  },
  {
    id: 11,
    name: "Red Onions",
    category: "Vegetables",
    price: 35,
    unit: "kg",
    farmer: "Siddamma B",
    location: "Nashik",
    description: "Premium Nashik red onions, known for pungency.",
    isOrganic: false,
    emoji: "🧅",
    gradient: "from-kisan-100 to-emerald-50"
  },
  {
    id: 12,
    name: "Organic Jaggery",
    category: "Others",
    price: 90,
    unit: "kg",
    farmer: "Ramappa Gowda",
    location: "Mandya, Karnataka",
    description: "Traditional sugarcane jaggery made in iron kadhai.",
    isOrganic: true,
    emoji: "🧱",
    gradient: "from-purple-100 to-pink-50"
  }
];

// ─── STATE ───
let activeCategory = "All";
let searchQuery = "";

// ─── RENDER PRODUCTS ───
function renderProducts() {
  const grid = document.getElementById('products-grid');
  const resultsCount = document.getElementById('results-count');
  
  if (!grid) return;

  // Filter products
  const filtered = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.farmer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Update results count
  if (resultsCount) {
    let countText = `Showing <span class="font-semibold text-gray-900">${filtered.length}</span> products`;
    if (activeCategory !== "All") {
      countText += ` in <span class="font-semibold text-kisan-700">${activeCategory}</span>`;
    }
    resultsCount.innerHTML = countText;
  }

  // Show empty state if no products
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-16">
        <div class="text-5xl mb-4">🔍</div>
        <h3 class="text-xl font-bold text-gray-900 mb-2">No products found</h3>
        <p class="text-gray-500">Try adjusting your search or filter criteria.</p>
      </div>
    `;
    return;
  }

  // Render products
  grid.innerHTML = filtered.map((product, index) => `
    <div class="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover-lift shadow-sm hover:shadow-xl transition-all duration-500 reveal-hidden" data-delay="${Math.min(index * 50, 300)}">
      <div class="h-40 bg-gradient-to-br ${product.gradient} flex items-center justify-center relative">
        <span class="text-5xl group-hover:scale-110 transition-transform duration-500">${product.emoji}</span>
        ${product.isOrganic ? `
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-kisan-500 text-white text-xs font-bold shadow-md">
            🌿 Organic
          </span>
        ` : ''}
      </div>
      <div class="p-5">
        <h3 class="font-bold text-gray-900 mb-1 line-clamp-1">${product.name}</h3>
        <p class="text-xs text-gray-500 mb-1">by ${product.farmer}</p>
        <p class="text-xs text-gray-400 mb-3 flex items-center gap-1">
          📍 ${product.location}
        </p>
        <p class="text-sm text-gray-500 mb-4 line-clamp-2">${product.description}</p>
        <div class="flex items-center justify-between pt-3 border-t border-gray-50">
          <div>
            <span class="text-xl font-bold text-kisan-600">₹${product.price}</span>
            <span class="text-sm text-gray-400">/${product.unit}</span>
          </div>
          <a href="contact.html" class="px-4 py-2 rounded-xl bg-kisan-50 text-kisan-700 font-semibold text-xs hover:bg-kisan-100 transition-colors">
            Buy Now
          </a>
        </div>
      </div>
    </div>
  `).join('');

  // Trigger reveal animations
  setTimeout(() => {
    document.querySelectorAll('#products-grid .reveal-hidden').forEach(el => {
      el.classList.add('reveal-visible');
    });
  }, 100);
}

// ─── CATEGORY FILTER ───
function initCategoryFilters() {
  const buttons = document.querySelectorAll('.category-btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Update active state
      buttons.forEach(b => {
        b.classList.remove('bg-kisan-600', 'text-white', 'shadow-lg', 'active');
        b.classList.add('bg-white', 'text-gray-600', 'border', 'border-gray-200');
      });
      
      this.classList.add('bg-kisan-600', 'text-white', 'shadow-lg', 'active');
      this.classList.remove('bg-white', 'text-gray-600', 'border', 'border-gray-200');
      
      // Update filter and re-render
      activeCategory = this.dataset.category;
      renderProducts();
    });
  });
}

// ─── SEARCH ───
function initSearch() {
  const searchInput = document.getElementById('search-input');
  
  if (!searchInput) return;

  // Debounce search for performance
  let searchTimeout;
  
  searchInput.addEventListener('input', function(e) {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value;
      renderProducts();
    }, 300);
  });
}

// ─── INITIALIZE ───
document.addEventListener('DOMContentLoaded', function() {
  renderProducts();
  initCategoryFilters();
  initSearch();
});
