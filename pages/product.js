
// ==========================================
// SKILLNEST PRODUCT INFORMATION
// ==========================================

const products = {

    "Business Flyer Template": {
        category: "Business",
        title: "Business Flyer Template",
        description: "Promote your business using a clean and professional flyer design. Suitable for small businesses, events and promotions.",
        price: "₦1,500",
        art: "flyer",
        label: "BUSINESS",
        heading: "GROW YOUR BUSINESS"
    },

    "Instagram Post Templates": {
        category: "Social Media",
        title: "Instagram Post Templates",
        description: "Create attractive social media posts using creative and customizable layouts.",
        price: "₦1,000",
        art: "instagram",
        label: "SOCIAL MEDIA",
        heading: "YOUR OWN STYLE"
    },

    "Student Study Planner": {
        category: "Education",
        title: "Student Study Planner",
        description: "Organize your study activities, assignments and learning goals with a practical planner.",
        price:"₦1,000",
        art: "planner",
        label: "EDUCATION",
        heading: "STUDY SMARTER"
    },

    "Weekly Productivity Planner": {
        category: "Productivity",
        title: "Weekly Productivity Planner",
        description: "Plan your weekly activities, organize your tasks and keep track of your goals.",
        price: "To be announced",
        art: "weekly",
        label: "PRODUCTIVITY",
        heading: "MAKE IT HAPPEN"
    },

    "Professional CV Template": {
        category: "Business",
        title: "Professional CV Template",
        description: "Present your skills, education and experience with a clean and organized CV layout.",
        price: "₦1,500",
        art: "flyer",
        label: "CAREER SUCCESS",
        heading: "YOUR NEXT OPPORTUNITY"
    },

    "Business Invoice Template": {
        category: "Business",
        title: "Business Invoice Template",
        description: "Create organized invoices to help your small business communicate payment information clearly.",
        price: "₦1,000",
        art: "planner",
        label: "BUSINESS TOOLS",
        heading: "INVOICE TEMPLATE"
    },

    "Instagram Story Templates": {
        category: "Social Media",
        title: "Instagram Story Templates",
        description: "Create attractive Instagram stories with creative layouts for your content.",
        price: "₦1,500",
        art: "instagram",
        label: "SOCIAL MEDIA",
        heading: "STORY DESIGNS"
    },

    "Motivational Quote Templates": {
        category: "Social Media",
        title: "Motivational Quote Templates",
        description: "Create inspirational quote graphics for your social media audience.",
        price: "₦1,000",
        art: "weekly",
        label: "DAILY INSPIRATION",
        heading: "DREAM BIG"
    },

    "Student Exam Timetable": {
        category: "Education",
        title: "Student Exam Timetable",
        description: "Organize examination dates and revision activities with a simple timetable.",
        price:"₦700",
        art: "planner",
        label: "STUDENT RESOURCES",
        heading: "EXAM TIMETABLE"
    },

    "Personal Budget Planner": {
        category: "Productivity",
        title: "Personal Budget Planner",
        description: "Organize your spending plans and keep track of your personal budget.",
        price: "₦1,000",
        art: "flyer",
        label: "SMART FINANCES",
        heading: "MY BUDGET PLANNER"
    }

};


// ==========================================
// GET PRODUCT NAME FROM URL
// ==========================================

const params = new URLSearchParams(window.location.search);

const productName = params.get("name");

const product = products[productName];


// ==========================================
// DISPLAY PRODUCT INFORMATION
// ==========================================

const productDetail = document.getElementById("productDetail");

if (productDetail) {

    if (product) {

        document.title = product.title + " - SkillNest";

        document.getElementById("detailTitle").textContent =
            product.title;

        document.getElementById("detailCategory").textContent =
            product.category;

        document.getElementById("detailDescription").textContent =
            product.description;

        document.getElementById("detailPrice").textContent =
            product.price;

        document.getElementById("detailArtLabel").textContent =
            product.label;

        document.getElementById("detailArtTitle").textContent =
            product.heading;

        document.getElementById("detailArtDescription").textContent =
            product.title;

        document.getElementById("detailArt").className =
            "detail-art " + product.art;

    } else {

        productDetail.innerHTML = `
            <div class="product-not-found">
                <h2>Product Not Found</h2>
                <p>Sorry, this product could not be found.</p>
                <a href="../index.html#products" class="primary-button">
                    Return to Products
                </a>
            </div>
        `;

    }

}


