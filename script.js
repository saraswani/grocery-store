const products = [
    // Fruits
    { id: 1, name: "Organic Red Apples (1kg)", price: 180, category: "Fruits", emoji: "🍎", desc: "Crisp and sweet organic apples." },
    { id: 7, name: "Ripe Avocados (2pc)", price: 250, category: "Fruits", emoji: "🥑", desc: "Imported creamy avocados." },
    { id: 8, name: "Fresh Strawberries (Pack)", price: 120, category: "Fruits", emoji: "🍓", desc: "Sweet and juicy local berries." },
    { id: 11, name: "Banana (Dozen)", price: 60, category: "Fruits", emoji: "🍌", desc: "Energy pack, perfect snack." },
    { id: 13, name: "Alphonso Mango (2pc)", price: 300, category: "Fruits", emoji: "🥭", desc: "The king of mangoes, sweet & pulpy." },
    { id: 14, name: "Green Grapes (500g)", price: 85, category: "Fruits", emoji: "🍇", desc: "Seedless and sweet green grapes." },
    
    // Vegetables
    { id: 2, name: "Garden Fresh Broccoli (500g)", price: 60, category: "Vegetables", emoji: "🥦", desc: "Packed with vitamins and nutrients." },
    { id: 6, name: "Crunchy Carrots (1kg)", price: 40, category: "Vegetables", emoji: "🥕", desc: "Perfect for salads and snacks." },
    { id: 9, name: "Cherry Tomatoes (250g)", price: 50, category: "Vegetables", emoji: "🍅", desc: "Bursting with flavor." },
    { id: 15, name: "Baby Spinach (200g)", price: 45, category: "Vegetables", emoji: "🥬", desc: "Freshly harvested organic baby spinach." },
    { id: 16, name: "Purple Cabbage (1pc)", price: 70, category: "Vegetables", emoji: "🥗", desc: "Crispy and vibrant purple cabbage." },
    
    // Dairy & Eggs
    { id: 3, name: "Fresh Milk (1L)", price: 65, category: "Dairy", emoji: "🥛", desc: "Farm-fresh creamy milk." },
    { id: 5, name: "Large Eggs (Set of 6)", price: 55, category: "Dairy", emoji: "🥚", desc: "Fresh farm eggs." },
    { id: 10, name: "Greek Yogurt (200g)", price: 80, category: "Dairy", emoji: "🍦", desc: "Thick, creamy, and high in protein." },
    { id: 12, name: "Paneer (200g)", price: 95, category: "Dairy", emoji: "🧀", desc: "Fresh milk solids for cooking." },
    { id: 17, name: "Amul Butter (100g)", price: 58, category: "Dairy", emoji: "🧈", desc: "Utterly butterly delicious butter." },
    
    // Bakery
    { id: 4, name: "Whole Wheat Bread", price: 45, category: "Bakery", emoji: "🍞", desc: "Freshly baked healthy whole wheat loaf." },
    { id: 18, name: "Chocolate Cookies (6pc)", price: 150, category: "Bakery", emoji: "🍪", desc: "Choco-chip loaded oven-fresh cookies." },
    { id: 19, name: "Croissant (2pc)", price: 180, category: "Bakery", emoji: "🥐", desc: "Buttery and flaky french style croissants." },
    
    // Snacks & Beverages
    { id: 20, name: "Roasted Almonds (100g)", price: 210, category: "Snacks", emoji: "🥜", desc: "Crunchy roasted and salted almonds." },
    { id: 21, name: "Cold Brew Coffee", price: 160, category: "Snacks", emoji: "☕", desc: "Smooth and energizing cold-pressed coffee." },
    { id: 22, name: "Dark Chocolate (1bar)", price: 190, category: "Snacks", emoji: "🍫", desc: "70% Cocoa premium dark chocolate." }
];

let cart = [];
let currentCategory = 'all';

// DOM Elements
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryTabs = document.getElementById('categoryTabs');
const cartDrawer = document.getElementById('cartDrawer');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const totalPriceEl = document.getElementById('totalPrice');
const cartCountEl = document.getElementById('cartCount');
const notification = document.getElementById('notification');
const checkoutBtn = document.querySelector('.checkout-btn');

// Functions
function renderProducts(filterStr = '', category = 'all') {
    productGrid.innerHTML = '';
    
    const filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(filterStr.toLowerCase());
        const matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });

    if(filtered.length === 0) {
        productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #7f8c8d;">No products found matching your search.</div>`;
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="emoji-container">${product.emoji}</div>
            <div class="product-info">
                <span class="category-tag">${product.category}</span>
                <h3>${product.name}</h3>
                <p>${product.desc}</p>
                <div class="product-footer">
                    <span class="price">₹${product.price}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">+</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showNotification();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div style="text-align: center; padding-top: 3rem;">
            <div style="font-size: 3rem; opacity: 0.3;">🛒</div>
            <p style="color: #7f8c8d; margin-top: 1rem;">Your cart is empty</p>
        </div>`;
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-emoji">${item.emoji}</div>
                <div class="cart-item-info">
                    <h4 style="font-size: 1rem; margin-bottom: 2px;">${item.name}</h4>
                    <span style="color: #7f8c8d; font-size: 0.85rem;">₹${item.price} x ${item.quantity}</span>
                </div>
                <div style="font-weight: 600;">₹${item.price * item.quantity}</div>
                <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #e74c3c; cursor: pointer; font-size: 1.2rem; margin-left: 10px;">✕</button>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    totalPriceEl.innerText = `₹${total}`;
    cartCountEl.innerText = count;
    
    // Store cart in localStorage for checkout page
    localStorage.setItem('cartItems', JSON.stringify(cart));
    localStorage.setItem('cartTotal', total);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function showNotification() {
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    window.location.href = 'checkout.html';
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    renderProducts(e.target.value, currentCategory);
});

categoryTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('category-pill')) {
        document.querySelectorAll('.category-pill').forEach(pill => pill.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        renderProducts(searchInput.value, currentCategory);
    }
});

openCartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
});

checkoutBtn.addEventListener('click', proceedToCheckout);

// Initial Render
renderProducts();
