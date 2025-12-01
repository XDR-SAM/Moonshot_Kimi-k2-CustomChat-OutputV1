// Products page functionality

// Product data
const products = [
    {
        id: 1,
        name: "Urban Walker",
        category: "sneakers",
        material: "merino",
        price: 189,
        image: "https://kimi-web-img.moonshot.cn/img/www.woolloomoolooshoe.com/79d2b8441405f3dc825a133c87a79f0847048b81.webp",
        description: "Premium merino wool sneakers with 3D stretch technology for ultimate comfort.",
        features: ["Temperature regulating", "Moisture wicking", "Odor resistant"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Mist Grey", "Warm White"],
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "City Runner",
        category: "runners",
        material: "merino",
        price: 209,
        image: "https://kimi-web-img.moonshot.cn/img/merinoshoes.com/bf0f729e1c12a18e2fb1ae243d06268036670ebe.jpg",
        description: "Lightweight performance runners with natural breathability and comfort.",
        features: ["Lightweight design", "Enhanced breathability", "Flexible sole"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Soft Charcoal", "Subtle Sage"],
        rating: 4.9,
        reviews: 89
    },
    {
        id: 3,
        name: "Tech Walker",
        category: "sneakers",
        material: "cashmere",
        price: 229,
        image: "https://kimi-web-img.moonshot.cn/img/static01.nyt.com/5d6014818345da9cdc42e8d83a807946d870dde9.jpg",
        description: "Advanced moisture-wicking sneakers with urban style and premium comfort.",
        features: ["Advanced moisture management", "Urban styling", "Premium comfort"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Mist Grey", "Warm White", "Oat"],
        rating: 4.7,
        reviews: 156
    },
    {
        id: 4,
        name: "Explorer",
        category: "sneakers",
        material: "alpaca",
        price: 249,
        image: "https://kimi-web-img.moonshot.cn/img/cdn.outsideonline.com/d18d2705078032bdc11c76096eff51de37688c5c.jpg",
        description: "All-terrain versatility with natural insulation and rugged durability.",
        features: ["All-terrain design", "Natural insulation", "Rugged durability"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm Beige", "Soft Charcoal", "Oat"],
        rating: 4.6,
        reviews: 73
    },
    {
        id: 5,
        name: "Merino Classic",
        category: "casual",
        material: "merino",
        price: 179,
        image: "https://kimi-web-img.moonshot.cn/img/yoursole.com/2617c0dcabe22ede2709d39e5e670bce86425578",
        description: "Timeless design meets modern comfort in this classic wool sneaker.",
        features: ["Classic design", "Modern comfort", "Versatile styling"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Mist Grey", "Warm White"],
        rating: 4.8,
        reviews: 201
    },
    {
        id: 6,
        name: "Urban Flex",
        category: "sneakers",
        material: "merino",
        price: 199,
        image: "https://kimi-web-img.moonshot.cn/img/i0.wp.com/44427a4f22d39d172877d28c81a0bcd8e5808c53.png",
        description: "Flexible and comfortable sneakers perfect for daily urban adventures.",
        features: ["Enhanced flexibility", "Daily comfort", "Urban styling"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Soft Charcoal", "Oat", "Subtle Sage"],
        rating: 4.7,
        reviews: 92
    },
    {
        id: 7,
        name: "Wool Runner Pro",
        category: "runners",
        material: "merino",
        price: 219,
        image: "https://kimi-web-img.moonshot.cn/img/i0.wp.com/2d5db2d537d56a9e256faca789a8e11e25b14158.png",
        description: "Professional-grade running shoes with advanced wool technology.",
        features: ["Professional performance", "Advanced technology", "Lightweight design"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Mist Grey", "Warm White", "Oat"],
        rating: 4.9,
        reviews: 67
    },
    {
        id: 8,
        name: "Casual Wool",
        category: "casual",
        material: "cashmere",
        price: 189,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/76a71beec42811e7927173dbd4f7e7ce1468e60c.jpg",
        description: "Everyday comfort meets premium materials in these casual wool sneakers.",
        features: ["Everyday comfort", "Premium materials", "Casual elegance"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Warm Beige", "Soft Charcoal"],
        rating: 4.6,
        reviews: 134
    },
    {
        id: 9,
        name: "Alpaca Walker",
        category: "sneakers",
        material: "alpaca",
        price: 239,
        image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/2d34df06a9aac1fbcf85cb9ccd2f9386fc28a7e0.jpg",
        description: "Luxurious alpaca wool sneakers with exceptional softness and warmth.",
        features: ["Luxurious softness", "Exceptional warmth", "Premium quality"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm White", "Oat", "Mist Grey"],
        rating: 4.8,
        reviews: 45
    },
    {
        id: 10,
        name: "Street Wool",
        category: "sneakers",
        material: "merino",
        price: 209,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/6d29b97ad84e52422c128dedf36ea55a3fcf6fe2.jpg",
        description: "Urban street style combined with the comfort of natural wool.",
        features: ["Street style", "Natural comfort", "Urban appeal"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Soft Charcoal", "Mist Grey", "Oat"],
        rating: 4.7,
        reviews: 108
    },
    {
        id: 11,
        name: "Comfort Walker",
        category: "casual",
        material: "merino",
        price: 169,
        image: "https://kimi-web-img.moonshot.cn/img/imageio.forbes.com/d5d925c099c8bf164bec5dc4508d0b8677ce5489.jpg",
        description: "Maximum comfort for all-day wear with natural wool properties.",
        features: ["Maximum comfort", "All-day wear", "Natural properties"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Warm Beige", "Warm White"],
        rating: 4.8,
        reviews: 176
    },
    {
        id: 12,
        name: "Performance Runner",
        category: "runners",
        material: "merino",
        price: 229,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/8e4ff2b4c4f441bcc2a7d6c971d36ef9f502000d.jpg",
        description: "High-performance running shoes with advanced wool technology.",
        features: ["High performance", "Advanced technology", "Running optimized"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Mist Grey", "Soft Charcoal", "Oat"],
        rating: 4.9,
        reviews: 83
    },
    {
        id: 13,
        name: "Eco Walker",
        category: "sneakers",
        material: "merino",
        price: 199,
        image: "https://kimi-web-img.moonshot.cn/img/farmers.org.au/a9815a35dfad3fd69512beb0a58671c6cceb1f2d.jpeg",
        description: "Sustainable and eco-friendly sneakers without compromising on style.",
        features: ["Sustainable design", "Eco-friendly", "Stylish comfort"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Subtle Sage", "Warm Beige", "Oat"],
        rating: 4.6,
        reviews: 124
    },
    {
        id: 14,
        name: "Premium Wool",
        category: "casual",
        material: "cashmere",
        price: 259,
        image: "https://kimi-web-img.moonshot.cn/img/roadtekshoes.com/7df3f0ebe02d2bd58d365805a92af561bccb31aa.png",
        description: "Premium cashmere blend sneakers for the ultimate luxury experience.",
        features: ["Premium luxury", "Cashmere blend", "Ultimate comfort"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm White", "Mist Grey", "Soft Charcoal"],
        rating: 4.8,
        reviews: 56
    },
    {
        id: 15,
        name: "Urban Explorer",
        category: "sneakers",
        material: "merino",
        price: 219,
        image: "https://kimi-web-img.moonshot.cn/img/ecoshoes.fr/d71f06cb12cd319501a257d9ebb9a7be23fcc3fd.png",
        description: "Versatile urban sneakers designed for exploration and adventure.",
        features: ["Urban versatility", "Exploration ready", "Adventure design"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Mist Grey", "Warm Beige"],
        rating: 4.7,
        reviews: 97
    },
    {
        id: 16,
        name: "Wool Classic",
        category: "casual",
        material: "merino",
        price: 189,
        image: "https://kimi-web-img.moonshot.cn/img/images.rawpixel.com/bc2de41b83c0ae8843bf3318d53bf36542412110.jpg",
        description: "Timeless classic design with modern wool comfort technology.",
        features: ["Timeless design", "Modern comfort", "Classic appeal"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm White", "Oat", "Soft Charcoal"],
        rating: 4.8,
        reviews: 142
    },
    {
        id: 17,
        name: "Active Runner",
        category: "runners",
        material: "merino",
        price: 209,
        image: "https://kimi-web-img.moonshot.cn/img/makemesustainable.com/f622b753f6e3a6765628a50eedb4d4e5acf8bd55.jpg",
        description: "Active lifestyle running shoes with superior wool performance.",
        features: ["Active lifestyle", "Superior performance", "Running optimized"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Mist Grey", "Oat", "Subtle Sage"],
        rating: 4.8,
        reviews: 78
    },
    {
        id: 18,
        name: "Natural Walker",
        category: "sneakers",
        material: "alpaca",
        price: 249,
        image: "https://kimi-web-img.moonshot.cn/img/png.pngtree.com/de830d5579da95bc095b4ffde1f49af0e65eb062.png",
        description: "Natural alpaca wool sneakers with exceptional comfort and style.",
        features: ["Natural materials", "Exceptional comfort", "Stylish design"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm Beige", "Oat", "Warm White"],
        rating: 4.7,
        reviews: 65
    },
    {
        id: 19,
        name: "Everyday Wool",
        category: "casual",
        material: "merino",
        price: 179,
        image: "https://kimi-web-img.moonshot.cn/img/media.cnn.com/6bb9cf107eaa352c66f9085c9f30151a34fdf40b.jpg",
        description: "Perfect everyday sneakers with natural wool comfort and durability.",
        features: ["Everyday comfort", "Natural materials", "Durable construction"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Mist Grey", "Soft Charcoal"],
        rating: 4.6,
        reviews: 189
    },
    {
        id: 20,
        name: "Sport Runner",
        category: "runners",
        material: "merino",
        price: 219,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/41979b1b7018f43cf7edb62fa0236070c457e227.jpg",
        description: "Sport-focused running shoes with advanced wool technology and performance.",
        features: ["Sport performance", "Advanced technology", "Running focused"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Soft Charcoal", "Mist Grey", "Oat"],
        rating: 4.9,
        reviews: 94
    },
    {
        id: 21,
        name: "Lifestyle Wool",
        category: "casual",
        material: "cashmere",
        price: 229,
        image: "https://kimi-web-img.moonshot.cn/img/shop.yanantin-alpaca.com/blogs/everyday-alpaca-wool/14-alpaca-wool-blends-you-need-to-know-about",
        description: "Lifestyle-focused sneakers with premium cashmere wool blend.",
        features: ["Lifestyle focus", "Premium blend", "Luxury comfort"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm White", "Oat", "Mist Grey"],
        rating: 4.8,
        reviews: 72
    },
    {
        id: 22,
        name: "City Wool",
        category: "sneakers",
        material: "merino",
        price: 199,
        image: "https://kimi-web-img.moonshot.cn/img/www.baabuk.com/",
        description: "City-ready sneakers with natural wool properties and urban styling.",
        features: ["City ready", "Natural properties", "Urban styling"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Soft Charcoal", "Subtle Sage"],
        rating: 4.7,
        reviews: 116
    },
    {
        id: 23,
        name: "Trail Walker",
        category: "sneakers",
        material: "alpaca",
        price: 239,
        image: "https://kimi-web-img.moonshot.cn/img/www.ganter-shoes.com/at-en/merino/",
        description: "Trail-ready sneakers with alpaca wool durability and natural performance.",
        features: ["Trail ready", "Alpaca durability", "Natural performance"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Warm Beige", "Oat", "Mist Grey"],
        rating: 4.6,
        reviews: 58
    },
    {
        id: 24,
        name: "Comfort Classic",
        category: "casual",
        material: "merino",
        price: 189,
        image: "https://kimi-web-img.moonshot.cn/img/us.giesswein.com/blogs/news/four-facts",
        description: "Classic comfort sneakers with timeless design and modern wool technology.",
        features: ["Classic comfort", "Timeless design", "Modern technology"],
        sizes: [7, 8, 9, 10, 11, 12],
        colors: ["Oat", "Warm White", "Soft Charcoal"],
        rating: 4.8,
        reviews: 167
    }
];

// State management
let filteredProducts = [...products];
let currentFilters = {
    category: ['all'],
    material: [],
    size: [],
    priceMax: 300,
    search: ''
};
let currentSort = 'featured';
let displayedProducts = 12;

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    initializeProductsPage();
    initializeFilters();
    initializeSearch();
    initializeSort();
    initializePriceRange();
    renderProducts();
    updateProductCount();
});

function initializeProductsPage() {
    // Load cart from localStorage
    cart = JSON.parse(localStorage.getItem('wooltech-cart')) || [];
    updateCartDisplay();
    
    // Initialize cart functionality
    initializeCart();
}

function initializeFilters() {
    // Category filters
    document.querySelectorAll('input[data-filter="category"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.value === 'all') {
                if (this.checked) {
                    currentFilters.category = ['all'];
                    // Uncheck other category checkboxes
                    document.querySelectorAll('input[data-filter="category"]:not([value="all"])').forEach(cb => {
                        cb.checked = false;
                    });
                }
            } else {
                // Uncheck "all" checkbox when specific category is selected
                document.querySelector('input[data-filter="category"][value="all"]').checked = false;
                
                if (this.checked) {
                    // Remove 'all' from filters if it exists
                    currentFilters.category = currentFilters.category.filter(c => c !== 'all');
                    currentFilters.category.push(this.value);
                } else {
                    currentFilters.category = currentFilters.category.filter(c => c !== this.value);
                    // If no categories selected, check "all"
                    if (currentFilters.category.length === 0) {
                        currentFilters.category = ['all'];
                        document.querySelector('input[data-filter="category"][value="all"]').checked = true;
                    }
                }
            }
            applyFilters();
        });
    });
    
    // Material filters
    document.querySelectorAll('input[data-filter="material"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                currentFilters.material.push(this.value);
            } else {
                currentFilters.material = currentFilters.material.filter(m => m !== this.value);
            }
            applyFilters();
        });
    });
    
    // Size filters
    document.querySelectorAll('.filter-tag[data-filter="size"]').forEach(button => {
        button.addEventListener('click', function() {
            const size = this.value;
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                currentFilters.size = currentFilters.size.filter(s => s !== size);
            } else {
                this.classList.add('active');
                currentFilters.size.push(size);
            }
            applyFilters();
        });
    });
    
    // Clear filters
    document.getElementById('clear-filters').addEventListener('click', function() {
        // Reset all filters
        currentFilters = {
            category: ['all'],
            material: [],
            size: [],
            priceMax: 300,
            search: ''
        };
        
        // Reset UI
        document.querySelectorAll('input[data-filter="category"]').forEach(cb => {
            cb.checked = cb.value === 'all';
        });
        document.querySelectorAll('input[data-filter="material"]').forEach(cb => {
            cb.checked = false;
        });
        document.querySelectorAll('.filter-tag[data-filter="size"]').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById('price-range').value = 300;
        document.getElementById('price-value').textContent = '$300';
        document.getElementById('search-input').value = '';
        
        applyFilters();
    });
}

function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            currentFilters.search = this.value.toLowerCase();
            applyFilters();
        }, 300);
    });
}

function initializeSort() {
    document.getElementById('sort-select').addEventListener('change', function() {
        currentSort = this.value;
        sortProducts();
        renderProducts();
    });
}

function initializePriceRange() {
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    
    priceRange.addEventListener('input', function() {
        const value = this.value;
        priceValue.textContent = '$' + value;
        currentFilters.priceMax = parseInt(value);
        applyFilters();
    });
}

function applyFilters() {
    filteredProducts = products.filter(product => {
        // Category filter
        if (!currentFilters.category.includes('all') && !currentFilters.category.includes(product.category)) {
            return false;
        }
        
        // Material filter
        if (currentFilters.material.length > 0 && !currentFilters.material.includes(product.material)) {
            return false;
        }
        
        // Size filter
        if (currentFilters.size.length > 0) {
            const hasSize = currentFilters.size.some(size => product.sizes.includes(parseInt(size)));
            if (!hasSize) return false;
        }
        
        // Price filter
        if (product.price > currentFilters.priceMax) {
            return false;
        }
        
        // Search filter
        if (currentFilters.search && !product.name.toLowerCase().includes(currentFilters.search)) {
            return false;
        }
        
        return true;
    });
    
    sortProducts();
    displayedProducts = 12; // Reset displayed products count
    renderProducts();
    updateProductCount();
}

function sortProducts() {
    switch (currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'featured':
        default:
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
    }
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card rounded-2xl p-6 cursor-pointer" data-product-id="${product.id}">
            <div class="aspect-square mb-6 overflow-hidden rounded-xl relative group">
                <img src="${product.image}" alt="${product.name}" 
                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <button class="btn-primary px-6 py-2 rounded-full font-suisse text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            onclick="event.stopPropagation(); addToCartFromProduct(${product.id})">
                        Quick Add
                    </button>
                </div>
            </div>
            <div class="mb-4">
                <div class="flex items-center gap-2 mb-2">
                    <div class="flex text-oat">
                        ${Array(5).fill(0).map((_, i) => `
                            <svg class="w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-none stroke-current'}" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                        `).join('')}
                    </div>
                    <span class="font-suisse text-xs text-mist-grey">(${product.reviews})</span>
                </div>
                <h3 class="font-canela text-xl mb-2 text-soft-charcoal">${product.name}</h3>
                <p class="font-suisse text-sm text-mist-grey mb-3">${product.description}</p>
                <div class="flex flex-wrap gap-1 mb-4">
                    ${product.features.slice(0, 2).map(feature => `
                        <span class="bg-oat/20 text-soft-charcoal px-2 py-1 rounded-full font-suisse text-xs">${feature}</span>
                    `).join('')}
                </div>
            </div>
            <div class="flex items-center justify-between">
                <span class="font-canela text-2xl font-medium text-soft-charcoal">$${product.price}</span>
                <button class="btn-primary px-6 py-2 rounded-full font-suisse text-sm font-medium hover:scale-105 transition-transform"
                        onclick="event.stopPropagation(); addToCartFromProduct(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Add click listeners for product details
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            showProductModal(productId);
        });
    });
    
    // Update load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (displayedProducts >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.onclick = () => {
            displayedProducts += 12;
            renderProducts();
        };
    }
    
    // Animate product cards
    anime({
        targets: '.product-card',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutCubic'
    });
}

function updateProductCount() {
    document.getElementById('product-count').textContent = `${filteredProducts.length} products`;
}

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-content');
    
    modalContent.innerHTML = `
        <div class="grid md:grid-cols-2 gap-8">
            <div>
                <img src="${product.image}" alt="${product.name}" class="w-full rounded-xl">
            </div>
            <div>
                <div class="flex items-center gap-2 mb-4">
                    <div class="flex text-oat">
                        ${Array(5).fill(0).map((_, i) => `
                            <svg class="w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-none stroke-current'}" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                        `).join('')}
                    </div>
                    <span class="font-suisse text-sm text-mist-grey">${product.rating} (${product.reviews} reviews)</span>
                </div>
                <h2 class="font-canela text-3xl font-medium mb-4 text-soft-charcoal">${product.name}</h2>
                <p class="font-suisse text-lg text-mist-grey mb-6">${product.description}</p>
                
                <div class="mb-6">
                    <h4 class="font-suisse font-medium mb-3 text-soft-charcoal">Key Features</h4>
                    <div class="space-y-2">
                        ${product.features.map(feature => `
                            <div class="flex items-center gap-2">
                                <svg class="w-4 h-4 text-subtle-sage" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                </svg>
                                <span class="font-suisse text-sm text-soft-charcoal">${feature}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="mb-6">
                    <h4 class="font-suisse font-medium mb-3 text-soft-charcoal">Available Sizes</h4>
                    <div class="flex flex-wrap gap-2">
                        ${product.sizes.map(size => `
                            <button class="filter-tag px-4 py-2 rounded-lg font-suisse text-sm">${size}</button>
                        `).join('')}
                    </div>
                </div>
                
                <div class="mb-8">
                    <h4 class="font-suisse font-medium mb-3 text-soft-charcoal">Colors</h4>
                    <div class="flex flex-wrap gap-2">
                        ${product.colors.map(color => `
                            <span class="bg-oat/20 text-soft-charcoal px-3 py-1 rounded-full font-suisse text-sm">${color}</span>
                        `).join('')}
                    </div>
                </div>
                
                <div class="flex items-center justify-between">
                    <span class="font-canela text-3xl font-medium text-soft-charcoal">$${product.price}</span>
                    <button class="btn-primary px-8 py-3 rounded-full font-suisse font-medium text-lg hover:scale-105 transition-transform"
                            onclick="addToCartFromProduct(${product.id}); closeProductModal();">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('opacity-0', 'invisible');
    
    // Close modal functionality
    document.getElementById('modal-close').onclick = closeProductModal;
    modal.onclick = function(e) {
        if (e.target === modal) closeProductModal();
    };
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.add('opacity-0', 'invisible');
}

function addToCartFromProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const cartProduct = {
        id: Date.now(),
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
    };
    
    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.name === cartProduct.name);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(cartProduct);
    }
    
    // Save to localStorage
    localStorage.setItem('wooltech-cart', JSON.stringify(cart));
    
    // Update cart display
    updateCartDisplay();
    
    // Show success animation
    showAddToCartAnimation();
}

// Make functions globally available
window.addToCartFromProduct = addToCartFromProduct;
window.closeProductModal = closeProductModal;