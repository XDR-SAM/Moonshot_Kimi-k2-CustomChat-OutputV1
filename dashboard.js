// Dashboard functionality

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    initializeTabs();
    initializeForms();
    initializeWishlist();
});

function initializeDashboard() {
    // Load user data from localStorage
    const userData = JSON.parse(localStorage.getItem('wooltech-user')) || {
        name: 'Alex Johnson',
        email: 'alex.johnson@email.com',
        phone: '+1 (555) 123-4567',
        memberSince: 'January 2024',
        preferences: {
            newsletter: true,
            sustainability: true,
            offers: false,
            material: 'merino'
        }
    };
    
    // Update welcome message
    updateWelcomeMessage(userData);
    
    // Load and update cart
    updateCartDisplay();
}

function updateWelcomeMessage(userData) {
    const welcomeSection = document.querySelector('.dashboard-card');
    if (welcomeSection) {
        const nameElement = welcomeSection.querySelector('h2');
        if (nameElement) {
            nameElement.textContent = `Welcome back, ${userData.name.split(' ')[0]}!`;
        }
        
        const memberElement = welcomeSection.querySelector('p');
        if (memberElement) {
            memberElement.textContent = `Member since ${userData.memberSince}`;
        }
    }
}

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(content => content.classList.add('hidden'));
            
            // Show selected tab content
            const selectedTab = document.getElementById(`${tabName}-tab`);
            if (selectedTab) {
                selectedTab.classList.remove('hidden');
                
                // Animate tab content
                anime({
                    targets: selectedTab.children,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    delay: anime.stagger(100),
                    duration: 400,
                    easing: 'easeOutCubic'
                });
            }
        });
    });
}

function initializeForms() {
    // Profile form
    const profileForm = document.querySelector('#profile-tab form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const userData = {
                name: formData.get('name') || this.querySelector('input[type="text"]').value,
                email: formData.get('email') || this.querySelector('input[type="email"]').value,
                phone: formData.get('phone') || this.querySelector('input[type="tel"]').value
            };
            
            // Save to localStorage
            const existingData = JSON.parse(localStorage.getItem('wooltech-user')) || {};
            const updatedData = { ...existingData, ...userData };
            localStorage.setItem('wooltech-user', JSON.stringify(updatedData));
            
            // Show success message
            showSuccessMessage('Profile updated successfully!');
            
            // Update welcome message
            updateWelcomeMessage(updatedData);
        });
    }
    
    // Preferences form
    const preferencesForm = document.querySelector('#profile-tab .dashboard-card:last-child');
    if (preferencesForm) {
        const saveButton = preferencesForm.querySelector('button');
        saveButton.addEventListener('click', function() {
            // Get preference data
            const preferences = {
                newsletter: preferencesForm.querySelector('input[type="checkbox"]:nth-of-type(1)').checked,
                sustainability: preferencesForm.querySelector('input[type="checkbox"]:nth-of-type(2)').checked,
                offers: preferencesForm.querySelector('input[type="checkbox"]:nth-of-type(3)').checked,
                material: preferencesForm.querySelector('select').value
            };
            
            // Save to localStorage
            const existingData = JSON.parse(localStorage.getItem('wooltech-user')) || {};
            const updatedData = { ...existingData, preferences };
            localStorage.setItem('wooltech-user', JSON.stringify(updatedData));
            
            // Show success message
            showSuccessMessage('Preferences saved successfully!');
        });
    }
}

