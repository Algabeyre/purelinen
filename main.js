// Pure Linen Living - Main JavaScript File
// Handles all interactive functionality across the website

// Global Variables
let cart = JSON.parse(localStorage.getItem('pureLinenCart')) || [];
let currentModalProduct = null;
let currentQuantity = 1;
let selectedSize = null;
let selectedColor = 'oatmeal';

// Product Database
const products = [
    // Clothing
    { id: 1, name: 'Flowing Linen Dress', category: 'clothing', price: 189, colors: ['oatmeal', 'sage', 'rose'], sizes: ['XS', 'S', 'M', 'L', 'XL'], image: 'https://kimi-web-img.moonshot.cn/img/nomadthelabel.com/a2853337d5aa8481e2b738eb53ac11a8f466a2c9.jpg', description: 'Effortless elegance meets sustainable luxury in this flowing linen dress.' },
    { id: 2, name: 'Classic Linen Shirt', category: 'clothing', price: 129, colors: ['white', 'flax', 'charcoal'], sizes: ['XS', 'S', 'M', 'L', 'XL'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Timeless button-down shirt crafted from premium European linen.' },
    { id: 3, name: 'Linen Wide-Leg Trousers', category: 'clothing', price: 159, colors: ['oatmeal', 'sage', 'charcoal'], sizes: ['XS', 'S', 'M', 'L', 'XL'], image: 'https://kimi-web-img.moonshot.cn/img/lushfabric.com/f84671e76f9d069c8683484ac1c95cd1ab65e27c.jpg', description: 'Comfortable wide-leg trousers that drape beautifully.' },
    { id: 4, name: 'Linen Blazer', category: 'clothing', price: 229, colors: ['charcoal', 'sage', 'flax'], sizes: ['XS', 'S', 'M', 'L', 'XL'], image: 'https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/d6ce78b983b390fc110f27bbdd702afdb8daf4db.jpeg', description: 'Structured blazer perfect for professional settings.' },
    { id: 5, name: 'Linen Summer Dress', category: 'clothing', price: 169, colors: ['rose', 'sage', 'white'], sizes: ['XS', 'S', 'M', 'L', 'XL'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Light and airy dress perfect for warm weather.' },
    { id: 6, name: 'Linen Jumpsuit', category: 'clothing', price: 199, colors: ['charcoal', 'oatmeal', 'sage'], sizes: ['XS', 'S', 'M', 'L', 'XL'], image: 'https://kimi-web-img.moonshot.cn/img/nomadthelabel.com/a2853337d5aa8481e2b738eb53ac11a8f466a2c9.jpg', description: 'One-piece elegance with adjustable waist tie.' },
    
    // Bedding
    { id: 7, name: 'Premium Bedding Set', category: 'bedding', price: 299, colors: ['white', 'oatmeal', 'flax'], sizes: ['Twin', 'Full', 'Queen', 'King'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Complete bedding set including duvet cover and pillowcases.' },
    { id: 8, name: 'Linen Duvet Cover', category: 'bedding', price: 189, colors: ['white', 'oatmeal', 'sage'], sizes: ['Twin', 'Full', 'Queen', 'King'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Luxurious duvet cover that gets softer with every wash.' },
    { id: 9, name: 'Linen Sheet Set', category: 'bedding', price: 159, colors: ['white', 'flax', 'oatmeal'], sizes: ['Twin', 'Full', 'Queen', 'King'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Breathable sheets for year-round comfort.' },
    { id: 10, name: 'Linen Pillowcases', category: 'bedding', price: 49, colors: ['white', 'oatmeal', 'sage'], sizes: ['Standard', 'Queen', 'King'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Set of two pillowcases in premium European linen.' },
    { id: 11, name: 'Linen Throw Blanket', category: 'bedding', price: 129, colors: ['sage', 'rose', 'charcoal'], sizes: ['Throw'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Cozy throw blanket perfect for layering.' },
    { id: 12, name: 'Linen Bed Skirt', category: 'bedding', price: 89, colors: ['white', 'oatmeal', 'flax'], sizes: ['Twin', 'Full', 'Queen', 'King'], image: 'https://kimi-web-img.moonshot.cn/img/cultiver.com/4b0f5ca2501330dac0e9528b8751dbb0edc1e65a.jpg', description: 'Tailored bed skirt for a finished look.' },
    
    // Tableware
    { id: 13, name: 'Dining Table Collection', category: 'tableware', price: 149, colors: ['white', 'oatmeal', 'sage'], sizes: ['4-person', '6-person', '8-person'], image: 'https://kimi-web-img.moonshot.cn/img/lushfabric.com/f84671e76f9d069c8683484ac1c95cd1ab65e27c.jpg', description: 'Complete table linen set including tablecloth and napkins.' },
    { id: 14, name: 'Linen Tablecloth', category: 'tableware', price: 89, colors: ['white', 'oatmeal', 'flax'], sizes: ['60x90', '70x108', '70x126'], image: 'https://kimi-web-img.moonshot.cn/img/lushfabric.com/f84671e76f9d069c8683484ac1c95cd1ab65e27c.jpg', description: 'Elegant tablecloth for special occasions.' },
    { id: 15, name: 'Linen Napkins', category: 'tableware', price: 39, colors: ['white', 'sage', 'rose'], sizes: ['Set of 4', 'Set of 6', 'Set of 8'], image: 'https://kimi-web-img.moonshot.cn/img/lushfabric.com/f84671e76f9d069c8683484ac1c95cd1ab65e27c.jpg', description: 'Set of premium linen napkins.' },
    { id: 16, name: 'Linen Table Runner', category: 'tableware', price: 59, colors: ['oatmeal', 'sage', 'charcoal'], sizes: ['72-inch', '90-inch', '108-inch'], image: 'https://kimi-web-img.moonshot.cn/img/lushfabric.com/f84671e76f9d069c8683484ac1c95cd1ab65e27c.jpg', description: 'Beautiful table runner for everyday elegance.' },
    { id: 17, name: 'Linen Placemats', category: 'tableware', price: 69, colors: ['white', 'oatmeal', 'sage'], sizes: ['Set of 4', 'Set of 6', 'Set of 8'], image: 'https://kimi-web-img.moonshot.cn/img/lushfabric.com/f84671e76f9d069c8683484ac1c95cd1ab65e27c.jpg', description: 'Set of elegant linen placemats.' },
    
    // Home Decor
    { id: 18, name: 'Linen Curtains', category: 'decor', price: 179, colors: ['white', 'oatmeal', 'sage'], sizes: ['84-inch', '96-inch', '108-inch'], image: 'https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/d6ce78b983b390fc110f27bbdd702afdb8daf4db.jpeg', description: 'Flowing curtains that filter light beautifully.' },
    { id: 19, name: 'Linen Cushions', category: 'decor', price: 59, colors: ['sage', 'rose', 'charcoal'], sizes: ['18x18', '20x20', '22x22'], image: 'https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/d6ce78b983b390fc110f27bbdd702afdb8daf4db.jpeg', description: 'Set of two linen cushion covers.' },
    { id: 20, name: 'Linen Storage Basket', category: 'decor', price: 79, colors: ['oatmeal', 'sage', 'charcoal'], sizes: ['Medium', 'Large'], image: 'https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/d6ce78b983b390fc110f27bbdd702afdb8daf4db.jpeg', description: 'Functional storage with natural beauty.' },
];

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    updateCartDisplay();
    initializeEventListeners();
    initializeAnimations();
    
    // Page-specific initialization
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'products':
            initializeProductsPage();
            break;
        case 'cart':
            initializeCartPage();
            break;
        case 'about':
            initializeAboutPage();
            break;
    }
}

// Get Current Page
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('products.html')) return 'products';
    if (path.includes('cart.html')) return 'cart';
    if (path.includes('about.html')) return 'about';
    return 'index';
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Cart functionality
    const cartToggle = document.getElementById('cart-toggle');
    const closeCart = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    
    if (cartToggle) {
        cartToggle.addEventListener('click', openCart);
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
    
    // Mobile menu
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Add to cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productData = {
                name: e.target.dataset.product,
                price: parseFloat(e.target.dataset.price),
                image: e.target.dataset.image,
                id: Date.now() + Math.random()
            };
            addToCart(productData);
        }
    });
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSignup);
    }
}

// Initialize Animations
function initializeAnimations() {
    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Initialize Home Page
function initializeHomePage() {
    // Initialize featured products carousel
    if (document.getElementById('featured-products')) {
        new Splide('#featured-products', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            breakpoints: {
                768: {
                    perPage: 1,
                },
                1024: {
                    perPage: 2,
                }
            }
        }).mount();
    }
    
    // Initialize sustainability chart
    initializeSustainabilityChart();
}

// Initialize Products Page
function initializeProductsPage() {
    displayProducts(products);
    initializeFilters();
    initializeProductModal();
    
    // Check for category parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        filterProductsByCategory(category);
    }
}

// Initialize Cart Page
function initializeCartPage() {
    displayCartItems();
    initializeCheckout();
    
    // Discount code functionality
    const applyDiscountBtn = document.getElementById('apply-discount');
    if (applyDiscountBtn) {
        applyDiscountBtn.addEventListener('click', applyDiscountCode);
    }
    
    // Continue shopping button
    const continueShoppingBtn = document.getElementById('continue-shopping');
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-now');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }
}

// Initialize About Page
function initializeAboutPage() {
    initializeImpactChart();
}

// Cart Functions
function addToCart(product) {
    const existingItem = cart.find(item => 
        item.name === product.name && 
        item.color === (product.color || 'oatmeal') && 
        item.size === (product.size || 'M')
    );
    
    if (existingItem) {
        existingItem.quantity += product.quantity || 1;
    } else {
        cart.push({
            ...product,
            quantity: product.quantity || 1,
            color: product.color || 'oatmeal',
            size: product.size || 'M'
        });
    }
    
    saveCart();
    updateCartDisplay();
    showCartNotification(product.name);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
    
    // Refresh cart page if we're on it
    if (getCurrentPage() === 'cart') {
        displayCartItems();
    }
}

function updateCartQuantity(itemId, newQuantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartDisplay();
            
            // Refresh cart page if we're on it
            if (getCurrentPage() === 'cart') {
                displayCartItems();
            }
        }
    }
}

function saveCart() {
    localStorage.setItem('pureLinenCart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update cart count badge
    if (cartCount) {
        if (totalItems > 0) {
            cartCount.textContent = totalItems;
            cartCount.classList.remove('hidden');
        } else {
            cartCount.classList.add('hidden');
        }
    }
    
    // Update cart total
    if (cartTotal) {
        cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    }
    
    // Update cart items display
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-gray-500 text-center">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="flex items-center gap-4 p-4 border-b border-gray-200">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                    <div class="flex-1">
                        <h4 class="font-semibold text-sm">${item.name}</h4>
                        <p class="text-xs text-gray-600">${item.color} • ${item.size}</p>
                        <p class="text-sage-green font-semibold">$${item.price}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" class="w-6 h-6 bg-gray-200 rounded-full text-xs">-</button>
                        <span class="text-sm font-semibold">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" class="w-6 h-6 bg-gray-200 rounded-full text-xs">+</button>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-700">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            `).join('');
        }
    }
}

function openCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('translate-x-full');
        cartOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.add('translate-x-full');
        cartOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function showCartNotification(productName) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-sage-green text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.innerHTML = `
        <div class="flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>Added ${productName} to cart!</span>
        </div>
    `;
    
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
    }, 3000);
}

// Product Functions
function displayProducts(productsToShow = products) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card reveal" onclick="openProductModal(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
            <div class="p-6">
                <h4 class="font-display text-lg font-semibold mb-2">${product.name}</h4>
                <p class="text-gray-600 text-sm mb-4">${product.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-xl font-bold text-sage-green">$${product.price}</span>
                    <button class="add-to-cart bg-sage-green text-white px-4 py-2 rounded-full hover:bg-forest-green transition-colors text-sm" 
                            data-product="${product.name}" 
                            data-price="${product.price}" 
                            data-image="${product.image}"
                            onclick="event.stopPropagation()">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update product count
    const productCount = document.getElementById('product-count');
    if (productCount) {
        productCount.textContent = `Showing ${productsToShow.length} products`;
    }
    
    // Re-initialize reveal animations for new products
    setTimeout(() => {
        initializeAnimations();
    }, 100);
}

function initializeFilters() {
    // Category filters
    const categoryFilters = document.querySelectorAll('.category-filter');
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });
    
    // Price slider
    const priceSlider = document.getElementById('price-slider');
    const priceDisplay = document.getElementById('price-display');
    
    if (priceSlider && priceDisplay) {
        priceSlider.addEventListener('input', function() {
            priceDisplay.textContent = `$${this.value}`;
            applyFilters();
        });
    }
    
    // Color filters
    const colorFilters = document.querySelectorAll('.color-filter');
    colorFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            this.classList.toggle('selected');
            applyFilters();
        });
    });
    
    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', applyFilters);
    }
    
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    
    // Clear filters
    const clearFilters = document.getElementById('clear-filters');
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }
}

function applyFilters() {
    let filteredProducts = [...products];
    
    // Category filter
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);
    
    if (selectedCategories.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            selectedCategories.includes(product.category)
        );
    }
    
    // Price filter
    const priceSlider = document.getElementById('price-slider');
    if (priceSlider) {
        const maxPrice = parseFloat(priceSlider.value);
        filteredProducts = filteredProducts.filter(product => 
            product.price <= maxPrice
        );
    }
    
    // Color filter
    const selectedColors = Array.from(document.querySelectorAll('.color-filter.selected'))
        .map(el => el.dataset.color);
    
    if (selectedColors.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            product.colors.some(color => selectedColors.includes(color))
        );
    }
    
    // Search filter
    const searchInput = document.getElementById('search-input');
    if (searchInput && searchInput.value.trim()) {
        const searchTerm = searchInput.value.toLowerCase();
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sort products
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        const sortBy = sortSelect.value;
        switch(sortBy) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                // Keep original order for 'featured' and 'newest'
                break;
        }
    }
    
    displayProducts(filteredProducts);
    updateActiveFilters();
}

function updateActiveFilters() {
    const activeFiltersDiv = document.getElementById('active-filters');
    const filterTagsDiv = document.getElementById('filter-tags');
    
    if (!activeFiltersDiv || !filterTagsDiv) return;
    
    const filters = [];
    
    // Category filters
    document.querySelectorAll('.category-filter:checked').forEach(filter => {
        filters.push({ type: 'category', value: filter.value, label: filter.value });
    });
    
    // Color filters
    document.querySelectorAll('.color-filter.selected').forEach(filter => {
        filters.push({ type: 'color', value: filter.dataset.color, label: filter.dataset.color });
    });
    
    if (filters.length > 0) {
        activeFiltersDiv.classList.remove('hidden');
        filterTagsDiv.innerHTML = filters.map(filter => `
            <span class="filter-tag">
                ${filter.label}
                <button onclick="removeFilter('${filter.type}', '${filter.value}')">&times;</button>
            </span>
        `).join('');
    } else {
        activeFiltersDiv.classList.add('hidden');
    }
}

function removeFilter(type, value) {
    if (type === 'category') {
        const checkbox = document.querySelector(`.category-filter[value="${value}"]`);
        if (checkbox) checkbox.checked = false;
    } else if (type === 'color') {
        const colorFilter = document.querySelector(`.color-filter[data-color="${value}"]`);
        if (colorFilter) colorFilter.classList.remove('selected');
    }
    
    applyFilters();
}

function clearAllFilters() {
    // Clear category filters
    document.querySelectorAll('.category-filter').forEach(cb => cb.checked = false);
    
    // Clear color filters
    document.querySelectorAll('.color-filter').forEach(cf => cf.classList.remove('selected'));
    
    // Reset price slider
    const priceSlider = document.getElementById('price-slider');
    const priceDisplay = document.getElementById('price-display');
    if (priceSlider && priceDisplay) {
        priceSlider.value = 500;
        priceDisplay.textContent = '$500';
    }
    
    // Clear search
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    
    // Reset sort
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'featured';
    
    applyFilters();
}

function filterProductsByCategory(category) {
    const categoryFilter = document.querySelector(`.category-filter[value="${category}"]`);
    if (categoryFilter) {
        categoryFilter.checked = true;
        applyFilters();
    }
}

// Product Modal Functions
function initializeProductModal() {
    const modal = document.getElementById('product-modal');
    const closeModal = document.getElementById('close-modal');
    
    if (closeModal) {
        closeModal.addEventListener('click', closeProductModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeProductModal();
            }
        });
    }
    
    // Modal quantity controls
    const decreaseQty = document.getElementById('decrease-qty');
    const increaseQty = document.getElementById('increase-qty');
    
    if (decreaseQty) {
        decreaseQty.addEventListener('click', () => {
            if (currentQuantity > 1) {
                currentQuantity--;
                updateModalQuantityDisplay();
            }
        });
    }
    
    if (increaseQty) {
        increaseQty.addEventListener('click', () => {
            currentQuantity++;
            updateModalQuantityDisplay();
        });
    }
    
    // Modal add to cart
    const modalAddToCart = document.getElementById('modal-add-to-cart');
    if (modalAddToCart) {
        modalAddToCart.addEventListener('click', addCurrentProductToCart);
    }
    
    // Size and color selection
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('size-option')) {
            document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
            e.target.classList.add('selected');
            selectedSize = e.target.dataset.size;
        }
        
        if (e.target.classList.contains('color-option')) {
            document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
            e.target.classList.add('selected');
            selectedColor = e.target.dataset.color;
        }
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentModalProduct = product;
    currentQuantity = 1;
    selectedSize = product.sizes ? product.sizes[0] : null;
    selectedColor = product.colors[0];
    
    // Update modal content
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-image').alt = product.name;
    document.getElementById('modal-price').textContent = `$${product.price}`;
    document.getElementById('modal-description').textContent = product.description;
    
    // Update size options
    const sizeSelection = document.getElementById('size-selection');
    if (product.sizes && product.sizes.length > 0) {
        sizeSelection.classList.remove('hidden');
        const sizeOptions = sizeSelection.querySelector('.size-option').parentElement;
        sizeOptions.innerHTML = product.sizes.map(size => 
            `<div class="size-option ${size === selectedSize ? 'selected' : ''}" data-size="${size}">${size}</div>`
        ).join('');
    } else {
        sizeSelection.classList.add('hidden');
    }
    
    // Update color options
    const colorOptions = document.querySelectorAll('#product-modal .color-option');
    colorOptions.forEach(option => {
        if (product.colors.includes(option.dataset.color)) {
            option.style.display = 'block';
            option.classList.toggle('selected', option.dataset.color === selectedColor);
        } else {
            option.style.display = 'none';
        }
    });
    
    updateModalQuantityDisplay();
    
    // Show modal
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function updateModalQuantityDisplay() {
    const quantityDisplay = document.getElementById('quantity-display');
    if (quantityDisplay) {
        quantityDisplay.textContent = currentQuantity;
    }
}

function addCurrentProductToCart() {
    if (!currentModalProduct) return;
    
    const productToAdd = {
        ...currentModalProduct,
        quantity: currentQuantity,
        color: selectedColor,
        size: selectedSize,
        id: Date.now() + Math.random()
    };
    
    addToCart(productToAdd);
    closeProductModal();
}

// Cart Page Functions
function displayCartItems() {
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCart = document.getElementById('empty-cart');
    const cartContent = document.getElementById('cart-content');
    
    if (!cartItemsList) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.classList.remove('hidden');
        if (cartContent) cartContent.classList.add('hidden');
        return;
    }
    
    if (emptyCart) emptyCart.classList.add('hidden');
    if (cartContent) cartContent.classList.remove('hidden');
    
    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item p-6">
            <div class="flex items-center gap-6">
                <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded-lg">
                <div class="flex-1">
                    <h3 class="font-display text-xl font-bold mb-2">${item.name}</h3>
                    <p class="text-gray-600 mb-2">Color: ${item.color} • Size: ${item.size}</p>
                    <p class="text-sage-green font-bold text-xl">$${item.price}</p>
                </div>
                <div class="flex items-center gap-4">
                    <div class="flex items-center gap-2">
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" 
                                class="quantity-btn" 
                                ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                        <span class="text-lg font-semibold w-8 text-center">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" 
                                class="quantity-btn">+</button>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" 
                            class="text-red-500 hover:text-red-700 p-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const itemCount = document.getElementById('item-count');
    const subtotal = document.getElementById('subtotal');
    const tax = document.getElementById('tax');
    const total = document.getElementById('total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = subtotalAmount * 0.08; // 8% tax
    const totalAmount = subtotalAmount + taxAmount;
    
    if (itemCount) itemCount.textContent = totalItems;
    if (subtotal) subtotal.textContent = `$${subtotalAmount.toFixed(2)}`;
    if (tax) tax.textContent = `$${taxAmount.toFixed(2)}`;
    if (total) total.textContent = `$${totalAmount.toFixed(2)}`;
}

function applyDiscountCode() {
    const discountInput = document.getElementById('discount-code');
    const discountMessage = document.getElementById('discount-message');
    
    if (!discountInput || !discountMessage) return;
    
    const code = discountInput.value.trim().toUpperCase();
    
    // Simple discount code validation
    if (code === 'LINEN10') {
        discountMessage.textContent = '10% discount applied!';
        discountMessage.className = 'text-sm mt-2 text-green-600';
        discountMessage.classList.remove('hidden');
        
        // Apply discount (in a real app, this would recalculate totals)
        // For demo purposes, we'll just show the message
    } else if (code) {
        discountMessage.textContent = 'Invalid discount code';
        discountMessage.className = 'text-sm mt-2 text-red-600';
        discountMessage.classList.remove('hidden');
    }
}

// Checkout Functions
function initializeCheckout() {
    // Initialize checkout modal forms
    const customerForm = document.getElementById('customer-form');
    const shippingForm = document.getElementById('shipping-form');
    const paymentForm = document.getElementById('payment-form');
    
    if (customerForm) {
        customerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            goToCheckoutStep(2);
        });
    }
    
    if (shippingForm) {
        shippingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            goToCheckoutStep(3);
        });
    }
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            completeOrder();
        });
    }
    
    // Navigation buttons
    const backToInfo = document.getElementById('back-to-info');
    const backToShipping = document.getElementById('back-to-shipping');
    const closeCheckout = document.getElementById('close-checkout');
    
    if (backToInfo) {
        backToInfo.addEventListener('click', () => goToCheckoutStep(1));
    }
    
    if (backToShipping) {
        backToShipping.addEventListener('click', () => goToCheckoutStep(2));
    }
    
    if (closeCheckout) {
        closeCheckout.addEventListener('click', closeCheckoutModal);
    }
    
    // Success modal buttons
    const continueShoppingSuccess = document.getElementById('continue-shopping-success');
    const closeSuccess = document.getElementById('close-success');
    
    if (continueShoppingSuccess) {
        continueShoppingSuccess.addEventListener('click', () => {
            closeSuccessModal();
            window.location.href = 'products.html';
        });
    }
    
    if (closeSuccess) {
        closeSuccess.addEventListener('click', closeSuccessModal);
    }
}

function openCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        goToCheckoutStep(1);
        updatePaymentSummary();
    }
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function goToCheckoutStep(step) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    
    // Show current step
    const currentStep = document.getElementById(`step-${step}`);
    if (currentStep) {
        currentStep.classList.add('active');
    }
    
    // Update step indicators
    for (let i = 1; i <= 3; i++) {
        const indicator = document.getElementById(`step-${i}-indicator`);
        const line = document.getElementById(`line-${i}`);
        
        if (indicator) {
            if (i < step) {
                indicator.classList.add('completed');
                indicator.classList.remove('active');
            } else if (i === step) {
                indicator.classList.add('active');
                indicator.classList.remove('completed');
            } else {
                indicator.classList.remove('active', 'completed');
            }
        }
        
        if (line && i < step) {
            line.classList.add('completed');
        } else if (line) {
            line.classList.remove('completed');
        }
    }
}

function updatePaymentSummary() {
    const paymentSummary = document.getElementById('payment-summary');
    if (!paymentSummary) return;
    
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = subtotalAmount * 0.08;
    const totalAmount = subtotalAmount + taxAmount;
    
    paymentSummary.innerHTML = `
        <div class="flex justify-between">
            <span>Subtotal (${cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
            <span>$${subtotalAmount.toFixed(2)}</span>
        </div>
        <div class="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
        </div>
        <div class="flex justify-between">
            <span>Tax</span>
            <span>$${taxAmount.toFixed(2)}</span>
        </div>
        <div class="border-t pt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span>$${totalAmount.toFixed(2)}</span>
        </div>
    `;
}

function completeOrder() {
    // Simulate order processing
    setTimeout(() => {
        closeCheckoutModal();
        showSuccessModal();
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartDisplay();
    }, 1000);
}

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Newsletter Functions
function handleNewsletterSignup(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('email');
    if (!emailInput) return;
    
    const email = emailInput.value;
    
    // Simple email validation
    if (email && email.includes('@')) {
        // Show success message
        const form = e.target;
        const originalText = form.innerHTML;
        
        form.innerHTML = `
            <div class="text-center">
                <div class="text-sage-green font-semibold mb-2">Thank you for subscribing!</div>
                <div class="text-sm text-gray-600">Use code LINEN10 for 10% off your first order.</div>
            </div>
        `;
        
        // Reset form after 5 seconds
        setTimeout(() => {
            form.innerHTML = originalText;
            emailInput.value = '';
            
            // Re-attach event listener
            form.addEventListener('submit', handleNewsletterSignup);
        }, 5000);
    }
}

// Chart Functions
function initializeSustainabilityChart() {
    const chartElement = document.getElementById('sustainability-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        title: {
            text: 'Environmental Impact Comparison',
            left: 'center',
            textStyle: {
                fontSize: 18,
                fontWeight: 'bold',
                color: '#3A3A3A'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            data: ['Water Usage (L)', 'CO2 Emissions (kg)', 'Pesticides (kg)'],
            bottom: 10
        },
        xAxis: {
            type: 'category',
            data: ['Linen', 'Cotton', 'Polyester']
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                name: 'Water Usage (L)',
                type: 'bar',
                data: [6.4, 2700, 0],
                itemStyle: {
                    color: '#9CAF88'
                }
            },
            {
                name: 'CO2 Emissions (kg)',
                type: 'bar',
                data: [3.7, 5.9, 18.5],
                itemStyle: {
                    color: '#4A5D23'
                }
            },
            {
                name: 'Pesticides (kg)',
                type: 'bar',
                data: [0, 0.8, 0],
                itemStyle: {
                    color: '#C17B5A'
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeImpactChart() {
    const chartElement = document.getElementById('impact-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        title: {
            text: 'Our Sustainability Impact Over Time',
            left: 'center',
            textStyle: {
                fontSize: 18,
                fontWeight: 'bold',
                color: '#3A3A3A'
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['CO2 Saved (tonnes)', 'Water Saved (L)', 'Products Sold'],
            bottom: 10
        },
        xAxis: {
            type: 'category',
            data: ['2018', '2019', '2020', '2021', '2022', '2023', '2024']
        },
        yAxis: [
            {
                type: 'value',
                name: 'Environmental Impact',
                position: 'left'
            },
            {
                type: 'value',
                name: 'Products Sold',
                position: 'right'
            }
        ],
        series: [
            {
                name: 'CO2 Saved (tonnes)',
                type: 'line',
                data: [0, 12, 28, 45, 67, 89, 120],
                itemStyle: {
                    color: '#9CAF88'
                }
            },
            {
                name: 'Water Saved (L)',
                type: 'line',
                data: [0, 15000, 35000, 58000, 85000, 120000, 160000],
                itemStyle: {
                    color: '#4A5D23'
                }
            },
            {
                name: 'Products Sold',
                type: 'bar',
                yAxisIndex: 1,
                data: [0, 150, 380, 650, 950, 1400, 2000],
                itemStyle: {
                    color: '#C17B5A'
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Utility Functions
function toggleMobileMenu() {
    // Mobile menu toggle functionality
    console.log('Mobile menu toggled');
}

// Global functions for onclick handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.openProductModal = openProductModal;
window.removeFilter = removeFilter;