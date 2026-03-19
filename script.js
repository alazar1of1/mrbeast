document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initCart();
    initSearch();
    initAuth();
    initNewsletter();
    initProductCards();
    initScrollEffects();
});

function initMobileMenu() {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.setAttribute('aria-label', 'Toggle menu');
    
    const header = document.querySelector('.main-header');
    header.appendChild(menuToggle);
    
    const topNav = document.querySelector('.top-nav');
    
    menuToggle.addEventListener('click', () => {
        topNav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        menuToggle.innerHTML = topNav.classList.contains('active') ? '✕' : '☰';
    });

    const style = document.createElement('style');
    style.textContent = `
        .menu-toggle {
            display: none;
            background: none;
            border: 2px solid var(--white);
            color: var(--white);
            padding: 8px 12px;
            font-size: 18px;
            cursor: pointer;
        }
        @media (max-width: 768px) {
            .menu-toggle {
                display: block;
            }
            .top-nav {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: var(--dark-gray);
                flex-direction: column;
                padding: 20px;
                gap: 15px;
                z-index: 100;
            }
            .top-nav.active {
                display: flex;
            }
            .top-nav .nav-link {
                padding: 10px 0;
                border-bottom: 1px solid var(--gray);
            }
            .main-header {
                position: relative;
            }
        }
    `;
    document.head.appendChild(style);
}