function initializeWishlist() {
    const wishlistButtons = document.querySelectorAll('#wishlist-tab .btn-primary');
    
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.wishlist-item');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = parseInt(productCard.querySelector('.font-canela').textContent.replace('$', ''));
            const productImage = productCard.querySelector('img').src;
            
            // Add to cart
            const cartProduct = {
                id: Date.now(),
                name: productName,
                price: productPrice,
                image: productImage,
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
            
            // Show success message
            showSuccessMessage(`${productName} added to cart!`);
            
            // Animate button
            anime({
                targets: this,
                scale: [1, 1.1, 1],
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
}

function showSuccessMessage(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-6 bg-subtle-sage text-warm-white px-6 py-3 rounded-full font-suisse font-medium z-50 transform translate-x-full';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Order tracking functionality
function trackOrder(orderId) {
    // Simulate order tracking
    const trackingData = {
        'WT-2024-001': {
            status: 'delivered',
            trackingNumber: '1Z999AA10123456784',
            carrier: 'UPS',
            estimatedDelivery: '2024-03-18',
            currentLocation: 'Delivered'
        },
        'WT-2024-002': {
            status: 'shipped',
            trackingNumber: '1Z999AA10123456785',
            carrier: 'FedEx',
            estimatedDelivery: '2024-04-08',
            currentLocation: 'In transit - Chicago, IL'
        }
    };
    
    const trackingInfo = trackingData[orderId];
    if (trackingInfo) {
        showTrackingModal(trackingInfo);
    } else {
        showSuccessMessage('Tracking information not available for this order.');
    }
}

function showTrackingModal(trackingInfo) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-warm-white rounded-2xl max-w-md w-full mx-4 p-8">
            <div class="flex items-center justify-between mb-6">
                <h3 class="font-canela text-xl font-medium text-soft-charcoal">Order Tracking</h3>
                <button class="p-2 hover:bg-oat/20 rounded-lg" onclick="this.closest('.fixed').remove()">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <div class="space-y-4">
                <div>
                    <label class="block font-suisse text-sm font-medium text-mist-grey mb-1">Tracking Number</label>
                    <p class="font-suisse text-soft-charcoal">${trackingInfo.trackingNumber}</p>
                </div>
                <div>
                    <label class="block font-suisse text-sm font-medium text-mist-grey mb-1">Carrier</label>
                    <p class="font-suisse text-soft-charcoal">${trackingInfo.carrier}</p>
                </div>
                <div>
                    <label class="block font-suisse text-sm font-medium text-mist-grey mb-1">Estimated Delivery</label>
                    <p class="font-suisse text-soft-charcoal">${trackingInfo.estimatedDelivery}</p>
                </div>
                <div>
                    <label class="block font-suisse text-sm font-medium text-mist-grey mb-1">Current Location</label>
                    <p class="font-suisse text-soft-charcoal">${trackingInfo.currentLocation}</p>
                </div>
            </div>
            
            <button class="w-full btn-primary py-3 rounded-lg font-suisse font-medium mt-6" onclick="this.closest('.fixed').remove()">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal
    anime({
        targets: modal.querySelector('.bg-warm-white'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutCubic'
    });
}

// Review functionality
function writeReview(productName) {
    // Create review modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-warm-white rounded-2xl max-w-lg w-full mx-4 p-8">
            <div class="flex items-center justify-between mb-6">
                <h3 class="font-canela text-xl font-medium text-soft-charcoal">Write a Review</h3>
                <button class="p-2 hover:bg-oat/20 rounded-lg" onclick="this.closest('.fixed').remove()">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <div class="space-y-6">
                <div>
                    <label class="block font-suisse text-sm font-medium text-soft-charcoal mb-2">Product</label>
                    <p class="font-suisse text-mist-grey">${productName}</p>
                </div>
                
                <div>
                    <label class="block font-suisse text-sm font-medium text-soft-charcoal mb-2">Rating</label>
                    <div class="flex gap-1">
                        ${Array(5).fill(0).map((_, i) => `
                            <button class="star-rating w-8 h-8 text-oat hover:text-b8b5ad transition-colors" data-rating="${i + 1}">
                                <svg class="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                            </button>
                        `).join('')}
                    </div>
                </div>
                
                <div>
                    <label class="block font-suisse text-sm font-medium text-soft-charcoal mb-2">Review Title</label>
                    <input type="text" placeholder="Summarize your experience" class="form-input w-full px-4 py-3 rounded-lg font-suisse">
                </div>
                
                <div>
                    <label class="block font-suisse text-sm font-medium text-soft-charcoal mb-2">Your Review</label>
                    <textarea placeholder="Share your thoughts about this product..." rows="4" class="form-input w-full px-4 py-3 rounded-lg font-suisse resize-none"></textarea>
                </div>
            </div>
            
            <div class="flex gap-3 mt-8">
                <button class="flex-1 btn-primary py-3 rounded-lg font-suisse font-medium" onclick="submitReview('${productName}')">
                    Submit Review
                </button>
                <button class="border border-mist-grey text-mist-grey px-6 py-3 rounded-lg font-suisse font-medium hover:bg-mist-grey hover:text-warm-white transition-all" onclick="this.closest('.fixed').remove()">
                    Cancel
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize star rating
    const starButtons = modal.querySelectorAll('.star-rating');
    starButtons.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            
            // Update star colors
            starButtons.forEach((s, i) => {
                if (i < rating) {
                    s.style.color = '#B8B5AD';
                } else {
                    s.style.color = '#E8DCC0';
                }
            });
        });
    });
    
    // Animate modal
    anime({
        targets: modal.querySelector('.bg-warm-white'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutCubic'
    });
}

function submitReview(productName) {
    // Close modal
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        modal.remove();
    }
    
    // Show success message
    showSuccessMessage(`Thank you for reviewing ${productName}!`);
    
    // Update review count (simulate)
    const welcomeSection = document.querySelector('.dashboard-card');
    const reviewCount = welcomeSection.querySelector('.text-2xl');
    if (reviewCount && reviewCount.textContent === '2') {
        reviewCount.textContent = '3';
    }
}

// Make functions globally available
window.trackOrder = trackOrder;
window.writeReview = writeReview;