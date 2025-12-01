// Main JavaScript for WoolTech E-commerce Site

// Global variables
let cart = JSON.parse(localStorage.getItem('wooltech-cart')) || [];
let cartTotal = 0;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeTypewriter();
    initializeCarousel();
    initializeScrollReveal();
    initializeCart();
    updateCartDisplay();
});

// Particle System for Hero Section
function initializeParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    // Create wool particle elements
    for (let i = 0; i < 50; i++) {
        createParticle(container);
    }
    
    // Animate particles
    animateParticles();
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'wool-particle';
    
    // Random positioning
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // Random size
    const size = Math.random() * 6 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // Random opacity
    particle.style.opacity = Math.random() * 0.8 + 0.2;
    
    container.appendChild(particle);
    
    // Store animation data
    particle.dataset.vx = (Math.random() - 0.5) * 0.5;
    particle.dataset.vy = (Math.random() - 0.5) * 0.5;
    particle.dataset.x = parseFloat(particle.style.left);
    particle.dataset.y = parseFloat(particle.style.top);
}

function animateParticles() {
    const particles = document.querySelectorAll('.wool-particle');
    
    function animate() {
        particles.forEach(particle => {
            let x = parseFloat(particle.dataset.x);
            let y = parseFloat(particle.dataset.y);
            let vx = parseFloat(particle.dataset.vx);
            let vy = parseFloat(particle.dataset.vy);
            
            // Update position
            x += vx;
            y += vy;
            
            // Bounce off edges
            if (x <= 0 || x >= 100) {
                particle.dataset.vx = -vx;
                x = Math.max(0, Math.min(100, x));
            }
            if (y <= 0 || y >= 100) {
                particle.dataset.vy = -vy;
                y = Math.max(0, Math.min(100, y));
            }
            
            // Update position
            particle.style.left = x + '%';
            particle.style.top = y + '%';
            particle.dataset.x = x;
            particle.dataset.y = y;
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Typewriter Effect
function initializeTypewriter() {
    const element = document.getElementById('typed-text');
    if (!element) return;
    
    const typed = new Typed('#typed-text', {
        strings: [
            'Natural Wool',
            'Urban Tech',
            'Perfect Fusion'
        ],
        typeSpeed: 80,
        backSpeed: 60,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Carousel Initialization
function initializeCarousel() {
    const carousel = document.getElementById('featured-carousel');
    if (!carousel) return;
    
    new Splide('#featured-carousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '2rem',
        autoplay: true,
        interval: 4000,
        pauseOnHover: true,
        breakpoints: {
            768: {
                perPage: 1,
                gap: '1rem'
            },
            1024: {
                perPage: 2
            }
        }
    }).mount();
}

// Scroll Reveal Animation
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// Cart Functionality
function initializeCart() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    
    // Toggle cart sidebar
    cartToggle?.addEventListener('click', () => {
        cartSidebar.classList.remove('translate-x-full');
        cartOverlay.classList.remove('opacity-0', 'invisible');
    });
    
    // Close cart
    function closeCart() {
        cartSidebar.classList.add('translate-x-full');
        cartOverlay.classList.add('opacity-0', 'invisible');
    }
    
    cartClose?.addEventListener('click', closeCart);
    cartOverlay?.addEventListener('click', closeCart);
    
    // Add to cart buttons
    document.querySelectorAll('.btn-primary').forEach(button => {
        if (button.textContent.includes('Add to Cart')) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productCard = button.closest('.product-card');
                addToCart(productCard);
            });
        }
    });
}

function addToCart(productCard) {
    const product = {
        id: Date.now(),
        name: productCard.querySelector('h3').textContent,
        price: parseFloat(productCard.querySelector('.font-suisse\\:text-xl').textContent.replace('$', '')),
        image: productCard.querySelector('img').src,
        quantity: 1
    };
    
    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.name === product.name);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(product);
    }
    
    // Save to localStorage
    localStorage.setItem('wooltech-cart', JSON.stringify(cart));
    
    // Update cart display
    updateCartDisplay();
    
    // Show success animation
    showAddToCartAnimation();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('wooltech-cart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartQuantity(productId, newQuantity) {
    const product = cart.find(item => item.id === productId);
    if (product) {
        product.quantity = Math.max(0, newQuantity);
        if (product.quantity === 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('wooltech-cart', JSON.stringify(cart));
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }
    
    // Update cart total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = '$' + cartTotal.toFixed(2);
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="font-suisse text-mist-grey text-center">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="flex items-center gap-4 p-4 border-b border-oat/20">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-suisse font-medium text-soft-charcoal text-sm">${item.name}</h4>
                    <p class="font-suisse text-mist-grey text-xs">$${item.price}</p>
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" 
                                class="w-6 h-6 flex items-center justify-center bg-oat/20 rounded text-xs">-</button>
                        <span class="font-suisse text-xs">${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" 
                                class="w-6 h-6 flex items-center justify-center bg-oat/20 rounded text-xs">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-mist-grey hover:text-soft-charcoal">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        `).join('');
    }
}

function showAddToCartAnimation() {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-6 bg-oat text-soft-charcoal px-6 py-3 rounded-full font-suisse font-medium z-50 transform translate-x-full';
    notification.textContent = 'Added to cart!';
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-warm-white/95');
        navbar.classList.remove('bg-warm-white/90');
    } else {
        navbar.classList.add('bg-warm-white/90');
        navbar.classList.remove('bg-warm-white/95');
    }
});

// Newsletter subscription
document.querySelector('input[type="email"]')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        const email = this.value.trim();
        if (email) {
            // Show success message
            const button = this.nextElementSibling;
            const originalText = button.textContent;
            button.textContent = 'Subscribed!';
            button.style.background = '#C8C5B8';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
                this.value = '';
            }, 2000);
        }
    }
});

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Product hover effects
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        anime({
            targets: this,
            scale: 1.02,
            translateY: -8,
            duration: 300,
            easing: 'easeOutCubic'
        });
    });
    
    card.addEventListener('mouseleave', function() {
        anime({
            targets: this,
            scale: 1,
            translateY: 0,
            duration: 300,
            easing: 'easeOutCubic'
        });
    });
});

// Button hover animations
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('mouseenter', function() {
        anime({
            targets: this,
            scale: 1.05,
            duration: 200,
            easing: 'easeOutCubic'
        });
    });
    
    button.addEventListener('mouseleave', function() {
        anime({
            targets: this,
            scale: 1,
            duration: 200,
            easing: 'easeOutCubic'
        });
    });
});

// Initialize Splitting.js for text animations
if (typeof Splitting !== 'undefined') {
    Splitting();
}

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Error handling for missing elements
window.addEventListener('error', function(e) {
    console.warn('WoolTech: Non-critical error handled:', e.message);
});

// Export functions for global access
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;