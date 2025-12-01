// Test suite for WoolTech E-commerce Site

// Test configuration
const TEST_CONFIG = {
    debug: true,
    testTimeout: 5000,
    baseUrl: window.location.origin
};

// Test results storage
const testResults = {
    passed: 0,
    failed: 0,
    errors: []
};

// Test runner
class TestRunner {
    constructor() {
        this.tests = [];
        this.currentTest = null;
    }
    
    addTest(name, testFunction) {
        this.tests.push({ name, testFunction });
    }
    
    async runTests() {
        console.log('🧪 Starting WoolTech Test Suite...\n');
        
        for (const test of this.tests) {
            this.currentTest = test;
            try {
                await this.runTest(test);
                testResults.passed++;
                console.log(`✅ ${test.name}`);
            } catch (error) {
                testResults.failed++;
                testResults.errors.push({ test: test.name, error: error.message });
                console.log(`❌ ${test.name}: ${error.message}`);
            }
        }
        
        this.printResults();
    }
    
    async runTest(test) {
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject(new Error('Test timeout'));
            }, TEST_CONFIG.testTimeout);
            
            try {
                const result = test.testFunction();
                if (result instanceof Promise) {
                    result.then(() => {
                        clearTimeout(timeout);
                        resolve();
                    }).catch(reject);
                } else {
                    clearTimeout(timeout);
                    resolve();
                }
            } catch (error) {
                clearTimeout(timeout);
                reject(error);
            }
        });
    }
    
    printResults() {
        console.log('\n📊 Test Results:');
        console.log(`✅ Passed: ${testResults.passed}`);
        console.log(`❌ Failed: ${testResults.failed}`);
        
        if (testResults.errors.length > 0) {
            console.log('\n🔍 Errors:');
            testResults.errors.forEach(error => {
                console.log(`  • ${error.test}: ${error.error}`);
            });
        }
        
        console.log(`\n🎯 Overall: ${testResults.failed === 0 ? 'All tests passed!' : 'Some tests failed'}`);
    }
}

// Initialize test runner
const testRunner = new TestRunner();

// Test utilities
const TestUtils = {
    // Check if element exists
    elementExists(selector) {
        const element = document.querySelector(selector);
        if (!element) {
            throw new Error(`Element not found: ${selector}`);
        }
        return element;
    },
    
    // Check if element is visible
    elementVisible(selector) {
        const element = this.elementExists(selector);
        const rect = element.getBoundingClientRect();
        const isVisible = rect.width > 0 && rect.height > 0 && 
                         rect.top < window.innerHeight && rect.bottom > 0;
        if (!isVisible) {
            throw new Error(`Element not visible: ${selector}`);
        }
        return element;
    },
    
    // Simulate click event
    clickElement(selector) {
        const element = this.elementVisible(selector);
        element.click();
        return element;
    },
    
    // Check text content
    hasText(selector, expectedText) {
        const element = this.elementExists(selector);
        const actualText = element.textContent.trim();
        if (!actualText.includes(expectedText)) {
            throw new Error(`Text mismatch. Expected: "${expectedText}", Actual: "${actualText}"`);
        }
        return element;
    },
    
    // Check CSS class
    hasClass(selector, className) {
        const element = this.elementExists(selector);
        if (!element.classList.contains(className)) {
            throw new Error(`Class not found: ${className} on ${selector}`);
        }
        return element;
    },
    
    // Wait for element to appear
    waitForElement(selector, timeout = 2000) {
        return new Promise((resolve, reject) => {
            const startTime = Date.now();
            
            const checkElement = () => {
                const element = document.querySelector(selector);
                if (element) {
                    resolve(element);
                } else if (Date.now() - startTime > timeout) {
                    reject(new Error(`Element not found within timeout: ${selector}`));
                } else {
                    setTimeout(checkElement, 100);
                }
            };
            
            checkElement();
        });
    },
    
    // Simulate typing
    typeText(selector, text) {
        const element = this.elementVisible(selector);
        element.focus();
        element.value = text;
        element.dispatchEvent(new Event('input', { bubbles: true }));
        return element;
    }
};

// Navigation Tests
testRunner.addTest('Navigation Links Work', () => {
    // Test navigation bar exists
    const nav = TestUtils.elementExists('nav');
    
    // Test logo exists
    TestUtils.elementExists('nav h1');
    
    // Test navigation links exist
    const navLinks = nav.querySelectorAll('.nav-link');
    if (navLinks.length < 4) {
        throw new Error(`Expected 4 navigation links, found ${navLinks.length}`);
    }
    
    // Test cart button exists
    TestUtils.elementExists('#cart-toggle');
});

// Homepage Tests
testRunner.addTest('Homepage Hero Section', () => {
    // Test hero section exists
    const hero = TestUtils.elementExists('.hero-section');
    
    // Test main heading exists
    TestUtils.hasText('h1', 'Our Story');
    
    // Test hero image exists
    const heroImage = hero.querySelector('img');
    if (!heroImage) {
        throw new Error('Hero image not found');
    }
});

// Product Page Tests
testRunner.addTest('Product Grid Loads', () => {
    // Check if we're on products page
    if (window.location.pathname.includes('products.html')) {
        // Test product grid exists
        const grid = TestUtils.elementExists('#products-grid');
        
        // Test product cards exist
        const productCards = grid.querySelectorAll('.product-card');
        if (productCards.length === 0) {
            throw new Error('No product cards found');
        }
        
        // Test at least one product has image
        const firstProduct = productCards[0];
        const productImage = firstProduct.querySelector('img');
        if (!productImage) {
            throw new Error('Product image not found');
        }
    }
});