// ==========================================
// ALL PRODUCT DOWNLOAD INFORMATION
// ==========================================

const productDownloads = {

    "Student Study Planner": {
        file: "SkillNest_Student_Study_Planner.pdf",
        button: "Download Study Planner"
    },

    "Student Exam Timetable": {
        file: "SkillNest_Student_Exam_Timetable.pdf",
        button: "Download Exam Timetable"
    },

    "Business Invoice Template": {
        file: "SkillNest_Business_Invoice_Template.pdf",
        button: "Download Invoice Template"
    },

    "Weekly Productivity Planner": {
        file: "SkillNest_Weekly_Productivity_Planner.pdf",
        button: "Download Weekly Planner"
    },

    "Business Flyer Template": {
        file: "SkillNest_Business_Flyer_Template.pdf",
        button: "Download Business Flyer"
    },

    "Instagram Post Templates": {
        file: "SkillNest_Instagram_Post_Templates.pdf",
        button: "Download Instagram Templates"
    },

    "Professional CV Template": {
        file: "SkillNest_Professional_CV_Templates.pdf",
        button: "Download CV Templates"
    },

    "Instagram Story Templates": {
        file: "SkillNest_Instagram_Story_Templates.pdf",
        button: "Download Story Templates"
    },

    "Motivational Quote Templates": {
        file: "SkillNest_Motivational_Quote_Templates.pdf",
        button: "Download Quote Templates"
    },

    "Personal Budget Planner": {
        file: "SkillNest_Personal_Budget_Planner.pdf",
        button: "Download Budget Planner"
    }

};


// ==========================================
// PRODUCT DOWNLOAD BUTTON
// ==========================================

const downloadButton = document.getElementById("purchaseButton");

const downloadInfo = productDownloads[productName];

if (downloadButton && downloadInfo && product) {

    downloadButton.disabled = false;

    downloadButton.textContent = downloadInfo.button;

    downloadButton.addEventListener("click", function () {

        const link = document.createElement("a");

        link.href = "../products/" + downloadInfo.file;

        link.download = downloadInfo.file;

        document.body.appendChild(link);

        link.click();

        link.remove();

    });

}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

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


    // CLOSE MOBILE MENU AFTER CLICKING A LINK

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.textContent = "☰";

        });

    });

}


// ==========================================
// PRODUCT FILTERING AND SEARCH
// ==========================================

const searchInput = document.getElementById("productSearch");

const searchButton = document.getElementById("searchButton");

const filterButtons = document.querySelectorAll(".filter-btn");

const productCards = document.querySelectorAll(".product-card");

const noResults = document.getElementById("noResults");

let activeFilter = "all";


function filterProducts() {

    if (!searchInput || !noResults) return;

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


// ==========================================
// FILTER BUTTONS
// ==========================================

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


// ==========================================
// SEARCH BUTTON
// ==========================================

if (searchButton) {

    searchButton.addEventListener("click", filterProducts);

}


// ==========================================
// SEARCH WHILE TYPING
// ==========================================

if (searchInput) {

    searchInput.addEventListener("input", filterProducts);

}


// ==========================================
// CATEGORY CARD SHORTCUTS
// ==========================================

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


// ==========================================
// OPEN INDIVIDUAL PRODUCT PAGES
// ==========================================

productCards.forEach(card => {

    card.setAttribute("tabindex", "0");

    card.setAttribute("role", "link");

    card.setAttribute(
        "aria-label",
        "View " + card.dataset.name
    );

    function openProduct() {

        const name = card.dataset.name;

        window.location.href =
            "pages/product.html?name=" +
            encodeURIComponent(name);

    }

    card.addEventListener("click", openProduct);

    card.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openProduct();

        }

    });

});
