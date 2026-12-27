
// ========================================
// SKILLNEST - MAIN JAVASCRIPT
// ========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        if (!navLinks || !menuToggle) return;

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});


// ========================================
// PRODUCT SEARCH AND FILTERING
// ========================================

const searchInput = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

let activeFilter = "all";


function filterProducts() {

    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase().trim();

    let visibleProducts = 0;

    productCards.forEach(card => {

        const category = card.dataset.category;
        const name = card.dataset.name.toLowerCase();

        const matchesCategory =
            activeFilter === "all" || category === activeFilter;

        const matchesSearch =
            name.includes(searchTerm) ||
            category.includes(searchTerm);

        if (matchesCategory && matchesSearch) {

            card.style.display = "block";
            visibleProducts++;

        } else {

            card.style.display = "none";

        }

    });

    if (noResults) {
        noResults.style.display =
            visibleProducts === 0 ? "block" : "none";
    }

}


// FILTER BUTTONS

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        activeFilter = this.dataset.filter;

        filterProducts();

    });

});


// SEARCH BUTTON

if (searchButton && searchInput) {
    searchButton.addEventListener("click", filterProducts);
}


// SEARCH WHILE TYPING

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}


// CATEGORY CARD SHORTCUTS

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", function () {

        const category = this.dataset.category;

        activeFilter = category;

        filterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });

        filterProducts();

    });

});


// ========================================
// SKILLNEST SHOPPING CART
// ========================================

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

const moneyFormat = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
});


// LOAD SAVED CART

let cart = [];

try {

    cart = JSON.parse(localStorage.getItem("skillnestCart")) || [];

    if (!Array.isArray(cart)) cart = [];

} catch (error) {

    cart = [];

}


// SAVE CART

function saveCart() {

    localStorage.setItem("skillnestCart", JSON.stringify(cart));

}


// ADD PRODUCT TO CART

productCards.forEach(card => {

    const productName = card.dataset.name;

    const priceElement = card.querySelector(".product-bottom strong");
    const productInfo = card.querySelector(".product-info");

    if (!priceElement || !productInfo) return;

    const productPrice = Number(
        priceElement.textContent.replace(/[^\d]/g, "")
    );

    const addButton = document.createElement("button");

    addButton.type = "button";
    addButton.className = "add-to-cart";
    addButton.textContent = "Add to Cart";

    productInfo.appendChild(addButton);

    addButton.addEventListener("click", function(event) {

        event.preventDefault();
        event.stopPropagation();

        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });

        }

        saveCart();
        renderCart();

        addButton.textContent = "Added!";

        setTimeout(() => {
            addButton.textContent = "Add to Cart";
        }, 1000);

    });

});


// DISPLAY CART

function renderCart() {

    if (!cartItemsContainer || !cartCount || !cartTotal) return;

    cartItemsContainer.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {

        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        const cartRow = document.createElement("div");
        cartRow.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = item.name;

        const quantity = document.createElement("span");
        quantity.textContent = "Qty: " + item.quantity;

        const price = document.createElement("strong");
        price.textContent = moneyFormat.format(
            item.price * item.quantity
        );

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {

            cart.splice(index, 1);

            saveCart();
            renderCart();

        });

        cartRow.append(name, quantity, price, removeButton);

        cartItemsContainer.appendChild(cartRow);

    });


    if (totalItems === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-cart";
        emptyMessage.textContent = "Your shopping cart is empty.";

        cartItemsContainer.appendChild(emptyMessage);

    }

    cartCount.textContent =
        totalItems + (totalItems === 1 ? " Item" : " Items");

    cartTotal.textContent = moneyFormat.format(totalPrice);

    if (checkoutButton) {
        checkoutButton.disabled = totalItems === 0;
    }

}


// CHECKOUT PLACEHOLDER

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        if (cart.length === 0) return;

        alert(
            "Your SkillNest cart is ready. Checkout and secure payment setup are still pending."
        );

    });

}


// INITIALIZE CART

renderCart();


// ========================================
// OPEN INDIVIDUAL PRODUCT PAGES
// ========================================

productCards.forEach(card => {

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");

    card.setAttribute(
        "aria-label",
        "View " + card.dataset.name
    );

    function openProduct() {

        const productName = card.dataset.name;

        window.location.href =
            "pages/product.html?name=" +
            encodeURIComponent(productName);

    }

    card.addEventListener("click", openProduct);

    card.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            if (event.target !== card) return;

            event.preventDefault();
            openProduct();

        }

    });

});