function initCart() {
    let cartCount = 0;
    const cartBtn = document.querySelector('.cart-btn');
    const headerRight = document.querySelector('.header-right');
    
    const cartBadge = document.createElement('span');
    cartBadge.className = 'cart-badge';
    cartBadge.textContent = '0';
    cartBtn.appendChild(cartBadge);
    
    const cartDrawer = createCartDrawer();
    document.body.appendChild(cartDrawer);
    
    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
    
    const closeDrawer = cartDrawer.querySelector('.close-drawer');
    closeDrawer.addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        document.body.style.overflow = '';
    });
    
    cartDrawer.addEventListener('click', (e) => {
        if (e.target === cartDrawer) {
            cartDrawer.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    window.addToCart = function(productName, price) {
        cartCount++;
        cartBadge.textContent = cartCount;
        cartBadge.classList.add('bump');
        setTimeout(() => cartBadge.classList.remove('bump'), 200);
        
        updateCartDrawer();
    };
}

function createCartDrawer() {
    const drawer = document.createElement('div');
    drawer.className = 'cart-drawer';
    drawer.innerHTML = `
        <div class="drawer-content">
            <div class="drawer-header">
                <h2>Your Cart</h2>
                <button class="close-drawer">✕</button>
            </div>
            <div class="cart-items"></div>
            <div class="cart-footer">
                <p class="cart-total">Total: <span>$0.00</span></p>
                <button class="checkout-btn">Go to Checkout</button>
            </div>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .cart-badge {
            background: var(--green);
            color: var(--black);
            font-size: 10px;
            font-weight: 700;
            padding: 2px 6px;
            border-radius: 50%;
            margin-left: 5px;
        }
        .cart-badge.bump {
            animation: bump 0.2s ease;
        }
        @keyframes bump {
            50% { transform: scale(1.3); }
        }
        .cart-drawer {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 1000;
        }
        .cart-drawer.open {
            display: block;
        }
        .drawer-content {
            position: absolute;
            right: 0;
            top: 0;
            bottom: 0;
            width: 400px;
            max-width: 100%;
            background: var(--dark-gray);
            padding: 20px;
            display: flex;
            flex-direction: column;
            animation: slideIn 0.3s ease;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
        .drawer-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 20px;
            border-bottom: 1px solid var(--gray);
            margin-bottom: 20px;
        }
        .drawer-header h2 {
            font-size: 18px;
            letter-spacing: 2px;
        }
        .close-drawer {
            background: none;
            border: none;
            color: var(--white);
            font-size: 20px;
            cursor: pointer;
        }
        .cart-items {
            flex: 1;
            overflow-y: auto;
        }
        .cart-item {
            display: flex;
            gap: 15px;
            padding: 15px 0;
            border-bottom: 1px solid var(--gray);
        }
        .cart-item img {
            width: 80px;
            height: 80px;
            object-fit: cover;
        }
        .cart-item-info h4 {
            font-size: 14px;
            margin-bottom: 5px;
        }
        .cart-item-info p {
            color: var(--green);
            font-weight: 600;
        }
        .cart-item-info .remove-item {
            color: var(--light-gray);
            font-size: 12px;
            cursor: pointer;
            margin-top: 10px;
            display: block;
        }
        .cart-item-info .remove-item:hover {
            color: #ff4444;
        }
        .cart-footer {
            padding-top: 20px;
            border-top: 1px solid var(--gray);
        }
        .cart-total {
            font-size: 18px;
            margin-bottom: 15px;
        }
        .cart-total span {
            color: var(--green);
            font-weight: 700;
        }
        .checkout-btn {
            width: 100%;
            background: var(--green);
            color: var(--black);
            border: none;
            padding: 15px;
            font-weight: 700;
            letter-spacing: 2px;
            cursor: pointer;
            transition: background 0.3s;
        }
        .checkout-btn:hover {
            background: var(--dark-green);
        }
        .empty-cart {
            text-align: center;
            padding: 40px 0;
            color: var(--light-gray);
        }
    `;
    document.head.appendChild(style);
    
    return drawer;
}

function updateCartDrawer() {
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total span');
    
    const products = document.querySelectorAll('.product-card');
    let total = 0;
    let html = '';
    
    products.forEach((product, index) => {
        if (window[`product${index}`]) {
            const p = window[`product${index}`];
            total += p.price;
            html += `
                <div class="cart-item">
                    <img src="${p.image}" alt="${p.name}">
                    <div class="cart-item-info">
                        <h4>${p.name}</h4>
                        <p>$${p.price.toFixed(2)}</p>
                        <span class="remove-item" onclick="removeFromCart(${index})">Remove</span>
                    </div>
                </div>
            `;
        }
    });
    
    if (html === '') {
        html = '<div class="empty-cart">Your cart is empty!</div>';
    }
    
    cartItems.innerHTML = html;
    cartTotal.textContent = '$' + total.toFixed(2);
}

window.removeFromCart = function(index) {
    delete window[`product${index}`];
    updateCartDrawer();
    const cartBadge = document.querySelector('.cart-badge');
    let count = parseInt(cartBadge.textContent) - 1;
    cartBadge.textContent = Math.max(0, count);
};

function initSearch() {
    const searchBtn = document.querySelector('.search-btn');
    const headerRight = document.querySelector('.header-right');
    
    const searchOverlay = document.createElement('div');
    searchOverlay.className = 'search-overlay';
    searchOverlay.innerHTML = `
        <div class="search-container">
            <input type="text" placeholder="Search products..." class="search-input">
            <button class="close-search">✕</button>
        </div>
        <div class="search-results"></div>
    `;
    document.body.appendChild(searchOverlay);
    
    const style = document.createElement('style');
    style.textContent = `
        .search-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.95);
            z-index: 2000;
            padding: 100px 20px;
        }
        .search-overlay.active {
            display: block;
        }
        .search-container {
            max-width: 600px;
            margin: 0 auto;
            display: flex;
            gap: 15px;
        }
        .search-input {
            flex: 1;
            padding: 15px 20px;
            font-size: 18px;
            background: var(--dark-gray);
            border: 2px solid var(--gray);
            color: var(--white);
        }
        .search-input:focus {
            outline: none;
            border-color: var(--green);
        }
        .close-search {
            background: none;
            border: none;
            color: var(--white);
            font-size: 24px;
            cursor: pointer;
        }
        .search-results {
            max-width: 600px;
            margin: 30px auto 0;
        }
        .search-result-item {
            padding: 15px;
            background: var(--dark-gray);
            margin-bottom: 10px;
            cursor: pointer;
            transition: background 0.3s;
        }
        .search-result-item:hover {
            background: var(--gray);
        }
        .search-result-item h4 {
            margin-bottom: 5px;
        }
        .search-result-item p {
            color: var(--green);
        }
    `;
    document.head.appendChild(style);
    
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchOverlay.querySelector('.search-input').focus();
    });
    
    searchOverlay.querySelector('.close-search').addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });
    
    const searchInput = searchOverlay.querySelector('.search-input');
    const products = [
        { name: 'Authentic Beast Edition Baseball Jersey', price: 58.79 },
        { name: 'Beast Athletics Flame Shorts', price: 29.39 },
        { name: 'MB Panther Baseball Shorts', price: 29.39 },
        { name: 'Pro Series Baseball - 2 Pack', price: 14.69 },
        { name: 'MrBeast x NARUTO Mitsumeru Tee', price: 29.39 },
        { name: 'MrBeast x NARUTO Shuriken Zip Hoodie', price: 44.09 }
    ];
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const results = document.querySelector('.search-results');
        
        if (query.length < 2) {
            results.innerHTML = '';
            return;
        }
        
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query)
        );
        
        results.innerHTML = filtered.map(p => `
            <div class="search-result-item">
                <h4>${p.name}</h4>
                <p>$${p.price.toFixed(2)}</p>
            </div>
        `).join('') || '<p style="color: var(--light-gray); text-align: center;">No products found</p>';
    });
}

