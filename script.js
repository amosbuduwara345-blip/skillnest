// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});


// PRODUCT FILTERING AND SEARCH

const searchInput = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

let activeFilter = "all";


function filterProducts() {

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

    noResults.style.display =
        visibleProducts === 0 ? "block" : "none";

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

searchButton.addEventListener("click", filterProducts);


// SEARCH WHILE TYPING

searchInput.addEventListener("input", filterProducts);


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

// OPEN INDIVIDUAL PRODUCT PAGES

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

            event.preventDefault();
            openProduct();

        }

    });

});