// Cart Functionality Tests
testRunner.addTest('Cart Functionality', () => {
    // Test cart button exists
    const cartButton = TestUtils.elementExists('#cart-toggle');
    
    // Test cart sidebar exists
    const cartSidebar = TestUtils.elementExists('#cart-sidebar');
    
    // Test cart is initially hidden
    TestUtils.hasClass('#cart-sidebar', 'translate-x-full');
    
    // Test cart overlay exists
    TestUtils.elementExists('#cart-overlay');
});

// Dashboard Tests
testRunner.addTest('Dashboard Tabs Work', () => {
    // Check if we're on dashboard page
    if (window.location.pathname.includes('dashboard.html')) {
        // Test tab buttons exist
        const tabButtons = document.querySelectorAll('.tab-button');
        if (tabButtons.length < 4) {
            throw new Error(`Expected 4 tab buttons, found ${tabButtons.length}`);
        }
        
        // Test orders tab is active by default
        TestUtils.hasClass('.tab-button[data-tab="orders"]', 'active');
        
        // Test orders content is visible
        const ordersTab = TestUtils.elementExists('#orders-tab');
        if (ordersTab.classList.contains('hidden')) {
            throw new Error('Orders tab should be visible by default');
        }
    }
});

// Form Tests
testRunner.addTest('Forms Are Functional', () => {
    // Test all forms exist and have required elements
    const forms = document.querySelectorAll('form');
    
    forms.forEach((form, index) => {
        // Test form has inputs
        const inputs = form.querySelectorAll('input, textarea, select');
        if (inputs.length === 0) {
            throw new Error(`Form ${index + 1} has no input elements`);
        }
        
        // Test form has submit button
        const submitButton = form.querySelector('button[type="submit"], input[type="submit"]');
        if (!submitButton) {
            throw new Error(`Form ${index + 1} has no submit button`);
        }
    });
});

// Animation Tests
testRunner.addTest('Animations Load', () => {
    // Test Anime.js is loaded
    if (typeof anime === 'undefined') {
        throw new Error('Anime.js library not loaded');
    }
    
    // Test scroll reveal elements exist
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    if (scrollRevealElements.length > 0) {
        console.log(`Found ${scrollRevealElements.length} scroll reveal elements`);
    }
});

// Responsive Design Tests
testRunner.addTest('Responsive Elements', () => {
    // Test responsive grid classes exist
    const gridElements = document.querySelectorAll('.grid');
    let hasResponsiveGrid = false;
    
    gridElements.forEach(grid => {
        if (grid.className.includes('md:grid-cols') || grid.className.includes('lg:grid-cols')) {
            hasResponsiveGrid = true;
        }
    });
    
    if (!hasResponsiveGrid) {
        throw new Error('No responsive grid layouts found');
    }
    
    // Test responsive images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.alt) {
            throw new Error('Image missing alt text');
        }
    });
});

// Performance Tests
testRunner.addTest('Page Performance', () => {
    // Test page load time
    const loadTime = performance.now();
    if (loadTime > 5000) {
        throw new Error(`Page load time too slow: ${loadTime}ms`);
    }
    
    // Test image loading
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.complete) {
            console.warn('Image not loaded:', img.src);
        }
    });
});

// Accessibility Tests
testRunner.addTest('Accessibility Features', () => {
    // Test alt text on images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.alt) {
            throw new Error('Image missing alt attribute');
        }
    });
    
    // Test ARIA labels on buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.textContent.trim() && !button.getAttribute('aria-label')) {
            throw new Error('Button missing text or aria-label');
        }
    });
    
    // Test proper heading hierarchy
    const h1s = document.querySelectorAll('h1');
    if (h1s.length === 0) {
        throw new Error('No H1 headings found');
    }
});

// Local Storage Tests
testRunner.addTest('Local Storage Functionality', () => {
    // Test localStorage is available
    if (typeof localStorage === 'undefined') {
        throw new Error('LocalStorage not available');
    }
    
    // Test setting and getting data
    try {
        localStorage.setItem('test-key', 'test-value');
        const value = localStorage.getItem('test-key');
        if (value !== 'test-value') {
            throw new Error('LocalStorage get/set not working');
        }
        localStorage.removeItem('test-key');
    } catch (error) {
        throw new Error('LocalStorage operations failed: ' + error.message);
    }
});

// Error Handling Tests
testRunner.addTest('Error Handling', () => {
    // Test console error handling
    const originalError = console.error;
    let errorCount = 0;
    
    console.error = function(...args) {
        errorCount++;
        originalError.apply(console, args);
    };
    
    // Simulate some operations
    setTimeout(() => {
        console.error = originalError;
        if (errorCount > 5) {
            console.warn(`High error count detected: ${errorCount} errors`);
        }
    }, 1000);
});

// Run tests when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => testRunner.runTests(), 1000);
    });
} else {
    setTimeout(() => testRunner.runTests(), 1000);
}

// Export for manual testing
window.WoolTechTests = {
    runTests: () => testRunner.runTests(),
    testUtils: TestUtils,
    testResults
};