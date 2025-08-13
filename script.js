// Format price in ZAR
const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR"
    }).format(amount);
};

// Update cart count in header/menu
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countElement = document.getElementById("cart-count");
    if (countElement) {
        countElement.textContent = cart.length;
    }
}

// Add product to cart
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart!`);
}

// Display cart contents
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItemsDiv = document.getElementById("cart-items");
    let total = 0;

    cartItemsDiv.innerHTML = "";

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartItemsDiv.innerHTML += `
                <div>
                    ${item.name} - ${formatCurrency(item.price)}
                    <button onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
        });
    }

    const totalCostEl = document.getElementById("total-cost");
    if (totalCostEl) {
        totalCostEl.textContent = `Total: ${formatCurrency(total)}`;
    }

    updateCartCount();
}

// Remove product from cart
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Generate random order reference
function generateOrderReference() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let ref = "";
    for (let i = 0; i < 10; i++) {
        ref += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return ref;
}

// Checkout function: generate reference, clear cart, redirect to checkout
function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Generate order reference
    const orderRef = generateOrderReference();

    // Save reference for checkout page
    localStorage.setItem("orderReference", orderRef);

    // Clear cart
    localStorage.removeItem("cart");
    updateCartCount();

    // Redirect to checkout page
    window.location.href = "checkout.html";
}

// Checkout page logic: display order reference and handle proof of payment upload
function handleCheckoutPage() {
    const orderRefEl = document.getElementById("order-ref");
    const proofUpload = document.getElementById("proof-upload");
    const uploadMessage = document.getElementById("upload-message");

    // Retrieve order reference
    const orderRef = localStorage.getItem("orderReference") || "N/A";

    // Append to reference field
    if (orderRefEl) orderRefEl.textContent = orderRef;

    // Handle proof of payment upload
    if (proofUpload) {
        proofUpload.addEventListener("change", () => {
            if (proofUpload.files.length > 0) {
                uploadMessage.innerHTML = `Proof of payment uploaded successfully for Order Reference: <strong>${orderRef}</strong>`;
            } else {
                uploadMessage.textContent = "";
            }
        });
    }

    // Optionally clear orderReference after displaying
    // localStorage.removeItem("orderReference");
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();

    // If on cart page
    if (window.location.pathname.includes("cart.html")) {
        displayCart();
    }

    // If on checkout page
    if (window.location.pathname.includes("checkout.html")) {
        handleCheckoutPage();
    }

    // Attach addToCart buttons dynamically
    document.querySelectorAll("[data-product]").forEach(button => {
        button.addEventListener("click", () => {
            const name = button.getAttribute("data-product");
            const price = parseFloat(button.getAttribute("data-price"));
            addToCart(name, price);
        });
    });
});