function initAuth() {
    const loginBtn = document.querySelector('.login-btn');
    const modal = document.getElementById('auth-modal');
    const closeModal = modal.querySelector('.close-modal');
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    loginBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            if (tab.dataset.tab === 'login') {
                loginForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                signupForm.classList.add('active');
                loginForm.classList.remove('active');
            }
        });
    });
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        
        if (email && password) {
            showNotification('Login successful! Welcome back.');
            modal.classList.remove('active');
            document.body.style.overflow = '';
            loginBtn.textContent = 'Account';
            loginBtn.classList.add('logged-in');
        }
    });
    
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = signupForm.querySelectorAll('input');
        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;
        
        if (password !== confirmPassword) {
            showNotification('Passwords do not match!');
            return;
        }
        
        if (password.length < 6) {
            showNotification('Password must be at least 6 characters!');
            return;
        }
        
        showNotification('Account created successfully!');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        loginBtn.textContent = 'Account';
        loginBtn.classList.add('logged-in');
    });
}

function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        const email = input.value;
        
        if (email && email.includes('@')) {
            const btn = form.querySelector('button');
            btn.textContent = 'Subscribed!';
            btn.style.background = '#00b85c';
            input.value = '';
            
            setTimeout(() => {
                btn.textContent = 'Submit';
                btn.style.background = '';
            }, 3000);
        }
    });
}

function initProductCards() {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach((product, index) => {
        const img = product.querySelector('.product-image img').src;
        const name = product.querySelector('h3').textContent;
        const priceText = product.querySelector('.price').textContent;
        const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 29.39;
        
        window[`product${index}`] = { name, price, image: img };
        
        product.style.cursor = 'pointer';
        product.addEventListener('click', () => {
            if (!product.querySelector('.sold-out')) {
                window.addToCart(name, price);
                showNotification(`${name} added to cart!`);
            }
        });
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--green);
            color: var(--black);
            padding: 15px 25px;
            font-weight: 600;
            z-index: 3000;
            animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
            from { transform: translateY(100px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .category-card, .stat').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        .fade-in {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-in.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(fadeStyle);
    
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.main-header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    const headerStyle = document.createElement('style');
    headerStyle.textContent = `
        .main-header.scrolled {
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 20px rgba(0,0,0,0.5);
        }
    `;
    document.head.appendChild(headerStyle);
}
