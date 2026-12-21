
// ========================================
// GIFTORA - PERSONALIZED GIFT STORE
// ========================================

// Product collection
const products = [
    {
        id: 1,
        name: "The Celebration Box",
        category: "Gift Boxes",
        price: 4500,
        description: "A beautiful collection for life's happiest moments.",
        image: "https://giftora-products-2026.s3.ap-southeast-2.amazonaws.com/product-1.jpg",
        tag: "BESTSELLER"
    },
    {
        id: 2,
        name: "Blush Rose Bouquet",
        category: "Flowers",
        price: 2800,
        description: "Elegant roses to express what words cannot.",
        image: "https://giftora-products-2026.s3.ap-southeast-2.amazonaws.com/product-2.jpg",
        tag: "POPULAR"
    },
    {
        id: 3,
        name: "Golden Charm Bracelet",
        category: "Accessories",
        price: 3200,
        description: "A timeless accessory for someone special.",
        image: "https://giftora-products-2026.s3.ap-southeast-2.amazonaws.com/product-3.jpg",
        tag: "NEW"
    },
    {
        id: 4,
        name: "Vanilla Dream Candle",
        category: "Home & Living",
        price: 1800,
        description: "A warm and relaxing scent for cozy evenings.",
        image: "https://giftora-products-2026.s3.ap-southeast-2.amazonaws.com/product-4.jpg",
        tag: "FAVOURITE"
    },
    {
        id: 5,
        name: "Luxury Surprise Hamper",
        category: "Gift Boxes",
        price: 6500,
        description: "A premium hamper filled with delightful surprises.",
        image: "https://giftora-products-2026.s3.ap-southeast-2.amazonaws.com/product-5.jpg",
        tag: "PREMIUM"
    },
    {
        id: 6,
        name: "Elegant Gift Set",
        category: "Accessories",
        price: 3900,
        description: "A thoughtful gift set for unforgettable occasions.",
        image: "https://giftora-products-2026.s3.ap-southeast-2.amazonaws.com/product-6.jpg",
        tag: "GIFT PICK"
    }
];

// Load cart from browser storage
let cart = JSON.parse(localStorage.getItem("giftoraCart")) || [];
let selectedCategory = "All";

// HTML elements
const productGrid = document.getElementById("productGrid");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");

const successModal = document.getElementById("successModal");
const finishOrder = document.getElementById("finishOrder");

// Format prices
function formatPrice(amount) {
    return "Rs. " + amount.toLocaleString("en-PK");
}

// Save cart in local storage
function saveCart() {
    localStorage.setItem("giftoraCart", JSON.stringify(cart));
}

// Display products
function displayProducts(list = products) {
    productGrid.innerHTML = "";

    if (list.length === 0) {
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    list.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-tag">${product.tag}</span>
            </div>

            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>

                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-button" data-add="${product.id}">
                        + Add to Bag
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    const button = document.querySelector(`[data-add="${productId}"]`);

    if (button) {
        const originalText = button.textContent;
        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = originalText;
        }, 900);
    }
}

// Calculate total cart quantity
function getCartQuantity() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Calculate total price
function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// Update cart display
function updateCart() {
    cartCount.textContent = getCartQuantity();
    cartTotal.textContent = formatPrice(getCartTotal());
    checkoutTotal.textContent = formatPrice(getCartTotal());

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-message">
                <h3>Your bag is waiting.</h3>
                <p>Add something beautiful to get started.</p>
            </div>
        `;
        checkoutButton.disabled = true;
        checkoutButton.style.opacity = "0.5";
    } else {
        checkoutButton.disabled = false;
        checkoutButton.style.opacity = "1";

        cart.forEach(item => {
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>

                    <div class="quantity-controls">
                        <button data-decrease="${item.id}" aria-label="Decrease quantity">−</button>
                        <span>${item.quantity}</span>
                        <button data-increase="${item.id}" aria-label="Increase quantity">+</button>
                        <button class="remove-button" data-remove="${item.id}">Remove</button>
                    </div>
                </div>
            `;

            cartItems.appendChild(cartItem);
        });
    }
}

// Change product quantity
function changeQuantity(productId, change) {
    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== productId);
    }

    saveCart();
    updateCart();
}

// Remove product
function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

// Open cart
function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

// Close cart
function hideCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
}

// Search products
function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filtered = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filtered);
}

// Category selection
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category-card").forEach(card => {
            card.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterProducts();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Product add buttons
productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");

    if (button) {
        addToCart(Number(button.dataset.add));
    }
});

// Cart quantity and remove buttons
cartItems.addEventListener("click", event => {
    const decreaseButton = event.target.closest("[data-decrease]");
    const increaseButton = event.target.closest("[data-increase]");
    const removeButton = event.target.closest("[data-remove]");

    if (decreaseButton) {
        changeQuantity(Number(decreaseButton.dataset.decrease), -1);
    }

    if (increaseButton) {
        changeQuantity(Number(increaseButton.dataset.increase), 1);
    }

    if (removeButton) {
        removeItem(Number(removeButton.dataset.remove));
    }
});

// Search input
searchInput.addEventListener("input", filterProducts);

// Cart controls
cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
overlay.addEventListener("click", hideCart);
document.getElementById("continueShopping").addEventListener("click", hideCart);

// Open checkout
checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) return;

    hideCart();
    checkoutModal.classList.add("show");
    document.body.style.overflow = "hidden";
});

// Close checkout
closeCheckout.addEventListener("click", () => {
    checkoutModal.classList.remove("show");
    document.body.style.overflow = "";
});

// Place demo order
checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) return;

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const orderId = "GFT-" + Date.now().toString().slice(-7);

    const orderTotal = getCartTotal();

    // Demo order confirmation
    document.getElementById("successMessage").textContent =
        `Thank you, ${customerName}! Your demo order for ${formatPrice(orderTotal)} has been placed successfully. A confirmation would be sent to ${customerEmail}.`;

    document.getElementById("orderNumber").textContent =
        "Order Reference: " + orderId;

    // Clear cart after successful demo order
    cart = [];
    saveCart();
    updateCart();

    checkoutModal.classList.remove("show");
    successModal.classList.add("show");
});

// Finish order
finishOrder.addEventListener("click", () => {
    successModal.classList.remove("show");
    checkoutForm.reset();
    document.body.style.overflow = "";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Initial page setup
displayProducts();
updateCart();
