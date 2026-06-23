// cart.js
const cartContainer = document.getElementById("cart");

const getCart  = ()     => JSON.parse(localStorage.getItem("cart")) || [];
const saveCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));

const parsePrice  = (price) => parseInt(String(price).replace(/[^\d]/g, ""), 10);
const formatPrice = (price) => "₹" + parsePrice(price).toLocaleString("en-IN");

// ── render cart items ─────────────────────────────────────
function renderCart() {
    const cart = getCart();
    cartContainer.innerHTML = "";

    // empty state
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <span class="material-symbols-outlined">shopping_cart</span>
                <p>Your cart is empty!</p>
                <a href="index.html">Continue Shopping</a>
            </div>
        `;
        renderSummary([]);
        updateNavBadge(0);
        return;
    }

    // build card for each product
    cart.forEach((product) => {
        const qty       = product.qty ?? 1;
        const itemTotal = parsePrice(product.new_price) * qty;

        const item = document.createElement("div");
        item.classList.add("cart-item");
        item.innerHTML = `
            <img class="cart-img" src="${product.image_url}" alt="${product.product_name}" />

            <div class="cart-info">
                <p class="cart-name">${product.product_name}</p>
                <p class="cart-category">${product.category}</p>
                <p class="cart-unit-price">${formatPrice(product.new_price)} each</p>
                <p class="cart-subtotal">Subtotal: <strong>${formatPrice(itemTotal)}</strong></p>
            </div>

            <div class="qty-controls">
                <button class="qty-btn" data-id="${product.id}" data-action="dec">−</button>
                <span class="qty-value">${qty}</span>
                <button class="qty-btn" data-id="${product.id}" data-action="inc">+</button>
            </div>

            <button class="remove-btn" data-id="${product.id}" title="Remove item">
                <span class="material-symbols-outlined">delete</span>
            </button>
        `;
        cartContainer.appendChild(item);
    });

    renderSummary(cart);
    updateNavBadge(cart.reduce((sum, p) => sum + (p.qty ?? 1), 0));
}

// ── order summary ─────────────────────────────────────────
function renderSummary(cart) {
    let summary = document.getElementById("cart-summary");

    if (!summary) {
        summary = document.createElement("div");
        summary.id = "cart-summary";
        cartContainer.parentElement.appendChild(summary);
    }

    if (cart.length === 0) {
        summary.innerHTML = "";
        return;
    }

    const totalItems = cart.reduce((sum, p) => sum + (p.qty ?? 1), 0);
    const totalPrice = cart.reduce((sum, p) => sum + parsePrice(p.new_price) * (p.qty ?? 1), 0);

    summary.innerHTML = `
        <div class="summary-row"><span>Items (${totalItems})</span><span>${formatPrice(totalPrice)}</span></div>
        <div class="summary-row"><span>Delivery</span><span class="free">FREE</span></div>
        <hr />
        <div class="summary-row summary-total"><span>Total</span><span>${formatPrice(totalPrice)}</span></div>
        <button class="checkout-btn" id="checkout-btn">Proceed to Checkout</button>
        <button class="clear-btn" id="clear-cart-btn">Clear Cart</button>
    `;

    document.getElementById("checkout-btn").addEventListener("click", () => {
        alert("Proceeding to checkout!");
    });

    document.getElementById("clear-cart-btn").addEventListener("click", () => {
        if (confirm("Remove all items from cart?")) {
            saveCart([]);
            renderCart();
        }
    });
}

// ── qty + remove clicks ───────────────────────────────────
cartContainer.addEventListener("click", (e) => {
    const qtyBtn    = e.target.closest(".qty-btn");
    const removeBtn = e.target.closest(".remove-btn");

    // + or - clicked
    if (qtyBtn) {
        const id     = String(qtyBtn.dataset.id);
        const action = qtyBtn.dataset.action;
        let cart     = getCart();

        cart = cart.map((p) => {
            if (String(p.id) === id) {
                const newQty = (p.qty ?? 1) + (action === "inc" ? 1 : -1);
                return { ...p, qty: Math.max(1, newQty) };
            }
            return p;
        });

        saveCart(cart);
        renderCart();
    }

    // delete clicked
    if (removeBtn) {
        const id   = String(removeBtn.dataset.id);
        const cart = getCart().filter((p) => String(p.id) !== id);
        saveCart(cart);
        renderCart();
    }
});

// ── nav badge ─────────────────────────────────────────────
function updateNavBadge(count) {
    const badge = document.getElementById("cart-badge");
    if (badge) {
        badge.textContent   = count;
        badge.style.display = count > 0 ? "flex" : "none";
    }
}

// ── start ─────────────────────────────────────────────────
renderCart();