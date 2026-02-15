// Cart State
let cart = JSON.parse(localStorage.getItem('verdant-cart')) || [];

// DOM Elements (Cached lazily to handle scripts loading before DOM)
const getCartDrawer = () => document.getElementById('cart-drawer');
const getCartItemsContainer = () => document.getElementById('cart-items');
const getCartCount = () => document.getElementById('cart-count');
const getCartTotal = () => document.getElementById('cart-total');
const getCartSubtotal = () => document.getElementById('cart-subtotal');
const getOverlay = () => document.getElementById('cart-overlay');

// Add to Cart Function
function addToCart(productId) {
    // Flatten products from global collectionsData
    const allProducts = Object.values(collectionsData).flatMap(c => c.products);
    const product = allProducts.find(p => p.id === productId);

    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
        openCart();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update Cart State & UI
function updateCart() {
    localStorage.setItem('verdant-cart', JSON.stringify(cart));
    renderCart();
    updateCount();
}

// Render Cart UI
function renderCart() {
    const container = getCartItemsContainer();
    if (!container) return;

    container.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const price = parseFloat(item.price.replace('$', ''));
        total += price * item.quantity;

        const itemEl = document.createElement('div');
        itemEl.className = 'flex gap-4 py-4 border-b border-black/5';
        itemEl.innerHTML = `
            <div class="size-20 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <div class="flex-1 flex flex-col justify-between">
                <div>
                    <div class="flex justify-between items-start mb-1">
                        <h4 class="font-display font-medium text-sm pr-4">${item.name}</h4>
                        <button onclick="removeFromCart('${item.id}')" class="text-xs opacity-50 hover:text-red-500 hover:opacity-100 transition-colors">
                            <span class="material-symbols-outlined text-sm">close</span>
                        </button>
                    </div>
                    <p class="text-xs opacity-60 font-serif italic">${item.price}</p>
                </div>
                <div class="flex items-center justify-between mt-2">
                    <div class="flex items-center gap-3 border border-black/10 rounded-full px-2 py-1">
                        <button onclick="updateQuantity('${item.id}', -1)" class="size-4 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors">-</button>
                        <span class="text-xs font-medium w-4 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)" class="size-4 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors">+</button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(itemEl);
    });

    const totalEl = getCartTotal();
    const subtotalEl = getCartSubtotal();
    if (totalEl) totalEl.innerText = `$${total.toFixed(2)}`;
    if (subtotalEl) subtotalEl.innerText = `$${total.toFixed(2)}`;
}

// Update Cart Count Badge
function updateCount() {
    const countEl = getCartCount();
    if (!countEl) {
        // Try to find any element with class 'cart-count-badge' if ID fails
        const badges = document.querySelectorAll('.cart-count-badge');
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        badges.forEach(badge => badge.innerText = count);
        return;
    }

    // Default Logic
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.innerText = count;

    // Animate badge
    countEl.classList.remove('animate-bounce');
    void countEl.offsetWidth; // Trigger reflow
    countEl.classList.add('animate-bounce');
}

// Drawer Controls
function openCart() {
    const drawer = getCartDrawer();
    const overlay = getOverlay();
    if (drawer) drawer.classList.remove('translate-x-full');
    if (overlay) overlay.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

function closeCart() {
    const drawer = getCartDrawer();
    const overlay = getOverlay();
    if (drawer) drawer.classList.add('translate-x-full');
    if (overlay) overlay.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCart();

    // Attach event listeners to close buttons if they exist
    const closeBtn = document.getElementById('close-cart');
    if (closeBtn) closeBtn.addEventListener('click', closeCart);

    const overlay = getOverlay();
    if (overlay) overlay.addEventListener('click', closeCart);
});
